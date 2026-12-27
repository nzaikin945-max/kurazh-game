<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'

const props = defineProps<{
  progress: number
}>()

const containerRef = ref<HTMLElement | null>(null)
const webglOk = ref(true)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let currentProgress = 0
let targetProgress = props.progress

const disposableTextures: THREE.Texture[] = []
const disposableGeos: THREE.BufferGeometry[] = []
const disposableMats: THREE.Material[] = []

watch(
  () => props.progress,
  (val) => {
    targetProgress = Math.min(1, Math.max(0, val))
  },
)

function makeLidTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 700
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 700)
    grad.addColorStop(0, '#FFF5F8')
    grad.addColorStop(1, '#FCDCE8')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 700)

    ctx.strokeStyle = '#D81B60'
    ctx.globalAlpha = 0.25
    ctx.lineWidth = 5
    ctx.strokeRect(24, 24, 464, 652)
    ctx.globalAlpha = 1

    ctx.fillStyle = '#D81B60'
    ctx.font = '700 22px Manrope, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('ОНЛАЙН + ПЕЧАТЬ · 18+', 256, 120)

    ctx.fillStyle = '#1B1018'
    ctx.font = 'italic 600 72px "Playfair Display", Georgia, serif'
    ctx.fillText('Малинка', 256, 330)

    ctx.fillStyle = '#6B5865'
    ctx.font = '500 24px Manrope, sans-serif'
    ctx.fillText('35 карт · 5 глав', 256, 392)

    ctx.fillStyle = '#D81B60'
    ctx.font = '600 22px Manrope, sans-serif'
    ctx.fillText('от Александра Рудника', 256, 610)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  disposableTextures.push(tex)
  return tex
}

function makeMiniCardTexture(color: string, label: string, sub: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 360
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, 256, 360)
    ctx.strokeStyle = color
    ctx.lineWidth = 10
    ctx.strokeRect(12, 12, 232, 336)
    ctx.fillStyle = color
    ctx.font = '700 20px Manrope, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, 128, 130)
    ctx.fillStyle = '#1B1018'
    ctx.font = '700 24px Manrope, sans-serif'
    ctx.fillText(sub, 128, 200)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  disposableTextures.push(tex)
  return tex
}

function createSmallBerry(): THREE.Group {
  const g = new THREE.Group()
  const geo = new THREE.SphereGeometry(0.11, 14, 14)
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#D81B60',
    roughness: 0.22,
    clearcoat: 0.9,
  })
  disposableGeos.push(geo)
  disposableMats.push(mat)
  const pts: [number, number, number][] = [
    [0, 0, 0],
    [0.12, 0.04, 0.06],
    [-0.12, 0.04, 0.06],
    [0, 0.14, 0.05],
    [0.08, -0.1, 0.08],
    [-0.08, -0.1, 0.08],
    [0, 0.02, -0.1],
  ]
  pts.forEach(([x, y, z]) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(x, y, z)
    g.add(m)
  })
  return g
}

