<script setup lang="ts">
import { ArrowLeft, EyeOff, SlidersHorizontal } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import type { TmaScreen } from '@/types/game'

interface Props {
  screen: TmaScreen
  stageLabel: string
}

defineProps<Props>()

const emit = defineEmits<{
  back: []
  openMission: []
  openMenu: []
}>()

const landingUrl = import.meta.env.BASE_URL
</script>

<template>
  <header class="safe-pt sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-white/[0.06] bg-canvas px-4">
    <button
      v-if="screen !== 'start'"
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-white/[0.05] hover:text-ink-primary"
      aria-label="Назад"
      @click="emit('back')"
    >
      <ArrowLeft class="h-[18px] w-[18px]" />
    </button>
    <a
      v-else
      :href="landingUrl"
      class="inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
    >
      <ArrowLeft class="h-4 w-4" />
      <span>Сайт</span>
    </a>

    <div class="min-w-0 flex-1 text-center">
      <p class="truncate text-xs font-medium text-ink-primary">
        {{ screen === 'game' ? stageLabel : BRAND.name }}
      </p>
    </div>

    <div class="flex items-center gap-1">
      <button
        v-if="screen === 'game'"
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-white/[0.05] hover:text-ink-primary"
        aria-label="Секретное задание"
        @click="emit('openMission')"
      >
        <EyeOff class="h-[18px] w-[18px]" />
      </button>

      <button
        v-if="screen === 'game'"
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-white/[0.05] hover:text-ink-primary"
        aria-label="Меню и стадии"
        @click="emit('openMenu')"
      >
        <SlidersHorizontal class="h-[18px] w-[18px]" />
      </button>

      <span v-else class="inline-flex h-10 w-10 items-center justify-center font-mono text-[11px] text-ink-secondary">
        {{ BRAND.age }}
      </span>
    </div>
  </header>
</template>
