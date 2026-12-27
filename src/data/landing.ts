import type { LegalDocContent } from '@/types/game'

// PLACEHOLDER_PRICE — замените цены и описания перед запуском продаж
export interface PricingPlan {
  id: string
  title: string
  price: string
  periodNote: string
  description: string
  points: readonly string[]
  ctaLabel: string
  primary: boolean
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'free',
    title: 'Старт',
    price: '0 ₽',
    periodNote: 'Навсегда, без карты',
    description: 'Первая стадия «Лёгкость», чтобы попробовать формат на живом свидании.',
    points: [
      'Стадия 01 · Лёгкость',
      'Обе роли — для него и для неё',
      'Один телефон на двоих, без регистрации',
    ],
    ctaLabel: 'Попробовать бесплатно',
    primary: false,
  },
  {
    id: 'full',
    title: 'Полная колода',
    price: '490 ₽', // PLACEHOLDER_PRICE
    periodNote: 'Разовая оплата, без подписки',
    description: 'Все пять стадий от лёгкого разговора до смелых действий и пауз.',
    points: [
      'Все 5 стадий · 35 карт',
      'Встроенный таймер на картах с паузой',
      'Личные секретные задания',
    ],
    ctaLabel: 'Открыть полную колоду',
    primary: true,
  },
] as const

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'first-date',
    question: 'Подходит ли для первого свидания?',
    answer:
      'Да. Первая стадия специально собрана для знакомства: лёгкие вопросы и выбор без лишней откровенности и неловких тем.',
  },
  {
    id: 'skip',
    question: 'Можно ли пропустить карту?',
    answer:
      'В любой момент и одним нажатием. Никаких штрафов и объяснений — игра строится только на взаимном согласии.',
  },
  {
    id: 'duration',
    question: 'Сколько длится одна партия?',
    answer:
      'От двадцати минут до целого вечера. Можно остановиться на любой стадии и вернуться к ней позже.',
  },
  {
    id: 'one-time',
    question: 'Это подписка или разовая оплата?',
    answer:
      'Разовая оплата. Автосписаний нет, а первая стадия всегда остаётся бесплатной.',
  },
  {
    id: 'two-phones',
    question: 'Нужно ли устанавливать что-то партнёру?',
    answer:
      'Нет. Достаточно одного телефона между вами. Игра открывается в Telegram или обычном браузере.',
  },
] as const

export const LEGAL_DOCS: Record<'rules' | 'privacy', LegalDocContent> = {
  rules: {
    id: 'rules',
    title: 'Правила и границы',
    paragraphs: [
      'Игра предназначена строго для совершеннолетних (18+).',
      'Любую карту можно пропустить без объяснений, споров и последствий.',
      'Слово «стоп» от любого участника сразу завершает текущий ход.',
      'Здесь нет давления и пошлости — только добровольный флирт, вопросы и паузы.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Конфиденциальность',
    paragraphs: [
      'Игра не запрашивает имя, телефон, почту или паспортные данные.',
      'Текущая стадия и пройденные карты сохраняются только локально в вашем браузере.',
      'Мы не получаем доступ к вашим перепискам и контактам.',
    ],
  },
}
