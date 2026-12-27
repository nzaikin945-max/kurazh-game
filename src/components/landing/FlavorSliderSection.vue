<script setup lang="ts">
import { computed, ref } from 'vue'
import { Flame, Sparkles } from 'lucide-vue-next'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { ROLE_SHORT_LABELS } from '@/types/game'

const level = ref(1)

const activeStage = computed(() => STAGES[level.value - 1] ?? STAGES[0])
const sampleCard = computed(() => getCardById(activeStage.value.sampleCardId))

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
    class="py-20 transition-all duration-700 sm:py-28"
    :style="sectionStyle"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <!-- Left Slider Controls -->
        <div class="lg:col-span-6">
          <p
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors"
            :class="
              activeStage.isDark
                ? 'bg-white/15 text-pink-200'
                : 'bg-white/80 text-berry'
            "
          >
            <Flame class="h-3.5 w-3.5" />
            <span>Выбери вкус вечера</span>
          </p>

          <h2
            class="mt-4 text-3xl font-extrabold leading-tight transition-colors duration-500 sm:text-[42px]"
            :class="activeStage.isDark ? 'text-white' : 'text-plum-ink'"
          >
            {{ activeStage.code }} · {{ activeStage.moodLabel }}
          </h2>

          <p
            class="mt-3 max-w-md text-base leading-relaxed transition-colors duration-500"
            :class="activeStage.isDark ? 'text-pink-100/85' : 'text-plum-secondary'"
          >
            {{ activeStage.subtitle }}
          </p>

          <!-- Range slider -->
          <div class="mt-9 max-w-md">
            <input
              v-model.number="level"
              type="range"
              min="1"
              max="5"
              step="1"
              class="flavor-slider w-full"
              :style="{ background: sliderTrackBg }"
              aria-label="Уровень остроты вечера"
            />
            <div class="mt-3 flex justify-between font-mono text-[11px]">
              <button
                v-for="s in STAGES"
                :key="s.id"
                type="button"
                class="transition-all"
                :class="[
                  level === s.id
                    ? activeStage.isDark
                      ? 'font-bold text-white scale-110'
                      : 'font-bold text-berry scale-110'
                    : activeStage.isDark
                      ? 'text-pink-200/65 hover:text-white'
                      : 'text-plum-secondary hover:text-plum-ink',
                ]"
                @click="level = s.id"
              >
                {{ s.code }}
              </button>
            </div>
          </div>
        </div>

        <!-- Right Live Morphing Card Preview -->
        <div class="flex justify-center lg:col-span-6 lg:justify-end">
          <div
            class="w-full max-w-[390px] rounded-[30px] border-2 bg-white p-7 shadow-card-float transition-all duration-500"
            :class="
              activeStage.isDark
                ? 'rotate-1 border-pink-300/60'
                : '-rotate-1 border-blush-border'
            "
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
