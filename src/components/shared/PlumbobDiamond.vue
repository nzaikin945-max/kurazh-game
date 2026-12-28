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
    class="shrink-0"
    :class="[sizeClass, bob ? 'animate-float-gentle' : '']"
    aria-hidden="true"
  >
    <path d="M18 2L33 24L18 46L3 24L18 2Z" fill="#16A34A" />
    <path d="M18 2L25 24L18 46L11 24L18 2Z" fill="#4ADE80" fill-opacity="0.52" />
    <path d="M3 24H33L18 46L3 24Z" fill="#14532D" fill-opacity="0.28" />
    <path d="M18 11L22 24L18 37L14 24L18 11Z" fill="#FFFFFF" fill-opacity="0.34" />
  </svg>
</template>
