import { reactive, computed, watch } from 'vue'
import { ALL_CARDS, getCardsByStage } from '@/data/cards'
import { STAGES } from '@/data/stages'
import type { ActiveSide, GameCard, PersistedGameState, StageId, TmaScreen } from '@/types/game'

const STORAGE_KEY = 'malinka_tma_v1'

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
  let splashTimer: number | null = null

  function save() {
    if (typeof window === 'undefined') return
    try {
      const toStore: PersistedGameState = {
        ...state,
        screen: state.screen === 'splash' ? 'game' : state.screen,
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
    } catch {
      // Storage unavailable
    }
  }

  watch(state, save, { deep: true })

  const stageCards = computed<GameCard[]>(() => getCardsByStage(state.currentStage))

  const currentIndex = computed(() => {
    const idx = stageCards.value.findIndex((c) => c.id === state.currentCardId)
    return idx >= 0 ? idx : 0
  })

  const currentCard = computed<GameCard>(() => {
    return stageCards.value[currentIndex.value] ?? ALL_CARDS[0]
  })

  const currentStageMeta = computed(
    () => STAGES.find((s) => s.id === state.currentStage) ?? STAGES[0],
  )

  const cardCounterLabel = computed(() => `${currentIndex.value + 1} / ${stageCards.value.length}`)

  const canGoPrev = computed(() => currentIndex.value > 0 || state.currentStage > 1)

  function isStageUnlocked(stageId: StageId): boolean {
    return stageId === 1 || state.demoUnlockedAll
  }

  function unlockAllDemoStages() {
    state.demoUnlockedAll = true
  }

  function startGame(stageId?: StageId, cardId?: string) {
    if (stageId && isStageUnlocked(stageId)) {
      state.currentStage = stageId
    }
    const cards = getCardsByStage(state.currentStage)
    state.currentCardId = cardId && cards.some((c) => c.id === cardId) ? cardId : (cards[0]?.id ?? null)
    state.screen = 'splash'
    if (splashTimer !== null) window.clearTimeout(splashTimer)
    splashTimer = window.setTimeout(() => {
      state.screen = 'game'
      splashTimer = null
    }, 850)
  }

  function selectStage(stageId: StageId) {
    if (!isStageUnlocked(stageId)) {
      state.demoUnlockedAll = true
    }
    state.currentStage = stageId
    const cards = getCardsByStage(stageId)
    state.currentCardId = cards[0]?.id ?? null
    state.screen = 'game'
  }

  function setSide(side: ActiveSide) {
    state.activeSide = side
  }

  function nextCard() {
    const cur = currentCard.value
    if (!state.completedCardIds.includes(cur.id)) {
      state.completedCardIds.push(cur.id)
    }
    if (currentIndex.value < stageCards.value.length - 1) {
      state.currentCardId = stageCards.value[currentIndex.value + 1].id
      return
    }
    if (state.currentStage < 5 && isStageUnlocked((state.currentStage + 1) as StageId)) {
      state.currentStage = (state.currentStage + 1) as StageId
      state.currentCardId = getCardsByStage(state.currentStage)[0]?.id ?? null
      return
    }
    state.screen = 'summary'
  }

  function prevCard() {
    if (currentIndex.value > 0) {
      state.currentCardId = stageCards.value[currentIndex.value - 1].id
      return
    }
    if (state.currentStage > 1 && isStageUnlocked((state.currentStage - 1) as StageId)) {
      state.currentStage = (state.currentStage - 1) as StageId
      const prevList = getCardsByStage(state.currentStage)
      state.currentCardId = prevList[prevList.length - 1]?.id ?? null
    }
  }

  function goStart() {
    if (splashTimer !== null) {
      window.clearTimeout(splashTimer)
      splashTimer = null
    }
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
    cardCounterLabel,
    canGoPrev,
    isStageUnlocked,
    unlockAllDemoStages,
    startGame,
    selectStage,
    setSide,
    nextCard,
    prevCard,
    goStart,
    resetGame,
  }
}
