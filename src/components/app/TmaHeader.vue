<script setup lang="ts">
import { ArrowLeft, Menu, Sparkles } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { APP_NAME } from '@/config/brand'
import type { FloatFx, StageId, TmaScreen } from '@/types/game'

defineProps<{
  screen: TmaScreen
  stage: StageId
  stageLabel: string
  counterLabel: string
  contact: number
  chemistry: number
  fx: FloatFx[]
}>()

const emit = defineEmits<{
  back: []
  openWhim: []
  openMenu: []
}>()
</script>

<template>
  <header class="sims-header-glass sticky top-0 z-30 border-b border-white/[0.08] px-4 pb-2.5 pt-3">
    <div class="flex items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2">
        <button
          v-if="screen === 'game'"
          type="button"
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-sims-surface text-sims-muted hover:text-sims-ink"
          aria-label="Назад"
          @click="emit('back')"
        >
          <ArrowLeft class="h-4 w-4" />
        </button>

        <PlumbobDiamond v-else :stage="stage" size="sm" />

        <div class="min-w-0">
          <p class="truncate text-sm font-extrabold text-sims-ink">
            {{ screen === 'game' ? stageLabel : APP_NAME }}
          </p>
          <p v-if="screen === 'game'" class="font-mono text-[10px] text-sims-dim">
            Карта {{ counterLabel }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="inline-flex h-9 items-center gap-1.5 rounded-xl border border-sims-amber/30 bg-sims-amber/10 px-2.5 text-[11px] font-bold text-sims-amber transition-colors hover:bg-sims-amber/20"
          aria-label="Тайные желания"
          @click="emit('openWhim')"
        >
          <Sparkles class="h-3.5 w-3.5" />
          <span class="hidden min-[360px]:inline">Желание</span>
        </button>

        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-sims-surface text-sims-muted hover:text-sims-ink"
          aria-label="Меню мудлетов"
          @click="emit('openMenu')"
        >
          <Menu class="h-4 w-4" />
        </button>
      </div>
    </div>

    <div v-if="screen === 'game'" class="mt-2.5">
      <SimsMetersHud
        :contact="contact"
        :chemistry="chemistry"
        :stage="stage"
        :fx="fx"
        compact
      />
    </div>
  </header>
</template>
