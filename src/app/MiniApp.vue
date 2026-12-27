<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Lock, X } from 'lucide-vue-next'
import { useGameState } from '@/composables/useGameState'
import { useTelegramWebApp } from '@/composables/useTelegramWebApp'
import { STAGES } from '@/data/stages'
import TmaHeader from '@/components/app/TmaHeader.vue'
import TmaStartScreen from '@/components/app/TmaStartScreen.vue'
import TmaGameScreen from '@/components/app/TmaGameScreen.vue'
import HiddenMissionSheet from '@/components/app/HiddenMissionSheet.vue'
import TmaSummaryScreen from '@/components/app/TmaSummaryScreen.vue'
import type { StageId } from '@/types/game'

const tg = useTelegramWebApp()
const game = useGameState()

const menuOpen = ref(false)
const missionOpen = ref(false)

const stageLabel = computed(
  () => `Стадия ${game.state.currentStage} из 5 · ${game.currentStageMeta.value.title}`,
)

function handleBack() {
  tg.hapticSelect()
  if (menuOpen.value) {
    menuOpen.value = false
    return
  }
  if (missionOpen.value) {
    missionOpen.value = false
    return
  }
  game.goStart()
}

watch(
  () => game.state.screen,
  (screen) => {
    tg.setBackButton(screen !== 'start', handleBack)
  },
  { immediate: true },
)

function handleSelectStage(id: StageId) {
  if (game.isStageUnlocked(id)) {
    game.selectStage(id)
    tg.hapticSelect()
    menuOpen.value = false
  } else {
    game.unlockAllDemoStages()
    game.selectStage(id)
    tg.hapticImpact('medium')
    menuOpen.value = false
  }
}

function handleStart(id: StageId) {
  tg.hapticImpact('medium')
  game.startGame(id)
}

function handleReset() {
  tg.hapticSelect()
  game.resetGame()
  menuOpen.value = false
}
</script>

<template>
  <div class="flex min-h-[100dvh] justify-center bg-canvas text-ink-primary">
    <div class="flex min-h-[100dvh] w-full max-w-[440px] flex-col bg-canvas sm:border-x sm:border-white/[0.06]">
      <TmaHeader
        :screen="game.state.screen"
        :stage-label="stageLabel"
        @back="handleBack"
        @open-mission="missionOpen = true"
        @open-menu="menuOpen = true"
      />

      <main class="flex flex-1 flex-col">
        <TmaStartScreen
          v-if="game.state.screen === 'start'"
          :selected-stage="game.state.currentStage"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          @start="handleStart"
          @unlock-demo="() => { game.unlockAllDemoStages(); tg.hapticImpact('light') }"
          @select-stage="(id) => { game.state.currentStage = id; tg.hapticSelect() }"
        />

        <TmaGameScreen
          v-else-if="game.state.screen === 'game'"
          :card="game.currentCard.value"
          :active-side="game.state.activeSide"
          @set-side="(s) => { game.setSide(s); tg.hapticSelect() }"
          @next="() => { game.nextCard(); tg.hapticImpact('medium') }"
          @skip="() => { game.skipCard(); tg.hapticImpact('light') }"
          @timer-complete="() => tg.hapticImpact('heavy')"
          @haptic="(s) => tg.hapticImpact(s)"
        />

        <TmaSummaryScreen
          v-else
          @choose-stage="() => { game.goStart(); tg.hapticSelect() }"
          @replay="() => { game.resetGame(); game.startGame(1); tg.hapticImpact('medium') }"
        />
      </main>
    </div>

    <!-- Minimal Menu / Stage Switcher Sheet -->
    <Teleport to="body">
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Стадии и настройки"
        @click.self="menuOpen = false"
      >
        <div class="safe-pb w-full max-w-[440px] rounded-t-panel border border-white/10 bg-surface p-6 sm:rounded-panel">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-semibold text-ink-primary">Стадии</h2>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-secondary hover:text-ink-primary"
              aria-label="Закрыть меню"
              @click="menuOpen = false"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <button
              v-for="stage in STAGES"
              :key="stage.id"
              type="button"
              class="flex w-full items-center justify-between py-3.5 text-left text-sm"
              @click="handleSelectStage(stage.id)"
            >
              <span class="flex items-center gap-3">
                <span class="font-mono text-xs text-ink-secondary">{{ stage.code }}</span>
                <span
                  :class="game.state.currentStage === stage.id ? 'font-semibold text-wine-muted' : 'text-ink-primary'"
                >
                  {{ stage.title }}
                </span>
              </span>
              <Lock v-if="!game.isStageUnlocked(stage.id)" class="h-3.5 w-3.5 text-ink-secondary" />
            </button>
          </div>

          <div class="mt-5 flex flex-col gap-2">
            <button
              v-if="!game.state.demoUnlockedAll"
              type="button"
              class="btn-wine min-h-[44px] w-full rounded-full text-xs font-semibold"
              @click="() => { game.unlockAllDemoStages(); menuOpen = false }"
            >
              Открыть все стадии для теста
            </button>
            <button
              type="button"
              class="min-h-[44px] w-full rounded-full border border-white/12 text-xs font-medium text-ink-secondary hover:text-ink-primary"
              @click="handleReset"
            >
              Начать заново
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Hidden Task Sheet (only via subtle header icon) -->
    <HiddenMissionSheet
      :open="missionOpen"
      :active-side="game.state.activeSide"
      @close="missionOpen = false"
    />
  </div>
</template>
