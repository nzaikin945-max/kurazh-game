import { computed, reactive, ref, watch } from 'vue'
import { ALL_CARDS, getCardById, getCardsByStage } from '@/data/cards'
import { getStageMeta } from '@/data/stages'
import type { FloatFx, PersistedGameState, StageId, TmaScreen } from '@/types/game'

const STORAGE_KEY = 'simpatiya_state_v1'
let fxSeq = 1

function createDefaultState(): PersistedGameState {
  return {
    screen: 'start',
    currentStage: 1,
    currentCardId: ALL_CARDS[0].id,
    sympathy: 14,
    demoUnlockedAll: false,
    completedCardIds: [],
    skippedCardIds: [],
  }
}

function loadState(): PersistedGameState {
  if (typeof window === 'undefined') return createDefaultState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = JSON.parse(raw) as Partial<PersistedGameState>
    const base = createDefaultState()
    const stage =
      typeof parsed.currentStage === 'number' && parsed.currentStage >= 1 && parsed.currentStage <= 5
        ? (parsed.currentStage as StageId)
        : 1
    return {
      screen: parsed.screen === 'game' || parsed.screen === 'summary' ? parsed.screen : 'start',
      currentStage: stage,
      currentCardId: typeof parsed.currentCardId === 'string' ? parsed.currentCardId : base.currentCardId,
      sympathy: typeof parsed.sympathy === 'number' ? Math.min(100, Math.max(0, parsed.sympathy)) : base.sympathy,
      demoUnlockedAll: Boolean(parsed.demoUnlockedAll),
      completedCardIds: Array.isArray(parsed.completedCardIds) ? parsed.completedCardIds : [],
      skippedCardIds: Array.isArray(parsed.skippedCardIds) ? parsed.skippedCardIds : [],
    }
  } catch {
    return createDefaultState()
  }
}

export function useGameState() {
  const state = reactive<PersistedGameState>(loadState())
  const floatFx = ref<FloatFx[]>([])

  watch(
    () => ({ ...state }),
    (snapshot) => {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
      } catch {
        // Ignore storage errors
      }
    },
    { deep: true },
  )

  const stageCards = computed(() => getCardsByStage(state.currentStage))

  const currentCard = computed(() => {
    const found = stageCards.value.find((card) => card.id === state.currentCardId)
    if (found) return found
    return stageCards.value[0] ?? getCardById(state.currentCardId)
  })

  const currentStageMeta = computed(() => getStageMeta(state.currentStage))

  const currentIndex = computed(() => {
    const idx = stageCards.value.findIndex((card) => card.id === currentCard.value.id)
    return idx >= 0 ? idx : 0
  })

  const cardCounterLabel = computed(() => `${currentIndex.value + 1} / ${stageCards.value.length}`)
  const canGoPrev = computed(() => currentIndex.value > 0 || state.currentStage > 1)

  function isStageUnlocked(id: StageId): boolean {
    return id === 1 || state.demoUnlockedAll
  }

  function pushFx(label: string) {
    const id = fxSeq++
    floatFx.value = [...floatFx.value.slice(-3), { id, label }]
    window.setTimeout(() => {
      floatFx.value = floatFx.value.filter((item) => item.id !== id)
    }, 1050)
  }

  function setScreen(screen: TmaScreen) {
    state.screen = screen
  }

  function unlockAllDemoStages() {
    state.demoUnlockedAll = true
    pushFx('Все стадии открыты')
  }

  function startGame(stage: StageId = state.currentStage, startCardId?: string) {
    if (!isStageUnlocked(stage)) state.demoUnlockedAll = true
    state.currentStage = stage
    const list = getCardsByStage(stage)
    state.currentCardId = startCardId && list.some((c) => c.id === startCardId) ? startCardId : list[0].id
    state.screen = 'game'
  }

  function selectStage(stage: StageId) {
    if (!isStageUnlocked(stage)) state.demoUnlockedAll = true
    state.currentStage = stage
    state.currentCardId = getCardsByStage(stage)[0].id
    state.screen = 'game'
  }

  function advanceCard(markCompleted: boolean) {
    const card = currentCard.value
    if (markCompleted) {
      if (!state.completedCardIds.includes(card.id)) state.completedCardIds.push(card.id)
      const gain = card.contactGain ?? 8
      state.sympathy = Math.min(100, state.sympathy + gain)
      pushFx(`++ ${gain}`)
    } else if (!state.skippedCardIds.includes(card.id)) {
      state.skippedCardIds.push(card.id)
    }

    const idx = currentIndex.value
    if (idx < stageCards.value.length - 1) {
      state.currentCardId = stageCards.value[idx + 1].id
      return
    }

    if (state.currentStage < 5) {
      const nextStage = (state.currentStage + 1) as StageId
      if (!isStageUnlocked(nextStage)) state.demoUnlockedAll = true
      state.currentStage = nextStage
      state.currentCardId = getCardsByStage(nextStage)[0].id
      pushFx(`Стадия ${getStageMeta(nextStage).code}`)
      return
    }

    state.screen = 'summary'
  }

  function completeCard() {
    advanceCard(true)
  }

  function skipCard() {
    advanceCard(false)
  }

  function prevCard() {
    const idx = currentIndex.value
    if (idx > 0) {
      state.currentCardId = stageCards.value[idx - 1].id
      return
    }
    if (state.currentStage > 1) {
      const prevStage = (state.currentStage - 1) as StageId
      state.currentStage = prevStage
      const list = getCardsByStage(prevStage)
      state.currentCardId = list[list.length - 1].id
    }
  }

  function goStart() {
    state.screen = 'start'
  }

  function resetGame() {
    Object.assign(state, createDefaultState())
  }

  return {
    state,
    floatFx,
    stageCards,
    currentCard,
    currentStageMeta,
    cardCounterLabel,
    canGoPrev,
    isStageUnlocked,
    setScreen,
    unlockAllDemoStages,
    startGame,
    selectStage,
    completeCard,
    skipCard,
    prevCard,
    goStart,
    resetGame,
  }
}
