import { ref, onMounted, onUnmounted } from 'vue'
import { APP_NAME, BRAND } from '@/config/brand'

interface TelegramHapticFeedback {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
  notificationOccurred?: (type: 'error' | 'success' | 'warning') => void
  selectionChanged: () => void
}

interface TelegramBackButton {
  isVisible: boolean
  show: () => void
  hide: () => void
  onClick: (callback: () => void) => void
  offClick: (callback: () => void) => void
}

interface TelegramInitDataUnsafe {
  user?: {
    id?: number
    first_name?: string
    last_name?: string
    username?: string
  }
  start_param?: string
}

interface TelegramWebApp {
  initData: string
  initDataUnsafe?: TelegramInitDataUnsafe
  ready: () => void
  expand: () => void
  disableVerticalSwipes?: () => void
  setHeaderColor?: (color: string) => void
  setBackgroundColor?: (color: string) => void
  setBottomBarColor?: (color: string) => void
  openTelegramLink?: (url: string) => void
  HapticFeedback?: TelegramHapticFeedback
  BackButton?: TelegramBackButton
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp
    }
  }
}

export function useTelegramWebApp() {
  const isTelegram = ref(false)
  const userName = ref<string | null>(null)
  const startParam = ref<string | null>(null)
  let currentBackHandler: (() => void) | null = null

  function getWebApp(): TelegramWebApp | null {
    if (typeof window === 'undefined') return null
    return window.Telegram?.WebApp ?? null
  }

  function init() {
    const wa = getWebApp()
    if (!wa) return

    const insideTg = Boolean(wa.initData && wa.initData.length > 0)
    isTelegram.value = insideTg
    userName.value = wa.initDataUnsafe?.user?.first_name ?? null
    startParam.value = wa.initDataUnsafe?.start_param ?? null

    try {
      wa.ready()
      wa.expand()
      wa.disableVerticalSwipes?.()
      wa.setHeaderColor?.('#0F141A')
      wa.setBackgroundColor?.('#0F141A')
      wa.setBottomBarColor?.('#0F141A')
    } catch {
      // Browser fallback
    }
  }

  function hapticImpact(style: 'light' | 'medium' | 'heavy' = 'light') {
    const wa = getWebApp()
    if (wa?.HapticFeedback && isTelegram.value) {
      try {
        wa.HapticFeedback.impactOccurred(style)
        return
      } catch {
        // Fallback below
      }
    }
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(style === 'heavy' ? 22 : style === 'medium' ? 14 : 8)
      } catch {
        // Blocked
      }
    }
  }

  function hapticNotification(type: 'success' | 'warning' | 'error' = 'success') {
    const wa = getWebApp()
    if (wa?.HapticFeedback?.notificationOccurred && isTelegram.value) {
      try {
        wa.HapticFeedback.notificationOccurred(type)
        return
      } catch {
        // Fallback below
      }
    }
    hapticImpact(type === 'error' ? 'heavy' : 'medium')
  }

  function hapticSelect() {
    const wa = getWebApp()
    if (wa?.HapticFeedback && isTelegram.value) {
      try {
        wa.HapticFeedback.selectionChanged()
        return
      } catch {
        // Fallback
      }
    }
    hapticImpact('light')
  }

  function shareBot() {
    const text = `Запускай «${APP_NAME}» — 18+ игру для свиданий в стиле The Sims`
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(BRAND.botUrl)}&text=${encodeURIComponent(text)}`
    const wa = getWebApp()
    if (wa?.openTelegramLink && isTelegram.value) {
      try {
        wa.openTelegramLink(shareUrl)
        return
      } catch {
        // Fallback below
      }
    }
    if (typeof window !== 'undefined') {
      window.open(shareUrl, '_blank', 'noopener,noreferrer')
    }
  }

  function setBackButton(visible: boolean, onClick?: () => void) {
    const wa = getWebApp()
    if (!wa?.BackButton) return

    try {
      if (currentBackHandler) {
        wa.BackButton.offClick(currentBackHandler)
        currentBackHandler = null
      }
      if (visible && onClick && isTelegram.value) {
        currentBackHandler = onClick
        wa.BackButton.onClick(onClick)
        wa.BackButton.show()
      } else {
        wa.BackButton.hide()
      }
    } catch {
      // Browser fallback
    }
  }

  onMounted(init)
  onUnmounted(() => {
    setBackButton(false)
  })

  return {
    isTelegram,
    userName,
    startParam,
    init,
    hapticImpact,
    hapticNotification,
    hapticSelect,
    shareBot,
    setBackButton,
  }
}
