import rawDeck from '../../docs/05-cards-deck.json'
import type { CategoryFilter, GameCard, SimsCategory, SimsWhim, StageId } from '@/types/game'

interface RawDeck {
  cards: GameCard[]
  whims: SimsWhim[]
}

const deck = rawDeck as RawDeck

export const ALL_CARDS: readonly GameCard[] = deck.cards
export const ALL_WHIMS: readonly SimsWhim[] = deck.whims

export function getCardsByStage(stage: StageId, category: CategoryFilter = 'all'): GameCard[] {
  const inStage = ALL_CARDS.filter((card) => card.stage === stage)
  if (category === 'all') return inStage
  const filtered = inStage.filter((card) => card.category === category)
  return filtered.length > 0 ? filtered : inStage
}

export function getCardsByCategory(category: SimsCategory): GameCard[] {
  return ALL_CARDS.filter((card) => card.category === category)
}

export function getCardById(id: string | null | undefined): GameCard {
  if (!id) return ALL_CARDS[0]
  return ALL_CARDS.find((card) => card.id === id) ?? ALL_CARDS[0]
}

export function getWhimsByRole(role: 'he' | 'she'): SimsWhim[] {
  return ALL_WHIMS.filter((whim) => whim.role === role)
}

export const DEMO_CARDS_BY_CATEGORY: Record<SimsCategory, GameCard> = {
  flirt: ALL_CARDS.find((c) => c.category === 'flirt' && c.format === 'guess') ?? ALL_CARDS[0],
  challenge:
    ALL_CARDS.find((c) => c.category === 'challenge' && c.format === 'multistep') ?? ALL_CARDS[1],
  honest: ALL_CARDS.find((c) => c.category === 'honest' && c.format === 'timed') ?? ALL_CARDS[2],
  bold: ALL_CARDS.find((c) => c.category === 'bold' && c.stage >= 4) ?? ALL_CARDS[ALL_CARDS.length - 1],
}
