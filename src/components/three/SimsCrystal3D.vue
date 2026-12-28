<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { StageId } from '@/types/game'
import { loadSimsCrystalGltf } from './gltfCache'

const props = withDefaults(
  defineProps<{
    pulseKey?: number
    stage?: StageId
    sympathy?: number
  }>(),
  {
    pulseKey: 0,
    stage: 1,
    sympathy: 18,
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
let sparkGroup: THREE.Group | null = null
let sparkGeom: THREE.OctahedronGeometry | null = null
let sparkMat: THREE.MeshPhysicalMaterial | null = null
let crownRingMesh: THREE.Mesh<THREE.TorusGeometry, THREE.MeshPhysicalMaterial> | null = null
const proceduralGeometries: THREE.BufferGeometry[] = []
const recoloredTextures: THREE.CanvasTexture[] = []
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

function createLaconicPlumbobGeometry(radius: number, halfHeight: number, sides = 6): THREE.BufferGeometry {
  const positions: number[] = []
  const top: [number, number, number] = [0, halfHeight, 0]
  const bottom: [number, number, number] = [0, -halfHeight, 0]

  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2
    const a1 = ((i + 1) / sides) * Math.PI * 2
    const p0: [number, number, number] = [Math.cos(a0) * radius, 0, Math.sin(a0) * radius]
    const p1: [number, number, number] = [Math.cos(a1) * radius, 0, Math.sin(a1) * radius]

    // Upper facet (outward winding)
    positions.push(...top, ...p1, ...p0)
    // Lower facet (outward winding)
    positions.push(...bottom, ...p0, ...p1)
  }

  const geom = new THREE.BufferGeometry()
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geom.computeVertexNormals()
  proceduralGeometries.push(geom)
  return geom
}

function makeContactShadow(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 118)
    g.addColorStop(0, 'rgba(179, 22, 79, 0.26)')
    g.addColorStop(0.55, 'rgba(179, 22, 79, 0.08)')
    g.addColorStop(1, 'rgba(22, 10, 20, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function recolorTextureToRuby(srcTex: THREE.Texture, maxAniso: number): THREE.CanvasTexture | null {
  const img = srcTex.image as HTMLImageElement | HTMLCanvasElement | ImageBitmap | undefined
  if (!img || !('width' in img) || !img.width || !img.height) return null
  try {
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const ctx = c.getContext('2d')
    if (!ctx) return null
    ctx.drawImage(img as CanvasImageSource, 0, 0)
    const imageData = ctx.getImageData(0, 0, c.width, c.height)
    const d = imageData.data
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255
      const g = d[i + 1] / 255
      const b = d[i + 2] / 255
      const maxc = Math.max(r, g, b)
      const minc = Math.min(r, g, b)
      const delta = maxc - minc
      if (delta < 0.04) continue
      const s = delta / maxc
      if (s < 0.12) continue
      let h = 0
      if (maxc === r) h = ((g - b) / delta) % 6
      else if (maxc === g) h = (b - r) / delta + 2
      else h = (r - g) / delta + 4
      h = (h * 60 + 360) % 360
      // Only shift emerald green hues into raspberry-ruby
      if (h < 78 || h > 188) continue
      const nh = (h + 196) % 360
      const ns = Math.min(0.95, s * 1.02)
      const v = maxc
      const cc = v * ns
      const hp = nh / 60
      const x = cc * (1 - Math.abs((hp % 2) - 1))
      const m = v - cc
      let rr = 0
      let gg = 0
      let bb = 0
      if (hp < 1) { rr = cc; gg = x }
      else if (hp < 2) { rr = x; gg = cc }
      else if (hp < 3) { gg = cc; bb = x }
      else if (hp < 4) { gg = x; bb = cc }
      else if (hp < 5) { rr = x; bb = cc }
      else { rr = cc; bb = x }
      d[i] = Math.round((rr + m) * 255)
      d[i + 1] = Math.round((gg + m) * 255)
      d[i + 2] = Math.round((bb + m) * 255)
    }
    ctx.putImageData(imageData, 0, 0)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.flipY = srcTex.flipY
    tex.anisotropy = maxAniso
    tex.needsUpdate = true
    recoloredTextures.push(tex)
    return tex
  } catch {
    return null
  }
}

