<script setup lang="ts">
import { computed, watch } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useSilenceTimer } from '@/composables/useSilenceTimer'

const props = defineProps<{
  seconds: 30 | 45 | 60
  resetKey: string
}>()

const emit = defineEmits<{ complete: [] }>()

const timer = useSilenceTimer({
  initialSeconds: props.seconds,
  onComplete: () => emit('complete'),
})

watch(
  () => [props.seconds, props.resetKey] as const,
  ([sec]) => timer.reset(sec),
)

const radius = 36
const circumference = 2 * Math.PI * radius
const dashOffset = computed(() => circumference * (1 - timer.progress.value))
</script>

<template>
  <div class="flex items-center gap-4 rounded-2xl border border-sims-line bg-sims-mint p-4">
    <div class="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg class="h-full w-full -rotate-90" viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" :r="radius" fill="none" stroke="var(--sims-soft)" stroke-width="6" />
        <circle
          cx="44"
          cy="44"
          :r="radius"
          fill="none"
          stroke="var(--sims-green)"
          stroke-width="6"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          class="transition-[stroke-dashoffset] duration-300 ease-linear"
        />
      </svg>
      <span class="absolute font-mono text-sm font-semibold text-sims-ink">
        {{ timer.formattedTime.value }}
      </span>
    </div>

    <div class="min-w-0 flex-1">
      <p class="text-xs font-semibold text-sims-ink">
        {{ timer.isFinished.value ? 'Пауза завершена' : 'Таймер паузы' }}
      </p>
      <p class="mt-0.5 text-xs text-sims-muted">
        {{ timer.isFinished.value ? 'Можно отмечать ход' : 'Запустите и отложите экран' }}
      </p>

      <div class="mt-3 flex items-center gap-2">
        <button
          type="button"
          class="btn-sims-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs"
          @click="timer.toggle()"
        >
          <Pause v-if="timer.isRunning.value" class="h-3.5 w-3.5" />
          <Play v-else class="h-3.5 w-3.5" />
          <span>{{ timer.isRunning.value ? 'Пауза' : timer.isFinished.value ? 'Ещё раз' : 'Старт' }}</span>
        </button>
        <button
          type="button"
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sims-line bg-sims-white text-sims-muted hover:text-sims-ink"
          aria-label="Сбросить таймер"
          @click="timer.reset(seconds)"
        >
          <RotateCcw class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>
