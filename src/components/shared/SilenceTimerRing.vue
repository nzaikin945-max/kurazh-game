<script setup lang="ts">
import { computed, watch } from 'vue'
import { Pause, Play, RotateCcw } from 'lucide-vue-next'
import { useSilenceTimer } from '@/composables/useSilenceTimer'

const props = defineProps<{
  seconds: 30 | 45 | 60
  resetKey: string
}>()

const emit = defineEmits<{
  complete: []
}>()

const timer = useSilenceTimer({
  initialSeconds: props.seconds,
  onComplete: () => emit('complete'),
})

watch(
  () => [props.seconds, props.resetKey] as const,
  ([sec]) => {
    timer.reset(sec)
  },
)

const radius = 38
const circumference = 2 * Math.PI * radius
const dashOffset = computed(() => circumference * (1 - timer.progress.value))
const strokeColor = computed(() => (timer.isFinished.value ? '#22C55E' : '#38BDF8'))
</script>

<template>
  <div class="flex items-center gap-4 rounded-2xl border border-sims-cyan/25 bg-sims-bg/75 p-3.5">
    <div class="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg class="h-full w-full -rotate-90" viewBox="0 0 92 92" aria-hidden="true">
        <circle
          cx="46"
          cy="46"
          :r="radius"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          stroke-width="6"
        />
        <circle
          cx="46"
          cy="46"
          :r="radius"
          fill="none"
          :stroke="strokeColor"
          stroke-width="6"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          class="transition-[stroke-dashoffset,stroke] duration-300 ease-linear"
        />
      </svg>
      <span class="absolute font-mono text-base font-bold text-sims-ink">
        {{ timer.formattedTime.value }}
      </span>
    </div>

    <div class="min-w-0 flex-1">
      <p class="text-xs font-extrabold text-sims-ink">
        {{ timer.isFinished.value ? 'Время вышло — держим паузу' : 'Таймер контакта' }}
      </p>
      <p class="mt-0.5 text-[11px] text-sims-muted">
        {{ timer.isFinished.value ? 'Нажмите «Сделали ++», чтобы забрать бонус' : 'Просто запустите и не смотрите в экран' }}
      </p>

      <div class="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          class="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-sims-cyan px-3.5 text-xs font-extrabold text-[#082F49] transition-colors hover:bg-sky-300"
          @click="timer.toggle()"
        >
          <Pause v-if="timer.isRunning.value" class="h-3.5 w-3.5" />
          <Play v-else class="h-3.5 w-3.5" />
          <span>{{ timer.isRunning.value ? 'Пауза' : timer.isFinished.value ? 'Ещё раз' : 'Старт' }}</span>
        </button>

        <button
          type="button"
          class="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/15 text-sims-muted hover:text-sims-ink"
          aria-label="Сбросить таймер"
          @click="timer.reset(seconds)"
        >
          <RotateCcw class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </div>
</template>
