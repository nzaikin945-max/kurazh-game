import type { LegalDocContent } from '@/types/game'
import { APP_NAME } from '@/config/brand'

export interface CompanionProfile {
  id: 'he' | 'she'
  name: string
  role: string
  accent: string
  calmLine: string
  teaseLine: string
  traits: readonly string[]
}

export const COMPANION_PROFILES: readonly CompanionProfile[] = [
  {
    id: 'he',
    name: 'Макс',
    role: 'Он · ведущий хода',
    accent: '#38BDF8',
    calmLine: 'Не спеши с комплиментами — сначала поймай один общий смех.',
    teaseLine: 'Ставь условие прямо сейчас. За честный проигрыш спросим потом.',
    traits: ['Задаёт темп', 'Подкидывает пари', 'Бережёт от пауз'],
  },
  {
    id: 'she',
    name: 'Лия',
    role: 'Она · соведущая',
    accent: '#F97316',
    calmLine: 'Если оба улыбнулись на секунду дольше — это уже зелёный сигнал.',
    teaseLine: 'Не тяни время. Выбирай «Смелее 18+» и смотри на её глаза.',
    traits: ['Чувствует химию', 'Добавляет интригу', 'Решает про границы'],
  },
] as const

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
    description: 'Проверить формат на реальном свидании.',
    features: [
      'Мудлет 01 · Лёгкость (7 карт)',
      'Шкалы Контакт и Химия',
      'Раунд «Угадай выбор»',
      'Подсказки Макса и Лии',
    ],
    ctaLabel: 'Попробовать в браузере',
    ctaKind: 'app',
    primary: false,
  },
  {
    id: 'full',
    badge: 'Полная колода',
    title: 'Все 5 мудлетов',
    price: '490 ₽', // PLACEHOLDER_PRICE
    periodNote: 'Разово · без подписки',
    description: 'Полный вечер от первого смеха до «На грани».',
    features: [
      'Все 5 мудлетов · 35 карточек-действий',
      'Категории: Флирт, Движ, Откровенно, Смелее 18+',
      'Таймер контакта и вторые шаги +🔥',
      '6 тайных желаний с бонусом к химии',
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
      'Да. Мудлет «01 · Лёгкость» собран специально для знакомства — простые пари, смешные угадайки и ноль неловких тем.',
  },
  {
    id: 'actions',
    question: 'Чем это отличается от обычных вопросов?',
    answer:
      'Здесь нет сухой анкеты. Каждая карта предлагает реальное действие прямо сейчас: спор, таймер взгляда, угадайку, смену дистанции или второй ход с бонусом.',
  },
  {
    id: 'skip',
    question: 'Можно пропустить карту?',
    answer:
      'В один тап и без штрафа. Прогресс строится только на том, что нравится обоим.',
  },
  {
    id: 'limits',
    question: 'Есть ли пошлые задания?',
    answer:
      'Нет. 18+ здесь означает флирт, тактильность по согласию, паузы и напряжение — без мата и порнографии.',
  },
  {
    id: 'payment',
    question: 'Это подписка или разовая оплата?',
    answer:
      'Разовая оплата без автосписаний. А первая стадия «Лёгкость» остаётся бесплатной навсегда.',
  },
] as const

export const LEGAL_DOCS: Record<'rules' | 'privacy', LegalDocContent> = {
  rules: {
    id: 'rules',
    title: 'Правила и границы',
    paragraphs: [
      `${APP_NAME} — игра для двух совершеннолетних участников (18+).`,
      'Любое действие можно пропустить сразу и без объяснений.',
      'Тактильные задания выполняются только по взаимному согласию.',
      'Никакого мата, принуждения и пошлости — только игра, смех и взаимный интерес.',
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Конфиденциальность',
    paragraphs: [
      'Веб-демо не запрашивает номер телефона, почту или паспортные данные.',
      'Шкалы «Контакт», «Химия» и пройденные карты хранятся только локально в вашем браузере.',
      'Мы не получаем доступ к вашим личным перепискам.',
    ],
  },
}