onMounted(() => {
  const el = containerRef.value
  if (!el) return

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(el.clientWidth || 420, el.clientHeight || 400)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)
  } catch {
    webglOk.value = false
    return
  }

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(35, (el.clientWidth || 420) / (el.clientHeight || 400), 0.1, 40)
  camera.position.set(0.3, 1.45, 7.2)
  camera.lookAt(0, 0.25, 0)

  const hemi = new THREE.HemisphereLight('#FFF7FA', '#F4C6D8', 1.4)
  const key = new THREE.DirectionalLight('#FFFFFF', 1.6)
  key.position.set(4, 6, 5)
  const rim = new THREE.PointLight('#EC4899', 14, 16)
  rim.position.set(-3.5, 2, 3)
  scene.add(hemi, key, rim)

  const root = new THREE.Group()
  scene.add(root)

  // Collector Box Base
  const baseGeo = new THREE.BoxGeometry(2.15, 0.72, 2.95)
  const baseMat = new THREE.MeshPhysicalMaterial({
    color: '#D81B60',
    roughness: 0.34,
    clearcoat: 0.5,
  })
  disposableGeos.push(baseGeo)
  disposableMats.push(baseMat)
  const boxBase = new THREE.Mesh(baseGeo, baseMat)
  boxBase.position.y = -0.35
  root.add(boxBase)

  // Inner cream tray
  const innerGeo = new THREE.BoxGeometry(1.96, 0.08, 2.76)
  const innerMat = new THREE.MeshStandardMaterial({ color: '#FFF5F8', roughness: 0.6 })
  disposableGeos.push(innerGeo)
  disposableMats.push(innerMat)
  const inner = new THREE.Mesh(innerGeo, innerMat)
  inner.position.y = 0.02
  root.add(inner)

  // Box Lid (rotates & lifts upward with scroll)
  const lidGeo = new THREE.BoxGeometry(2.22, 0.22, 3.02)
  const lidSideMat = new THREE.MeshPhysicalMaterial({ color: '#FBCFE8', roughness: 0.35, clearcoat: 0.4 })
  const lidTopMat = new THREE.MeshPhysicalMaterial({ map: makeLidTexture(), roughness: 0.28, clearcoat: 0.5 })
  disposableGeos.push(lidGeo)
  disposableMats.push(lidSideMat, lidTopMat)
  const lid = new THREE.Mesh(lidGeo, [
    lidSideMat,
    lidSideMat,
    lidTopMat,
    lidSideMat,
    lidSideMat,
    lidSideMat,
  ])
  lid.position.set(0, 0.14, 0)
  root.add(lid)

  // 3 emerging fanned cards inside box
  const cGeo = new THREE.BoxGeometry(1.56, 0.04, 2.18)
  disposableGeos.push(cGeo)
  const cardDefs = [
    { color: '#2563EB', label: 'ДЛЯ НЕГО', sub: 'Угадай выбор' },
    { color: '#D81B60', label: 'ДЛЯ НЕЁ', sub: 'Совет Саши' },
    { color: '#EA580C', label: 'ВМЕСТЕ', sub: 'Таймер паузы' },
  ]
  const cards = cardDefs.map((def) => {
    const topMat = new THREE.MeshPhysicalMaterial({
      map: makeMiniCardTexture(def.color, def.label, def.sub),
      roughness: 0.3,
      clearcoat: 0.35,
    })
    const sideMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF' })
    disposableMats.push(topMat, sideMat)
    const m = new THREE.Mesh(cGeo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat])
    m.position.set(0, -0.05, 0)
    root.add(m)
    return m
  })

  // 3 orbiting mini raspberries
  const berries = [createSmallBerry(), createSmallBerry(), createSmallBerry()]
  berries.forEach((b) => {
    b.position.set(0, 0, 0)
    b.scale.setScalar(0.01)
    root.add(b)
  })

  resizeObserver = new ResizeObserver(() => {
    if (!renderer || !camera || !el) return
    const w = Math.max(100, el.clientWidth)
    const h = Math.max(100, el.clientHeight)
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  })
  resizeObserver.observe(el)

  const clock = new THREE.Clock()
  function animate() {
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()
    currentProgress += (targetProgress - currentProgress) * 0.08
    const p = currentProgress

    root.rotation.y = -0.35 + p * 0.55 + Math.sin(t * 0.5) * 0.08

    // Lid lifts and glides gracefully backward & tilts open
    lid.position.y = 0.14 + p * 1.85
    lid.position.z = -p * 1.05
    lid.rotation.x = -p * 0.55

    // Cards fan upward out of the open box
    cards.forEach((c, idx) => {
      const offset = idx - 1
      c.position.y = -0.06 + p * (0.95 + idx * 0.16)
      c.position.x = p * offset * 0.92
      c.position.z = p * (idx === 1 ? 0.25 : -0.15)
      c.rotation.x = -p * 1.15
      c.rotation.z = -p * offset * 0.22
    })

    // Berries pop out and orbit softly
    berries.forEach((b, idx) => {
      const s = Math.max(0.01, p * (0.9 + idx * 0.12))
      b.scale.setScalar(s)
      const angle = t * 0.9 + idx * ((Math.PI * 2) / 3)
      b.position.x = Math.cos(angle) * (1.75 * p)
      b.position.z = Math.sin(angle) * (1.25 * p)
      b.position.y = 0.45 + p * 1.1 + Math.sin(t * 1.8 + idx) * 0.14
      b.rotation.y = t * 0.8 + idx
    })

    if (renderer && scene && camera) renderer.render(scene, camera)
  }
  animate()
})

onUnmounted(() => {
  window.cancelAnimationFrame(rafId)
  resizeObserver?.disconnect()
  disposableTextures.forEach((t) => t.dispose())
  disposableGeos.forEach((g) => g.dispose())
  disposableMats.forEach((m) => m.dispose())
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div ref="containerRef" class="relative h-[340px] w-full sm:h-[400px]">
    <div
      v-if="!webglOk"
      class="flex h-full items-center justify-center rounded-[28px] border border-blush-border bg-white p-8 shadow-berry-soft"
    >
      <p class="font-serif-italic text-2xl text-berry">Малинка · 35 карт</p>
    </div>
  </div>
</template>
