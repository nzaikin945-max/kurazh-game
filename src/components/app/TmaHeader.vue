<script setup lang="ts">
import { ArrowLeft, EyeOff, SlidersHorizontal } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import type { TmaScreen } from '@/types/game'

defineProps<{
  screen: TmaScreen
  stageLabel: string
  counterLabel: string
}>()

const emit = defineEmits<{
  back: []
  openMission: []
  openMenu: []
}>()

const landingUrl = import.meta.env.BASE_URL
</script>

<template>
  <header class="header-blush safe-pt sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-blush-border px-4">
    <button
      v-if="screen !== 'start' && screen !== 'splash'"
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-full text-plum-secondary transition-colors hover:bg-berry-soft hover:text-berry"
      aria-label="Назад"
      @click="emit('back')"
    >
      <ArrowLeft class="h-5 w-5" />
    </button>
    <a
      v-else
      :href="landingUrl"
      class="inline-flex h-10 items-center gap-1 rounded-full px-2 text-xs font-semibold text-plum-secondary hover:text-berry"
    >
      <ArrowLeft class="h-4 w-4" />
      <span>Сайт</span>
    </a>

    <div class="min-w-0 flex-1 text-center">
      <p v-if="screen === 'game'" class="truncate text-xs font-bold text-plum-ink">
        {{ stageLabel }}
      </p>
      <p v-else class="font-serif-italic text-lg font-semibold text-plum-ink">
        {{ BRAND.name }}
      </p>
      <p v-if="screen === 'game'" class="font-mono text-[10px] text-plum-secondary">
        Карта {{ counterLabel }}
      </p>
    </div>

    <div class="flex items-center gap-1">
      <button
        v-if="screen === 'game'"
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full text-plum-secondary transition-colors hover:bg-berry-soft hover:text-berry"
        aria-label="Секретное задание"
        @click="emit('openMission')"
      >
        <EyeOff class="h-[18px] w-[18px]" />
      </button>

      <button
        v-if="screen === 'game'"
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full text-plum-secondary transition-colors hover:bg-berry-soft hover:text-berry"
        aria-label="Главы и меню"
        @click="emit('openMenu')"
      >
        <SlidersHorizontal class="h-[18px] w-[18px]" />
      </button>

      <span v-else class="rounded-full bg-berry-soft px-2.5 py-1 font-mono text-[10px] font-bold text-berry">
        {{ BRAND.age }}
      </span>
    </div>
  </header>
</template>
