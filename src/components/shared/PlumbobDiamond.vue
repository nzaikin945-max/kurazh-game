<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    stage?: number
    size?: 'sm' | 'md' | 'lg'
    bob?: boolean
  }>(),
  {
    stage: 1,
    size: 'md',
    bob: false,
  },
)

const STAGE_COLORS: Record<number, { main: string; light: string; deep: string }> = {
  1: { main: '#22C55E', light: '#86EFAC', deep: '#15803D' },
  2: { main: '#10B981', light: '#6EE7B7', deep: '#047857' },
  3: { main: '#38BDF8', light: '#BAE6FD', deep: '#0284C7' },
  4: { main: '#F59E0B', light: '#FDE68A', deep: '#B45309' },
  5: { main: '#F97316', light: '#FED7AA', deep: '#C2410C' },
}

const palette = computed(() => STAGE_COLORS[props.stage] ?? STAGE_COLORS[1])
const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-6 w-5'
  if (props.size === 'lg') return 'h-12 w-9'
  return 'h-8 w-6'
})
</script>

<template>
  <svg
    viewBox="0 0 36 48"
    fill="none"
    class="shrink-0 transition-transform duration-300"
    :class="[sizeClass, bob ? 'animate-diamond-bob' : '']"
    aria-hidden="true"
  >
    <path d="M18 2L33 24L18 46L3 24L18 2Z" :fill="palette.main" />
    <path d="M18 2L25 24L18 46L11 24L18 2Z" :fill="palette.light" fill-opacity="0.45" />
    <path d="M3 24H33L18 46L3 24Z" :fill="palette.deep" fill-opacity="0.38" />
    <path d="M18 11L22 24L18 37L14 24L18 11Z" fill="#F8FAFC" fill-opacity="0.32" />
  </svg>
</template>
