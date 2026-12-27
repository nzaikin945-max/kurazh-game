<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { Flame, Sparkles } from 'lucide-vue-next'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const base = import.meta.env.BASE_URL
const sliderRaw = ref(1)
const smoothLevel = ref(1)
const textRef = ref<HTMLElement | null>(null)
const cardBodyRef = ref<HTMLElement | null>(null)

let smoothTween: gsap.core.Tween | null = null
let rawTween: gsap.core.Tween | null = null

const activeStageIndex = computed(() => Math.min(5, Math.max(1, Math.round(smoothLevel.value))))
const activeStage = computed(() => STAGES[activeStageIndex.value - 1] ?? STAGES[0])
const stageCards = STAGES.map((stage) => ({ stage, card: getCardById(stage.sampleCardId) }))

watch(activeStageIndex, () => {
  const targets = [textRef.value, cardBodyRef.value].filter((el): el is HTMLElement => Boolean(el))
  if (targets.length) {
    gsap.fromTo(
      targets,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out', overwrite: true },
    )
  }
})

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function lerpHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = parseHex(a)
  const [r2, g2, b2] = parseHex(b)
  const r = Math.round(r1 + (r2 - r1) * t)
  const g = Math.round(g1 + (g2 - g1) * t)
  const bl = Math.round(b1 + (b2 - b1) * t)
  return `rgb(${r}, ${g}, ${bl})`
}

function onSliderInput(e: Event) {
  const value = Number((e.target as HTMLInputElement).value)
  rawTween?.kill()
  sliderRaw.value = value
  smoothTween?.kill()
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
  rawTween = gsap.to(sliderRaw, {
    value: id,
    duration: 0.48,
    ease: 'power3.out',
    overwrite: true,
  })
  smoothTween = gsap.to(smoothLevel, {
    value: id,
    duration: 0.48,
    ease: 'power3.out',
    overwrite: true,
  })
}

const sectionStyle = computed(() => {
  const pos = Math.min(4, Math.max(0, smoothLevel.value - 1))
  const i = Math.min(3, Math.floor(pos))
  const t = pos - i
  const from = lerpHex(STAGES[i].bgFrom, STAGES[i + 1].bgFrom, t)
  const to = lerpHex(STAGES[i].bgTo, STAGES[i + 1].bgTo, t)
  return {
    background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
  }
})

const sliderTrackBg = computed(() => {
  const pct = (((smoothLevel.value - 1) / 4) * 100).toFixed(2)
  return `linear-gradient(90deg, #D81B60 0%, #D81B60 ${pct}%, rgba(27,16,24,0.14) ${pct}%)`
})

onUnmounted(() => {
  smoothTween?.kill()
  rawTween?.kill()
})
</script>

