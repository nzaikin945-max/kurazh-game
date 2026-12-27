<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'

const containerRef = ref<HTMLElement | null>(null)
const webglOk = ref(true)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let pointerX = 0
let pointerY = 0
let smoothX = 0
let smoothY = 0
const disposableTextures: THREE.Texture[] = []
const disposableGeos: THREE.BufferGeometry[] = []
const disposableMats: THREE.Material[] = []

function makeCardTexture(
  bgTop: string,
  bgBottom: string,
  border: string,
  roleText: string,
  roleColor: string,
  title: string,
  subtitle: string,
  badge?: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 720
  const ctx = canvas.getContext('2d')
  if (ctx) {
    // Rounded card background
    const r = 46
    ctx.beginPath()
    ctx.moveTo(r, 0)
    ctx.lineTo(512 - r, 0)
    ctx.quadraticCurveTo(512, 0, 512, r)
    ctx.lineTo(512, 720 - r)
    ctx.quadraticCurveTo(512, 720, 512 - r, 720)
    ctx.lineTo(r, 720)
    ctx.quadraticCurveTo(0, 720, 0, 720 - r)
    ctx.lineTo(0, r)
    ctx.quadraticCurveTo(0, 0, r, 0)
    ctx.closePath()
    const grad = ctx.createLinearGradient(0, 0, 512, 720)
    grad.addColorStop(0, bgTop)
    grad.addColorStop(1, bgBottom)
    ctx.fillStyle = grad
    ctx.fill()

    // Inner subtle border
    ctx.lineWidth = 6
    ctx.strokeStyle = border
    ctx.stroke()

    // Top role label
    ctx.font = '700 22px Manrope, sans-serif'
    ctx.fillStyle = roleColor
    ctx.textAlign = 'center'
    ctx.fillText(roleText.toUpperCase(), 256, 76)

    // Decorative center raspberry / spark circle
    ctx.beginPath()
    ctx.arc(256, 265, 68, 0, Math.PI * 2)
    ctx.fillStyle = roleColor + '18'
    ctx.fill()
    ctx.lineWidth = 2.5
    ctx.strokeStyle = roleColor + '44'
    ctx.stroke()

    // Simple berry cluster icon
    const dots = [
      [256, 240],
      [238, 255],
      [274, 255],
      [256, 268],
      [232, 276],
      [280, 276],
      [246, 290],
      [266, 290],
      [256, 304],
    ]
    dots.forEach(([x, y]) => {
      ctx.beginPath()
      ctx.arc(x, y, 12.5, 0, Math.PI * 2)
      ctx.fillStyle = roleColor
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x - 3.5, y - 3.5, 3, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.fill()
    })

    // Leaf
    ctx.fillStyle = '#16A34A'
    ctx.beginPath()
    ctx.ellipse(244, 224, 14, 7, -0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(268, 224, 14, 7, 0.5, 0, Math.PI * 2)
    ctx.fill()

    // Title
    ctx.font = '800 40px Manrope, sans-serif'
    ctx.fillStyle = '#1B1018'
    ctx.fillText(title, 256, 420)

    // Subtitle wrapped cleanly
    ctx.font = '500 24px Manrope, sans-serif'
    ctx.fillStyle = '#6B5865'
    const words = subtitle.split(' ')
    let line = ''
    let y = 478
    for (const w of words) {
      const test = line ? `${line} ${w}` : w
      if (ctx.measureText(test).width > 390) {
        ctx.fillText(line, 256, y)
        line = w
        y += 34
      } else {
        line = test
      }
    }
    if (line) ctx.fillText(line, 256, y)

    // Bottom pill badge
    if (badge) {
      ctx.beginPath()
      const bx = 128
      const by = 602
      const bw = 256
      const bh = 52
      ctx.roundRect(bx, by, bw, bh, 26)
      ctx.fillStyle = roleColor + '16'
      ctx.fill()
      ctx.font = '600 21px Manrope, sans-serif'
      ctx.fillStyle = roleColor
      ctx.fillText(badge, 256, 636)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  disposableTextures.push(tex)
  return tex
}

function createRaspberryGroup(scale = 1): THREE.Group {
  const berry = new THREE.Group()

  const drupeGeo = new THREE.SphereGeometry(0.185, 18, 18)
  disposableGeos.push(drupeGeo)

  const drupeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E11D64'),
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.16,
    sheen: 0.6,
    sheenColor: new THREE.Color('#FF99BB'),
  })
  disposableMats.push(drupeMat)

  const darkDrupeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#BE1250'),
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    sheen: 0.5,
    sheenColor: new THREE.Color('#FFAEC9'),
  })
  disposableMats.push(darkDrupeMat)

  // Fibonacci conical berry cluster (5 rings)
  const rings = [
    { y: -0.44, r: 0.14, count: 4 },
    { y: -0.24, r: 0.28, count: 7 },
    { y: -0.02, r: 0.36, count: 9 },
    { y: 0.2, r: 0.37, count: 9 },
    { y: 0.4, r: 0.31, count: 8 },
    { y: 0.56, r: 0.19, count: 5 },
  ]
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i / ring.count) * Math.PI * 2 + ri * 0.45
      const mesh = new THREE.Mesh(drupeGeo, (i + ri) % 2 === 0 ? drupeMat : darkDrupeMat)
      mesh.position.set(Math.cos(angle) * ring.r, ring.y, Math.sin(angle) * ring.r)
      const s = 0.9 + ((i * 7 + ri * 3) % 5) * 0.045
      mesh.scale.setScalar(s)
      berry.add(mesh)
    }
  })

  // Glossy calyx leaves on top
  const leafShape = new THREE.Shape()
  leafShape.moveTo(0, 0)
  leafShape.quadraticCurveTo(0.16, 0.16, 0.06, 0.46)
  leafShape.quadraticCurveTo(0, 0.52, -0.06, 0.46)
  leafShape.quadraticCurveTo(-0.16, 0.16, 0, 0)
  const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  })
  disposableGeos.push(leafGeo)
  const leafMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#22C55E'),
    roughness: 0.38,
    clearcoat: 0.4,
  })
  disposableMats.push(leafMat)

  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat)
    const a = (i / 6) * Math.PI * 2
    leaf.position.set(0, 0.66, 0)
    leaf.rotation.order = 'YXZ'
    leaf.rotation.y = a
    leaf.rotation.x = 1.18 + (i % 2) * 0.1
    berry.add(leaf)
  }

  // Stem
  const stemGeo = new THREE.CylinderGeometry(0.03, 0.055, 0.28, 10)
  disposableGeos.push(stemGeo)
  const stemMat = new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.6 })
  disposableMats.push(stemMat)
  const stem = new THREE.Mesh(stemGeo, stemMat)
  stem.position.set(0, 0.78, 0)
  stem.rotation.z = 0.16
  berry.add(stem)

  berry.scale.setScalar(scale)
  return berry
}

