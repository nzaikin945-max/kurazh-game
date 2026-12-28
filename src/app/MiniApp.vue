<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { Lock, X } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { useGameState } from '@/composables/useGameState'
import { useTelegramWebApp } from '@/composables/useTelegramWebApp'
import { STAGES } from '@/data/stages'
import TmaHeader from '@/components/app/TmaHeader.vue'
import TmaSplash from '@/components/app/TmaSplash.vue'
import TmaStartScreen from '@/components/app/TmaStartScreen.vue'
import TmaGameScreen from '@/components/app/TmaGameScreen.vue'
import TmaSummaryScreen from '@/components/app/TmaSummaryScreen.vue'
import type { StageId } from '@/types/game'

const tg = useTelegramWebApp()
const game = useGameState()
const menuOpen = ref(false)

const stageLabel = computed(
  () => `${game.currentStageMeta.value.code} · ${game.currentStageMeta.value.title}`,
)

function handleBack() {
  tg.hapticSelect()
  if (menuOpen.value) {
    menuOpen.value = false
    return
  }
  game.goStart()
}

watch(
  () => game.state.screen,
  (screen) => {
    tg.setBackButton(screen !== 'start' && screen !== 'splash', handleBack)
  },
  { immediate: true },
)

function handleSelectStage(id: StageId) {
  game.selectStage(id)
  tg.hapticSelect()
  menuOpen.value = false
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

function handleDone() {
  tg.hapticNotification('success')
  game.completeCard()
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  const modeParam =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('mode') : null
  if (tg.startParam.value === 'guess' || modeParam === 'guess') {
    handleStart(1)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="flex min-h-[100dvh] justify-center overscroll-none bg-sims-mint/60 text-sims-ink">
    <div class="relative flex min-h-[100dvh] w-full max-w-[440px] flex-col bg-sims-canvas sm:border-x sm:border-sims-line sm:shadow-sims">
      <TmaHeader
        v-if="game.state.screen !== 'splash'"
        :screen="game.state.screen"
        :stage="game.state.currentStage"
        :stage-label="stageLabel"
        :counter-label="game.cardCounterLabel.value"
        :sympathy="game.state.sympathy"
        :fx="game.floatFx.value"
        @back="handleBack"
        @open-menu="menuOpen = true"
      />

      <main class="flex flex-1 flex-col">
        <TmaSplash v-if="game.state.screen === 'splash'" />

        <TmaStartScreen
          v-else-if="game.state.screen === 'start'"
          :selected-stage="game.state.currentStage"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          :user-name="tg.userName.value"
          :sympathy="game.state.sympathy"
          @start="handleStart"
          @unlock-demo="() => { game.unlockAllDemoStages(); tg.hapticImpact('light') }"
          @select-stage="(id) => { game.state.currentStage = id; tg.hapticSelect() }"
        />

        <TmaGameScreen
          v-else-if="game.state.screen === 'game'"
          :card="game.currentCard.value"
          :can-go-prev="game.canGoPrev.value"
          @prev="() => { game.prevCard(); tg.hapticImpact('light') }"
          @skip="() => { game.skipCard(); tg.hapticSelect() }"
          @done="handleDone"
          @timer-complete="() => tg.hapticNotification('success')"
        />

        <TmaSummaryScreen
          v-else
          :sympathy="game.state.sympathy"
          :completed-count="game.state.completedCardIds.length"
          :stage="game.state.currentStage"
          @choose-stage="() => { game.goStart(); tg.hapticSelect() }"
          @replay="() => { game.resetGame(); game.startGame(1); tg.hapticImpact('medium') }"
          @share="() => { tg.hapticImpact('light'); tg.shareBot() }"
        />
      </main>
    </div>

    <Teleport to="body">
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-sims-ink/35 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Стадии игры"
        @click.self="menuOpen = false"
      >
        <div class="w-full max-w-[440px] rounded-t-[20px] border border-sims-line bg-sims-white p-5 shadow-sims sm:rounded-[20px]">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <PlumbobDiamond :stage="game.state.currentStage" size="sm" />
              <h2 class="text-base font-semibold text-sims-ink">Пять стадий</h2>
            </div>
            <button
              type="button"
              class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-sims-line text-sims-muted transition-colors hover:bg-sims-mint hover:text-sims-ink"
              aria-label="Закрыть"
              @click="menuOpen = false"
            >
              <X class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div class="mt-4 divide-y divide-sims-line">
            <button
              v-for="stage in STAGES"
              :key="stage.id"
              type="button"
              class="flex min-h-[48px] w-full cursor-pointer items-center justify-between py-3 text-left text-sm transition-colors hover:bg-sims-canvas"
              @click="handleSelectStage(stage.id)"
            >
              <span class="flex items-center gap-3">
                <span class="font-mono text-xs font-medium text-sims-green-ink">{{ stage.code }}</span>
                <span :class="game.state.currentStage === stage.id ? 'font-semibold text-sims-green-ink' : 'font-medium text-sims-ink'">
                  {{ stage.title }}
                </span>
                <span class="text-xs text-sims-muted">{{ stage.moodLabel }}</span>
              </span>
              <Lock v-if="!game.isStageUnlocked(stage.id)" class="h-3.5 w-3.5 text-sims-dim" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            class="btn-sims-secondary mt-5 min-h-[48px] w-full rounded-[10px] text-sm"
            @click="handleReset"
          >
            Начать заново
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>
