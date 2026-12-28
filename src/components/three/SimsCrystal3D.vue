<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { loadSimsCrystalGltf } from './gltfCache'

const props = withDefaults(
  defineProps<{
    moodStage?: number
    pulseKey?: number
  }>(),
  {
    moodStage: 1,
    pulseKey: 0,
  },
)

const containerRef = ref<HTMLElement | null>(null)
const canvasHostRef = ref<HTMLElement | null>(null)
const isReady = ref(false)
const posterUrl = `${import.meta.env.BASE_URL}renders/sims-crystal.webp`

const STAGE_HEX: Record<number, string> = {
  1: '#22C55E',
  2: '#10B981',
  3: '#38BDF8',
  4: '#F59E0B',
  5: '#F97316',
}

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
let spinBoost = 0
let disposed = false

let crystalMat: THREE.MeshStandardMaterial | null = null
let coreMat: THREE.MeshStandardMaterial | null = null
let moodLight: THREE.PointLight | null = null
const targetColor = new THREE.Color(STAGE_HEX[props.moodStage] ?? '#22C55E')

watch(
  () => props.moodStage,
  (stage) => {
    targetColor.set(STAGE_HEX[stage] ?? '#22C55E')
  },
)

watch(
  () => props.pulseKey,
  () => {
    spinBoost = 0.22
  },
)

function syncCamera(w: number, h: number) {
  if (!camera) return
  const aspect = w / Math.max(1, h)
  const fit = aspect < 1 ? 1 / Math.max(0.72, aspect) : 1
  camera.aspect = aspect
  camera.position.set(0, 0.15, 5.2 * fit)
  camera.lookAt(0, 0, 0)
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

  const initW = Math.max(120, el.clientWidth || 280)
  const initH = Math.max(120, el.clientHeight || 280)

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2))
    renderer.setSize(initW, initH)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    host.appendChild(renderer.domElement)
  } catch {
    return
  }

  scene = new THREE.Scene()
  pmrem = new THREE.PMREMGenerator(renderer)
  envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = envRT.texture

  camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 30)
  syncCamera(initW, initH)

  const key = new THREE.DirectionalLight('#FFFFFF', 1.5)
  key.position.set(4, 5, 6)
  const rimCyan = new THREE.PointLight('#38BDF8', 8, 16)
  rimCyan.position.set(-3.5, 1.5, 3)
  moodLight = new THREE.PointLight(targetColor.clone(), 12, 16)
  moodLight.position.set(1.8, -1.2, 3.2)
  scene.add(key, rimCyan, moodLight)

  const root = new THREE.Group()
  scene.add(root)

  let ringInner: THREE.Object3D | null = null
  let ringOuter: THREE.Object3D | null = null
  let crystalBody: THREE.Object3D | null = null

  try {
    const gltf = await loadSimsCrystalGltf()
    if (disposed) return

    const clone = gltf.scene.clone(true)
    root.add(clone)

    crystalBody = clone.getObjectByName('CrystalBody') ?? null
    const coreObj = clone.getObjectByName('CrystalCore') ?? null
    ringInner = clone.getObjectByName('RingInner') ?? null
    ringOuter = clone.getObjectByName('RingOuter') ?? null

    if (crystalBody && crystalBody instanceof THREE.Mesh && crystalBody.material instanceof THREE.MeshStandardMaterial) {
      crystalMat = crystalBody.material.clone()
      crystalBody.material = crystalMat
    }
    if (coreObj && coreObj instanceof THREE.Mesh && coreObj.material instanceof THREE.MeshStandardMaterial) {
      coreMat = coreObj.material.clone()
      coreObj.material = coreMat
    }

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

    smoothX += (pointerX - smoothX) * 0.06
    smoothY += (pointerY - smoothY) * 0.06
    spinBoost *= 0.92

    root.rotation.y += 0.008 + spinBoost
    root.rotation.x = smoothY * 0.14 + Math.sin(t * 0.7) * 0.05
    root.position.y = Math.sin(t * 1.4) * 0.09
    const scalePulse = 1 + spinBoost * 0.45
    root.scale.setScalar(scalePulse)

    if (ringInner) ringInner.rotation.z = t * 0.55
    if (ringOuter) ringOuter.rotation.z = -t * 0.38

    if (crystalMat) {
      crystalMat.color.lerp(targetColor, 0.08)
      crystalMat.emissive.lerp(targetColor, 0.08)
      crystalMat.emissiveIntensity = 0.55 + Math.sin(t * 2.1) * 0.1 + spinBoost * 2.2
    }
    if (coreMat) {
      coreMat.emissive.lerp(targetColor, 0.1)
      coreMat.emissiveIntensity = 2.0 + spinBoost * 3.5
    }
    if (moodLight) {
      moodLight.color.lerp(targetColor, 0.08)
    }

    if (renderer && scene && camera) renderer.render(scene, camera)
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
  <div ref="containerRef" class="relative h-[220px] w-full sm:h-[260px]">
    <div
      ref="canvasHostRef"
      class="h-full w-full transition-opacity duration-300"
      :class="isReady ? 'opacity-100' : 'opacity-0'"
    ></div>
    <img
      :src="posterUrl"
      alt="3D кристалл настроения"
      fetchpriority="high"
      decoding="async"
      class="pointer-events-none absolute inset-0 m-auto max-h-[86%] w-auto object-contain transition-opacity duration-300"
      :class="isReady ? 'opacity-0' : 'opacity-100'"
    />
  </div>
</template>
