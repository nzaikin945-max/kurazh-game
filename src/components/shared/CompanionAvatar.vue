<script setup lang="ts">
import { computed } from 'vue'
import { BRAND } from '@/config/brand'
import type { ActiveSide } from '@/types/game'

const props = withDefaults(
  defineProps<{
    side: ActiveSide
    mood?: 'calm' | 'tease'
    line?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    mood: 'calm',
    line: '',
    size: 'md',
  },
)

const base = import.meta.env.BASE_URL

const src = computed(() => {
  const file = props.mood === 'tease' ? `${props.side}-tease.webp` : `${props.side}.webp`
  return `${base}characters/${file}`
})

const info = computed(() => BRAND.companions[props.side])

const frameClass = computed(() => {
  if (props.size === 'sm') return 'h-11 w-11 rounded-xl'
  if (props.size === 'lg') return 'h-24 w-24 rounded-2xl sm:h-28 sm:w-28'
  return 'h-14 w-14 rounded-2xl'
})

const ringClass = computed(() =>
  props.side === 'he' ? 'ring-sims-cyan/50' : 'ring-sims-amber/50',
)
</script>

<template>
  <div class="flex items-start gap-3">
    <div
      class="shrink-0 overflow-hidden bg-sims-surface ring-2"
      :class="[frameClass, ringClass]"
    >
      <img
        :src="src"
        :alt="info.name"
        decoding="async"
        class="h-full w-full object-cover object-top"
      />
    </div>

    <div v-if="line" class="min-w-0 flex-1 rounded-2xl border border-white/[0.09] bg-sims-elevated px-3.5 py-2.5">
      <div class="flex items-center gap-2">
        <span
          class="text-xs font-extrabold"
          :class="side === 'he' ? 'text-sims-cyan' : 'text-sims-amber'"
        >
          {{ info.name }}
        </span>
        <span class="font-mono text-[10px] text-sims-dim">
          {{ side === 'he' ? 'подсказка' : 'реплика' }}
        </span>
      </div>
      <p class="mt-0.5 text-xs leading-relaxed text-sims-ink/90 sm:text-[13px]">
        {{ line }}
      </p>
    </div>
  </div>
</template>
