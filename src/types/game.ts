export const PLAYER_ROLES = {
  he: 'he',
  she: 'she',
  both: 'both',
} as const

export type PlayerRole = (typeof PLAYER_ROLES)[keyof typeof PLAYER_ROLES]
export type ActiveSide = 'he' | 'she'

export const CARD_FORMATS = {
  guess: 'guess',
  multistep: 'multistep',
  timed: 'timed',
  question: 'question',
} as const

export type CardFormat = (typeof CARD_FORMATS)[keyof typeof CARD_FORMATS]

export const ROLE_LABELS: Record<PlayerRole, string> = {
  he: 'Задание для него',
  she: 'Задание для неё',
  both: 'Задание для двоих',
}

export const ROLE_SHORT_LABELS: Record<PlayerRole, string> = {
  he: 'Для него',
  she: 'Для неё',
  both: 'Вместе',
}

export const CHOICE_ICONS = [
  'champagne',
  'coffee',
  'sea',
  'mountains',
  'heels',
  'sneakers',
  'honey',
  'chili',
  'panther',
  'bunny',
  'sunrise',
  'sunset',
  'bar',
  'rooftop',
  'spark',
  'moon',
  'walk',
  'taxi',
  'whisper',
  'laugh',
  'dance',
  'gift',
] as const

export type ChoiceIconKey = (typeof CHOICE_ICONS)[number]

export interface GuessPair {
  id: string
  leftLabel: string
  leftIcon: ChoiceIconKey
  rightLabel: string
  rightIcon: ChoiceIconKey
}

export const STAGE_IDS = [1, 2, 3, 4, 5] as const
export type StageId = (typeof STAGE_IDS)[number]

export interface GameCard {
  id: string
  stage: StageId
  role: PlayerRole
  format: CardFormat
  title: string
  prompt: string
  secondTask?: string[] | null
  bonusPrompt?: string | null
  sashaTip: string
  timerSeconds: 30 | 45 | 60 | null
  guessPairs?: GuessPair[] | null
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
  archetype: string
  subtitle: string
  isFree: boolean
  moodLabel: string
  bgFrom: string
  bgTo: string
  isDark: boolean
  sampleCardId: string
}

export type TmaScreen = 'start' | 'splash' | 'game' | 'summary'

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
