import type { StageMeta } from '@/types/game'

export const STAGES: readonly StageMeta[] = [
  {
    id: 1,
    code: '01',
    title: 'Лёгкость',
    moodletLabel: 'Первый контакт',
    subtitle: 'Быстрые пари, живые реакции и ноль неловких пауз в первые минуты.',
    isFree: true,
    accent: '#22C55E',
    sampleCardId: 's1-c1',
  },
  {
    id: 2,
    code: '02',
    title: 'Игривость',
    moodletLabel: 'Свой вайб',
    subtitle: 'Короткие вызовы, споры на желание и первые внимательные детали.',
    isFree: false,
    accent: '#10B981',
    sampleCardId: 's2-c2',
  },
  {
    id: 3,
    code: '03',
    title: 'Азарт',
    moodletLabel: 'Искры и пари',
    subtitle: 'Смена дистанции, таймер взгляда и ставки, которые реально хочется выиграть.',
    isFree: false,
    accent: '#38BDF8',
    sampleCardId: 's3-c3',
  },
  {
    id: 4,
    code: '04',
    title: 'Интрига',
    moodletLabel: 'Тонкий лёд',
    subtitle: 'Слова вполголоса, смелые признания и первые касания по взаимному согласию.',
    isFree: false,
    accent: '#F59E0B',
    sampleCardId: 's4-c3',
  },
  {
    id: 5,
    code: '05',
    title: 'На грани',
    moodletLabel: 'Максимум химии',
    subtitle: 'Минимум слов, долгие паузы рядом и честный выбор, куда вести вечер.',
    isFree: false,
    accent: '#F97316',
    sampleCardId: 's5-c5',
  },
] as const

export function getStageMeta(id: number): StageMeta {
  return STAGES.find((stage) => stage.id === id) ?? STAGES[0]
}
