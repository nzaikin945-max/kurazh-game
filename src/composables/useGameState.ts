import { reactive, computed, watch } from 'vue'
import { ALL_CARDS, getCardsByStage } from '@/data/cards'
import { STAGES } from '@/data/stages'
import type { ActiveSide, GameCard, PersistedGameState, StageId, TmaScreen } from '@/types/game'

const STORAGE_KEY = 'na_grani_tma_v2'

function createDefaultState(): PersistedGameState {
  return {
    screen: 'start',
    activeSide: 'he',
    currentStage: 1,
    currentCardId: ALL_CARDS[0]?.id ?? null,
    demoUnlockedAll: false,
    completedCardIds: [],
    skippedCardIds: [],
  }
}

function loadPersistedState(): PersistedGameState {
  const fallback = createDefaultState()
  if (typeof window === 'undefined') return fallback
  try {
    const params = new URLSearchParams(window.location.search)
    const stageParam = Number(params.get('stage'))
    const hasStageParam = Number.isInteger(stageParam) && stageParam >= 1 && stageParam <= 5

    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<PersistedGameState>) : {}

    const validStage: StageId = hasStageParam
      ? (stageParam as StageId)
      : parsed.currentStage && parsed.currentStage >= 1 && parsed.currentStage <= 5
        ? (parsed.currentStage as StageId)
        : 1

    const validScreen: TmaScreen =
      parsed.screen === 'game' || parsed.screen === 'summary' || parsed.screen === 'start'
        ? parsed.screen
        : 'start'

    const validSide: ActiveSide = parsed.activeSide === 'she' ? 'she' : 'he'

    return {
      screen: validScreen,
      activeSide: validSide,
      currentStage: validStage,
      currentCardId:
        typeof parsed.currentCardId === 'string' ? parsed.currentCardId : fallback.currentCardId,
      demoUnlockedAll: Boolean(parsed.demoUnlockedAll) || (hasStageParam && stageParam > 1),
      completedCardIds: Array.isArray(parsed.completedCardIds) ? parsed.completedCardIds : [],
      skippedCardIds: Array.isArray(parsed.skippedCardIds) ? parsed.skippedCardIds : [],
    }
  } catch {
    return fallback
  }
}

export function useGameState() {
  const state = reactive<PersistedGameState>(loadPersistedState())

  function save() {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage errors
    }
  }

  watch(state, save, { deep: true })

  const stageCards = computed<GameCard[]>(() => getCardsByStage(state.currentStage))

  const orderedStageCards = computed<GameCard[]>(() => {
    const cards = stageCards.value
    const preferred = cards.filter((c) => c.role === state.activeSide || c.role === 'both')
    const others = cards.filter((c) => c.role !== state.activeSide && c.role !== 'both')
    return [...preferred, ...others]
  })

  const currentCard = computed<GameCard>(() => {
    const found = ALL_CARDS.find((c) => c.id === state.currentCardId)
    if (found && found.stage === state.currentStage) return found
    const unseen = orderedStageCards.value.find(
      (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
    )
    return unseen ?? orderedStageCards.value[0] ?? ALL_CARDS[0]
  })

  const currentStageMeta = computed(
    () => STAGES.find((s) => s.id === state.currentStage) ?? STAGES[0],
  )

  const cardIndexLabel = computed(() => {
    const list = orderedStageCards.value
    const idx = list.findIndex((c) => c.id === currentCard.value.id)
    return `${Math.max(1, idx + 1)} / ${list.length}`
  })

  function isStageUnlocked(stageId: StageId): boolean {
    return stageId === 1 || state.demoUnlockedAll
  }

  function unlockAllDemoStages() {
    state.demoUnlockedAll = true
  }

  function pickNextInStage(afterCardId: string): boolean {
    const pool = orderedStageCards.value
    const unseen = pool.filter(
      (c) =>
        c.id !== afterCardId &&
        !state.completedCardIds.includes(c.id) &&
        !state.skippedCardIds.includes(c.id),
    )
    if (unseen.length > 0) {
      state.currentCardId = unseen[0].id
      return true
    }
    return false
  }

  function startGame(stageId?: StageId) {
    if (stageId && isStageUnlocked(stageId)) {
      state.currentStage = stageId
    }
    const next =
      orderedStageCards.value.find(
        (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
      ) ?? orderedStageCards.value[0]
    if (next) state.currentCardId = next.id
    state.screen = 'game'
  }

  function selectStage(stageId: StageId): boolean {
    if (!isStageUnlocked(stageId)) return false
    state.currentStage = stageId
    const pool = orderedStageCards.value
    const next =
      pool.find(
        (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
      ) ?? pool[0]
    if (next) state.currentCardId = next.id
    state.screen = 'game'
    return true
  }

  function setSide(side: ActiveSide) {
    state.activeSide = side
  }

  function advanceCard(markSkipped: boolean): { movedToNextStage: boolean; finishedAll: boolean } {
    const card = currentCard.value
    if (markSkipped) {
      if (!state.skippedCardIds.includes(card.id) && !state.completedCardIds.includes(card.id)) {
        state.skippedCardIds.push(card.id)
      }
    } else if (!state.completedCardIds.includes(card.id)) {
      state.completedCardIds.push(card.id)
    }

    if (pickNextInStage(card.id)) {
      return { movedToNextStage: false, finishedAll: false }
    }

    if (state.currentStage < 5 && isStageUnlocked((state.currentStage + 1) as StageId)) {
      state.currentStage = (state.currentStage + 1) as StageId
      const nextCards = orderedStageCards.value
      const unseen =
        nextCards.find(
          (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
        ) ?? nextCards[0]
      state.currentCardId = unseen?.id ?? null
      return { movedToNextStage: true, finishedAll: false }
    }

    state.screen = 'summary'
    return { movedToNextStage: false, finishedAll: true }
  }

  function nextCard() {
    return advanceCard(false)
  }

  function skipCard() {
    return advanceCard(true)
  }

  function goStart() {
    state.screen = 'start'
  }

  function resetGame() {
    const keepUnlock = state.demoUnlockedAll
    const fresh = createDefaultState()
    fresh.demoUnlockedAll = keepUnlock
    Object.assign(state, fresh)
  }

  return {
    state,
    currentCard,
    currentStageMeta,
    cardIndexLabel,
    isStageUnlocked,
    unlockAllDemoStages,
    startGame,
    selectStage,
    setSide,
    nextCard,
    skipCard,
    goStart,
    resetGame,
  }
}
