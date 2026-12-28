<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Check, SkipForward } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import { DEMO_CARDS } from '@/data/cards'
import type { FloatFx, StageId } from '@/types/game'

const base = import.meta.env.BASE_URL
const appUrl = `${import.meta.env.BASE_URL}app/`
const activeIdx = ref(0)
const sympathy = ref(32)
const fx = ref<FloatFx[]>([])
let fxSeq = 1

const activeCard = computed(() => DEMO_CARDS[activeIdx.value].card)
const currentStage = computed<StageId>(() => {
  if (sympathy.value >= 84) return 5
  if (sympathy.value >= 66) return 4
  if (sympathy.value >= 48) return 3
  if (sympathy.value >= 32) return 2
  return 1
})

function pushFx(label: string) {
  const id = fxSeq++
  fx.value = [...fx.value.slice(-3), { id, label }]
  window.setTimeout(() => {
    fx.value = fx.value.filter((i) => i.id !== id)
  }, 1050)
}

function handleDone() {
  const gain = activeCard.value.contactGain ?? 8
  sympathy.value = sympathy.value + gain > 100 ? 32 : sympathy.value + gain
  pushFx(`++ ${gain}`)
  activeIdx.value = (activeIdx.value + 1) % DEMO_CARDS.length
}

function handleSkip() {
  activeIdx.value = (activeIdx.value + 1) % DEMO_CARDS.length
}
</script>

<template>
  <section id="demo" class="bg-sims-white py-16 sm:py-24">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12">
        <!-- Left Intro + Max & Liya Duo -->
        <div class="lg:col-span-5">
          <h2 class="text-3xl font-bold leading-tight text-sims-ink sm:text-[38px]">
            Попробуйте прямо сейчас
          </h2>
          <p class="mt-3 text-base leading-relaxed text-sims-muted">
            Макс и Лия подсказывают в нужный момент, а шкала симпатии растёт после каждого хода.
          </p>

          <div class="mt-6 flex items-center gap-4">
            <div class="flex items-center gap-3 rounded-2xl border border-sims-line bg-sims-mint px-3.5 py-2.5">
              <img
                :src="`${base}characters/he.webp`"
                alt="Макс"
                decoding="async"
                class="h-12 w-12 rounded-full bg-sims-white object-cover object-top ring-1 ring-sims-line"
              />
              <span class="text-sm font-bold text-sims-ink">Макс</span>
            </div>

            <div class="flex items-center gap-3 rounded-2xl border border-sims-line bg-sims-mint px-3.5 py-2.5">
              <img
                :src="`${base}characters/she.webp`"
                alt="Лия"
                decoding="async"
                class="h-12 w-12 rounded-full bg-sims-white object-cover object-top ring-1 ring-sims-line"
              />
              <span class="text-sm font-bold text-sims-ink">Лия</span>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap gap-2">
            <button
              v-for="(item, idx) in DEMO_CARDS"
              :key="item.id"
              type="button"
              class="min-h-[44px] cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors"
              :class="
                activeIdx === idx
                  ? 'border-sims-green bg-sims-green text-sims-white'
                  : 'border-sims-line bg-sims-white text-sims-muted hover:border-sims-green/50 hover:text-sims-ink'
              "
              @click="activeIdx = idx"
            >
              {{ item.label }}
            </button>
          </div>
        </div>

        <!-- Right Interactive Card -->
        <div class="space-y-4 lg:col-span-7">
          <SimsMetersHud :sympathy="sympathy" :stage="currentStage" :fx="fx" />

          <InteractiveCard
            :card="activeCard"
            show-inline-helper
            @timer-complete="() => pushFx('Готово')"
          />

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="btn-sims-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-sm"
              @click="handleSkip"
            >
              <SkipForward class="h-4 w-4" />
              <span>Пропустить</span>
            </button>

            <button
              type="button"
              class="btn-sims-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-sm"
              @click="handleDone"
            >
              <Check class="h-4 w-4" />
              <span>Сделали ++</span>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-center gap-3">
        <a
          :href="BRAND.botUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-sims-primary inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm"
        >
          <span>Открыть полную игру</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <a
          :href="appUrl"
          class="btn-sims-secondary inline-flex min-h-[48px] items-center rounded-full px-6 text-sm"
        >
          Демо в браузере
        </a>
      </div>
    </div>
  </section>
</template>