function createCardMesh(frontTex: THREE.CanvasTexture, sideColor: string): THREE.Mesh {
  const geo = new THREE.BoxGeometry(1.72, 2.42, 0.055)
  disposableGeos.push(geo)
  const sideMat = new THREE.MeshStandardMaterial({ color: sideColor, roughness: 0.45 })
  const backMat = new THREE.MeshPhysicalMaterial({
    color: '#FFF2F6',
    roughness: 0.35,
    clearcoat: 0.3,
  })
  const frontMat = new THREE.MeshPhysicalMaterial({
    map: frontTex,
    roughness: 0.28,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
  })
  disposableMats.push(sideMat, backMat, frontMat)
  return new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, frontMat, backMat])
}

function onPointerMove(e: PointerEvent) {
  const el = containerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
  pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
}

onMounted(() => {
  const el = containerRef.value
  if (!el) return

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(el.clientWidth || 440, el.clientHeight || 440)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    el.appendChild(renderer.domElement)
  } catch {
    webglOk.value = false
    return
  }

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(34, (el.clientWidth || 440) / (el.clientHeight || 440), 0.1, 40)
  camera.position.set(0, 0.25, 7.6)

  // Warm studio 3-point lighting
  const hemi = new THREE.HemisphereLight('#FFF5F9', '#F9C4D6', 1.35)
  const key = new THREE.DirectionalLight('#FFFFFF', 1.55)
  key.position.set(4, 5, 6)
  const rim = new THREE.PointLight('#FF6B9C', 16, 18)
  rim.position.set(-4.2, 2.5, 3.5)
  const fill = new THREE.PointLight('#FDE68A', 8, 16)
  fill.position.set(3.5, -2.5, 4)
  scene.add(hemi, key, rim, fill)

  // Main stage group
  const stageGroup = new THREE.Group()
  scene.add(stageGroup)

  const heTex = makeCardTexture(
    '#F2F7FF',
    '#E2EEFF',
    '#BFDBFE',
    'Для него',
    '#2563EB',
    'Угадай выбор',
    'Шампанское или кофе? Море или горы?',
    '6 пар · выбор',
  )
  const sheTex = makeCardTexture(
    '#FFF0F5',
    '#FDE2EC',
    '#FBCFE8',
    'Для неё',
    '#D81B60',
    'Совет Саши',
    'Секретная подсказка и второе задание внутри',
    'Открыть задание',
  )
  const mainTex = makeCardTexture(
    '#FFFFFF',
    '#FFF2F7',
    '#F4C6D8',
    'Малинка · 18+',
    '#D81B60',
    'Пять глав',
    'От лёгких шуток до смелой искры вдвоём',
    'Начать вечер',
  )

  const leftCard = createCardMesh(heTex, '#BFDBFE')
  leftCard.position.set(-1.35, -0.05, -0.45)
  leftCard.rotation.set(0.08, 0.28, 0.22)

  const rightCard = createCardMesh(sheTex, '#FBCFE8')
  rightCard.position.set(1.32, -0.1, -0.35)
  rightCard.rotation.set(0.05, -0.26, -0.2)

  const centerCard = createCardMesh(mainTex, '#F4C6D8')
  centerCard.position.set(0, 0.12, 0.28)
  centerCard.rotation.set(-0.04, 0, -0.02)

  stageGroup.add(leftCard, rightCard, centerCard)

  // Hero sculpted glossy 3D Raspberry floating at top-right corner of deck
  const mainBerry = createRaspberryGroup(0.92)
  mainBerry.position.set(1.42, 1.32, 1.05)
  mainBerry.rotation.set(0.28, -0.35, -0.32)
  stageGroup.add(mainBerry)

  // Small companion berry floating bottom-left
  const miniBerry = createRaspberryGroup(0.54)
  miniBerry.position.set(-1.62, -1.12, 0.92)
  miniBerry.rotation.set(-0.22, 0.4, 0.36)
  stageGroup.add(miniBerry)

  // Soft glossy blush pearls orbiting around
  const pearlGeo = new THREE.SphereGeometry(0.11, 20, 20)
  disposableGeos.push(pearlGeo)
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: '#FBCFE8',
    roughness: 0.18,
    clearcoat: 1,
  })
  const goldPearlMat = new THREE.MeshPhysicalMaterial({
    color: '#FDE68A',
    roughness: 0.22,
    metalness: 0.25,
    clearcoat: 1,
  })
  disposableMats.push(pearlMat, goldPearlMat)

  const pearls: THREE.Mesh[] = []
  const pearlCoords: [number, number, number, number][] = [
    [-1.78, 1.15, 0.25, 1.25],
    [1.88, -0.85, 0.4, 1.0],
    [0.1, 1.78, -0.3, 0.8],
    [-0.4, -1.58, 0.65, 0.72],
  ]
  pearlCoords.forEach(([x, y, z, s], i) => {
    const p = new THREE.Mesh(pearlGeo, i % 2 === 0 ? pearlMat : goldPearlMat)
    p.position.set(x, y, z)
    p.scale.setScalar(s)
    pearls.push(p)
    stageGroup.add(p)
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

  window.addEventListener('pointermove', onPointerMove, { passive: true })

  const clock = new THREE.Clock()
  function animate() {
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    smoothX += (pointerX - smoothX) * 0.055
    smoothY += (pointerY - smoothY) * 0.055

    stageGroup.rotation.y = smoothX * 0.24 + Math.sin(t * 0.45) * 0.08
    stageGroup.rotation.x = smoothY * 0.14 + Math.cos(t * 0.35) * 0.04

    centerCard.position.y = 0.12 + Math.sin(t * 1.1) * 0.06
    leftCard.position.y = -0.05 + Math.sin(t * 1.05 + 1.1) * 0.08
    rightCard.position.y = -0.1 + Math.sin(t * 1.15 + 2.2) * 0.075

    mainBerry.position.y = 1.32 + Math.sin(t * 1.4) * 0.11
    mainBerry.rotation.y = -0.35 + Math.sin(t * 0.6) * 0.25

    miniBerry.position.y = -1.12 + Math.sin(t * 1.55 + 1.8) * 0.09
    miniBerry.rotation.y = 0.4 + Math.cos(t * 0.55) * 0.25

    pearls.forEach((p, idx) => {
      p.position.y += Math.sin(t * 1.6 + idx * 1.5) * 0.0018
    })

    if (renderer && scene && camera) {
      renderer.render(scene, camera)
    }
  }
  animate()
})

onUnmounted(() => {
  window.cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', onPointerMove)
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
  <div ref="containerRef" class="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]">
    <!-- Graceful non-WebGL fallback -->
    <div
      v-if="!webglOk"
      class="flex h-full items-center justify-center rounded-[32px] border border-blush-border bg-white p-8 shadow-berry"
    >
      <div class="text-center">
        <p class="font-serif-italic text-3xl text-berry">Малинка</p>
        <p class="mt-2 text-sm text-plum-secondary">Пять глав для живого свидания</p>
      </div>
    </div>
  </div>
</template>
