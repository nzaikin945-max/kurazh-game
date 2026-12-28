<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { loadSimsCrystalGltf } from './gltfCache'

const props = withDefaults(
  defineProps<{
    pulseKey?: number
  }>(),
  {
    pulseKey: 0,
  },
)

const containerRef = ref<HTMLElement | null>(null)
const canvasHostRef = ref<HTMLElement | null>(null)
const isReady = ref(false)
const isDragging = ref(false)
const posterUrl = `${import.meta.env.BASE_URL}renders/sims-crystal.webp`

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let pmrem: THREE.PMREMGenerator | null = null
let envRT: THREE.WebGLRenderTarget | null = null
let shadowTex: THREE.CanvasTexture | null = null
let shadowMesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> | null = null
let clonedRoot: THREE.Object3D | null = null
let rafId = 0
let resizeRafId = 0
let resizeObserver: ResizeObserver | null = null
let disposed = false
let prefersReduced = false

let dragStartX = 0
let dragStartY = 0
let rotY = 0.25
let rotX = 0.08
let velY = 0.008
let velX = 0
let spinBoost = 0

function makeContactShadow(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 118)
    g.addColorStop(0, 'rgba(21, 128, 61, 0.2)')
    g.addColorStop(0.55, 'rgba(21, 128, 61, 0.07)')
    g.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

watch(
  () => props.pulseKey,
  () => {
    if (!prefersReduced) spinBoost = 0.24
  },
)

function syncCamera(w: number, h: number) {
  if (!camera) return
  const aspect = w / Math.max(1, h)
  const fit = aspect < 1.05 ? 1.05 / Math.max(0.7, aspect) : 1
  camera.aspect = aspect
  camera.position.set(0, 0.25, 6.2 * fit)
  camera.lookAt(0, 0, 0)
  camera.updateProjectionMatrix()
}

function onPointerDown(e: PointerEvent) {
  isDragging.value = true
  dragStartX = e.clientX
  dragStartY = e.clientY
  velY = 0
  velX = 0
  ;(e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value) return
  const dx = e.clientX - dragStartX
  const dy = e.clientY - dragStartY
  dragStartX = e.clientX
  dragStartY = e.clientY
  velY = dx * 0.012
  velX = dy * 0.008
  rotY += velY
  rotX = Math.max(-0.45, Math.min(0.45, rotX + velX))
}

function onPointerUp() {
  isDragging.value = false
}

