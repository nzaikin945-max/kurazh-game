import type { StageMeta } from '@/types/game'

export const STAGES: readonly StageMeta[] = [
  {
    id: 1,
    code: '01',
    title: 'Знакомство',
    moodLabel: 'Спокойный старт',
    subtitle: 'Быстрые угадайки, смех и живые реакции без неловких пауз.',
    isFree: true,
    bgFrom: '#FFFFFF',
    bgTo: '#F3FAF5',
    sampleCardId: 's1-c1',
  },
  {
    id: 2,
    code: '02',
    title: 'Лёгкость',
    moodLabel: 'Свой ритм',
    subtitle: 'Простые пари, обмен деталями и первые внимательные взгляды.',
    isFree: false,
    bgFrom: '#F5FBF7',
    bgTo: '#E6F6EC',
    sampleCardId: 's2-c2',
  },
  {
    id: 3,
    code: '03',
    title: 'Игривость',
    moodLabel: 'Тёплый азарт',
    subtitle: 'Короткие вызовы, споры на мелочь и таймер взгляда.',
    isFree: false,
    bgFrom: '#ECF9F0',
    bgTo: '#D9F2E3',
    sampleCardId: 's3-c3',
  },
  {
    id: 4,
    code: '04',
    title: 'Азарт',
    moodLabel: 'Смелее слова',
    subtitle: 'Откровенные ходы и паузы, которые хочется задержать.',
    isFree: false,
    bgFrom: '#E3F6EA',
    bgTo: '#CCF0DB',
    sampleCardId: 's4-c3',
  },
  {
    id: 5,
    code: '05',
    title: 'Притяжение',
    moodLabel: 'Общий фокус',
    subtitle: 'Минимум лишних слов и честный выбор, куда вести вечер дальше.',
    isFree: false,
    bgFrom: '#DCF5E6',
    bgTo: '#BFEAD0',
    sampleCardId: 's5-c5',
  },
] as const

export function getStageMeta(id: number): StageMeta {
  return STAGES.find((stage) => stage.id === id) ?? STAGES[0]
}
