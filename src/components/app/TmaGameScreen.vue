<script setup lang="ts">
import { Check, ChevronLeft, SkipForward } from 'lucide-vue-next'
import CompanionPeekHelper from '@/components/app/CompanionPeekHelper.vue'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import type { GameCard } from '@/types/game'

defineProps<{
  card: GameCard
  canGoPrev: boolean
}>()

const emit = defineEmits<{
  prev: []
  skip: []
  done: []
  timerComplete: []
}>()
</script>

<template>
  <section class="relative flex flex-1 flex-col justify-between gap-3 overflow-x-clip bg-sims-mint px-4 pb-6 pt-4">
    <div class="my-auto">
      <InteractiveCard :card="card" @timer-complete="emit('timerComplete')" />
    </div>

    <!-- In-flow peeking companion strip guarantees zero overlap with card buttons on any viewport height -->
    <CompanionPeekHelper
      :side="card.companion"
      :line="card.companionLine"
      :card-id="card.id"
      :stage="card.stage"
    />

    <!-- Bottom Thumb Controls -->
    <div class="relative z-10 flex items-center gap-2">
      <button
        type="button"
        class="inline-flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-sims-line bg-sims-white text-sims-muted transition-colors hover:text-sims-ink disabled:opacity-35"
        :disabled="!canGoPrev"
        aria-label="Предыдущая карта"
        @click="emit('prev')"
      >
        <ChevronLeft class="h-5 w-5" />
      </button>

      <button
        type="button"
        class="btn-sims-secondary inline-flex min-h-[52px] flex-1 items-center justify-center gap-1.5 rounded-2xl px-3 text-sm"
        @click="emit('skip')"
      >
        <SkipForward class="h-4 w-4" />
        <span>Пропустить</span>
      </button>

      <button
        type="button"
        class="btn-sims-primary inline-flex min-h-[52px] flex-[1.35] items-center justify-center gap-1.5 rounded-2xl px-4 text-sm"
        @click="emit('done')"
      >
        <Check class="h-4 w-4" />
        <span>Сделали ++</span>
      </button>
    </div>
  </section>
</template>
