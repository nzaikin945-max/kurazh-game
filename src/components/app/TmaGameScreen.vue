<script setup lang="ts">
import { ref, watch } from 'vue'
import FlipCard from '@/components/shared/FlipCard.vue'
import type { ActiveSide, GameCard } from '@/types/game'

interface Props {
  card: GameCard
  activeSide: ActiveSide
}

const props = defineProps<Props>()

const emit = defineEmits<{
  setSide: [side: ActiveSide]
  next: []
  skip: []
  timerComplete: []
  haptic: [style: 'light' | 'medium']
}>()

const isFlipped = ref(false)
const dragX = ref(0)
const isDragging = ref(false)
let startX = 0
let startY = 0
let activePointerId: number | null = null
let moved = false

watch(
  () => props.card.id,
  () => {
    isFlipped.value = false
    dragX.value = 0
  },
)

function onPointerDown(e: PointerEvent) {
  if ((e.target as HTMLElement | null)?.closest('button')) return
  activePointerId = e.pointerId
  startX = e.clientX
  startY = e.clientY
  moved = false
  isDragging.value = true
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== activePointerId) return
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
    moved = true
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    dragX.value = dx * 0.85
  }
}

function onPointerUp(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== activePointerId) return
  isDragging.value = false
  activePointerId = null

  if (dragX.value >= 90) {
    dragX.value = 0
    emit('haptic', 'medium')
    emit('next')
    return
  }
  if (dragX.value <= -90) {
    dragX.value = 0
    emit('haptic', 'light')
    emit('skip')
    return
  }
  dragX.value = 0
}

function handleToggleFlip() {
  if (moved) {
    moved = false
    return
  }
  isFlipped.value = !isFlipped.value
  emit('haptic', 'light')
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-5 px-4 pb-6 pt-5">
    <!-- Main Card Area (75–80% of available height) -->
    <div class="relative flex flex-1 flex-col justify-center">
      <div
        class="pointer-events-none absolute -top-2 left-2 z-20 rounded-full border border-white/15 bg-surface px-3 py-1 text-[11px] text-ink-secondary transition-opacity"
        :style="{ opacity: dragX < -28 ? Math.min(1, Math.abs(dragX) / 90) : 0 }"
      >
        Пропустить
      </div>
      <div
        class="pointer-events-none absolute -top-2 right-2 z-20 rounded-full bg-wine px-3 py-1 text-[11px] font-medium text-white transition-opacity"
        :style="{ opacity: dragX > 28 ? Math.min(1, dragX / 90) : 0 }"
      >
        Следующая
      </div>

      <div
        class="h-full max-h-[540px] min-h-[400px] touch-pan-y"
        :class="isDragging ? '' : 'transition-transform duration-300 ease-out'"
        :style="{
          transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.03}deg)`,
        }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <FlipCard
          :card="card"
          :flipped="isFlipped"
          :cover-mode="false"
          tall
          @toggle="handleToggleFlip"
          @timer-complete="emit('timerComplete')"
        />
      </div>
    </div>

    <!-- Bottom Controls: Role toggle + Skip + Next -->
    <div class="safe-pb shrink-0 space-y-3">
      <div
        class="grid grid-cols-2 rounded-full border border-white/[0.08] bg-surface p-1"
        role="tablist"
        aria-label="Чья очередь"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeSide === 'he'"
          class="min-h-[40px] rounded-full text-xs font-semibold transition-colors"
          :class="activeSide === 'he' ? 'bg-surface-elevated text-ink-primary' : 'text-ink-secondary'"
          @click="emit('setSide', 'he')"
        >
          Он
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeSide === 'she'"
          class="min-h-[40px] rounded-full text-xs font-semibold transition-colors"
          :class="activeSide === 'she' ? 'bg-surface-elevated text-ink-primary' : 'text-ink-secondary'"
          @click="emit('setSide', 'she')"
        >
          Она
        </button>
      </div>

      <div class="grid grid-cols-12 gap-2.5">
        <button
          type="button"
          class="col-span-5 flex min-h-[52px] items-center justify-center rounded-full border border-white/[0.1] bg-transparent text-sm font-medium text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
          @click="emit('skip')"
        >
          Пропустить
        </button>
        <button
          type="button"
          class="btn-wine col-span-7 flex min-h-[52px] items-center justify-center rounded-full text-sm font-semibold"
          @click="emit('next')"
        >
          Следующая карта
        </button>
      </div>
    </div>
  </section>
</template>
