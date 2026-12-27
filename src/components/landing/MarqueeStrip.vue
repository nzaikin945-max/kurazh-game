<script setup lang="ts">
import { MARQUEE_WORDS } from '@/data/landing'
</script>

<template>
  <div
    class="relative z-10 overflow-hidden border-y border-white/[0.08] bg-surface/60 py-4"
    aria-label="Ключевые принципы игры"
  >
    <!-- Desktop marquee -->
    <div class="marquee-track hidden md:flex">
      <div
        v-for="repeat in 2"
        :key="repeat"
        class="flex shrink-0 items-center gap-8 pr-8"
        :aria-hidden="repeat === 2"
      >
        <template v-for="word in MARQUEE_WORDS" :key="`${repeat}-${word}`">
          <span class="font-display text-sm font-semibold tracking-[0.14em] text-ink-secondary">
            {{ word }}
          </span>
          <span class="h-1.5 w-1.5 rotate-45 bg-crimson"></span>
        </template>
      </div>
    </div>

    <!-- Mobile static wrap (clean readability without motion jitter) -->
    <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 md:hidden">
      <template v-for="(word, idx) in MARQUEE_WORDS" :key="word">
        <span class="font-display text-[11px] font-semibold tracking-[0.1em] text-ink-secondary">
          {{ word }}
        </span>
        <span v-if="idx < MARQUEE_WORDS.length - 1" class="h-1 w-1 rotate-45 bg-crimson"></span>
      </template>
    </div>
  </div>
</template>
