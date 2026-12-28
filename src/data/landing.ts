import type { LegalDocContent } from '@/types/game'
import { APP_NAME } from '@/config/brand'

export interface CompanionProfile {
  side: 'he' | 'she'
  name: string
  role: string
  tagline: string
  greeting: string
}

export const COMPANION_PROFILES: readonly CompanionProfile[] = [
  {
    side: 'he',
    name: 'Макс',
    role: 'За смелый ход',
    tagline: 'Подскажет, когда пора перейти от шуток к взгляду и действию.',
    greeting: 'Не тяни паузу слишком долго — улыбнись и предложи сделать ход первым.',
  },
  {
    side: 'she',
    name: 'Лия',
    role: 'За тонкий флирт',
    tagline: 'Подскажет, как задать интригу и не превратить вечер в анкету.',
    greeting: 'Самое интересное начинается, когда вы оба чуть-чуть гадаете, что будет дальше.',
  },
] as const

export const FOUNDER_BIO = {
  name: 'Александр Рудник',
  role: 'Создатель игры и автор Telegram-канала',
  quote:
    'Свидание нужно не для того, чтобы сдать экзамен на идеальность, а чтобы вместе смеяться, ловить искру и быть настоящими.',
  paragraphs: [
    'Пару лет назад Александр был закрытым интровертом. Переломным моментом стал вечер в грузинском кафе: он целый час просидел за соседним столиком с понравившейся девушкой и так и не решился заговорить.',
    'После этого он ушёл в живую практику в четырёх странах — Берлин, Варшава, Грузия и Бали. Исписал шесть тетрадок разборов и заметил простую вещь: работают не заученные фразы, а лёгкость, внимание к мелочам, спокойная пауза и игра.',
    `Из этих записей и выросла «${APP_NAME}» — тёплая, азартная игра, которая снимает напряжение за пару минут и помогает двум взрослым людям действительно услышать друг друга.`,
  ],
  highlights: [
    { value: '6 тетрадок', label: 'живых разборов свиданий' },
    { value: '4 страны', label: 'Берлин · Варшава · Грузия · Бали' },
    { value: '35 карт', label: 'живых действий без анкет' },
  ],
} as const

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
    question: 'Какой уровень смелости в картах?',
    answer:
      'От лёгкого флирта и юмора в начале до искренних взглядов и смелых шагов к финалу вечера.',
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
