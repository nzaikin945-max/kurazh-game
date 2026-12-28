<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Check } from 'lucide-vue-next'
import SimsCrystal3D from '@/components/three/SimsCrystal3D.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import { ALL_CARDS } from '@/data/cards'
import type { FloatFx, StageId } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const cardPool = ALL_CARDS.slice(0, 6)
const cardIdx = ref(0)
const STAGE_STEPS = [18, 40, 62, 82, 100] as const
const EVOLUTION_LABELS: Record<StageId, string> = {
  1: 'Уровень 1/5 · Кристалл',
  2: 'Уровень 2/5 · Вторая орбита',
  3: 'Уровень 3/5 · Знаки + и грани',
  4: 'Уровень 4/5 · Карты и искры',
  5: 'Уровень 5/5 · Полный заряд',
}
const stageStepIdx = ref(0)
const sympathy = ref<number>(STAGE_STEPS[0])
const pulseKey = ref(0)
const fx = ref<FloatFx[]>([])
let fxSeq = 1

const activeStage = computed<StageId>(() => (stageStepIdx.value + 1) as StageId)
const evolutionLabel = computed(() => EVOLUTION_LABELS[activeStage.value])

function pushFx(label: string) {
  const id = fxSeq++
  fx.value = [...fx.value.slice(-3), { id, label }]
  window.setTimeout(() => {
    fx.value = fx.value.filter((i) => i.id !== id)
  }, 1050)
}

function advanceLevel() {
  const next = (stageStepIdx.value + 1) % STAGE_STEPS.length
  const prevSymp = sympathy.value
  stageStepIdx.value = next
  sympathy.value = STAGE_STEPS[next]
  pulseKey.value++
  pushFx(next === 0 ? 'Сначала' : `++ ${sympathy.value - prevSymp}%`)
  cardIdx.value = (cardIdx.value + 1) % cardPool.length
}

function handleTryAction() {
  advanceLevel()
}
</script>

<template>
  <section id="top" class="bg-gradient-to-b from-sims-white via-sims-mint to-sims-white pb-16 pt-10 sm:pb-24 sm:pt-16">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <!-- Left Clean Copy (NO eyebrow badge above H1!) -->
        <div class="min-w-0 lg:col-span-6">
          <h1 class="text-[36px] font-bold leading-[1.08] tracking-tight text-sims-ink sm:text-[48px] lg:text-[54px]">
            Игра для свидания, где растут
            <span class="font-serif-italic font-semibold text-sims-green">улыбки и симпатия</span>
          </h1>

          <p class="mt-5 max-w-lg text-base leading-relaxed text-sims-muted sm:text-[17px]">
            Пять стадий от лёгкого знакомства до притяжения. Вместо сухих вопросов — живые действия
            на двоих и подсказки от помощников.
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="BRAND.botUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-sims-primary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 text-sm sm:text-[15px]"
            >
              <span>Открыть в Telegram</span>
              <ArrowRight class="h-4 w-4" />
            </a>

            <a
              :href="appUrl"
              class="btn-sims-secondary inline-flex min-h-[52px] items-center justify-center rounded-full px-6 text-sm"
            >
              Открыть в браузере
            </a>
          </div>
        </div>

        <!-- Right Interactive 3D Crystal + Live Bar + One Action Card -->
        <div class="min-w-0 lg:col-span-6">
          <div class="rounded-[28px] border border-sims-line bg-sims-white p-4 shadow-sims sm:p-6">
            <SimsCrystal3D :pulse-key="pulseKey" :stage="activeStage" :sympathy="sympathy" />

            <p
              class="mt-1 text-center font-mono text-[11px] font-semibold text-sims-green-ink"
              aria-live="polite"
            >
              {{ evolutionLabel }}
            </p>

            <button
              type="button"
              class="mt-2 block w-full cursor-pointer rounded-2xl text-left transition-transform duration-150 active:scale-[0.99]"
              aria-label="Повысить уровень кристалла"
              @click="advanceLevel"
            >
              <SimsMetersHud :sympathy="sympathy" :stage="activeStage" :fx="fx" />
            </button>

            <div
              :key="cardPool[cardIdx].id"
              class="animate-card-deal mt-3 flex items-center justify-between gap-3 rounded-2xl border border-sims-line bg-sims-mint px-4 py-3"
            >
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-sims-ink">
                  {{ cardPool[cardIdx].title }}
                </p>
                <p class="mt-0.5 line-clamp-1 text-xs text-sims-muted">
                  {{ cardPool[cardIdx].prompt }}
                </p>
              </div>
              <button
                type="button"
                class="btn-sims-primary inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-xs"
                @click="handleTryAction"
              >
                <Check class="h-3.5 w-3.5" />
                <span>Сделали</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
