<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { Lock, X } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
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
const whimOpen = ref(false)

const stageLabel = computed(
  () => `${game.currentStageMeta.value.code} · ${game.currentStageMeta.value.title}`,
)

function handleBack() {
  tg.hapticSelect()
  if (menuOpen.value) {
    menuOpen.value = false
    return
  }
  if (whimOpen.value) {
    whimOpen.value = false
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

function handleDone() {
  tg.hapticNotification('success')
  game.completeCard(0)
}

function handleBonus(amount: number) {
  tg.hapticImpact('medium')
  game.state.chemistry = Math.min(100, game.state.chemistry + amount)
  game.floatFx.value = [
    ...game.floatFx.value.slice(-3),
    { id: Date.now(), label: `+${amount} 🔥 Шаг 2`, tone: 'amber' },
  ]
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
  <div class="flex min-h-[100dvh] justify-center overscroll-none bg-[#0B0F14] text-sims-ink">
    <div class="relative flex min-h-[100dvh] w-full max-w-[440px] flex-col bg-sims-bg sm:border-x sm:border-white/[0.08]">
      <!-- Moodlet Toast Banner -->
      <div
        v-if="game.moodletToast.value"
        class="pointer-events-none fixed left-1/2 top-16 z-40 -translate-x-1/2 rounded-full border border-sims-emerald/45 bg-sims-elevated px-4 py-1.5 font-mono text-xs font-bold text-sims-emerald shadow-sims"
      >
        {{ game.moodletToast.value }}
      </div>

      <TmaHeader
        v-if="game.state.screen !== 'splash'"
        :screen="game.state.screen"
        :stage="game.state.currentStage"
        :stage-label="stageLabel"
        :counter-label="game.cardCounterLabel.value"
        :contact="game.state.contact"
        :chemistry="game.state.chemistry"
        :fx="game.floatFx.value"
        @back="handleBack"
        @open-whim="whimOpen = true"
        @open-menu="menuOpen = true"
      />

      <main class="flex flex-1 flex-col">
        <TmaSplash v-if="game.state.screen === 'splash'" />

        <TmaStartScreen
          v-else-if="game.state.screen === 'start'"
          :selected-stage="game.state.currentStage"
          :demo-unlocked-all="game.state.demoUnlockedAll"
          :user-name="tg.userName.value"
          :contact="game.state.contact"
          :chemistry="game.state.chemistry"
          @start="handleStart"
          @start-guess="handleStartGuess"
          @unlock-demo="() => { game.unlockAllDemoStages(); tg.hapticImpact('light') }"
          @select-stage="(id) => { game.state.currentStage = id; tg.hapticSelect() }"
        />

        <TmaGameScreen
          v-else-if="game.state.screen === 'game'"
          :card="game.currentCard.value"
          :active-side="game.state.activeSide"
          :active-category="game.state.activeCategory"
          :can-go-prev="game.canGoPrev.value"
          @set-side="(s) => { game.setSide(s); tg.hapticSelect() }"
          @set-category="(c) => { game.setCategory(c); tg.hapticSelect() }"
          @prev="() => { game.prevCard(); tg.hapticImpact('light') }"
          @skip="() => { game.skipCard(); tg.hapticSelect() }"
          @done="handleDone"
          @bonus-unlocked="handleBonus"
          @timer-complete="() => tg.hapticNotification('success')"
        />

        <TmaSummaryScreen
          v-else
          :contact="game.state.contact"
          :chemistry="game.state.chemistry"
          :completed-count="game.state.completedCardIds.length"
          :stage="game.state.currentStage"
          @choose-stage="() => { game.goStart(); tg.hapticSelect() }"
          @replay="() => { game.resetGame(); game.startGame(1); tg.hapticImpact('medium') }"
          @share="() => { tg.hapticImpact('light'); tg.shareBot() }"
        />
      </main>
    </div>

    <!-- Moodlet Switcher Sheet -->
    <Teleport to="body">
      <div
        v-if="menuOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Мудлеты и меню"
        @click.self="menuOpen = false"
      >
        <div class="w-full max-w-[440px] rounded-t-[24px] border border-white/[0.12] bg-sims-surface p-5 shadow-sims sm:rounded-[24px]">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <PlumbobDiamond :stage="game.state.currentStage" size="sm" />
              <h2 class="text-base font-extrabold text-sims-ink">Пять мудлетов</h2>
            </div>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sims-muted hover:text-sims-ink"
              aria-label="Закрыть"
              @click="menuOpen = false"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="mt-4 divide-y divide-white/[0.07]">
            <button
              v-for="stage in STAGES"
              :key="stage.id"
              type="button"
              class="flex w-full items-center justify-between py-3.5 text-left text-sm"
              @click="handleSelectStage(stage.id)"
            >
              <span class="flex items-center gap-3">
                <span class="font-mono text-xs font-bold" :style="{ color: stage.accent }">
                  {{ stage.code }}
                </span>
                <span
                  :class="
                    game.state.currentStage === stage.id
                      ? 'font-extrabold text-sims-emerald'
                      : 'font-semibold text-sims-ink'
                  "
                >
                  {{ stage.title }}
                </span>
                <span class="text-xs text-sims-dim">{{ stage.moodletLabel }}</span>
              </span>
              <Lock v-if="!game.isStageUnlocked(stage.id)" class="h-3.5 w-3.5 text-sims-dim" />
            </button>
          </div>

          <button
            type="button"
            class="btn-sims-secondary mt-5 min-h-[44px] w-full rounded-full text-xs"
            @click="handleReset"
          >
            Сбросить прогресс
          </button>
        </div>
      </div>
    </Teleport>

    <HiddenMissionSheet
      :open="whimOpen"
      :active-side="game.state.activeSide"
      :completed-ids="game.state.completedWhimIds"
      @close="whimOpen = false"
      @complete="(id, bonus) => { game.completeWhim(id, bonus); tg.hapticNotification('success') }"
    />
  </div>
</template>
