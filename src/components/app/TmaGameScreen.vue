<script setup lang="ts">
import { ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import type { ActiveSide, GameCard } from '@/types/game'

defineProps<{
  card: GameCard
  activeSide: ActiveSide
  canGoPrev: boolean
}>()

const emit = defineEmits<{
  setSide: [side: ActiveSide]
  prev: []
  next: []
  timerComplete: []
  haptic: [style: 'light' | 'medium']
}>()

const dragX = ref(0)
const isDragging = ref(false)
let startX = 0
let startY = 0
let pointerId: number | null = null

function onPointerDown(e: PointerEvent) {
  if ((e.target as HTMLElement | null)?.closest('button')) return
  pointerId = e.pointerId
  startX = e.clientX
  startY = e.clientY
  isDragging.value = true
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== pointerId) return
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  if (Math.abs(dx) > Math.abs(dy)) {
    dragX.value = dx * 0.75
  }
}

function onPointerUp(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== pointerId) return
  isDragging.value = false
  pointerId = null
  if (dragX.value <= -85) {
    dragX.value = 0
    emit('haptic', 'medium')
    emit('next')
    return
  }
  if (dragX.value >= 85) {
    dragX.value = 0
    emit('haptic', 'light')
    emit('prev')
    return
  }
  dragX.value = 0
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-4 bg-gradient-to-b from-blush via-[#FFF2F7] to-blush px-4 pb-5 pt-4">
    <!-- Swipeable Interactive Card -->
    <div
      class="my-auto touch-pan-y"
      :class="isDragging ? '' : 'transition-transform duration-300 ease-out'"
      :style="{ transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.025}deg)` }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <InteractiveCard
        :card="card"
        @timer-complete="emit('timerComplete')"
        @choice-picked="() => emit('haptic', 'light')"
      />
    </div>

    <!-- Bottom Thumb Controls (matching video 0 feel) -->
    <div class="safe-pb flex items-center justify-between gap-3 pt-1">
      <button
        type="button"
        :disabled="!canGoPrev"
        class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blush-border bg-white text-plum-ink shadow-sm transition-all disabled:opacity-35"
        aria-label="Предыдущая карта"
        @click="emit('prev')"
      >
        <ChevronLeft class="h-5 w-5" />
      </button>

      <!-- Compact Он / Она toggle -->
      <div class="grid flex-1 grid-cols-2 rounded-2xl border border-blush-border bg-white p-1 shadow-sm">
        <button
          type="button"
          class="min-h-[38px] rounded-xl text-xs font-bold transition-colors"
          :class="activeSide === 'he' ? 'bg-him-bg text-him-accent' : 'text-plum-secondary'"
          @click="emit('setSide', 'he')"
        >
          Он
        </button>
        <button
          type="button"
          class="min-h-[38px] rounded-xl text-xs font-bold transition-colors"
          :class="activeSide === 'she' ? 'bg-her-bg text-berry' : 'text-plum-secondary'"
          @click="emit('setSide', 'she')"
        >
          Она
        </button>
      </div>

      <button
        type="button"
        class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md transition-transform active:scale-95"
        :class="card.role === 'he' ? 'bg-him-accent hover:bg-blue-700' : 'btn-berry'"
        aria-label="Следующая карта"
        @click="emit('next')"
      >
        <ChevronRight class="h-5 w-5" />
      </button>
    </div>
  </section>
</template>
