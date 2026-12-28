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
  <header class="sims-header-glass sticky top-0 z-30 border-b border-sims-line px-4 pb-2.5 pt-3">
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2.5">
        <button
          v-if="screen === 'game'"
          type="button"
          class="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-sims-line bg-sims-white text-sims-muted hover:text-sims-ink"
          aria-label="Назад"
          @click="emit('back')"
        >
          <ArrowLeft class="h-4 w-4" />
        </button>

        <PlumbobDiamond v-else :stage="stage" size="sm" />

        <div class="min-w-0">
          <p class="truncate text-sm font-bold text-sims-ink">
            {{ screen === 'game' ? stageLabel : APP_NAME }}
          </p>
          <p v-if="screen === 'game'" class="font-mono text-xs text-sims-dim">
            Карта {{ counterLabel }}
          </p>
        </div>
      </div>

      <button
        type="button"
        class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-sims-line bg-sims-white text-sims-muted hover:text-sims-ink"
        aria-label="Выбрать стадию"
        @click="emit('openMenu')"
      >
        <Menu class="h-4 w-4" />
      </button>
    </div>

    <div v-if="screen === 'game'" class="mt-2.5">
      <SimsMetersHud :sympathy="sympathy" :stage="stage" :fx="fx" compact />
    </div>
  </header>
</template>