watch(
  () => props.pulseKey,
  () => {
    if (!prefersReduced) spinBoost = 0.22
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

function lerpScalar(cur: number, target: number, alpha: number): number {
  return cur + (target - cur) * alpha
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
    renderer.toneMappingExposure = 0.94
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

  const hemi = new THREE.HemisphereLight('#FFF5F8', '#3B0720', 0.55)
  const key = new THREE.DirectionalLight('#FFFFFF', 2.3)
  key.position.set(4.5, 5.5, 5.5)
  const rim = new THREE.DirectionalLight('#FB7185', 1.65)
  rim.position.set(-4.5, 2.5, -3.0)
  const kicker = new THREE.PointLight('#FDE68A', 6, 16)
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

  let crystalBodyMesh: THREE.Mesh | null = null
  let crystalCoreMat: THREE.MeshStandardMaterial | null = null
  let ringInner: THREE.Object3D | null = null
  let ringOuter: THREE.Object3D | null = null
  let plus1: THREE.Object3D | null = null
  let plus2: THREE.Object3D | null = null
  let cardLeft: THREE.Object3D | null = null
  let cardRight: THREE.Object3D | null = null
  const shards: THREE.Object3D[] = []

  const baseScales = new Map<THREE.Object3D, THREE.Vector3>()
  const saveScale = (obj: THREE.Object3D | null) => {
    if (obj) baseScales.set(obj, obj.scale.clone())
  }

  // Stage 4: ring of 12 ruby-rose diamond micro-sparks
  sparkGroup = new THREE.Group()
  sparkGeom = new THREE.OctahedronGeometry(0.085, 0)
  sparkGeom.scale(0.85, 1.75, 0.85)
  sparkMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FB7185'),
    emissive: new THREE.Color('#B3164F'),
    emissiveIntensity: 0.72,
    metalness: 0.25,
    roughness: 0.08,
    clearcoat: 1.0,
    flatShading: true,
  })
  const sparkCount = 12
  for (let i = 0; i < sparkCount; i++) {
    const angle = (i / sparkCount) * Math.PI * 2
    const m = new THREE.Mesh(sparkGeom, sparkMat)
    const r = 1.92
    m.position.set(Math.cos(angle) * r, Math.sin(angle * 2) * 0.28, Math.sin(angle) * r)
    m.rotation.set(angle * 0.4, angle, angle * 0.3)
    sparkGroup.add(m)
  }
  sparkGroup.scale.setScalar(0.0001)
  root.add(sparkGroup)

  // Stage 5: champagne-gold halo crown around equator
  const crownGeom = new THREE.TorusGeometry(2.08, 0.03, 18, 96)
  const crownMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#E2BE78'),
    metalness: 0.92,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    emissive: new THREE.Color('#8F0F3E'),
    emissiveIntensity: 0.14,
    envMapIntensity: 1.45,
  })
  crownRingMesh = new THREE.Mesh(crownGeom, crownMat)
  crownRingMesh.rotation.set(Math.PI * 0.46, 0.18, 0)
  crownRingMesh.scale.setScalar(0.0001)
  root.add(crownRingMesh)

  try {
    const gltf = await loadSimsCrystalGltf()
    if (disposed) return

    clonedRoot = gltf.scene.clone(true)
    root.add(clonedRoot)

    const maxAniso = renderer ? renderer.capabilities.getMaxAnisotropy() : 4

    const body = clonedRoot.getObjectByName('CrystalBody')
    if (body && body instanceof THREE.Mesh) {
      crystalBodyMesh = body
      body.geometry.dispose()
      body.geometry = createLaconicPlumbobGeometry(0.84, 1.32, 6)
      body.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#9E0E42'),
        roughness: 0.06,
        metalness: 0.24,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.45,
        emissive: new THREE.Color('#42051C'),
        emissiveIntensity: 0.14,
        flatShading: true,
      })
    }

    const metalRingMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D4C6CE'),
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.35,
    })

    const jewelAccentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#B3164F'),
      metalness: 0.22,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.3,
      emissive: new THREE.Color('#590827'),
      emissiveIntensity: 0.18,
      flatShading: true,
    })

    clonedRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return
      const n = obj.name
      if (n === 'CrystalCore') {
        obj.geometry.dispose()
        obj.geometry = createLaconicPlumbobGeometry(0.46, 0.74, 6)
        crystalCoreMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#E11D60'),
          emissive: new THREE.Color('#7A0D35'),
          emissiveIntensity: 0.36,
          roughness: 0.16,
          metalness: 0.1,
          flatShading: true,
        })
        obj.material = crystalCoreMat
      } else if (n.startsWith('RingInner') || n.startsWith('RingOuter') || n.includes('Node')) {
        obj.material = metalRingMat
      } else if (n.startsWith('PlusToken') || n.toLowerCase().includes('shard')) {
        obj.material = jewelAccentMat
        if (n.toLowerCase().includes('shard')) {
          shards.push(obj)
          saveScale(obj)
        }
      } else if (n.startsWith('Card_') && obj.material instanceof THREE.MeshStandardMaterial && obj.material.map) {
        const clonedMat = obj.material.clone()
        const recolored = recolorTextureToRuby(obj.material.map, maxAniso)
        if (recolored) {
          clonedMat.map = recolored
        } else if (clonedMat.map) {
          clonedMat.map.anisotropy = maxAniso
          clonedMat.map.needsUpdate = true
        }
        obj.material = clonedMat
      }
    })

    ringInner = clonedRoot.getObjectByName('RingInner') ?? null
    ringOuter = clonedRoot.getObjectByName('RingOuter') ?? null
    plus1 = clonedRoot.getObjectByName('PlusToken_1') ?? null
    plus2 = clonedRoot.getObjectByName('PlusToken_2') ?? null
    cardLeft = clonedRoot.getObjectByName('Card_Left') ?? null
    cardRight = clonedRoot.getObjectByName('Card_Right') ?? null

    saveScale(crystalBodyMesh)
    saveScale(ringOuter)
    saveScale(plus1)
    saveScale(plus2)
    saveScale(cardLeft)
    saveScale(cardRight)

    const setFactorImmediate = (obj: THREE.Object3D | null, factor: number) => {
      if (!obj) return
      const b = baseScales.get(obj)
      if (!b) return
      obj.scale.set(b.x * factor, b.y * factor, b.z * factor)
    }
    const s0 = props.stage
    setFactorImmediate(ringOuter, s0 >= 2 ? 1 : 0.0001)
    setFactorImmediate(plus1, s0 >= 3 ? 1 : 0.0001)
    setFactorImmediate(plus2, s0 >= 3 ? 1 : 0.0001)
    shards.forEach((sh) => setFactorImmediate(sh, s0 >= 3 ? 1 : 0.0001))
    setFactorImmediate(cardLeft, s0 >= 4 ? 1 : 0.0001)
    setFactorImmediate(cardRight, s0 >= 4 ? 1 : 0.0001)
    if (sparkGroup) sparkGroup.scale.setScalar(s0 >= 4 ? 1 : 0.0001)
    if (crownRingMesh) crownRingMesh.scale.setScalar(s0 >= 5 ? 1 : 0.0001)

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

  let curCrystalMul = 0.88
  let curRingOuter = props.stage >= 2 ? 1 : 0
  let curPlus = props.stage >= 3 ? 1 : 0
  let curCards = props.stage >= 4 ? 1 : 0
  let curSparks = props.stage >= 4 ? 1 : 0
  let curCrown = props.stage >= 5 ? 1 : 0

  const applyScaleMul = (obj: THREE.Object3D | null, mul: number) => {
    if (!obj) return
    const b = baseScales.get(obj)
    if (!b) return
    const safe = Math.max(0.0001, mul)
    obj.scale.set(b.x * safe, b.y * safe, b.z * safe)
    obj.visible = mul > 0.015
  }

  const clock = new THREE.Clock()
  function animate() {
    if (disposed) return
    rafId = window.requestAnimationFrame(animate)
    const t = clock.getElapsedTime()
    const st = props.stage

    const tCrystal = [0.88, 0.95, 1.0, 1.04, 1.08][st - 1] ?? 0.88
    const tRingOuter = st >= 2 ? 1 : 0
    const tPlus = st >= 3 ? 1 : 0
    const tCards = st >= 4 ? 1 : 0
    const tSparks = st >= 4 ? 1 : 0
    const tCrown = st >= 5 ? 1 : 0
    const tRim = st >= 3 ? (st >= 5 ? 2.4 : 2.0) : 1.65
    const tCoreEm = st >= 5 ? 0.95 : st >= 2 ? 0.62 : 0.48

    const alpha = prefersReduced ? 1 : 0.09
    curCrystalMul = lerpScalar(curCrystalMul, tCrystal, alpha)
    curRingOuter = lerpScalar(curRingOuter, tRingOuter, alpha)
    curPlus = lerpScalar(curPlus, tPlus, alpha)
    curCards = lerpScalar(curCards, tCards, alpha)
    curSparks = lerpScalar(curSparks, tSparks, alpha)
    curCrown = lerpScalar(curCrown, tCrown, alpha)

    applyScaleMul(crystalBodyMesh, curCrystalMul)
    applyScaleMul(ringOuter, curRingOuter)
    applyScaleMul(plus1, curPlus)
    applyScaleMul(plus2, curPlus)
    shards.forEach((sh) => applyScaleMul(sh, curPlus))
    applyScaleMul(cardLeft, curCards)
    applyScaleMul(cardRight, curCards)

    if (sparkGroup) {
      const s = Math.max(0.0001, curSparks)
      sparkGroup.scale.setScalar(s)
      sparkGroup.visible = curSparks > 0.015
    }
    if (crownRingMesh) {
      const s = Math.max(0.0001, curCrown)
      crownRingMesh.scale.setScalar(s)
      crownRingMesh.visible = curCrown > 0.015
    }

    rim.intensity = lerpScalar(rim.intensity, tRim, alpha)
    if (crystalCoreMat) {
      crystalCoreMat.emissiveIntensity = lerpScalar(crystalCoreMat.emissiveIntensity, tCoreEm, alpha)
    }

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
      if (sparkGroup) {
        sparkGroup.rotation.y = -t * 0.42
        sparkGroup.rotation.x = Math.sin(t * 0.6) * 0.12
      }
      if (crownRingMesh) {
        crownRingMesh.rotation.z = t * 0.28
        crownRingMesh.rotation.x = Math.PI * 0.46 + Math.sin(t * 0.9) * 0.06
      }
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
  sparkGeom?.dispose()
  sparkMat?.dispose()
  crownRingMesh?.geometry.dispose()
  crownRingMesh?.material.dispose()
  proceduralGeometries.forEach((g) => g.dispose())
  proceduralGeometries.length = 0
  recoloredTextures.forEach((t) => t.dispose())
  recoloredTextures.length = 0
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
    class="relative z-[2] h-[260px] w-full overflow-hidden touch-none select-none sm:h-[310px]"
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
