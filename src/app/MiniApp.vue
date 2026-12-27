<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { Lock, X } from 'lucide-vue-next'
import { useGameState } from '@/composables/useGameState'
import { useTelegramWebApp } from '@/composables/useTelegramWebApp'
import { STAGES } from '@/data/stages'
import TmaHeader from '@/components/app/TmaHeader.vue'
import TmaSplash from '@/components/app/TmaSplash.vue'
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
  () => `Глава ${game.currentStageMeta.value.code} · ${game.currentStageMeta.value.title}`,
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

function handleStartGuess() {
  tg.hapticImpact('medium')
  game.startGame(1, 's1-c1')
}

function handleReset() {
  tg.hapticSelect()
  game.resetGame()
  menuOpen.value = false
}

onMounted(() => {
  const modeParam =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('mode') : null
  if (tg.startParam.value === 'guess' || modeParam === 'guess') {
    handleStartGuess()
  }
})
</script>

<template>
  <div class="flex min-h-[100dvh] justify-center overscroll-none bg-[#FCEBF2]/45 text-plum-ink">
    <div class="flex min-h-[100dvh] w-full max-w-[440px] flex-col bg-blush sm:border-x sm:border-blush-border sm:shadow-berry-soft">
      <TmaHeader
        v-if="game.state.screen !== 'splash'"
        :screen="game.state.screen"
        :stage-label="stageLabel"
        :counter-label="game.cardCounterLabel.value"
        @back="handleBack"
        @open-mission="missionOpen = true"
        @open-menu="menuOpen = true"
      />

      <main class="flex flex-1 flex-col">
        <TmaSplash v-if="game.state.screen === 'splash'" />

        <TmaStartScreen
          v-else-if="game.state.screen === 'start'"
          :selected-stage="game.state.currentStage"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          :user-name="tg.userName.value"
          @start="handleStart"
          @start-guess="handleStartGuess"
          @unlock-demo="() => { game.unlockAllDemoStages(); tg.hapticImpact('light') }"
          @select-stage="(id) => { game.state.currentStage = id; tg.hapticSelect() }"
        />

        <TmaGameScreen
          v-else-if="game.state.screen === 'game'"
          :card="game.currentCard.value"
          :active-side="game.state.activeSide"
          :can-go-prev="game.canGoPrev.value"
          @set-side="(s) => { game.setSide(s); tg.hapticSelect() }"
          @prev="() => { game.prevCard(); tg.hapticImpact('light') }"
          @next="() => { game.nextCard(); tg.hapticImpact('medium') }"
          @timer-complete="() => tg.hapticNotification('success')"
          @haptic="(s) => tg.hapticImpact(s)"
        />

        <TmaSummaryScreen
          v-else
          @choose-stage="() => { game.goStart(); tg.hapticSelect() }"
          @replay="() => { game.resetGame(); game.startGame(1); tg.hapticImpact('medium') }"
          @share="() => { tg.hapticImpact('light'); tg.shareBot() }"
        />
      </main>
    </div>

    <!-- Chapter Switcher Sheet -->
    <Teleport to="body">
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-plum-night/50 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Главы и меню"
        @click.self="menuOpen = false"
      >
        <div class="safe-pb w-full max-w-[440px] rounded-t-[28px] border border-blush-border bg-white p-6 shadow-berry sm:rounded-[28px]">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-extrabold text-plum-ink">Пять глав</h2>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blush-border text-plum-secondary hover:text-plum-ink"
              aria-label="Закрыть"
              @click="menuOpen = false"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="mt-4 divide-y divide-blush-border">
            <button
              v-for="stage in STAGES"
              :key="stage.id"
              type="button"
              class="flex w-full items-center justify-between py-3.5 text-left text-sm"
              @click="handleSelectStage(stage.id)"
            >
              <span class="flex items-center gap-3">
                <span class="font-mono text-xs font-bold text-berry">{{ stage.code }}</span>
                <span
                  :class="game.state.currentStage === stage.id ? 'font-bold text-berry' : 'font-medium text-plum-ink'"
                >
                  {{ stage.title }}
                </span>
              </span>
              <Lock v-if="!game.isStageUnlocked(stage.id)" class="h-3.5 w-3.5 text-plum-muted" />
            </button>
          </div>

          <button
            type="button"
            class="btn-outline-blush mt-5 min-h-[44px] w-full rounded-full text-xs font-bold"
            @click="handleReset"
          >
            Начать заново
          </button>
        </div>
      </div>
    </Teleport>

    <HiddenMissionSheet
      :open="missionOpen"
      :active-side="game.state.activeSide"
      @close="missionOpen = false"
    />
  </div>
</template>
