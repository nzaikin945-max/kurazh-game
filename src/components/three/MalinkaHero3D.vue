<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { loadBerryGltf, loadBoxGltf } from './gltfCache'

const containerRef = ref<HTMLElement | null>(null)
const canvasHostRef = ref<HTMLElement | null>(null)
const isReady = ref(false)
const posterUrl = `${import.meta.env.BASE_URL}renders/berry-studio.webp`

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let pmrem: THREE.PMREMGenerator | null = null
let envRT: THREE.WebGLRenderTarget | null = null
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let pointerX = 0
let pointerY = 0
let smoothX = 0
let smoothY = 0
let disposed = false

function makeContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 118)
    g.addColorStop(0, 'rgba(184, 24, 82, 0.24)')
    g.addColorStop(0.5, 'rgba(216, 27, 96, 0.10)')
    g.addColorStop(1, 'rgba(255, 249, 251, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function syncCamera(w: number, h: number) {
  if (!camera) return
  const aspect = w / Math.max(1, h)
  const fit = aspect < 1.08 ? 1.08 / Math.max(0.68, aspect) : 1
  camera.aspect = aspect
  camera.position.set(0, 0.22, 8.6 * fit)
  camera.updateProjectionMatrix()
}

function onPointerMove(e: PointerEvent) {
  const el = containerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
  pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
}

