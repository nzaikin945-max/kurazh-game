<script setup lang="ts">
import { ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useGameState } from '@/composables/useGameState'
import { useTelegramWebApp } from '@/composables/useTelegramWebApp'
import { PUBLIC_APP_URL } from '@/data/landing'
import FilmGrainOverlay from '@/components/shared/FilmGrainOverlay.vue'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import TmaHeader from '@/components/app/TmaHeader.vue'
import TmaStartScreen from '@/components/app/TmaStartScreen.vue'
import TmaGameScreen from '@/components/app/TmaGameScreen.vue'
import HiddenMissionSheet from '@/components/app/HiddenMissionSheet.vue'
import TmaSummaryScreen from '@/components/app/TmaSummaryScreen.vue'
import type { HiddenMission, StageId } from '@/types/game'

const tg = useTelegramWebApp()
const game = useGameState()

const timerOpen = ref(false)
const timerSeconds = ref<30 | 45 | 60>(45)
const missionOpen = ref(false)
const toastText = ref<string | null>(null)
let toastTimer: number | null = null

function showToast(msg: string) {
  toastText.value = msg
  if (toastTimer) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toastText.value = null
  }, 2400)
}

function handleBack() {
  tg.hapticSelect()
  if (timerOpen.value) {
    timerOpen.value = false
    return
  }
  if (missionOpen.value) {
    missionOpen.value = false
    return
  }
  if (game.state.screen === 'summary') {
    game.state.screen = 'game'
  } else {
    game.goHome()
  }
}

watch(
  () => game.state.currentStage,
  (stage) => {
    const ratio = (stage - 1) / 4
    document.documentElement.style.setProperty('--heat-progress', ratio.toFixed(2))
  },
  { immediate: true },
)

watch(
  () => game.state.screen,
  (screen) => {
    tg.setBackButton(screen !== 'start', handleBack)
  },
  { immediate: true },
)

function handleOpenTimer(seconds: 30 | 45 | 60 = 45) {
  timerSeconds.value = seconds
  timerOpen.value = true
  tg.hapticImpact('light')
}

function handleTimerComplete() {
  tg.hapticNotify('success')
  game.recordTimerSession()
  showToast('Пауза выдержана · +10 к куражу')
}

function handleStart(stageId: StageId) {
  tg.hapticImpact('medium')
  game.startGame(stageId)
}

function handleUnlockDemo() {
  tg.hapticNotify('success')
  game.unlockAllDemoStages()
  showToast('Открыты все 5 стадий для демо')
}

function handleDone() {
  tg.hapticImpact('medium')
  const res = game.markCardDone()
  if (res.movedToNextStage) {
    tg.hapticNotify('success')
    showToast(`Переход: стадия 0${game.state.currentStage}`)
  }
}

function handleSkip() {
  tg.hapticImpact('light')
  const res = game.skipCard()
  if (res.movedToNextStage) {
    showToast(`Переход: стадия 0${game.state.currentStage}`)
  } else {
    showToast('Пропущено без штрафа')
  }
}

function handleMissionComplete(mission: HiddenMission) {
  tg.hapticNotify('success')
  game.completeMission(mission)
  showToast(`Миссия засчитана · +${mission.rewardPoints}`)
}

async function handleShare() {
  await tg.shareText(
    'КУРАЖ — 18+ игра для свиданий',
    `Мы дошли до ранга «${game.kurazhRank.value}» (${game.state.kurazhScore} очк). Попробуйте на своём вечере:`,
    PUBLIC_APP_URL,
  )
}
</script>

