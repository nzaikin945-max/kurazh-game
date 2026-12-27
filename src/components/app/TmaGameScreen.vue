<script setup lang="ts">
import { ref, watch } from 'vue'
import { Check, EyeOff, Lock, SkipForward, Timer } from 'lucide-vue-next'
import FlipCard from '@/components/shared/FlipCard.vue'
import { STAGES } from '@/data/stages'
import type { ActiveSide, GameCard, StageId } from '@/types/game'

interface Props {
  card: GameCard
  currentStage: StageId
  activeSide: ActiveSide
  stageProgressText: string
  demoUnlockedAll: boolean
  completedMissionCount: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  setSide: [side: ActiveSide]
  selectStage: [stageId: StageId]
  unlockDemo: []
  done: []
  skip: []
  openMission: []
  openTimer: [seconds: 30 | 45 | 60]
  haptic: [style: 'light' | 'medium']
}>()

const isFlipped = ref(false)
const dragX = ref(0)
const isDragging = ref(false)
let startX = 0
let startY = 0
let pointerId: number | null = null
let movedEnough = false

watch(
  () => props.card.id,
  () => {
    isFlipped.value = false
    dragX.value = 0
  },
)

function onPointerDown(e: PointerEvent) {
  if ((e.target as HTMLElement | null)?.closest('button')) return
  pointerId = e.pointerId
  startX = e.clientX
  startY = e.clientY
  movedEnough = false
  isDragging.value = true
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== pointerId) return
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
    movedEnough = true
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    dragX.value = dx * 0.85
  }
}

function onPointerUp(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== pointerId) return
  isDragging.value = false
  pointerId = null

  if (dragX.value >= 90) {
    dragX.value = 0
    emit('haptic', 'medium')
    emit('done')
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

function onToggleFlip() {
  if (movedEnough) {
    movedEnough = false
    return
  }
  isFlipped.value = !isFlipped.value
  emit('haptic', 'light')
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-4 px-4 pb-6 pt-4">
    <!-- Top controls: 5 stage pills + He/She switcher -->
    <div class="space-y-3">
      <div class="flex items-center justify-between gap-1.5" role="tablist" aria-label="Стадия">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          role="tab"
          :aria-selected="currentStage === stage.id"
          class="flex min-h-[34px] flex-1 items-center justify-center gap-1 rounded-full border font-mono text-[11px] font-semibold transition-all"
          :class="
            currentStage === stage.id
              ? 'border-crimson bg-crimson/20 text-ink-primary'
              : stage.id === 1 || demoUnlockedAll
                ? 'border-white/[0.08] bg-surface text-ink-secondary'
                : 'border-white/[0.05] bg-surface/40 text-ink-muted/60'
          "
          @click="stage.id === 1 || demoUnlockedAll ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <Lock v-if="stage.id > 1 && !demoUnlockedAll" class="h-2.5 w-2.5" />
          <span>{{ stage.code }}</span>
        </button>
      </div>

      <div class="flex items-center justify-between gap-3">
        <!-- He / She role switch -->
        <div class="grid flex-1 grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-surface p-1">
          <button
            type="button"
            class="min-h-[36px] rounded-full text-xs font-semibold transition-colors"
            :class="
              activeSide === 'he'
                ? 'bg-him-ink text-obsidian'
                : 'text-ink-secondary hover:text-ink-primary'
            "
            @click="emit('setSide', 'he')"
          >
            Он
          </button>
          <button
            type="button"
            class="min-h-[36px] rounded-full text-xs font-semibold transition-colors"
            :class="
              activeSide === 'she'
                ? 'bg-her-accent text-obsidian'
                : 'text-ink-secondary hover:text-ink-primary'
            "
            @click="emit('setSide', 'she')"
          >
            Она
          </button>
        </div>

        <span class="shrink-0 rounded-full border border-white/[0.08] bg-surface px-3 py-2 font-mono text-[11px] text-ink-secondary">
          {{ stageProgressText }}
        </span>
      </div>
    </div>

    <!-- Swipeable + 3D Flippable Card Deck (Separate swipe transform wrapper) -->
    <div class="relative my-auto py-2">
      <!-- Subtle swipe feedback indicators -->
      <div
        class="pointer-events-none absolute -top-2 left-2 z-20 rounded-full border border-white/20 bg-surface/95 px-3 py-1 font-mono text-[11px] font-semibold text-ink-secondary transition-opacity"
        :style="{ opacity: dragX < -24 ? Math.min(1, Math.abs(dragX) / 90) : 0 }"
      >
        Пропустить ←
      </div>
      <div
        class="pointer-events-none absolute -top-2 right-2 z-20 rounded-full border border-crimson/50 bg-crimson/90 px-3 py-1 font-mono text-[11px] font-semibold text-white transition-opacity"
        :style="{ opacity: dragX > 24 ? Math.min(1, dragX / 90) : 0 }"
      >
        → Готово
      </div>

      <div
        class="touch-pan-y"
        :class="isDragging ? '' : 'transition-transform duration-300 ease-out'"
        :style="{
          transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.035}deg)`,
        }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      >
        <FlipCard
          :card="card"
          :flipped="isFlipped"
          @toggle="onToggleFlip"
          @open-timer="(sec) => emit('openTimer', sec)"
        />
      </div>

      <p class="mt-3 text-center font-mono text-[11px] text-ink-muted">
        Тап — переворот · свайп ← пропуск · свайп → готово
      </p>
    </div>

    <!-- One-hand bottom actions (all >= 44px) -->
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-amber-kurazh/35 bg-amber-kurazh/10 px-3 text-xs font-semibold text-amber-bright transition-colors hover:bg-amber-kurazh/20"
          @click="emit('openMission')"
        >
          <EyeOff class="h-4 w-4" />
          <span>Скрытая миссия</span>
          <span
            v-if="completedMissionCount > 0"
            class="rounded-full bg-amber-kurazh/25 px-1.5 font-mono text-[10px]"
          >
            {{ completedMissionCount }}
          </span>
        </button>

        <button
          type="button"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/12 bg-surface px-3 text-xs font-semibold text-ink-primary transition-colors hover:border-white/25"
          @click="emit('openTimer', card.timerSeconds ?? 45)"
        >
          <Timer class="h-4 w-4 text-crimson-text" />
          <span>Таймер {{ card.timerSeconds ?? 45 }} с</span>
        </button>
      </div>

      <div class="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-ink-secondary transition-colors hover:border-white/30 hover:text-ink-primary"
          @click="emit('skip')"
        >
          <SkipForward class="h-4 w-4" />
          <span>Пропустить</span>
        </button>

        <button
          type="button"
          class="btn-crimson inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
          @click="emit('done')"
        >
          <Check class="h-4 w-4" />
          <span>Выполнено</span>
        </button>
      </div>
    </div>
  </section>
</template>