onMounted(async () => {
  const el = containerRef.value
  const host = canvasHostRef.value
  if (!el || !host) return

  const initW = Math.max(120, el.clientWidth || 500)
  const initH = Math.max(120, el.clientHeight || 440)

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2))
    renderer.setSize(initW, initH)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    host.appendChild(renderer.domElement)
  } catch {
    return
  }

  scene = new THREE.Scene()
  pmrem = new THREE.PMREMGenerator(renderer)
  envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = envRT.texture

  camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 40)
  syncCamera(initW, initH)

  // Soft warm studio lighting complementing RoomEnvironment
  const hemi = new THREE.HemisphereLight('#FFFFFF', '#FAD2E1', 0.85)
  const key = new THREE.DirectionalLight('#FFFFFF', 1.35)
  key.position.set(4, 5, 6)
  const rim = new THREE.PointLight('#FF6B9C', 10, 18)
  rim.position.set(-4, 2.5, 3)
  scene.add(hemi, key, rim)

  // Soft pink contact shadow underneath floating deck
  const shadowGeo = new THREE.PlaneGeometry(4.6, 1.5)
  const shadowMat = new THREE.MeshBasicMaterial({
    map: makeContactShadowTexture(),
    transparent: true,
    depthWrite: false,
  })
  const shadow = new THREE.Mesh(shadowGeo, shadowMat)
  shadow.position.set(0, -1.78, -0.2)
  shadow.rotation.x = -Math.PI * 0.46
  scene.add(shadow)

  const stageGroup = new THREE.Group()
  scene.add(stageGroup)

  let cardHe: THREE.Object3D | null = null
  let cardShe: THREE.Object3D | null = null
  let cardMain: THREE.Object3D | null = null
  let mainBerry: THREE.Object3D | null = null
  let miniBerry: THREE.Object3D | null = null

  try {
    const [berryGltf, boxGltf] = await Promise.all([loadBerryGltf(), loadBoxGltf()])
    if (disposed) return

    // Extract rounded textured cards from Blender box GLB (lying flat in XZ after glTF Y-up export -> rotate X=+90deg to face +Z)
    const findAndDetach = (name: string): THREE.Object3D | null => {
      const obj = boxGltf.scene.getObjectByName(name)
      if (!obj) return null
      const clone = obj.clone(true)
      clone.position.set(0, 0, 0)
      clone.rotation.set(Math.PI / 2, 0, 0)
      clone.scale.setScalar(0.95)
      return clone
    }

    cardHe = findAndDetach('Card_He')
    cardShe = findAndDetach('Card_She')
    cardMain = findAndDetach('Card_Main')

    if (cardHe) {
      cardHe.position.set(-1.38, -0.02, -0.52)
      cardHe.rotation.set(Math.PI / 2 - 0.06, 0.22, -0.24)
      stageGroup.add(cardHe)
    }
    if (cardShe) {
      cardShe.position.set(1.36, -0.06, -0.44)
      cardShe.rotation.set(Math.PI / 2 - 0.05, -0.22, 0.22)
      stageGroup.add(cardShe)
    }
    if (cardMain) {
      cardMain.position.set(0, 0.14, 0.25)
      cardMain.rotation.set(Math.PI / 2 + 0.04, 0, 0.02)
      stageGroup.add(cardMain)
    }

    // Real Blender sculpted juicy raspberry!
    mainBerry = berryGltf.scene.clone(true)
    mainBerry.scale.setScalar(0.84)
    mainBerry.position.set(1.32, 0.94, 1.0)
    mainBerry.rotation.set(0.28, -0.35, -0.28)
    stageGroup.add(mainBerry)

    miniBerry = berryGltf.scene.clone(true)
    miniBerry.scale.setScalar(0.5)
    miniBerry.position.set(-1.46, -0.98, 0.9)
    miniBerry.rotation.set(-0.2, 0.45, 0.34)
    stageGroup.add(miniBerry)

    isReady.value = true
  } catch {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    if (!renderer || !camera || !el) return
    const w = Math.max(120, el.clientWidth)
    const h = Math.max(120, el.clientHeight)
    renderer.setSize(w, h)
    syncCamera(w, h)
  })
  resizeObserver.observe(el)

  window.addEventListener('pointermove', onPointerMove, { passive: true })

  const clock = new THREE.Clock()
  function animate() {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    smoothX += (pointerX - smoothX) * 0.055
    smoothY += (pointerY - smoothY) * 0.055

    stageGroup.rotation.y = smoothX * 0.26 + Math.sin(t * 0.45) * 0.08
    stageGroup.rotation.x = smoothY * 0.14 + Math.cos(t * 0.38) * 0.04

    if (cardMain) cardMain.position.y = 0.14 + Math.sin(t * 1.15) * 0.06
    if (cardHe) cardHe.position.y = -0.02 + Math.sin(t * 1.05 + 1.2) * 0.08
    if (cardShe) cardShe.position.y = -0.06 + Math.sin(t * 1.1 + 2.4) * 0.075

    if (mainBerry) {
      mainBerry.position.y = 0.94 + Math.sin(t * 1.45) * 0.08
      mainBerry.rotation.y = -0.35 + Math.sin(t * 0.55) * 0.28
    }
    if (miniBerry) {
      miniBerry.position.y = -0.98 + Math.sin(t * 1.55 + 1.7) * 0.07
      miniBerry.rotation.y = 0.45 + Math.cos(t * 0.5) * 0.25
    }

    if (renderer && scene && camera) {
      renderer.render(scene, camera)
    }
  }
  animate()
})

onUnmounted(() => {
  disposed = true
  window.cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', onPointerMove)
  resizeObserver?.disconnect()
  envRT?.dispose()
  pmrem?.dispose()
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div ref="containerRef" class="relative h-[300px] w-full sm:h-[440px] lg:h-[540px]">
    <div
      ref="canvasHostRef"
      class="h-full w-full transition-opacity duration-300"
      :class="isReady ? 'opacity-100' : 'opacity-0'"
    ></div>
    <!-- Crisp WebP Blender studio render shown at 0ms while GLB initializes -->
    <img
      :src="posterUrl"
      alt="3D Малинка"
      fetchpriority="high"
      decoding="async"
      class="pointer-events-none absolute inset-0 m-auto max-h-[82%] w-auto object-contain transition-opacity duration-300"
      :class="isReady ? 'opacity-0' : 'opacity-100'"
    />
  </div>
</template>
