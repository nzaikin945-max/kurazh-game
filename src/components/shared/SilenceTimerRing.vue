<script setup lang="ts">
import { computed, watch } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useSilenceTimer } from '@/composables/useSilenceTimer'

const props = defineProps<{
  seconds: 30 | 45 | 60
  accent?: 'blue' | 'berry' | 'orange'
}>()

const emit = defineEmits<{
  complete: []
}>()

const timer = useSilenceTimer({
  initialSeconds: props.seconds,
  onComplete: () => emit('complete'),
})

watch(
  () => props.seconds,
  (v) => timer.reset(v),
)

const strokeColor = computed(() => {
  if (props.accent === 'blue') return '#2563EB'
  if (props.accent === 'orange') return '#EA580C'
  return '#D81B60'
})

const btnClass = computed(() => {
  if (props.accent === 'blue') return 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
  if (props.accent === 'orange') return 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
  return 'btn-berry'
})

const size = 76
const radius = 32
const circumference = 2 * Math.PI * radius
const offset = computed(() => circumference * (1 - timer.progress.value))
</script>

<template>
  <div
    class="flex items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white/90 px-4 py-3 shadow-sm"
    @click.stop
  >
    <div class="flex items-center gap-3.5">
      <div class="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center">
        <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="-rotate-90" aria-hidden="true">
          <circle :cx="size / 2" :cy="size / 2" :r="radius" fill="none" stroke="#F1E4EA" stroke-width="5" />
          <circle
            :cx="size / 2"
            :cy="size / 2"
            :r="radius"
            fill="none"
            :stroke="strokeColor"
            stroke-width="5"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="offset"
            class="transition-[stroke-dashoffset] duration-700 ease-linear"
          />
        </svg>
        <span class="absolute font-mono text-sm font-semibold text-plum-ink">
          {{ timer.formattedTime.value }}
        </span>
      </div>

      <div>
        <p class="text-xs font-bold text-plum-ink">
          {{ timer.isFinished.value ? 'Готово' : timer.isRunning.value ? 'Таймер идёт' : 'Таймер паузы' }}
        </p>
        <p class="text-[11px] text-plum-secondary">
          {{ timer.isFinished.value ? 'Можно идти дальше' : `${seconds} сек без спешки` }}
        </p>
      </div>
    </div>

    <div class="flex items-center gap-1.5">
      <button
        type="button"
        class="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all"
        :class="btnClass"
        @click.stop="timer.toggle"
      >
        <Pause v-if="timer.isRunning.value" class="h-3.5 w-3.5" />
        <Play v-else class="h-3.5 w-3.5" />
        <span>{{ timer.isRunning.value ? 'Пауза' : 'Старт' }}</span>
      </button>
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blush-border bg-white text-plum-secondary hover:text-plum-ink"
        aria-label="Сбросить таймер"
        @click.stop="timer.reset()"
      >
        <RotateCcw class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
</template>
