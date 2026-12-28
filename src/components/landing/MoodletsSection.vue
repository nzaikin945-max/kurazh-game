<script setup lang="ts">
import { computed, onUnmounted, reactive, ref, watch } from 'vue'
import gsap from 'gsap'
import { ArrowRight, RefreshCw } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { getCardsByStage } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const base = import.meta.env.BASE_URL
const appUrl = `${base}app/`
const sliderRaw = ref(1)
const smoothLevel = ref(1)
const watermarkRef = ref<HTMLElement | null>(null)
const cardIdxByStage = reactive<Record<number, number>>({
  1: 0,
  2: 1,
  3: 2,
  4: 2,
  5: 4,
})

let smoothTween: gsap.core.Tween | null = null
let rawTween: gsap.core.Tween | null = null

const stageDecks = STAGES.map((stage) => ({
  stage,
  cards: getCardsByStage(stage.id),
}))

const activeStageIndex = computed(() => Math.min(5, Math.max(1, Math.round(smoothLevel.value))))
const activeStage = computed(() => STAGES[activeStageIndex.value - 1] ?? STAGES[0])

function getActiveCard(stageId: number) {
  const deck = stageDecks[stageId - 1]?.cards ?? []
  const idx = cardIdxByStage[stageId] ?? 0
  return deck[idx % Math.max(1, deck.length)] ?? deck[0]
}

function nextStageCard(stageId: number) {
  const deck = stageDecks[stageId - 1]?.cards ?? []
  if (deck.length <= 1) return
  cardIdxByStage[stageId] = ((cardIdxByStage[stageId] ?? 0) + 1) % deck.length
}

watch(activeStageIndex, () => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reduced || !watermarkRef.value) return
  gsap.fromTo(
    watermarkRef.value,
    { opacity: 0.04, y: 12, scale: 0.96 },
    { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power2.out', overwrite: true },
  )
})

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
    backgroundColor: lerpHex(STAGES[i].bgFrom, STAGES[i + 1].bgFrom, t),
  }
})

const sliderTrackBg = computed(() => {
  const pct = (((smoothLevel.value - 1) / 4) * 100).toFixed(2)
  return `linear-gradient(90deg, #15803D 0%, #15803D ${pct}%, #D9E6DF ${pct}%)`
})

onUnmounted(() => {
  smoothTween?.kill()
  rawTween?.kill()
})
</script>