<template>
  <div class="relative flex min-h-[100dvh] justify-center bg-obsidian text-ink-primary">
    <FilmGrainOverlay />

    <!-- Ambient glow orbs -->
    <div
      class="ambient-orb ambient-orb-crimson -top-28 right-0 h-[320px] w-[320px]"
      aria-hidden="true"
    ></div>
    <div
      class="ambient-orb ambient-orb-amber bottom-0 left-0 h-[280px] w-[280px]"
      aria-hidden="true"
    ></div>

    <!-- Mobile-first Telegram Mini App Shell (centered obsidian frame on desktop) -->
    <div
      class="relative z-10 flex min-h-[100dvh] w-full max-w-[460px] flex-col bg-obsidian/90 sm:border-x sm:border-white/[0.08]"
    >
      <TmaHeader
        :screen="game.state.screen"
        :kurazh-score="game.state.kurazhScore"
        :kurazh-percent="game.kurazhPercent.value"
        :kurazh-rank="game.kurazhRank.value"
        :is-telegram="tg.isTelegram.value"
        @back="handleBack"
        @open-timer="handleOpenTimer(game.currentCard.value.timerSeconds ?? 45)"
        @open-summary="game.openSummary()"
      />

      <main class="flex flex-1 flex-col">
        <TmaStartScreen
          v-if="game.state.screen === 'start'"
          :selected-stage="game.state.currentStage"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          :completed-count="game.state.completedCardIds.length"
          @start="handleStart"
          @unlock-demo="handleUnlockDemo"
          @select-stage="(id) => game.selectStage(id)"
        />

        <TmaGameScreen
          v-else-if="game.state.screen === 'game'"
          :card="game.currentCard.value"
          :current-stage="game.state.currentStage"
          :active-side="game.state.activeSide"
          :stage-progress-text="game.stageProgressText.value"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          :completed-mission-count="game.state.completedMissionIds.length"
          @set-side="(side) => { game.setSide(side); tg.hapticSelect() }"
          @select-stage="(id) => { game.selectStage(id); tg.hapticSelect() }"
          @unlock-demo="handleUnlockDemo"
          @done="handleDone"
          @skip="handleSkip"
          @open-mission="missionOpen = true"
          @open-timer="handleOpenTimer"
          @haptic="(s) => tg.hapticImpact(s)"
        />

        <TmaSummaryScreen
          v-else
          :completed-cards="game.state.completedCardIds.length"
          :skipped-cards="game.state.skippedCardIds.length"
          :completed-missions="game.state.completedMissionIds.length"
          :timer-sessions="game.state.timerSessionsDone"
          :kurazh-score="game.state.kurazhScore"
          :kurazh-rank="game.kurazhRank.value"
          @replay="() => { game.resetSession(); game.startGame(1) }"
          @share="handleShare"
        />
      </main>
    </div>

    <!-- Silence Timer Bottom Sheet -->
    <Teleport to="body">
      <div
        v-if="timerOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Таймер тишины"
        @click.self="timerOpen = false"
      >
        <div
          class="safe-pb w-full max-w-[460px] rounded-t-[28px] border border-crimson/35 bg-surface p-6 shadow-floating sm:rounded-[28px]"
        >
          <div class="mb-5 flex items-start justify-between gap-3">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-bright">
                Эффект тишины
              </span>
              <h2 class="mt-1 font-display text-lg font-bold text-ink-primary">
                Таймер зрительного контакта
              </h2>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary hover:text-ink-primary"
              aria-label="Закрыть таймер"
              @click="timerOpen = false"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <SilenceTimerRing
            :initial-seconds="timerSeconds"
            @complete="handleTimerComplete"
          />

          <p class="mt-5 text-center text-xs text-ink-muted">
            Положите телефон экраном вниз. Мягкий сигнал подскажет конец паузы.
          </p>
        </div>
      </div>
    </Teleport>

    <!-- Hidden Mission Sheet -->
    <HiddenMissionSheet
      :open="missionOpen"
      :mission="game.activeMission.value"
      :active-side="game.state.activeSide"
      :is-completed="game.state.completedMissionIds.includes(game.activeMission.value.id)"
      @close="missionOpen = false"
      @complete="handleMissionComplete"
    />

    <!-- Subtle Floating Toast -->
    <Teleport to="body">
      <div
        v-if="toastText"
        class="pointer-events-none fixed left-1/2 top-20 z-[60] -translate-x-1/2 rounded-full border border-amber-kurazh/35 bg-surface/95 px-4 py-2 font-mono text-xs text-amber-bright shadow-floating backdrop-blur-md"
      >
        {{ toastText }}
      </div>
    </Teleport>
  </div>
</template>
