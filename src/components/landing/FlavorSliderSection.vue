<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import gsap from 'gsap'
import { Flame, Sparkles } from 'lucide-vue-next'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const level = ref(1)
const tokenRef = ref<HTMLElement | null>(null)
const cardRef = ref<HTMLElement | null>(null)

const activeStage = computed(() => STAGES[level.value - 1] ?? STAGES[0])
const sampleCard = computed(() => getCardById(activeStage.value.sampleCardId))
const tokenUrl = computed(() => `${import.meta.env.BASE_URL}renders/token-${level.value}.png`)

watch(level, () => {
  if (tokenRef.value) {
    gsap.fromTo(
      tokenRef.value,
      { scale: 0.82, rotate: -10 },
      { scale: 1, rotate: 0, duration: 0.65, ease: 'elastic.out(1, 0.55)' },
    )
  }
  if (cardRef.value) {
    gsap.fromTo(
      cardRef.value,
      { y: 12, scale: 0.97 },
      { y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
    )
  }
})

const sectionStyle = computed(() => ({
  background: `linear-gradient(135deg, ${activeStage.value.bgFrom} 0%, ${activeStage.value.bgTo} 100%)`,
}))

const sliderTrackBg = computed(() => {
  const pct = ((level.value - 1) / 4) * 100
  return `linear-gradient(90deg, #D81B60 0%, #D81B60 ${pct}%, rgba(27,16,24,0.14) ${pct}%)`
})
</script>

<template>
  <section
    class="relative overflow-hidden py-20 transition-all duration-700 sm:py-28"
    :style="sectionStyle"
  >
    <!-- Subtle giant editorial watermark number -->
    <span
      class="pointer-events-none absolute -bottom-10 right-6 select-none font-serif-italic text-[210px] font-semibold leading-none text-white/35 sm:text-[280px]"
      aria-hidden="true"
    >
      {{ activeStage.code }}
    </span>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <!-- Left Slider Controls -->
        <div class="lg:col-span-6">
          <p class="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-berry shadow-sm">
            <Flame class="h-3.5 w-3.5" />
            <span>Выбери спелость вечера</span>
          </p>

          <h2 class="mt-4 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[44px]">
            {{ activeStage.code }} · {{ activeStage.moodLabel }}
          </h2>

          <p class="mt-3 max-w-md text-base leading-relaxed text-plum-ink/80">
            {{ activeStage.subtitle }}
          </p>

          <!-- Range slider -->
          <div class="mt-8 max-w-md">
            <input
              v-model.number="level"
              type="range"
              min="1"
              max="5"
              step="1"
              class="flavor-slider w-full"
              :style="{ background: sliderTrackBg }"
              aria-label="Уровень спелости вечера"
            />
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                v-for="s in STAGES"
                :key="s.id"
                type="button"
                class="rounded-full px-3.5 py-1.5 text-xs font-bold transition-all"
                :class="
                  level === s.id
                    ? 'bg-berry text-white shadow-sm'
                    : 'bg-white/75 text-plum-ink/80 hover:bg-white'
                "
                @click="level = s.id"
              >
                {{ s.code }} {{ s.title }}
              </button>
            </div>
          </div>
        </div>

        <!-- Right Blender 3D Token + Live Morphing Card -->
        <div class="relative flex flex-col items-center justify-center lg:col-span-6 lg:flex-row lg:items-end lg:justify-end">
          <div
            ref="tokenRef"
            class="z-20 -mb-10 flex h-36 w-36 shrink-0 items-center justify-center sm:h-44 sm:w-44 lg:-mr-10 lg:mb-6"
          >
            <img
              :src="tokenUrl"
              :alt="activeStage.title"
              class="animate-float-slow h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(216,27,96,0.28)]"
            />
          </div>

          <div
            ref="cardRef"
            class="w-full max-w-[380px] rounded-[30px] border-2 border-white bg-white/95 p-7 shadow-berry backdrop-blur-sm"
          >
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
        </div>
      </div>
    </div>
  </section>
</template>
