<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Check, SkipForward } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import { DEMO_CARDS_BY_CATEGORY } from '@/data/cards'
import { CATEGORY_SHORT_LABELS, type FloatFx, type SimsCategory, type StageId } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`

const categoryOrder: readonly SimsCategory[] = ['flirt', 'challenge', 'honest', 'bold']
const activeCat = ref<SimsCategory>('flirt')
const contact = ref(28)
const chemistry = ref(22)
const fx = ref<FloatFx[]>([])
let fxSeq = 1

const activeCard = computed(() => DEMO_CARDS_BY_CATEGORY[activeCat.value])
const currentStage = computed<StageId>(() => {
  const avg = (contact.value + chemistry.value) / 2
  if (avg >= 82) return 5
  if (avg >= 64) return 4
  if (avg >= 48) return 3
  if (avg >= 32) return 2
  return 1
})

function pushFx(label: string, tone: FloatFx['tone']) {
  const id = fxSeq++
  fx.value = [...fx.value.slice(-4), { id, label, tone }]
  window.setTimeout(() => {
    fx.value = fx.value.filter((i) => i.id !== id)
  }, 1150)
}

function handleDone() {
  const card = activeCard.value
  contact.value = Math.min(100, contact.value + card.contactGain)
  chemistry.value = Math.min(100, chemistry.value + card.chemistryGain)
  pushFx(`+${card.contactGain} Контакт`, 'emerald')
  pushFx(`+${card.chemistryGain} 🔥 Химия`, 'amber')
  const nextIdx = (categoryOrder.indexOf(activeCat.value) + 1) % categoryOrder.length
  activeCat.value = categoryOrder[nextIdx]
}

function handleSkip() {
  const nextIdx = (categoryOrder.indexOf(activeCat.value) + 1) % categoryOrder.length
  activeCat.value = categoryOrder[nextIdx]
}

function handleBonus(amount: number) {
  chemistry.value = Math.min(100, chemistry.value + amount)
  pushFx(`+${amount} 🔥 Бонус`, 'amber')
}
</script>

<template>
  <section id="demo" class="border-b border-white/[0.06] bg-sims-bg py-16 sm:py-24">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sims-cyan">
          Интерактивное демо
        </p>
        <h2 class="mt-2 text-3xl font-extrabold leading-tight text-sims-ink sm:text-[40px]">
          Попробуйте ход прямо сейчас
        </h2>
        <p class="mt-3 text-sm text-sims-muted sm:text-base">
          Переключайте категории, нажимайте пары, открывайте второй шаг и жмите «Сделали ++».
        </p>
      </div>

      <!-- Category Tabs -->
      <div class="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          v-for="cat in categoryOrder"
          :key="cat"
          type="button"
          class="min-h-[42px] rounded-xl border px-3 text-xs font-bold transition-all sm:text-sm"
          :class="
            activeCat === cat
              ? 'border-sims-cyan bg-sims-cyan/15 text-sims-cyan'
              : 'border-white/[0.08] bg-sims-surface text-sims-muted hover:border-white/20 hover:text-sims-ink'
          "
          @click="activeCat = cat"
        >
          {{ CATEGORY_SHORT_LABELS[cat] }}
        </button>
      </div>

      <!-- Live Meters + Card -->
      <div class="mt-5 space-y-4">
        <SimsMetersHud
          :contact="contact"
          :chemistry="chemistry"
          :stage="currentStage"
          :fx="fx"
        />

        <InteractiveCard
          :card="activeCard"
          @bonus-unlocked="handleBonus"
          @timer-complete="() => pushFx('+⚡️ Таймер', 'cyan')"
        />

        <div class="grid grid-cols-2 gap-3 sm:flex sm:justify-center">
          <button
            type="button"
            class="btn-sims-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm"
            @click="handleSkip"
          >
            <SkipForward class="h-4 w-4" />
            <span>Пропустить</span>
          </button>

          <button
            type="button"
            class="btn-sims-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-sm"
            @click="handleDone"
          >
            <Check class="h-4 w-4" />
            <span>Сделали ++</span>
          </button>
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          :href="BRAND.botUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-sims-primary inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm"
        >
          <span>Все 35 карт в Telegram</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <a
          :href="appUrl"
          class="btn-sims-secondary inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm"
        >
          <span>Открыть /app/</span>
        </a>
      </div>
    </div>
  </section>
</template>
