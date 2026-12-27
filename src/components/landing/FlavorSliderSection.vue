<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { Flame, Sparkles } from 'lucide-vue-next'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const sliderRaw = ref(1)
const smoothLevel = ref(1)
let smoothTween: gsap.core.Tween | null = null
let rawTween: gsap.core.Tween | null = null

const activeStageIndex = computed(() => Math.min(5, Math.max(1, Math.round(smoothLevel.value))))
const activeStage = computed(() => STAGES[activeStageIndex.value - 1] ?? STAGES[0])
const sampleCard = computed(() => getCardById(activeStage.value.sampleCardId))
const tokenUrl = computed(() => `${import.meta.env.BASE_URL}renders/token-${activeStage.value.id}.png`)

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
    duration: 0.55,
    ease: 'power3.out',
    overwrite: true,
  })
  smoothTween = gsap.to(smoothLevel, {
    value: id,
    duration: 0.55,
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

onMounted(() => {
  STAGES.forEach((s) => {
    const img = new Image()
    img.src = `${import.meta.env.BASE_URL}renders/token-${s.id}.png`
  })
})

onUnmounted(() => {
  smoothTween?.kill()
  rawTween?.kill()
})
</script>

<template>
  <section
    class="relative overflow-hidden py-20 sm:py-28"
    :style="sectionStyle"
  >
    <!-- Subtle giant editorial watermark number -->
    <Transition name="flavor-fade" mode="out-in">
      <span
        :key="activeStage.code"
        class="pointer-events-none absolute -bottom-10 right-6 select-none font-serif-italic text-[210px] font-semibold leading-none text-white/35 sm:text-[280px]"
        aria-hidden="true"
      >
        {{ activeStage.code }}
      </span>
    </Transition>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <!-- Left Slider Controls -->
        <div class="lg:col-span-5">
          <p class="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-berry shadow-sm">
            <Flame class="h-3.5 w-3.5" />
            <span>Выбери спелость вечера</span>
          </p>

          <Transition name="flavor-fade" mode="out-in">
            <div :key="activeStage.id">
              <h2 class="mt-4 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[42px]">
                {{ activeStage.code }} · {{ activeStage.moodLabel }}
              </h2>

              <p class="mt-3 max-w-md text-base leading-relaxed text-plum-ink/80">
                {{ activeStage.subtitle }}
              </p>
            </div>
          </Transition>

          <!-- Continuous Range slider -->
          <div class="mt-8 max-w-md">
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
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                v-for="s in STAGES"
                :key="s.id"
                type="button"
                class="rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200"
                :class="
                  activeStageIndex === s.id
                    ? 'bg-berry text-white shadow-sm'
                    : 'bg-white/75 text-plum-ink/80 hover:bg-white'
                "
                @click="selectStage(s.id)"
              >
                {{ s.code }} {{ s.title }}
              </button>
            </div>
          </div>
        </div>

        <!-- Right Blender 3D Token (larger & shifted left) + Live Morphing Card -->
        <div class="relative flex flex-col items-center justify-center gap-4 lg:col-span-7 lg:flex-row lg:items-center lg:justify-end lg:gap-7">
          <div
            class="z-20 flex h-48 w-48 shrink-0 items-center justify-center sm:h-56 sm:w-56 lg:-ml-8 lg:h-64 lg:w-64"
          >
            <Transition name="flavor-fade" mode="out-in">
              <img
                :key="activeStage.id"
                :src="tokenUrl"
                :alt="activeStage.title"
                class="animate-float-slow h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(216,27,96,0.28)]"
              />
            </Transition>
          </div>

          <div
            class="w-full max-w-[370px] rounded-[30px] border-2 border-white bg-white/95 p-7 shadow-berry backdrop-blur-sm"
          >
            <Transition name="flavor-fade" mode="out-in">
              <div :key="sampleCard.id">
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-full bg-berry-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-berry">
                    {{ ROLE_SHORT_LABELS[sampleCard.role] }}
                  </span>
                  <span class="font-mono text-xs text-plum-secondary">
                    Глава {{ activeStage.code }} / 05
                  </span>
                </div>

                <h3 class="mt-5 text-2xl font-extrabold text-plum-ink">
                  {{ sampleCard.title }}
                </h3>
                <p class="mt-3 text-[15px] leading-relaxed text-plum-secondary">
                  {{ sampleCard.prompt }}
                </p>

                <div class="mt-6 flex items-start gap-2.5 rounded-2xl border border-tip-border bg-tip-bg p-3.5 text-xs text-tip-ink">
                  <Sparkles class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <span>{{ sampleCard.sashaTip }}</span>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.flavor-fade-enter-active,
.flavor-fade-leave-active {
  transition:
    opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.flavor-fade-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}

.flavor-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}
</style>
