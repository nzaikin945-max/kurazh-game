import deckJson from '../../docs/05-cards-deck.json'
import type { ActiveSide, GameCard, HiddenMission } from '@/types/game'

interface RawDeck {
  cards: GameCard[]
  hiddenMissions: HiddenMission[]
}

const deck = deckJson as RawDeck

export const ALL_CARDS: readonly GameCard[] = deck.cards
export const HIDDEN_MISSIONS: readonly HiddenMission[] = deck.hiddenMissions

export function getCardById(id: string): GameCard {
  return ALL_CARDS.find((card) => card.id === id) ?? ALL_CARDS[0]
}

export function getCardsByStage(stage: number): GameCard[] {
  return ALL_CARDS.filter((card) => card.stage === stage)
}

export function getMissionsByRole(role: ActiveSide): HiddenMission[] {
  return HIDDEN_MISSIONS.filter((mission) => mission.role === role)
}

export const DEMO_GUESS_CARD: GameCard = getCardById('s1-c1')
export const DEMO_SHE_CARD: GameCard = getCardById('s1-c2')
export const DEMO_HE_CARD: GameCard = getCardById('s1-c3')
