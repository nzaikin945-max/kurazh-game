import { reactive, computed, watch } from 'vue'
import { ALL_CARDS, getCardsByStage, getMissionsByRole } from '@/data/cards'
import { STAGES } from '@/data/stages'
import type { ActiveSide, GameCard, HiddenMission, PersistedGameState, StageId, TmaScreen } from '@/types/game'

const STORAGE_KEY = 'kurazh_tma_state_v1'

function createDefaultState(): PersistedGameState {
  return {
    screen: 'start',
    activeSide: 'he',
    currentStage: 1,
    currentCardId: ALL_CARDS[0]?.id ?? null,
    demoUnlockedAll: false,
    completedCardIds: [],
    skippedCardIds: [],
    completedMissionIds: [],
    kurazhScore: 0,
    timerSessionsDone: 0,
    startedAt: null,
  }
}

function loadPersistedState(): PersistedGameState {
  const fallback = createDefaultState()
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<PersistedGameState>
    const params = new URLSearchParams(window.location.search)
    const stageParam = Number(params.get('stage'))
    const hasStageParam = Number.isInteger(stageParam) && stageParam >= 1 && stageParam <= 5
    const validStage = hasStageParam
      ? (stageParam as StageId)
      : parsed.currentStage && parsed.currentStage >= 1 && parsed.currentStage <= 5
        ? (parsed.currentStage as StageId)
        : 1
    const demoUnlocked = Boolean(parsed.demoUnlockedAll) || (hasStageParam && stageParam > 1)
    const validScreen: TmaScreen =
      parsed.screen === 'game' || parsed.screen === 'summary' || parsed.screen === 'start'
        ? parsed.screen
        : 'start'
    const validSide: ActiveSide = parsed.activeSide === 'she' ? 'she' : 'he'

    return {
      screen: validScreen,
      activeSide: validSide,
      currentStage: validStage,
      currentCardId: typeof parsed.currentCardId === 'string' ? parsed.currentCardId : fallback.currentCardId,
      demoUnlockedAll: demoUnlocked,
      completedCardIds: Array.isArray(parsed.completedCardIds) ? parsed.completedCardIds : [],
      skippedCardIds: Array.isArray(parsed.skippedCardIds) ? parsed.skippedCardIds : [],
      completedMissionIds: Array.isArray(parsed.completedMissionIds) ? parsed.completedMissionIds : [],
      kurazhScore: typeof parsed.kurazhScore === 'number' ? parsed.kurazhScore : 0,
      timerSessionsDone: typeof parsed.timerSessionsDone === 'number' ? parsed.timerSessionsDone : 0,
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : null,
    }
  } catch {
    return fallback
  }
}

const MAX_KURAZH_SCORE = 650

