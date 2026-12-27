import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollHeat() {
  const heatProgress = ref(0)
  let observer: IntersectionObserver | null = null
  let rafId = 0

  function updateHeat() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    heatProgress.value = ratio
    document.documentElement.style.setProperty('--heat-progress', ratio.toFixed(3))
  }

  function handleScroll() {
    if (rafId) return
    rafId = window.requestAnimationFrame(() => {
      updateHeat()
      rafId = 0
    })
  }

  function handleSpotlightMove(event: MouseEvent) {
    const target = (event.target as HTMLElement | null)?.closest('.spotlight-card') as HTMLElement | null
    if (!target) return
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  onMounted(() => {
    updateHeat()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleSpotlightMove, { passive: true })

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -8px 0px' },
    )

    document.querySelectorAll('.reveal-item').forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 1.05) {
        el.classList.add('is-visible')
      } else {
        observer?.observe(el)
      }
    })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('mousemove', handleSpotlightMove)
    if (rafId) window.cancelAnimationFrame(rafId)
    observer?.disconnect()
  })

  return { heatProgress }
}
