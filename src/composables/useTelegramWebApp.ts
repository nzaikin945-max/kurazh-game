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
  enableClosingConfirmation?: () => void
  disableClosingConfirmation?: () => void
  HapticFeedback?: TelegramHapticFeedback
  BackButton?: TelegramBackButton
  openTelegramLink?: (url: string) => void
  switchInlineQuery?: (query: string) => void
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
  const platform = ref('web')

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
    platform.value = wa.platform || (insideTg ? 'telegram' : 'web')

    try {
      wa.ready()
      wa.expand()
      wa.setHeaderColor?.('#09090B')
      wa.setBackgroundColor?.('#09090B')
    } catch {
      // Safe fallback in browser preview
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
        navigator.vibrate(style === 'heavy' ? 28 : style === 'medium' ? 16 : 9)
      } catch {
        // Vibration blocked
      }
    }
  }

  function hapticNotify(type: 'success' | 'warning' | 'error' = 'success') {
    const wa = getWebApp()
    if (wa?.HapticFeedback && isTelegram.value) {
      try {
        wa.HapticFeedback.notificationOccurred(type)
        return
      } catch {
        // Fallback below
      }
    }
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(type === 'success' ? [14, 45, 22] : 18)
      } catch {
        // Vibration blocked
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
        // Fallback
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
      // Safe fallback
    }
  }

  async function shareText(title: string, text: string, url: string): Promise<'shared' | 'copied' | 'failed'> {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url })
        return 'shared'
      } catch {
        // User cancelled or unsupported; fallback to clipboard
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`)
        return 'copied'
      } catch {
        return 'failed'
      }
    }
    return 'failed'
  }

  onMounted(init)
  onUnmounted(() => {
    setBackButton(false)
  })

  return {
    isTelegram,
    platform,
    init,
    hapticImpact,
    hapticNotify,
    hapticSelect,
    setBackButton,
    shareText,
  }
}