export function useGameState() {
  const state = reactive<PersistedGameState>(loadPersistedState())

  function save() {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage full or unavailable
    }
  }

  watch(state, save, { deep: true })

  const stageCards = computed<GameCard[]>(() => getCardsByStage(state.currentStage))

  const orderedStageCards = computed<GameCard[]>(() => {
    const cards = stageCards.value
    const matching = cards.filter((c) => c.role === state.activeSide || c.role === 'both')
    const others = cards.filter((c) => c.role !== state.activeSide && c.role !== 'both')
    return [...matching, ...others]
  })

  const currentCard = computed<GameCard>(() => {
    const found = ALL_CARDS.find((c) => c.id === state.currentCardId)
    if (found && found.stage === state.currentStage) return found
    const remaining = orderedStageCards.value.find(
      (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
    )
    return remaining ?? orderedStageCards.value[0] ?? ALL_CARDS[0]
  })

  const currentStageMeta = computed(() => STAGES.find((s) => s.id === state.currentStage) ?? STAGES[0])

  const kurazhPercent = computed(() =>
    Math.min(100, Math.round((state.kurazhScore / MAX_KURAZH_SCORE) * 100)),
  )

  const kurazhRank = computed(() => {
    if (state.kurazhScore >= 260) return 'Пик куража'
    if (state.kurazhScore >= 160) return 'Плотный градус'
    if (state.kurazhScore >= 75) return 'Есть искра'
    if (state.kurazhScore >= 25) return 'Живой старт'
    return 'Разминка'
  })

  const activeMission = computed<HiddenMission>(() => {
    const pool = getMissionsByRole(state.activeSide)
    const pending = pool.find((m) => !state.completedMissionIds.includes(m.id))
    return pending ?? pool[0]
  })

  const stageProgressText = computed(() => {
    const cards = stageCards.value
    const done = cards.filter(
      (c) => state.completedCardIds.includes(c.id) || state.skippedCardIds.includes(c.id),
    ).length
    return `${done}/${cards.length}`
  })

  function isStageUnlocked(stageId: StageId): boolean {
    return stageId === 1 || state.demoUnlockedAll
  }

  function unlockAllDemoStages() {
    state.demoUnlockedAll = true
  }

  function pickNextCardInStage(afterCardId: string) {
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
    const idx = pool.findIndex((c) => c.id === afterCardId)
    if (pool.length > 0 && idx < pool.length - 1) {
      state.currentCardId = pool[idx + 1].id
      return true
    }
    return false
  }

  function startGame(stageId?: StageId) {
    if (stageId && isStageUnlocked(stageId)) {
      state.currentStage = stageId
    }
    if (!state.startedAt) {
      state.startedAt = Date.now()
    }
    const first =
      orderedStageCards.value.find(
        (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
      ) ?? orderedStageCards.value[0]
    if (first) {
      state.currentCardId = first.id
    }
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
    return true
  }

  function setSide(side: ActiveSide) {
    state.activeSide = side
  }

  function markCardDone(): { movedToNextStage: boolean; finishedAll: boolean } {
    const card = currentCard.value
    if (!state.completedCardIds.includes(card.id)) {
      state.completedCardIds.push(card.id)
      state.kurazhScore += card.heatPoints
    }
    const hasMore = pickNextCardInStage(card.id)
    if (hasMore) {
      return { movedToNextStage: false, finishedAll: false }
    }
    if (state.currentStage < 5 && isStageUnlocked((state.currentStage + 1) as StageId)) {
      state.currentStage = (state.currentStage + 1) as StageId
      const nextStageCards = orderedStageCards.value
      const unseenNext =
        nextStageCards.find(
          (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
        ) ?? nextStageCards[0]
      state.currentCardId = unseenNext?.id ?? null
      return { movedToNextStage: true, finishedAll: false }
    }
    state.screen = 'summary'
    return { movedToNextStage: false, finishedAll: true }
  }

  function skipCard(): { movedToNextStage: boolean; finishedAll: boolean } {
    const card = currentCard.value
    if (!state.skippedCardIds.includes(card.id) && !state.completedCardIds.includes(card.id)) {
      state.skippedCardIds.push(card.id)
    }
    const hasMore = pickNextCardInStage(card.id)
    if (hasMore) {
      return { movedToNextStage: false, finishedAll: false }
    }
    if (state.currentStage < 5 && isStageUnlocked((state.currentStage + 1) as StageId)) {
      state.currentStage = (state.currentStage + 1) as StageId
      const nextStageCards = orderedStageCards.value
      const unseenNext =
        nextStageCards.find(
          (c) => !state.completedCardIds.includes(c.id) && !state.skippedCardIds.includes(c.id),
        ) ?? nextStageCards[0]
      state.currentCardId = unseenNext?.id ?? null
      return { movedToNextStage: true, finishedAll: false }
    }
    state.screen = 'summary'
    return { movedToNextStage: false, finishedAll: true }
  }

  function completeMission(mission: HiddenMission) {
    if (!state.completedMissionIds.includes(mission.id)) {
      state.completedMissionIds.push(mission.id)
      state.kurazhScore += mission.rewardPoints
    }
  }

  function recordTimerSession() {
    state.timerSessionsDone += 1
    state.kurazhScore += 10
  }

  function openSummary() {
    state.screen = 'summary'
  }

  function goHome() {
    state.screen = 'start'
  }

  function resetSession() {
    const keepUnlock = state.demoUnlockedAll
    const fresh = createDefaultState()
    fresh.demoUnlockedAll = keepUnlock
    fresh.startedAt = Date.now()
    Object.assign(state, fresh)
  }

  return {
    state,
    currentCard,
    currentStageMeta,
    stageCards,
    orderedStageCards,
    activeMission,
    kurazhPercent,
    kurazhRank,
    stageProgressText,
    isStageUnlocked,
    unlockAllDemoStages,
    startGame,
    selectStage,
    setSide,
    markCardDone,
    skipCard,
    completeMission,
    recordTimerSession,
    openSummary,
    goHome,
    resetSession,
  }
}
