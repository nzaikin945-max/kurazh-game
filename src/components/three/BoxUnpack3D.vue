<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const props = defineProps<{
  progress: number
}>()

const containerRef = ref<HTMLElement | null>(null)
const isReady = ref(false)
const posterUrl = `${import.meta.env.BASE_URL}renders/box-open-beauty.png`

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let pmrem: THREE.PMREMGenerator | null = null
let envRT: THREE.WebGLRenderTarget | null = null
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let currentP = props.progress
let targetP = props.progress
let disposed = false

watch(
  () => props.progress,
  (v) => {
    targetP = Math.min(1, Math.max(0, v))
  },
)

onMounted(async () => {
  const el = containerRef.value
  if (!el) return

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(el.clientWidth || 460, el.clientHeight || 420)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.16
    el.appendChild(renderer.domElement)
  } catch {
    return
  }

  scene = new THREE.Scene()
  pmrem = new THREE.PMREMGenerator(renderer)
  envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = envRT.texture

  camera = new THREE.PerspectiveCamera(34, (el.clientWidth || 460) / (el.clientHeight || 420), 0.1, 40)
  camera.position.set(0.35, 2.05, 9.6)
  camera.lookAt(0, 0.55, 0)

  const hemi = new THREE.HemisphereLight('#FFFFFF', '#F9C4D6', 0.9)
  const key = new THREE.DirectionalLight('#FFFFFF', 1.45)
  key.position.set(4, 6, 5)
  const rim = new THREE.PointLight('#FF6B9C', 9, 16)
  rim.position.set(-3.5, 2.5, 3)
  scene.add(hemi, key, rim)

  const root = new THREE.Group()
  scene.add(root)

  const loader = new GLTFLoader()
  let lid: THREE.Object3D | null = null
  let cardHe: THREE.Object3D | null = null
  let cardMain: THREE.Object3D | null = null
  let cardShe: THREE.Object3D | null = null
  let berry1: THREE.Object3D | null = null
  let berry2: THREE.Object3D | null = null

  try {
    const [boxGltf, berryGltf] = await Promise.all([
      loader.loadAsync(`${import.meta.env.BASE_URL}models/malinka_box.glb`),
      loader.loadAsync(`${import.meta.env.BASE_URL}models/malinka_berry.glb`),
    ])
    if (disposed) return

    root.add(boxGltf.scene)
    lid = boxGltf.scene.getObjectByName('BoxLid') ?? null
    cardHe = boxGltf.scene.getObjectByName('Card_He') ?? null
    cardMain = boxGltf.scene.getObjectByName('Card_Main') ?? null
    cardShe = boxGltf.scene.getObjectByName('Card_She') ?? null

    berry1 = berryGltf.scene.clone(true)
    berry1.scale.setScalar(0.001)
    root.add(berry1)

    berry2 = berryGltf.scene.clone(true)
    berry2.scale.setScalar(0.001)
    root.add(berry2)

    isReady.value = true
  } catch {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    if (!renderer || !camera || !el) return
    const w = Math.max(120, el.clientWidth)
    const h = Math.max(120, el.clientHeight)
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  })
  resizeObserver.observe(el)

  const clock = new THREE.Clock()
  function animate() {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()
    currentP += (targetP - currentP) * 0.08
    const p = currentP

    root.rotation.y = -0.32 + p * 0.42 + Math.sin(t * 0.48) * 0.08

    if (lid) {
      lid.position.y = 0.11 + p * 1.9
      lid.position.z = -p * 1.35
      lid.rotation.x = -p * 0.65
    }

    if (cardHe) {
      cardHe.position.y = -0.05 + p * 1.25
      cardHe.position.x = -p * 1.05
      cardHe.position.z = p * 0.12
      cardHe.rotation.x = p * 1.18
      cardHe.rotation.z = p * 0.22
    }
    if (cardMain) {
      cardMain.position.y = -0.01 + p * 1.58
      cardMain.position.z = p * 0.36
      cardMain.rotation.x = p * 1.26
    }
    if (cardShe) {
      cardShe.position.y = -0.09 + p * 1.22
      cardShe.position.x = p * 1.05
      cardShe.position.z = p * 0.12
      cardShe.rotation.x = p * 1.18
      cardShe.rotation.z = -p * 0.22
    }

    if (berry1) {
      const s1 = Math.max(0.001, p * 0.54)
      berry1.scale.setScalar(s1)
      berry1.position.set(-1.38 * p, 0.35 + p * 0.68 + Math.sin(t * 1.6) * 0.08, 1.0 * p)
      berry1.rotation.y = t * 0.7
    }
    if (berry2) {
      const s2 = Math.max(0.001, p * 0.46)
      berry2.scale.setScalar(s2)
      berry2.position.set(1.46 * p, 0.25 + p * 0.78 + Math.cos(t * 1.5) * 0.08, 0.88 * p)
      berry2.rotation.y = -t * 0.65
    }

    if (renderer && scene && camera) renderer.render(scene, camera)
  }
  animate()
})

onUnmounted(() => {
  disposed = true
  window.cancelAnimationFrame(rafId)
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
  <div ref="containerRef" class="relative h-[370px] w-full sm:h-[430px]">
    <img
      v-if="!isReady"
      :src="posterUrl"
      alt="3D коробка Малинка"
      class="pointer-events-none mx-auto h-full w-auto object-contain p-4"
    />
  </div>
</template>