onMounted(async () => {
  const el = containerRef.value
  const host = canvasHostRef.value
  if (!el || !host) return

  prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const initW = Math.max(140, el.clientWidth || 360)
  const initH = Math.max(140, el.clientHeight || 320)

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2))
    renderer.setSize(initW, initH, false)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.96
    renderer.domElement.setAttribute('aria-hidden', 'true')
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

  const hemi = new THREE.HemisphereLight('#FFFFFF', '#064E27', 0.45)
  const key = new THREE.DirectionalLight('#FFFFFF', 2.2)
  key.position.set(4.5, 5.5, 5.5)
  const rim = new THREE.DirectionalLight('#4ADE80', 1.4)
  rim.position.set(-4.5, 2.5, -3.0)
  const kicker = new THREE.PointLight('#FEF3C7', 6, 16)
  kicker.position.set(3, -2, 4)
  scene.add(hemi, key, rim, kicker)

  shadowTex = makeContactShadow()
  shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 1.4),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
  )
  shadowMesh.position.set(0, -1.78, 0)
  shadowMesh.rotation.x = -Math.PI * 0.48
  scene.add(shadowMesh)

  const root = new THREE.Group()
  scene.add(root)

  let ringInner: THREE.Object3D | null = null
  let ringOuter: THREE.Object3D | null = null
  let plus1: THREE.Object3D | null = null
  let plus2: THREE.Object3D | null = null
  let cardLeft: THREE.Object3D | null = null
  let cardRight: THREE.Object3D | null = null

  try {
    const gltf = await loadSimsCrystalGltf()
    if (disposed) return

    clonedRoot = gltf.scene.clone(true)
    root.add(clonedRoot)

    const maxAniso = renderer ? renderer.capabilities.getMaxAnisotropy() : 4

    const crystalBody = clonedRoot.getObjectByName('CrystalBody')
    if (crystalBody && crystalBody instanceof THREE.Mesh && crystalBody.material instanceof THREE.MeshStandardMaterial) {
      const old = crystalBody.material
      if (old.map) {
        old.map.anisotropy = maxAniso
        old.map.needsUpdate = true
      }
      crystalBody.material = new THREE.MeshPhysicalMaterial({
        map: old.map,
        color: new THREE.Color('#109E4E'),
        roughness: 0.08,
        metalness: 0.24,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.35,
        emissive: new THREE.Color('#064E27'),
        emissiveIntensity: 0.18,
        flatShading: true,
      })
    }

    const metalRingMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#8D9E94'),
      metalness: 0.92,
      roughness: 0.17,
      clearcoat: 0.7,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.25,
    })

    const jewelAccentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#15803D'),
      metalness: 0.22,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.3,
      emissive: new THREE.Color('#064E27'),
      emissiveIntensity: 0.14,
      flatShading: true,
    })

    clonedRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return
      const n = obj.name
      if (n === 'CrystalCore') {
        obj.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#22C55E'),
          emissive: new THREE.Color('#15803D'),
          emissiveIntensity: 0.55,
          roughness: 0.16,
          metalness: 0.1,
        })
      } else if (n.startsWith('RingInner') || n.startsWith('RingOuter') || n.includes('Node')) {
        obj.material = metalRingMat
      } else if (n.startsWith('PlusToken') || n.toLowerCase().includes('shard')) {
        obj.material = jewelAccentMat
      } else if (n.startsWith('Card_') && obj.material instanceof THREE.MeshStandardMaterial && obj.material.map) {
        obj.material.map.anisotropy = maxAniso
        obj.material.map.needsUpdate = true
      }
    })

    ringInner = clonedRoot.getObjectByName('RingInner') ?? null
    ringOuter = clonedRoot.getObjectByName('RingOuter') ?? null
    plus1 = clonedRoot.getObjectByName('PlusToken_1') ?? null
    plus2 = clonedRoot.getObjectByName('PlusToken_2') ?? null
    cardLeft = clonedRoot.getObjectByName('Card_Left') ?? null
    cardRight = clonedRoot.getObjectByName('Card_Right') ?? null

    isReady.value = true
  } catch {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    if (resizeRafId) window.cancelAnimationFrame(resizeRafId)
    resizeRafId = window.requestAnimationFrame(() => {
      resizeRafId = 0
      if (!renderer || !camera || !el || disposed) return
      const w = Math.max(140, Math.round(el.clientWidth))
      const h = Math.max(140, Math.round(el.clientHeight))
      renderer.setSize(w, h, false)
      syncCamera(w, h)
    })
  })
  resizeObserver.observe(el)

  const clock = new THREE.Clock()
  function animate() {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    if (!prefersReduced) {
      spinBoost *= 0.92
      if (!isDragging.value) {
        rotY += velY + 0.0055 + spinBoost
        velY *= 0.94
        velX *= 0.92
        rotX += (0.06 - rotX) * 0.04
      }
      root.position.y = Math.sin(t * 1.35) * 0.08
      root.scale.setScalar(1 + spinBoost * 0.25)
      if (ringInner) ringInner.rotation.z = t * 0.55
      if (ringOuter) ringOuter.rotation.z = -t * 0.36
      if (plus1) {
        plus1.position.y = 0.92 + Math.sin(t * 1.9) * 0.12
        plus1.rotation.y = t * 0.85
      }
      if (plus2) {
        plus2.position.y = -0.78 + Math.cos(t * 1.8) * 0.1
        plus2.rotation.y = -t * 0.75
      }
      if (cardLeft) cardLeft.position.y = -0.1 + Math.sin(t * 1.2 + 0.7) * 0.09
      if (cardRight) cardRight.position.y = 0.08 + Math.cos(t * 1.15) * 0.09
    }

    root.rotation.y = rotY
    root.rotation.x = rotX

    if (renderer && scene && camera) renderer.render(scene, camera)
  }
  animate()
})

onUnmounted(() => {
  disposed = true
  window.cancelAnimationFrame(rafId)
  if (resizeRafId) window.cancelAnimationFrame(resizeRafId)
  resizeObserver?.disconnect()
  shadowMesh?.geometry.dispose()
  shadowMesh?.material.dispose()
  shadowTex?.dispose()
  clonedRoot?.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const mat = obj.material
      if (mat instanceof THREE.MeshPhysicalMaterial || mat instanceof THREE.MeshStandardMaterial) {
        mat.dispose()
      }
    }
  })
  envRT?.dispose()
  pmrem?.dispose()
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div
    ref="containerRef"
    class="relative h-[260px] w-full overflow-hidden touch-none select-none sm:h-[310px]"
    :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div
      ref="canvasHostRef"
      class="h-full w-full transition-opacity duration-300"
      :class="isReady ? 'opacity-100' : 'opacity-0'"
    ></div>
    <img
      :src="posterUrl"
      alt="3D кристалл Симпатия"
      fetchpriority="high"
      decoding="async"
      class="pointer-events-none absolute inset-0 m-auto max-h-[86%] w-auto object-contain transition-opacity duration-300"
      :class="isReady ? 'opacity-0' : 'opacity-100'"
    />
  </div>
</template>
