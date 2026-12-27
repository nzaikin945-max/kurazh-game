import type { StageMeta } from '@/types/game'

export const STAGES: readonly StageMeta[] = [
  {
    id: 1,
    code: '01',
    title: 'Лёгкость',
    subtitle: 'Снимает неловкость первых минут и уводит от анкетных вопросов.',
    isFree: true,
  },
  {
    id: 2,
    code: '02',
    title: 'Интерес',
    subtitle: 'Короткие признания и вопросы, после которых хочется слушать внимательнее.',
    isFree: false,
  },
  {
    id: 3,
    code: '03',
    title: 'Ближе',
    subtitle: 'Смелые догадки, выбор из двух вариантов и первые паузы без слов.',
    isFree: false,
  },
  {
    id: 4,
    code: '04',
    title: 'Искра',
    subtitle: 'Прямой флирт и лёгкие прикосновения по взаимному желанию.',
    isFree: false,
  },
  {
    id: 5,
    code: '05',
    title: 'На грани',
    subtitle: 'Минимум слов, больше пауз и честного напряжения.',
    isFree: false,
  },
] as const

export function getStageMeta(id: number): StageMeta {
  return STAGES.find((stage) => stage.id === id) ?? STAGES[0]
}
