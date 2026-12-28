<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const base = import.meta.env.BASE_URL
const sliderRaw = ref(1)
const smoothLevel = ref(1)
let smoothTween: gsap.core.Tween | null = null
let rawTween: gsap.core.Tween | null = null

const stageCards = STAGES.map((stage) => ({
  stage,
  card: getCardById(stage.sampleCardId),
}))

const activeStageIndex = computed(() => Math.min(5, Math.max(1, Math.round(smoothLevel.value))))
const activeStage = computed(() => STAGES[activeStageIndex.value - 1] ?? STAGES[0])

function parseHex(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function lerpHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = parseHex(a)
  const [r2, g2, b2] = parseHex(b)
  return `rgb(${Math.round(r1 + (r2 - r1) * t)}, ${Math.round(g1 + (g2 - g1) * t)}, ${Math.round(b1 + (b2 - b1) * t)})`
}

function onSliderInput(e: Event) {
  const value = Number((e.target as HTMLInputElement).value)
  rawTween?.kill()
  sliderRaw.value = value
  smoothTween?.kill()
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reduced) {
    smoothLevel.value = value
    return
  }
  smoothTween = gsap.to(smoothLevel, {
    value,
    duration: 0.16,
    ease: 'power2.out',
    overwrite: true,
  })
}

function selectStage(id: number) {
  rawTween?.kill()
  smoothTween?.kill()
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reduced) {
    sliderRaw.value = id
    smoothLevel.value = id
    return
  }
  rawTween = gsap.to(sliderRaw, { value: id, duration: 0.48, ease: 'power3.out', overwrite: true })
  smoothTween = gsap.to(smoothLevel, { value: id, duration: 0.48, ease: 'power3.out', overwrite: true })
}

const sectionStyle = computed(() => {
  const pos = Math.min(4, Math.max(0, smoothLevel.value - 1))
  const i = Math.min(3, Math.floor(pos))
  const t = pos - i
  return {
    background: `linear-gradient(135deg, ${lerpHex(STAGES[i].bgFrom, STAGES[i + 1].bgFrom, t)} 0%, ${lerpHex(STAGES[i].bgTo, STAGES[i + 1].bgTo, t)} 100%)`,
  }
})

const sliderTrackBg = computed(() => {
  const pct = (((smoothLevel.value - 1) / 4) * 100).toFixed(2)
  return `linear-gradient(90deg, #15803D 0%, #15803D ${pct}%, #D8EAE0 ${pct}%)`
})

onUnmounted(() => {
  smoothTween?.kill()
  rawTween?.kill()
})
</script>

<template>
  <section id="stages" class="relative overflow-hidden border-y border-sims-line py-16 sm:py-24" :style="sectionStyle">
    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Left Slider + Locked-Height Stage Heading -->
        <div class="lg:col-span-6">
          <div class="flex items-center justify-between gap-4">
            <div class="grid min-w-0 flex-1">
              <div
                v-for="item in stageCards"
                :key="item.stage.id"
                class="col-start-1 row-start-1"
                :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
                :aria-hidden="activeStage.id !== item.stage.id"
              >
                <p class="font-mono text-xs font-semibold text-sims-green-ink">
                  Стадия {{ item.stage.code }} / 05
                </p>
                <h2 class="mt-2 text-2xl font-bold leading-tight text-sims-ink sm:text-3xl lg:text-[40px]">
                  {{ item.stage.title }}
                </h2>
                <p class="mt-2 max-w-md text-sm leading-relaxed text-sims-muted sm:text-base">
                  {{ item.stage.subtitle }}
                </p>
              </div>
            </div>

            <!-- Mobile / Tablet 3D Stage Sculpture Tile -->
            <div class="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border border-sims-line bg-sims-white p-2 shadow-sims sm:h-28 sm:w-28 lg:hidden">
              <img
                v-for="s in STAGES"
                :key="s.id"
                :src="`${base}renders/mood-${s.id}.webp`"
                :alt="s.title"
                decoding="async"
                class="col-start-1 row-start-1 h-full w-full object-contain transition-[opacity,transform] duration-150 ease-out"
                :class="activeStage.id === s.id ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'"
              />
            </div>
          </div>

          <!-- Smooth Continuous Slider ("крутилка") -->
          <div class="mt-7 w-full">
            <input
              :value="sliderRaw"
              type="range"
              min="1"
              max="5"
              step="0.01"
              class="stage-slider w-full"
              :style="{ background: sliderTrackBg }"
              aria-label="Выбор стадии вечера"
              :aria-valuetext="`Стадия ${activeStage.code}: ${activeStage.title}`"
              @input="onSliderInput"
            />
            <div class="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
              <button
                v-for="s in STAGES"
                :key="s.id"
                type="button"
                class="flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-1 py-1.5 text-center transition-colors duration-150"
                :class="
                  activeStageIndex === s.id
                    ? 'border-sims-green bg-sims-green text-sims-white'
                    : 'border-sims-line bg-sims-white text-sims-ink hover:border-sims-green/50'
                "
                @click="selectStage(s.id)"
              >
                <span
                  class="font-mono text-[10px] font-semibold"
                  :class="activeStageIndex === s.id ? 'text-white/90' : 'text-sims-green-ink'"
                >
                  {{ s.code }}
                </span>
                <span class="mt-0.5 w-full truncate text-[10px] font-semibold sm:text-[11px]">
                  {{ s.title }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Desktop 3D Sculpture + Height-Locked Sample Card -->
        <div class="flex flex-col items-center justify-center gap-5 lg:col-span-6 lg:flex-row lg:items-center lg:justify-end lg:gap-6">
          <div class="hidden shrink-0 place-items-center lg:grid lg:h-56 lg:w-56">
            <img
              v-for="s in STAGES"
              :key="s.id"
              :src="`${base}renders/mood-${s.id}.webp`"
              :alt="s.title"
              decoding="async"
              class="col-start-1 row-start-1 h-full w-full object-contain transition-[opacity,transform] duration-150 ease-out"
              :class="activeStage.id === s.id ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'"
            />
          </div>

          <div class="grid w-full max-w-[380px] rounded-[24px] border border-sims-line bg-sims-white p-6 shadow-sims">
            <div
              v-for="item in stageCards"
              :key="item.stage.id"
              class="col-start-1 row-start-1 flex flex-col"
              :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
              :aria-hidden="activeStage.id !== item.stage.id"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-sims-soft px-3 py-1 text-xs font-semibold text-sims-green-ink">
                  <PlumbobDiamond :stage="item.stage.id" size="sm" />
                  <span>{{ ROLE_SHORT_LABELS[item.card.role] }}</span>
                </span>
                <span class="font-mono text-xs text-sims-dim">
                  +{{ item.card.contactGain }}
                </span>
              </div>

              <h3 class="mt-4 text-xl font-bold text-sims-ink">
                {{ item.card.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-sims-muted">
                {{ item.card.prompt }}
              </p>

              <div class="mt-auto pt-5">
                <p class="rounded-xl bg-sims-mint px-3.5 py-2.5 text-xs text-sims-muted">
                  {{ item.stage.isFree ? 'Открыто бесплатно' : 'В полной колоде' }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
