<script setup lang="ts">
import { computed, useId } from 'vue'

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

const uid = useId()
const darkGradId = computed(() => `sym-dark-${uid}`)
const rubyGradId = computed(() => `sym-ruby-${uid}`)

const clampedStage = computed(() => Math.min(5, Math.max(1, props.stage ?? 1)))
const leftCx = computed(() => 10 + clampedStage.value * 1.8)
const rightCx = computed(() => 38 - clampedStage.value * 1.8)

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-5 w-10'
  if (props.size === 'lg') return 'h-10 w-20'
  return 'h-7 w-14'
})
</script>

<template>
  <svg
    viewBox="0 0 48 24"
    class="shrink-0"
    :class="sizeClass"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="darkGradId" cx="34%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#6B5A80" />
        <stop offset="48%" stop-color="#201A2B" />
        <stop offset="100%" stop-color="#110D18" />
      </radialGradient>
      <radialGradient :id="rubyGradId" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#F9A8C2" />
        <stop offset="42%" stop-color="#B3164F" />
        <stop offset="100%" stop-color="#6D0A30" />
      </radialGradient>
    </defs>
    <circle
      :cx="leftCx"
      cy="12"
      r="7.2"
      :fill="`url(#${darkGradId})`"
      class="transition-[cx] duration-300 ease-out"
    />
    <circle
      :cx="rightCx"
      cy="12"
      r="7.2"
      :fill="`url(#${rubyGradId})`"
      style="mix-blend-mode: multiply"
      class="transition-[cx] duration-300 ease-out"
    />
  </svg>
</template>
