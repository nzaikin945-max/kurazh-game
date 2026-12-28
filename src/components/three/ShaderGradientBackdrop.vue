<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'
import type { StageId } from '@/types/game'

const props = withDefaults(
  defineProps<{
    stage?: StageId
  }>(),
  {
    stage: 1,
  },
)

const hostRef = ref<HTMLElement | null>(null)
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.OrthographicCamera | null = null
let material: THREE.ShaderMaterial | null = null
let geometry: THREE.PlaneGeometry | null = null
let rafId = 0
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null
let isVisible = true
let disposed = false
let prefersReduced = false
let curIntensity = 0.25
let startTime = 0

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStage;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = uTime * 0.16;
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.8, -t * 0.5)),
      fbm(p * 1.45 + vec2(-t * 0.4, t * 0.7) + 3.2)
    );
    float f = fbm(p * 1.7 + q * 1.85 + vec2(t * 0.25, -t * 0.35));

    vec3 deepPlum   = vec3(0.086, 0.039, 0.078); // #160A14
    vec3 velvetWine = vec3(0.239, 0.051, 0.153); // #3D0D27
    vec3 raspberry  = vec3(0.561, 0.059, 0.243); // #8F0F3E
    vec3 rubyGlow   = vec3(0.851, 0.220, 0.416); // #D9386A
    vec3 roseGold   = vec3(0.949, 0.655, 0.745); // #F2A7BE

    vec3 col = mix(deepPlum, velvetWine, smoothstep(0.18, 0.72, f));
    col = mix(col, raspberry, smoothstep(0.36, 0.86, q.x * 0.6 + f * 0.55) * (0.65 + uStage * 0.32));

    float halo = exp(-length(p - vec2(0.04, 0.06)) * (2.1 - uStage * 0.35));
    col += rubyGlow * halo * (0.28 + 0.18 * uStage);
    col += roseGold * pow(max(0.0, f * halo), 2.2) * (0.14 + 0.22 * uStage);

    // Subtle film grain matching ShaderGradient aesthetic
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 60.0) - 0.5) * 0.032;
    col = clamp(col + grain, 0.0, 1.0);

    // Soft edge vignette for depth
    float vig = smoothstep(1.15, 0.32, length(p));
    col *= mix(0.66, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`

function renderFrame(elapsed: number) {
  if (!renderer || !scene || !camera || !material) return
  const target = (props.stage - 1) / 4
  curIntensity = prefersReduced ? target : curIntensity + (target - curIntensity) * 0.05
  material.uniforms.uTime.value = elapsed
  material.uniforms.uStage.value = curIntensity
  renderer.render(scene, camera)
}

function tick(now: number) {
  if (disposed || prefersReduced || !isVisible) {
    rafId = 0
    return
  }
  rafId = window.requestAnimationFrame(tick)
  renderFrame((now - startTime) * 0.001)
}

watch(
  () => props.stage,
  () => {
    if (prefersReduced && renderer) {
      renderFrame(2.4)
    }
  },
)

onMounted(() => {
  const el = hostRef.value
  if (!el) return
  prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const w = Math.max(120, Math.round(el.clientWidth || 400))
  const h = Math.max(120, Math.round(el.clientHeight || 320))

  try {
    renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(w, h, false)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.appendChild(renderer.domElement)
  } catch {
    return
  }

  scene = new THREE.Scene()
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  geometry = new THREE.PlaneGeometry(2, 2)
  curIntensity = (props.stage - 1) / 4
  material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 2.4 },
      uStage: { value: curIntensity },
      uResolution: { value: new THREE.Vector2(w, h) },
    },
    depthWrite: false,
    depthTest: false,
  })
  const quad = new THREE.Mesh(geometry, material)
  scene.add(quad)

  startTime = performance.now()
  renderFrame(2.4)

  resizeObserver = new ResizeObserver(() => {
    if (!renderer || !material || !el || disposed) return
    const nw = Math.max(120, Math.round(el.clientWidth))
    const nh = Math.max(120, Math.round(el.clientHeight))
    renderer.setSize(nw, nh, false)
    material.uniforms.uResolution.value.set(nw, nh)
    if (prefersReduced || !isVisible) renderFrame(2.4)
  })
  resizeObserver.observe(el)

  if ('IntersectionObserver' in window) {
    intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true
      if (isVisible && !prefersReduced && !rafId && !disposed) {
        rafId = window.requestAnimationFrame(tick)
      }
    })
    intersectionObserver.observe(el)
  }

  if (!prefersReduced) {
    rafId = window.requestAnimationFrame(tick)
  }
})

onUnmounted(() => {
  disposed = true
  if (rafId) window.cancelAnimationFrame(rafId)
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  geometry?.dispose()
  material?.dispose()
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div ref="hostRef" class="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true"></div>
</template>
