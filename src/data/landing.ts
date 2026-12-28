import type { LegalDocContent } from '@/types/game'
import { APP_NAME } from '@/config/brand'

// PLACEHOLDER_PRICE — замените цены и условия перед запуском продаж
export interface PricingPlan {
  id: string
  badge?: string
  title: string
  price: string
  periodNote: string
  description: string
  features: readonly string[]
  ctaLabel: string
  ctaKind: 'app' | 'bot'
  primary: boolean
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'free',
    title: 'Старт',
    price: '0 ₽',
    periodNote: 'Навсегда · без карты',
    description: 'Попробовать формат на живом свидании.',
    features: [
      'Стадия 01 · Знакомство',
      'Шкала симпатии и подсказки',
      'Раунд «Угадай выбор»',
    ],
    ctaLabel: 'Открыть в браузере',
    ctaKind: 'app',
    primary: false,
  },
  {
    id: 'full',
    badge: 'Полная игра',
    title: 'Все 5 стадий',
    price: '490 ₽', // PLACEHOLDER_PRICE
    periodNote: 'Разово · без подписки',
    description: 'Все пять стадий от первого знакомства до взаимного притяжения.',
    features: [
      '35 живых карточек-действий',
      'Таймер пауз и быстрые пари',
      'Помощники Макс и Лия на каждом ходе',
    ],
    ctaLabel: 'Открыть в Telegram',
    ctaKind: 'bot',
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
    question: 'Подходит для первого свидания?',
    answer:
      'Да. Первая стадия «Знакомство» собрана специально для старта — простые угадайки и ноль неловких тем.',
  },
  {
    id: 'actions',
    question: 'Чем это отличается от обычных вопросов?',
    answer:
      'Вместо скучной анкеты здесь живые действия: быстрые споры, пары выбора и паузы по таймеру.',
  },
  {
    id: 'skip',
    question: 'Можно пропустить карту?',
    answer:
      'В один тап и без штрафов. Игра подстраивается под темп двоих.',
  },
  {
    id: 'limits',
    question: 'Есть ли пошлые задания?',
    answer:
      'Нет. Только лёгкий флирт, юмор и взаимное согласие без мата и давления.',
  },
  {
    id: 'payment',
    question: 'Это подписка или разовая оплата?',
    answer:
      'Разовая оплата без автосписаний. Первая стадия бесплатна навсегда.',
  },
] as const

export const LEGAL_DOCS: Record<'rules' | 'privacy', LegalDocContent> = {
  rules: {
    id: 'rules',
    title: 'Правила и границы',
    paragraphs: [
      `${APP_NAME} — игра для двух совершеннолетних участников.`,
      'Любое действие можно пропустить сразу и без объяснений.',
      'Тактильные задания выполняются только по взаимному согласию.',
      'Без мата, принуждения и пошлости — только лёгкость и игра.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Конфиденциальность',
    paragraphs: [
      'Демо не запрашивает номер телефона или почту.',
      'Прогресс хранится только локально в вашем браузере.',
      'Мы не получаем доступ к вашим личным перепискам.',
    ],
  },
}
