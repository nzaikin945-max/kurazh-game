import type { StageMeta } from '@/types/game'

export const STAGES: readonly StageMeta[] = [
  {
    id: 1,
    code: '01',
    title: '01. Лёгкость',
    shortTitle: 'Лёгкость',
    subtitle: 'Убирает дежурную вежливость. Смех, самоирония и первые зацепки.',
    heatLabel: '1/5 · Снятие зажима',
    heatPercent: 20,
    examplePrompt:
      'Назови одну деталь в ней, которую она старается не показывать. Попадёшь, она выбирает следующий ход.',
    isFree: true,
    accentColor: '#A1A1AA',
    bgTint: 'rgba(161, 161, 170, 0.12)',
  },
  {
    id: 2,
    code: '02',
    title: '02. Включённость',
    shortTitle: 'Включённость',
    subtitle: 'Срезает фоновый шум. Телефоны экраном вниз, в фокусе только вы двое.',
    heatLabel: '2/5 · Внимание в цель',
    heatPercent: 40,
    examplePrompt:
      'Какое его слово за последние десять минут прозвучало не как у всех. Назови его честно, без дежурного комплимента.',
    isFree: false,
    accentColor: '#F59E0B',
    bgTint: 'rgba(245, 158, 11, 0.12)',
  },
  {
    id: 3,
    code: '03',
    title: '03. Тишина и Фрейм',
    shortTitle: 'Тишина',
    subtitle: 'Меньше слов. Работают пауза, взгляд, тембр и дистанция.',
    heatLabel: '3/5 · Плотный контакт',
    heatPercent: 60,
    examplePrompt:
      'Смотри ей прямо в глаза тридцать секунд без слов. Если она рассмеётся, не отводи взгляд и не комментируй.',
    isFree: false,
    accentColor: '#FBBF24',
    bgTint: 'rgba(251, 191, 36, 0.12)',
  },
  {
    id: 4,
    code: '04',
    title: '04. Допустимость',
    shortTitle: 'Допустимость',
    subtitle: 'Смелые догадки и телесные микрошаги. Всё строго по согласию.',
    heatLabel: '4/5 · Сдвиг границ',
    heatPercent: 80,
    examplePrompt:
      'Подойди ближе и скажи тихо то, что не произнёс бы при официанте. Если оба улыбнулись, градус остаётся здесь.',
    isFree: false,
    accentColor: '#FB7185',
    bgTint: 'rgba(251, 113, 133, 0.14)',
  },
  {
    id: 5,
    code: '05',
    title: '05. На грани',
    shortTitle: 'На грани',
    subtitle: 'Максимальный градус вечера. Минимум текста, максимум паузы и азарта.',
    heatLabel: '5/5 · Пик напряжения',
    heatPercent: 100,
    examplePrompt:
      'Одно медленное прикосновение к ладони, плечу или ключице. Держите контакт сорок пять секунд, затем отложите телефон.',
    isFree: false,
    accentColor: '#E11D48',
    bgTint: 'rgba(225, 29, 72, 0.16)',
  },
] as const

export function getStageMeta(id: number): StageMeta {
  return STAGES.find((stage) => stage.id === id) ?? STAGES[0]
}
