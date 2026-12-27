<script setup lang="ts">
import { computed, watch } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useSilenceTimer } from '@/composables/useSilenceTimer'

interface Props {
  seconds: 30 | 45 | 60
}

const props = defineProps<Props>()

const emit = defineEmits<{
  complete: []
}>()

const timer = useSilenceTimer({
  initialSeconds: props.seconds,
  onComplete: () => emit('complete'),
})

watch(
  () => props.seconds,
  (val) => timer.reset(val),
)

const size = 96
const radius = 42
const circumference = 2 * Math.PI * radius
const strokeOffset = computed(() => circumference * (1 - timer.progress.value))
</script>

<template>
  <div
    class="flex items-center justify-center gap-5 rounded-2xl border border-white/[0.08] bg-[#101013] px-5 py-4"
    @click.stop
  >
    <div class="relative flex h-[96px] w-[96px] shrink-0 items-center justify-center">
      <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="-rotate-90" aria-hidden="true">
        <circle
          :cx="size / 2"
          :cy="size / 2"
          :r="radius"
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          stroke-width="3"
        />
        <circle
          :cx="size / 2"
          :cy="size / 2"
          :r="radius"
          fill="none"
          stroke="#B91C3C"
          stroke-width="3"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeOffset"
          class="transition-[stroke-dashoffset] duration-700 ease-linear"
        />
      </svg>
      <span class="absolute font-mono text-lg font-medium text-ink-primary">
        {{ timer.formattedTime.value }}
      </span>
    </div>

    <div class="flex flex-col items-start gap-2.5">
      <p class="text-xs text-ink-secondary">
        {{ timer.isFinished.value ? 'Пауза завершена' : timer.isRunning.value ? 'Идёт отсчёт' : `${seconds} секунд без слов` }}
      </p>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="btn-wine inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
          @click.stop="timer.toggle"
        >
          <Pause v-if="timer.isRunning.value" class="h-3.5 w-3.5" />
          <Play v-else class="h-3.5 w-3.5" />
          <span>{{ timer.isRunning.value ? 'Пауза' : timer.isFinished.value ? 'Ещё раз' : 'Запустить' }}</span>
        </button>
        <button
          type="button"
          class="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-colors hover:border-white/25 hover:text-ink-primary"
          aria-label="Сбросить таймер"
          @click.stop="timer.reset()"
        >
          <RotateCcw class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </div>
</template>
