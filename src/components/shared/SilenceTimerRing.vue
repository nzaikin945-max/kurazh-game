<script setup lang="ts">
import { computed, watch } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useSilenceTimer } from '@/composables/useSilenceTimer'

interface Props {
  initialSeconds?: 30 | 45 | 60
  compact?: boolean
  presets?: readonly number[]
}

const props = withDefaults(defineProps<Props>(), {
  initialSeconds: 45,
  compact: false,
  presets: () => [30, 45, 60],
})

const emit = defineEmits<{
  complete: [seconds: number]
}>()

const timer = useSilenceTimer({
  initialSeconds: props.initialSeconds,
  onComplete: () => emit('complete', timer.duration.value),
})

watch(
  () => props.initialSeconds,
  (val) => {
    timer.reset(val)
  },
)

const radius = computed(() => (props.compact ? 58 : 78))
const viewSize = computed(() => (props.compact ? 140 : 184))
const circumference = computed(() => 2 * Math.PI * radius.value)
const strokeOffset = computed(() => circumference.value * (1 - timer.progress.value))

const statusLabel = computed(() => {
  if (timer.isFinished.value) return 'Пауза выдержана'
  if (timer.isRunning.value) return 'Только взгляд. Без слов'
  return 'Готово к старту'
})
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <!-- Preset pills -->
    <div class="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
      <button
        v-for="sec in presets"
        :key="sec"
        type="button"
        class="min-h-[34px] rounded-full px-3.5 font-mono text-xs font-medium transition-colors"
        :class="
          timer.duration.value === sec
            ? 'bg-amber-kurazh/20 text-amber-bright border border-amber-kurazh/45'
            : 'text-ink-secondary hover:text-ink-primary border border-transparent'
        "
        @click="timer.reset(sec)"
      >
        {{ sec }} сек
      </button>
    </div>

    <!-- Circular SVG ring -->
    <div
      class="relative flex items-center justify-center"
      :style="{ width: `${viewSize}px`, height: `${viewSize}px` }"
    >
      <svg
        :width="viewSize"
        :height="viewSize"
        :viewBox="`0 0 ${viewSize} ${viewSize}`"
        class="-rotate-90"
        aria-hidden="true"
      >
        <circle
          :cx="viewSize / 2"
          :cy="viewSize / 2"
          :r="radius"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          :stroke-width="compact ? 6 : 8"
        />
        <circle
          :cx="viewSize / 2"
          :cy="viewSize / 2"
          :r="radius"
          fill="none"
          :stroke="timer.isFinished.value ? '#F59E0B' : '#E11D48'"
          :stroke-width="compact ? 6 : 8"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeOffset"
          class="transition-[stroke-dashoffset] duration-700 ease-linear"
        />
      </svg>

      <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          class="font-mono font-semibold tracking-tight text-ink-primary"
          :class="compact ? 'text-2xl' : 'text-4xl'"
        >
          {{ timer.formattedTime.value }}
        </span>
        <span class="mt-1 max-w-[116px] text-[11px] leading-tight text-ink-muted">
          {{ statusLabel }}
        </span>
      </div>
    </div>

    <!-- Controls -->
    <div class="flex items-center gap-2.5">
      <button
        type="button"
        class="btn-crimson inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold"
        @click="timer.toggle"
      >
        <Pause v-if="timer.isRunning.value" class="h-4 w-4" />
        <Play v-else class="h-4 w-4" />
        <span>{{ timer.isRunning.value ? 'Пауза' : timer.isFinished.value ? 'Ещё раз' : 'Держать тишину' }}</span>
      </button>

      <button
        type="button"
        class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
        aria-label="Сбросить таймер"
        @click="timer.reset()"
      >
        <RotateCcw class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>
