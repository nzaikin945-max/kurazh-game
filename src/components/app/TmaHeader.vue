<script setup lang="ts">
import { ArrowLeft, Flag, Flame, Timer } from 'lucide-vue-next'
import type { TmaScreen } from '@/types/game'

interface Props {
  screen: TmaScreen
  kurazhScore: number
  kurazhPercent: number
  kurazhRank: string
  isTelegram: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  back: []
  openTimer: []
  openSummary: []
}>()

const landingUrl = import.meta.env.BASE_URL
</script>

<template>
  <header
    class="safe-pt sticky top-0 z-30 border-b border-white/[0.08] bg-obsidian/90 px-4 pb-3 backdrop-blur-md"
  >
    <div class="flex items-center justify-between gap-2">
      <button
        v-if="screen !== 'start'"
        type="button"
        class="inline-flex h-10 min-w-[40px] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-colors hover:text-ink-primary"
        aria-label="Назад"
        @click="emit('back')"
      >
        <ArrowLeft class="h-4 w-4" />
      </button>
      <a
        v-else
        :href="landingUrl"
        class="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
      >
        <ArrowLeft class="h-3.5 w-3.5" />
        <span>Сайт</span>
      </a>

      <div class="flex flex-col items-center">
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 rotate-45 bg-crimson"></span>
          <span class="font-display text-sm font-bold tracking-[0.06em] text-ink-primary">
            КУРАЖ
          </span>
        </div>
        <span class="font-mono text-[10px] text-ink-muted">
          {{ isTelegram ? 'Telegram Mini App' : 'Браузерное демо' }}
        </span>
      </div>

      <div class="flex items-center gap-1.5">
        <button
          v-if="screen === 'game'"
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-kurazh/35 bg-amber-kurazh/15 text-amber-bright transition-colors hover:bg-amber-kurazh/25"
          aria-label="Открыть таймер тишины"
          @click="emit('openTimer')"
        >
          <Timer class="h-4 w-4" />
        </button>
        <button
          v-if="screen === 'game'"
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary transition-colors hover:text-ink-primary"
          aria-label="Итог вечера"
          @click="emit('openSummary')"
        >
          <Flag class="h-4 w-4" />
        </button>
        <span
          v-if="screen !== 'game'"
          class="inline-flex h-10 items-center rounded-full border border-crimson/35 bg-crimson/10 px-3 font-mono text-[11px] font-semibold text-crimson-text"
        >
          18+
        </span>
      </div>
    </div>

    <!-- Kurazh Meter -->
    <div v-if="screen === 'game'" class="mt-3">
      <div class="mb-1 flex items-center justify-between font-mono text-[10px]">
        <span class="inline-flex items-center gap-1 text-ink-secondary">
          <Flame class="h-3 w-3 text-amber-kurazh" />
          {{ kurazhRank }}
        </span>
        <span class="text-amber-bright">{{ kurazhScore }} очк · {{ kurazhPercent }}%</span>
      </div>
      <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <div
          class="h-full rounded-full bg-gradient-to-r from-amber-kurazh via-crimson-text to-crimson transition-all duration-500"
          :style="{ width: `${Math.max(4, kurazhPercent)}%` }"
        ></div>
      </div>
    </div>
  </header>
</template>
