import { ref, computed, onUnmounted } from 'vue'

export interface UseSilenceTimerOptions {
  initialSeconds?: number
  onComplete?: () => void
}

export function useSilenceTimer(options: UseSilenceTimerOptions = {}) {
  const duration = ref(options.initialSeconds ?? 45)
  const remaining = ref(duration.value)
  const isRunning = ref(false)
  const isFinished = ref(false)

  let intervalId: number | null = null

  const progress = computed(() => {
    if (duration.value <= 0) return 0
    return Math.min(1, Math.max(0, (duration.value - remaining.value) / duration.value))
  })

  const formattedTime = computed(() => {
    const mins = Math.floor(remaining.value / 60)
    const secs = remaining.value % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  })

  function clearTick() {
    if (intervalId !== null) {
      window.clearInterval(intervalId)
      intervalId = null
    }
  }

  function start() {
    if (isRunning.value) return
    if (remaining.value <= 0) {
      remaining.value = duration.value
      isFinished.value = false
    }
    isRunning.value = true
    isFinished.value = false
    intervalId = window.setInterval(() => {
      if (remaining.value <= 1) {
        remaining.value = 0
        isRunning.value = false
        isFinished.value = true
        clearTick()
        options.onComplete?.()
      } else {
        remaining.value -= 1
      }
    }, 1000)
  }

  function pause() {
    isRunning.value = false
    clearTick()
  }

  function toggle() {
    if (isRunning.value) {
      pause()
    } else {
      start()
    }
  }

  function reset(newDuration?: number) {
    pause()
    if (typeof newDuration === 'number' && newDuration > 0) {
      duration.value = newDuration
    }
    remaining.value = duration.value
    isFinished.value = false
  }

  onUnmounted(clearTick)

  return {
    duration,
    remaining,
    isRunning,
    isFinished,
    progress,
    formattedTime,
    start,
    pause,
    toggle,
    reset,
  }
}
