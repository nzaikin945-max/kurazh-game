export const PLAYER_ROLES = {
  he: 'he',
  she: 'she',
  both: 'both',
} as const

export type PlayerRole = (typeof PLAYER_ROLES)[keyof typeof PLAYER_ROLES]
export type ActiveSide = 'he' | 'she'

export const CARD_TYPES = {
  question: 'question',
  action: 'action',
  choice: 'choice',
  pause: 'pause',
} as const

export type CardType = (typeof CARD_TYPES)[keyof typeof CARD_TYPES]

export const CARD_TYPE_LABELS: Record<CardType, string> = {
  question: 'Вопрос',
  action: 'Действие',
  choice: 'Выбор',
  pause: 'Пауза',
}

export const ROLE_LABELS: Record<PlayerRole, string> = {
  he: 'Для него',
  she: 'Для неё',
  both: 'Вместе',
}

export const STAGE_IDS = [1, 2, 3, 4, 5] as const
export type StageId = (typeof STAGE_IDS)[number]

export interface GameCard {
  id: string
  stage: StageId
  role: PlayerRole
  type: CardType
  title: string
  prompt: string
  cue: string
  timerSeconds: 30 | 45 | 60 | null
  isDemo: boolean
}

export interface HiddenMission {
  id: string
  role: ActiveSide
  title: string
  objective: string
}

export interface StageMeta {
  id: StageId
  code: string
  title: string
  subtitle: string
  isFree: boolean
}

export type TmaScreen = 'start' | 'game' | 'summary'

export interface PersistedGameState {
  screen: TmaScreen
  activeSide: ActiveSide
  currentStage: StageId
  currentCardId: string | null
  demoUnlockedAll: boolean
  completedCardIds: string[]
  skippedCardIds: string[]
}

export interface LegalDocContent {
  id: 'rules' | 'privacy'
  title: string
  paragraphs: string[]
}
