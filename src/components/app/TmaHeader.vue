<script setup lang="ts">
import { ArrowLeft, Menu } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { APP_NAME } from '@/config/brand'
import type { FloatFx, StageId, TmaScreen } from '@/types/game'

defineProps<{
  screen: TmaScreen
  stage: StageId
  stageLabel: string
  counterLabel: string
  sympathy: number
  fx: FloatFx[]
}>()

const emit = defineEmits<{
  back: []
  openMenu: []
}>()
</script>

<template>
  <header class="sims-header-glass safe-pt sticky top-0 z-30 border-b border-sims-line px-4 pb-3">
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-3">
        <button
          v-if="screen === 'game'"
          type="button"
          class="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-sims-line bg-sims-white text-sims-muted transition-colors hover:border-sims-line-strong hover:bg-sims-mint hover:text-sims-ink active:bg-sims-soft"
          aria-label="Назад"
          @click="emit('back')"
        >
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        </button>

        <PlumbobDiamond v-else :stage="stage" size="sm" />

        <div class="min-w-0">
          <p class="truncate leading-tight text-sims-ink" :class="screen === 'game' ? 'text-sm font-semibold' : 'font-serif-italic text-xl font-semibold'">
            {{ screen === 'game' ? stageLabel : APP_NAME }}
          </p>
          <p v-if="screen === 'game'" class="mt-0.5 font-mono text-xs tabular-nums text-sims-dim">
            Карта {{ counterLabel }}
          </p>
        </div>
      </div>

      <button
        type="button"
        class="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-sims-line bg-sims-white text-sims-muted transition-colors hover:border-sims-line-strong hover:bg-sims-mint hover:text-sims-ink active:bg-sims-soft"
        aria-label="Выбрать стадию"
        @click="emit('openMenu')"
      >
        <Menu class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <div v-if="screen === 'game'" class="mt-3">
      <SimsMetersHud :sympathy="sympathy" :stage="stage" :fx="fx" compact />
    </div>
  </header>
</template>
