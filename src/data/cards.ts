import deckJson from '../../docs/05-cards-deck.json'
import type { ActiveSide, GameCard, HiddenMission } from '@/types/game'

interface RawDeck {
  cards: GameCard[]
  hiddenMissions: HiddenMission[]
}

const deck = deckJson as RawDeck

export const ALL_CARDS: readonly GameCard[] = deck.cards
export const HIDDEN_MISSIONS: readonly HiddenMission[] = deck.hiddenMissions

export const HERO_PREVIEW_CARD: GameCard =
  ALL_CARDS.find((card) => card.id === 's3-c3') ?? ALL_CARDS[0]

export function getDemoCardsByRole(role: ActiveSide): GameCard[] {
  return ALL_CARDS.filter((card) => card.isDemo && card.role === role)
}

export function getCardsByStage(stage: number): GameCard[] {
  return ALL_CARDS.filter((card) => card.stage === stage)
}

export function getMissionsByRole(role: ActiveSide): HiddenMission[] {
  return HIDDEN_MISSIONS.filter((mission) => mission.role === role)
}
