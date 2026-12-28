<script setup lang="ts">
import { Check, ChevronLeft, SkipForward } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import {
  CATEGORY_SHORT_LABELS,
  type ActiveSide,
  type CategoryFilter,
  type GameCard,
} from '@/types/game'

defineProps<{
  card: GameCard
  activeSide: ActiveSide
  activeCategory: CategoryFilter
  canGoPrev: boolean
}>()

const emit = defineEmits<{
  setSide: [side: ActiveSide]
  setCategory: [cat: CategoryFilter]
  prev: []
  skip: []
  done: []
  bonusUnlocked: [amount: number]
  timerComplete: []
}>()

const filters: readonly { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'flirt', label: CATEGORY_SHORT_LABELS.flirt },
  { id: 'challenge', label: CATEGORY_SHORT_LABELS.challenge },
  { id: 'honest', label: CATEGORY_SHORT_LABELS.honest },
  { id: 'bold', label: CATEGORY_SHORT_LABELS.bold },
]
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-4 bg-sims-bg px-4 pb-6 pt-3">
    <div class="space-y-3">
      <!-- Category Pills (Sims Interaction Menu) -->
      <div class="flex gap-1.5 overflow-x-auto pb-0.5">
        <button
          v-for="item in filters"
          :key="item.id"
          type="button"
          class="shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors"
          :class="
            activeCategory === item.id
              ? 'border-sims-cyan bg-sims-cyan/15 text-sims-cyan'
              : 'border-white/[0.08] bg-sims-surface text-sims-muted'
          "
          @click="emit('setCategory', item.id)"
        >
          {{ item.label }}
        </button>
      </div>

      <!-- Turn Toggle (Он / Она) -->
      <div class="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/[0.08] bg-sims-surface p-1">
        <button
          type="button"
          class="min-h-[36px] rounded-xl text-xs font-extrabold transition-all"
          :class="
            activeSide === 'he'
              ? 'bg-sims-cyan/20 text-sims-cyan'
              : 'text-sims-muted hover:text-sims-ink'
          "
          @click="emit('setSide', 'he')"
        >
          Ход · Он (Макс)
        </button>
        <button
          type="button"
          class="min-h-[36px] rounded-xl text-xs font-extrabold transition-all"
          :class="
            activeSide === 'she'
              ? 'bg-sims-amber/20 text-sims-amber'
              : 'text-sims-muted hover:text-sims-ink'
          "
          @click="emit('setSide', 'she')"
        >
          Ход · Она (Лия)
        </button>
      </div>

      <!-- Active Action Card -->
      <InteractiveCard
        :card="card"
        @bonus-unlocked="(n) => emit('bonusUnlocked', n)"
        @timer-complete="emit('timerComplete')"
      />
    </div>

    <!-- Bottom Thumb Controls -->
    <div class="flex items-center gap-2 pt-1">
      <button
        type="button"
        class="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-sims-surface text-sims-muted transition-colors hover:text-sims-ink disabled:opacity-35"
        :disabled="!canGoPrev"
        aria-label="Предыдущая карта"
        @click="emit('prev')"
      >
        <ChevronLeft class="h-5 w-5" />
      </button>

      <button
        type="button"
        class="btn-sims-secondary inline-flex min-h-[50px] flex-1 items-center justify-center gap-1.5 rounded-2xl px-3 text-xs sm:text-sm"
        @click="emit('skip')"
      >
        <SkipForward class="h-4 w-4" />
        <span>Пропустить</span>
      </button>

      <button
        type="button"
        class="btn-sims-primary inline-flex min-h-[50px] flex-[1.35] items-center justify-center gap-1.5 rounded-2xl px-4 text-sm"
        @click="emit('done')"
      >
        <Check class="h-4 w-4" />
        <span>Сделали ++</span>
      </button>
    </div>
  </section>
</template>