<template>
  <section
    class="relative overflow-hidden py-14 sm:py-20 lg:py-28"
    :style="sectionStyle"
  >
    <!-- Subtle giant editorial watermark number -->
    <span
      class="pointer-events-none absolute -bottom-10 right-6 select-none font-serif-italic text-[180px] font-semibold leading-none text-white/35 sm:text-[240px] lg:text-[280px]"
      aria-hidden="true"
    >
      {{ activeStage.code }}
    </span>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <!-- Left Slider Controls (+ mobile side-by-side 3D token showcase) -->
        <div class="lg:col-span-5">
          <div class="flex items-center justify-between gap-3.5">
            <div class="min-w-0 flex-1">
              <p class="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-berry shadow-sm sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <Flame class="h-3.5 w-3.5" />
                <span>Выбери спелость</span>
              </p>

              <div ref="textRef" class="grid">
                <div
                  v-for="item in stageCards"
                  :key="item.stage.id"
                  class="col-start-1 row-start-1"
                  :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
                  :aria-hidden="activeStage.id !== item.stage.id"
                >
                  <h2 class="mt-3 text-2xl font-extrabold leading-tight text-plum-ink sm:mt-4 sm:text-3xl lg:text-[42px]">
                    {{ item.stage.code }} · {{ item.stage.moodLabel }}
                  </h2>

                  <p class="mt-2 max-w-md text-sm leading-relaxed text-plum-ink/80 sm:mt-3 sm:text-base">
                    {{ item.stage.subtitle }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Mobile / Tablet compact frosted 3D token tile (always mounted, instant swap) -->
            <div
              class="animate-float-slow grid h-28 w-28 shrink-0 place-items-center rounded-[26px] border border-white/85 bg-white/60 p-2.5 shadow-berry-soft backdrop-blur-sm sm:h-32 sm:w-32 lg:hidden"
            >
              <img
                v-for="s in STAGES"
                :key="s.id"
                :src="`${base}renders/token-${s.id}.webp`"
                :alt="s.title"
                decoding="async"
                fetchpriority="high"
                class="col-start-1 row-start-1 h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(216,27,96,0.24)] transition-[opacity,transform] duration-150 ease-out"
                :class="
                  activeStage.id === s.id
                    ? 'scale-100 opacity-100'
                    : 'pointer-events-none scale-75 opacity-0'
                "
              />
            </div>
          </div>

          <!-- Continuous Range slider + single-row 5-column selector -->
          <div class="mt-6 max-w-lg sm:mt-8">
            <input
              :value="sliderRaw"
              type="range"
              min="1"
              max="5"
              step="0.01"
              class="flavor-slider w-full"
              :style="{ background: sliderTrackBg }"
              aria-label="Уровень спелости вечера"
              @input="onSliderInput"
            />
            <div class="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
              <button
                v-for="s in STAGES"
                :key="s.id"
                type="button"
                class="flex flex-col items-center justify-center rounded-2xl px-1 py-2 text-center transition-all duration-150"
                :class="
                  activeStageIndex === s.id
                    ? 'bg-berry text-white shadow-sm'
                    : 'bg-white/80 text-plum-ink/85 hover:bg-white'
                "
                @click="selectStage(s.id)"
              >
                <span
                  class="font-mono text-[10px] font-bold"
                  :class="activeStageIndex === s.id ? 'text-white/85' : 'text-berry'"
                >
                  {{ s.code }}
                </span>
                <span class="mt-0.5 w-full truncate text-[11px] font-extrabold sm:text-xs">
                  {{ s.title }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Desktop Large Blender 3D Token Stack + Live Sample Card -->
        <div class="relative flex flex-col items-center justify-center gap-4 lg:col-span-7 lg:flex-row lg:items-center lg:justify-end lg:gap-7">
          <div
            class="animate-float-slow hidden shrink-0 place-items-center lg:-ml-8 lg:grid lg:h-64 lg:w-64"
          >
            <img
              v-for="s in STAGES"
              :key="s.id"
              :src="`${base}renders/token-${s.id}.webp`"
              :alt="s.title"
              decoding="async"
              fetchpriority="high"
              class="col-start-1 row-start-1 h-full w-full object-contain drop-shadow-[0_16px_26px_rgba(216,27,96,0.26)] transition-[opacity,transform] duration-150 ease-out"
              :class="
                activeStage.id === s.id
                  ? 'scale-100 opacity-100'
                  : 'pointer-events-none scale-75 opacity-0'
              "
            />
          </div>

          <div
            class="w-full max-w-[380px] rounded-[28px] border-2 border-white bg-white/95 p-5 shadow-berry backdrop-blur-sm sm:p-7 lg:max-w-[370px]"
          >
            <div ref="cardBodyRef" class="grid">
              <div
                v-for="item in stageCards"
                :key="item.stage.id"
                class="col-start-1 row-start-1 flex flex-col"
                :class="activeStage.id === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
                :aria-hidden="activeStage.id !== item.stage.id"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-full bg-berry-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-berry">
                    {{ ROLE_SHORT_LABELS[item.card.role] }}
                  </span>
                  <span class="font-mono text-xs text-plum-secondary">
                    Глава {{ item.stage.code }} / 05
                  </span>
                </div>

                <h3 class="mt-4 text-xl font-extrabold text-plum-ink sm:mt-5 sm:text-2xl">
                  {{ item.card.title }}
                </h3>
                <p class="mt-2.5 text-sm leading-relaxed text-plum-secondary sm:mt-3 sm:text-[15px]">
                  {{ item.card.prompt }}
                </p>

                <div class="mt-auto pt-5 sm:pt-6">
                  <div class="flex items-start gap-2.5 rounded-2xl border border-tip-border bg-tip-bg p-3 text-xs text-tip-ink sm:p-3.5">
                    <Sparkles class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>{{ item.card.sashaTip }}</span>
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
