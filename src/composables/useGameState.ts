import { computed, reactive, ref, watch } from 'vue'
import { ALL_CARDS, getCardById, getCardsByStage } from '@/data/cards'
import { getStageMeta } from '@/data/stages'
import type {
  ActiveSide,
  CategoryFilter,
  FloatFx,
  PersistedGameState,
  StageId,
  TmaScreen,
} from '@/types/game'

const STORAGE_KEY = 'blizhe_sims_state_v1'
let fxSeq = 1

function createDefaultState(): PersistedGameState {
  return {
    screen: 'start',
    activeSide: 'he',
    currentStage: 1,
    activeCategory: 'all',
    currentCardId: ALL_CARDS[0].id,
    contact: 18,
    chemistry: 12,
    demoUnlockedAll: false,
    completedCardIds: [],
    skippedCardIds: [],
    completedWhimIds: [],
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
      activeSide: parsed.activeSide === 'she' ? 'she' : 'he',
      currentStage: stage,
      activeCategory: parsed.activeCategory ?? 'all',
      currentCardId: typeof parsed.currentCardId === 'string' ? parsed.currentCardId : base.currentCardId,
      contact: typeof parsed.contact === 'number' ? Math.min(100, Math.max(0, parsed.contact)) : base.contact,
      chemistry: typeof parsed.chemistry === 'number' ? Math.min(100, Math.max(0, parsed.chemistry)) : base.chemistry,
      demoUnlockedAll: Boolean(parsed.demoUnlockedAll),
      completedCardIds: Array.isArray(parsed.completedCardIds) ? parsed.completedCardIds : [],
      skippedCardIds: Array.isArray(parsed.skippedCardIds) ? parsed.skippedCardIds : [],
      completedWhimIds: Array.isArray(parsed.completedWhimIds) ? parsed.completedWhimIds : [],
    }
  } catch {
    return createDefaultState()
  }
}

export function useGameState() {
  const state = reactive<PersistedGameState>(loadState())
  const floatFx = ref<FloatFx[]>([])
  const moodletToast = ref<string | null>(null)
  let toastTimer: number | null = null

  watch(
    () => ({ ...state }),
    (snapshot) => {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
      } catch {
        // Ignore quota errors
      }
    },
    { deep: true },
  )

  const stageCards = computed(() => getCardsByStage(state.currentStage, state.activeCategory))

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

  const cardCounterLabel = computed(
    () => `${currentIndex.value + 1} / ${stageCards.value.length}`,
  )

  const canGoPrev = computed(() => currentIndex.value > 0 || state.currentStage > 1)

  function isStageUnlocked(id: StageId): boolean {
    return id === 1 || state.demoUnlockedAll
  }

  function pushFx(label: string, tone: FloatFx['tone']) {
    const id = fxSeq++
    floatFx.value = [...floatFx.value.slice(-4), { id, label, tone }]
    window.setTimeout(() => {
      floatFx.value = floatFx.value.filter((item) => item.id !== id)
    }, 1150)
  }

  function showMoodletToast(text: string) {
    moodletToast.value = text
    if (toastTimer) window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => {
      moodletToast.value = null
    }, 2600)
  }

  function setScreen(screen: TmaScreen) {
    state.screen = screen
  }

  function unlockAllDemoStages() {
    state.demoUnlockedAll = true
    pushFx('+⚡️ Все 5 мудлетов', 'cyan')
  }

  function setCategory(category: CategoryFilter) {
    state.activeCategory = category
    const list = getCardsByStage(state.currentStage, category)
    if (list[0]) state.currentCardId = list[0].id
  }

  function startGame(stage: StageId = state.currentStage, startCardId?: string) {
    if (!isStageUnlocked(stage)) {
      state.demoUnlockedAll = true
    }
    state.currentStage = stage
    state.activeCategory = 'all'
    const list = getCardsByStage(stage, 'all')
    state.currentCardId = startCardId && list.some((c) => c.id === startCardId) ? startCardId : list[0].id
    state.screen = 'game'
  }

  function selectStage(stage: StageId) {
    if (!isStageUnlocked(stage)) {
      state.demoUnlockedAll = true
    }
    state.currentStage = stage
    state.activeCategory = 'all'
    state.currentCardId = getCardsByStage(stage, 'all')[0].id
    state.screen = 'game'
    showMoodletToast(`Мудлет ${getStageMeta(stage).code} · ${getStageMeta(stage).title}`)
  }

  function setSide(side: ActiveSide) {
    state.activeSide = side
  }

  function advanceCard(markCompleted: boolean, extraChemistry = 0) {
    const card = currentCard.value
    if (markCompleted) {
      if (!state.completedCardIds.includes(card.id)) {
        state.completedCardIds.push(card.id)
      }
      state.contact = Math.min(100, state.contact + card.contactGain)
      const chemDelta = card.chemistryGain + extraChemistry
      state.chemistry = Math.min(100, state.chemistry + chemDelta)
      pushFx(`+${card.contactGain} Контакт`, 'emerald')
      pushFx(`+${chemDelta} 🔥 Химия`, 'amber')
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
      if (!isStageUnlocked(nextStage)) {
        state.demoUnlockedAll = true
      }
      state.currentStage = nextStage
      state.activeCategory = 'all'
      state.currentCardId = getCardsByStage(nextStage, 'all')[0].id
      pushFx(`+⚡️ Новый мудлет`, 'cyan')
      showMoodletToast(`Мудлет ${getStageMeta(nextStage).code} · ${getStageMeta(nextStage).title}`)
      return
    }

    state.screen = 'summary'
  }

  function completeCard(extraChemistry = 0) {
    advanceCard(true, extraChemistry)
  }

  function skipCard() {
    advanceCard(false, 0)
  }

  function completeWhim(whimId: string, chemistryBonus: number) {
    if (state.completedWhimIds.includes(whimId)) return
    state.completedWhimIds.push(whimId)
    state.chemistry = Math.min(100, state.chemistry + chemistryBonus)
    pushFx(`+${chemistryBonus} 🔥 Желание`, 'amber')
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
      const list = getCardsByStage(prevStage, state.activeCategory)
      state.currentCardId = list[list.length - 1].id
    }
  }

  function goStart() {
    state.screen = 'start'
  }

  function resetGame() {
    const fresh = createDefaultState()
    Object.assign(state, fresh)
  }

  return {
    state,
    floatFx,
    moodletToast,
    stageCards,
    currentCard,
    currentStageMeta,
    cardCounterLabel,
    canGoPrev,
    isStageUnlocked,
    setScreen,
    unlockAllDemoStages,
    setCategory,
    startGame,
    selectStage,
    setSide,
    completeCard,
    skipCard,
    completeWhim,
    prevCard,
    goStart,
    resetGame,
  }
}
