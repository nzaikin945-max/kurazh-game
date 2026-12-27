import deckJson from '../../docs/05-cards-deck.json'
import type { GameCard, HiddenMission } from '@/types/game'

interface RawDeck {
  cards: GameCard[]
  hiddenMissions: HiddenMission[]
}

const deck = deckJson as RawDeck

export const ALL_CARDS: readonly GameCard[] = deck.cards
export const DEMO_CARDS: readonly GameCard[] = ALL_CARDS.filter((card) => card.isDemo)
export const HERO_PREVIEW_CARD: GameCard =
  ALL_CARDS.find((card) => card.id === 's3-c5') ?? ALL_CARDS[0]
export const HIDDEN_MISSIONS: readonly HiddenMission[] = deck.hiddenMissions

export function getCardsByStage(stage: number): GameCard[] {
  return ALL_CARDS.filter((card) => card.stage === stage)
}

export function getMissionsByRole(role: 'he' | 'she'): HiddenMission[] {
  return HIDDEN_MISSIONS.filter((mission) => mission.role === role)
}
