import { ref, onMounted, onUnmounted } from 'vue'

interface TelegramHapticFeedback {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
  notificationOccurred: (type: 'error' | 'success' | 'warning') => void
  selectionChanged: () => void
}

interface TelegramBackButton {
  isVisible: boolean
  show: () => void
  hide: () => void
  onClick: (callback: () => void) => void
  offClick: (callback: () => void) => void
}

interface TelegramWebApp {
  initData: string
  platform: string
  colorScheme: 'light' | 'dark'
  viewportHeight: number
  isExpanded: boolean
  ready: () => void
  expand: () => void
  close: () => void
  setHeaderColor?: (color: string) => void
  setBackgroundColor?: (color: string) => void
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

    try {
      wa.ready()
      wa.expand()
      wa.setHeaderColor?.('#0C0C0E')
      wa.setBackgroundColor?.('#0C0C0E')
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
        navigator.vibrate(style === 'heavy' ? 24 : style === 'medium' ? 14 : 8)
      } catch {
        // Ignore if blocked
      }
    }
  }

  function hapticSelect() {
    const wa = getWebApp()
    if (wa?.HapticFeedback && isTelegram.value) {
      try {
        wa.HapticFeedback.selectionChanged()
        return
      } catch {
        // Fallback below
      }
    }
    hapticImpact('light')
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
    init,
    hapticImpact,
    hapticSelect,
    setBackButton,
  }
}
