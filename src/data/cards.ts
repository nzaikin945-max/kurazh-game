import rawDeck from '../../docs/05-cards-deck.json'
import type { GameCard, StageId } from '@/types/game'

interface RawDeck {
  cards: GameCard[]
}

const deck = rawDeck as RawDeck

export const ALL_CARDS: readonly GameCard[] = deck.cards

export function getCardsByStage(stage: StageId): GameCard[] {
  return ALL_CARDS.filter((card) => card.stage === stage)
}

export function getCardById(id: string | null | undefined): GameCard {
  if (!id) return ALL_CARDS[0]
  return ALL_CARDS.find((card) => card.id === id) ?? ALL_CARDS[0]
}

export const DEMO_CARDS: readonly { id: string; label: string; card: GameCard }[] = [
  {
    id: 'guess',
    label: 'Угадай выбор',
    card: ALL_CARDS.find((c) => c.format === 'guess') ?? ALL_CARDS[0],
  },
  {
    id: 'timed',
    label: 'Таймер паузы',
    card: ALL_CARDS.find((c) => c.format === 'timed') ?? ALL_CARDS[2],
  },
  {
    id: 'action',
    label: 'Живое действие',
    card: ALL_CARDS.find((c) => c.format === 'action' && c.stage >= 2) ?? ALL_CARDS[1],
  },
]