<template>
  <section id="stages" class="relative overflow-hidden border-y border-sims-line py-16 sm:py-24" :style="sectionStyle">
    <!-- Giant editorial background numeral -->
    <span
      ref="watermarkRef"
      class="pointer-events-none absolute -bottom-10 right-4 select-none font-serif-italic text-[170px] font-semibold leading-none text-sims-green/[0.08] sm:-bottom-12 sm:right-8 sm:text-[240px] lg:text-[310px]"
      aria-hidden="true"
    >
      {{ activeStage.code }}
    </span>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Left Slider + Locked-Height Stage Heading -->
        <div class="min-w-0 lg:col-span-6">
          <div class="flex items-center justify-between gap-4">
            <div class="grid min-w-0 flex-1">
              <div
                v-for="item in stageDecks"
                :key="item.stage.id"
                class="col-start-1 row-start-1"
                :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
                :aria-hidden="activeStage.id !== item.stage.id"
              >
                <div class="inline-flex items-center gap-2 rounded-[10px] border border-sims-line bg-sims-white px-3 py-1.5">
                  <PlumbobDiamond :stage="item.stage.id" size="sm" />
                  <span class="font-mono text-xs font-medium text-sims-green-ink">
                    {{ item.stage.code }} / 05 · {{ item.stage.moodLabel }}
                  </span>
                </div>
                <h2 class="mt-3 text-3xl font-semibold leading-tight tracking-tight text-sims-ink sm:text-[40px] lg:text-[44px]">
                  {{ item.stage.title }}
                </h2>
                <p class="mt-3 max-w-md text-sm leading-relaxed text-sims-muted sm:text-base">
                  {{ item.stage.subtitle }}
                </p>
              </div>
            </div>

            <!-- Mobile / Tablet 3D Stage Pedestal -->
            <div class="grid h-24 w-24 shrink-0 place-items-center rounded-full border border-sims-line bg-sims-white p-3 shadow-sims sm:h-28 sm:w-28 lg:hidden">
              <img
                v-for="s in STAGES"
                :key="s.id"
                :src="`${base}renders/mood-${s.id}.webp?v=2`"
                :alt="s.title"
                decoding="async"
                class="col-start-1 row-start-1 h-full w-full object-contain transition-[opacity,transform] duration-200 ease-out"
                :class="activeStage.id === s.id ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'"
              />
            </div>
          </div>

          <!-- Smooth Continuous Slider -->
          <div class="mt-8 w-full">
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
                class="flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[12px] border px-1 py-1.5 text-center transition-[background-color,border-color,color] duration-150"
                :class="
                  activeStageIndex === s.id
                    ? 'border-sims-green bg-sims-green text-white'
                    : 'border-sims-line bg-sims-white text-sims-ink hover:border-sims-green-hover/50 hover:bg-sims-mint'
                "
                @click="selectStage(s.id)"
              >
                <span
                  class="font-mono text-[11px] font-medium"
                  :class="activeStageIndex === s.id ? 'text-white' : 'text-sims-green-ink'"
                >
                  {{ s.code }}
                </span>
                <span
                  class="mt-0.5 w-full truncate text-[11px] sm:text-xs"
                  :class="activeStageIndex === s.id ? 'font-semibold text-white' : 'font-medium text-sims-ink'"
                >
                  {{ s.title }}
                </span>
              </button>
            </div>
          </div>

          <div class="mt-6 hidden items-center gap-4 lg:flex">
            <a
              :href="appUrl"
              class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-sims-green-ink transition-colors duration-150 hover:text-sims-ink"
            >
              <span>Попробовать первую стадию в игре</span>
              <ArrowRight class="h-4 w-4 shrink-0" :stroke-width="1.75" aria-hidden="true" />
            </a>
          </div>
        </div>

        <!-- Right Gallery Pedestal + Tactile Stacked Deck Card -->
        <div class="flex flex-col items-center justify-center gap-6 lg:col-span-6 lg:flex-row lg:items-center lg:justify-end lg:gap-5">
          <!-- Desktop 3D Sculpture Pedestal -->
          <div class="relative hidden shrink-0 place-items-center lg:grid lg:h-56 lg:w-56">
            <div class="absolute inset-2 rounded-full border border-sims-line bg-sims-white shadow-sims"></div>
            <img
              v-for="s in STAGES"
              :key="s.id"
              :src="`${base}renders/mood-${s.id}.webp?v=2`"
              :alt="s.title"
              decoding="async"
              class="relative z-10 col-start-1 row-start-1 h-[84%] w-[84%] object-contain drop-shadow-[0_12px_20px_rgba(15,31,23,0.12)] transition-[opacity,transform] duration-200 ease-out"
              :class="activeStage.id === s.id ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'"
            />
          </div>

          <!-- Tactile Stacked-Deck Sample Card (0px height jump across all 5 stages) -->
          <div class="relative w-full max-w-[380px] py-2">
            <!-- Decorative stacked cards peeking behind -->
            <div
              class="pointer-events-none absolute inset-x-3 bottom-0 top-4 -rotate-3 rounded-[16px] border border-sims-line bg-sims-soft"
              aria-hidden="true"
            ></div>
            <div
              class="pointer-events-none absolute inset-x-1.5 bottom-1 top-3 rotate-2 rounded-[16px] border border-sims-line bg-sims-white shadow-sims"
              aria-hidden="true"
            ></div>

            <div class="relative grid overflow-hidden rounded-[16px] border border-sims-line bg-sims-white shadow-sims">
              <div class="h-[3px] w-full bg-sims-green"></div>
              <div class="grid p-6">
                <div
                  v-for="item in stageDecks"
                  :key="item.stage.id"
                  class="col-start-1 row-start-1 flex flex-col"
                  :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
                  :aria-hidden="activeStage.id !== item.stage.id"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 rounded-[10px] bg-sims-soft px-2.5 py-1 text-xs font-medium text-sims-green-ink">
                      <PlumbobDiamond :stage="item.stage.id" size="sm" />
                      <span>{{ ROLE_SHORT_LABELS[getActiveCard(item.stage.id).role] }}</span>
                    </span>
                    <span class="font-mono text-xs font-medium text-sims-dim">
                      +{{ getActiveCard(item.stage.id).contactGain }}
                    </span>
                  </div>

                  <div
                    :key="getActiveCard(item.stage.id).id"
                    class="animate-card-stack-settle mt-4 flex-1"
                  >
                    <h3 class="text-xl font-semibold leading-snug text-sims-ink">
                      {{ getActiveCard(item.stage.id).title }}
                    </h3>
                    <p class="mt-2.5 min-h-[72px] text-sm leading-relaxed text-sims-muted">
                      {{ getActiveCard(item.stage.id).prompt }}
                    </p>
                  </div>

                  <div class="mt-auto flex items-center justify-between gap-3 border-t border-sims-line pt-4">
                    <span class="text-xs font-medium text-sims-green-ink">
                      {{ item.stage.isFree ? 'Открыто бесплатно' : 'В полной колоде' }}
                    </span>
                    <button
                      type="button"
                      class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-sims-line bg-sims-mint px-3.5 text-xs font-medium text-sims-ink transition-colors duration-150 hover:border-sims-green hover:text-sims-green-ink"
                      @click="nextStageCard(item.stage.id)"
                    >
                      <RefreshCw class="h-4 w-4 shrink-0" :stroke-width="1.5" aria-hidden="true" />
                      <span>Другая карта</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
