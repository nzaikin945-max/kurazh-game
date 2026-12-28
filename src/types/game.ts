export const PLAYER_ROLES = {
  he: 'he',
  she: 'she',
  both: 'both',
} as const

export type PlayerRole = (typeof PLAYER_ROLES)[keyof typeof PLAYER_ROLES]
export type ActiveSide = 'he' | 'she'

export const SIMS_CATEGORIES = {
  flirt: 'flirt',
  challenge: 'challenge',
  honest: 'honest',
  bold: 'bold',
} as const

export type SimsCategory = (typeof SIMS_CATEGORIES)[keyof typeof SIMS_CATEGORIES]
export type CategoryFilter = 'all' | SimsCategory

export const CATEGORY_LABELS: Record<SimsCategory, string> = {
  flirt: 'Флирт',
  challenge: 'Движ / Челлендж',
  honest: 'Откровенно',
  bold: 'Смелее 18+',
}

export const CATEGORY_SHORT_LABELS: Record<SimsCategory, string> = {
  flirt: 'Флирт',
  challenge: 'Движ',
  honest: 'Откровенно',
  bold: 'Смелее',
}

export const CATEGORY_ACCENTS: Record<SimsCategory, string> = {
  flirt: '#38BDF8',
  challenge: '#22C55E',
  honest: '#F59E0B',
  bold: '#F97316',
}

export const CARD_FORMATS = {
  action: 'action',
  guess: 'guess',
  multistep: 'multistep',
  timed: 'timed',
} as const

export type CardFormat = (typeof CARD_FORMATS)[keyof typeof CARD_FORMATS]

export const ROLE_SHORT_LABELS: Record<PlayerRole, string> = {
  he: 'Он',
  she: 'Она',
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
  category: SimsCategory
  role: PlayerRole
  format: CardFormat
  title: string
  prompt: string
  secondTask?: string[] | null
  timerSeconds: 30 | 45 | 60 | null
  guessPairs?: GuessPair[] | null
  companion: ActiveSide
  companionLine: string
  contactGain: number
  chemistryGain: number
}

export interface SimsWhim {
  id: string
  role: ActiveSide
  title: string
  objective: string
  chemistryBonus: number
}

export interface StageMeta {
  id: StageId
  code: string
  title: string
  moodletLabel: string
  subtitle: string
  isFree: boolean
  accent: string
  sampleCardId: string
}

export interface FloatFx {
  id: number
  label: string
  tone: 'emerald' | 'cyan' | 'amber'
}

export type TmaScreen = 'start' | 'splash' | 'game' | 'summary'

export interface PersistedGameState {
  screen: TmaScreen
  activeSide: ActiveSide
  currentStage: StageId
  activeCategory: CategoryFilter
  currentCardId: string | null
  contact: number
  chemistry: number
  demoUnlockedAll: boolean
  completedCardIds: string[]
  skippedCardIds: string[]
  completedWhimIds: string[]
}

export interface LegalDocContent {
  id: 'rules' | 'privacy'
  title: string
  paragraphs: string[]
}
