<script setup lang="ts">
import { ref } from 'vue'
import { Send, X } from 'lucide-vue-next'
import { useScrollHeat } from '@/composables/useScrollHeat'
import FilmGrainOverlay from '@/components/shared/FilmGrainOverlay.vue'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import LandingHeader from '@/components/landing/LandingHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import MarqueeStrip from '@/components/landing/MarqueeStrip.vue'
import AntiInterrogationSection from '@/components/landing/AntiInterrogationSection.vue'
import StagesTimelineSection from '@/components/landing/StagesTimelineSection.vue'
import LiveDemoSection from '@/components/landing/LiveDemoSection.vue'
import MechanicsBentoSection from '@/components/landing/MechanicsBentoSection.vue'
import RolesSection from '@/components/landing/RolesSection.vue'
import WhyTmaSection from '@/components/landing/WhyTmaSection.vue'
import ScenariosSection from '@/components/landing/ScenariosSection.vue'
import ReviewsSection from '@/components/landing/ReviewsSection.vue'
import PricingSection from '@/components/landing/PricingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import FinalCtaSection from '@/components/landing/FinalCtaSection.vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'

useScrollHeat()
const appUrl = `${import.meta.env.BASE_URL}app/`
const timerOpen = ref(false)
const timerSeconds = ref<30 | 45 | 60>(45)

function handleOpenTimer(seconds: 30 | 45 | 60) {
  timerSeconds.value = seconds
  timerOpen.value = true
}
</script>

<template>
  <div class="relative min-h-screen bg-obsidian text-ink-primary">
    <!-- Logic 8 & 9: Scroll-warmed ambient glow orbs -->
    <div
      class="ambient-orb ambient-orb-crimson -top-40 -right-40 h-[520px] w-[520px]"
      aria-hidden="true"
    ></div>
    <div
      class="ambient-orb ambient-orb-amber -left-48 top-[38%] h-[460px] w-[460px]"
      aria-hidden="true"
    ></div>
    <div
      class="ambient-orb ambient-orb-crimson bottom-0 right-[18%] h-[500px] w-[500px]"
      aria-hidden="true"
    ></div>

    <!-- Logic 39: Film grain -->
    <FilmGrainOverlay />

    <LandingHeader />

    <main>
      <HeroSection @open-timer="handleOpenTimer" />
      <MarqueeStrip />
      <AntiInterrogationSection />
      <StagesTimelineSection />
      <LiveDemoSection @open-timer="handleOpenTimer" />
      <MechanicsBentoSection />
      <RolesSection />
      <WhyTmaSection />
      <ScenariosSection />
      <ReviewsSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </main>

    <LandingFooter />

    <!-- Mobile Sticky Bottom Bar (<768px) -->
    <div
      class="surface-glass safe-pb fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-x-0 border-b-0 border-t border-white/10 px-4 pt-2.5 md:hidden"
    >
      <div class="min-w-0">
        <p class="font-display text-xs font-bold text-ink-primary">КУРАЖ</p>
        <p class="font-mono text-[10px] text-ink-muted">18+ · 1-я стадия 0 ₽</p>
      </div>
      <a
        :href="appUrl"
        class="btn-crimson inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full px-5 text-xs font-semibold"
      >
        <Send class="h-3.5 w-3.5" />
        <span>Запустить</span>
      </a>
    </div>

    <!-- Landing Silence Timer Modal (wired from Hero & Live Demo FlipCards) -->
    <Teleport to="body">
      <div
        v-if="timerOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Таймер тишины"
        @click.self="timerOpen = false"
      >
        <div class="w-full max-w-sm rounded-[28px] border border-crimson/35 bg-surface p-6 shadow-floating">
          <div class="mb-5 flex items-start justify-between gap-3">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-bright">
                Эффект тишины
              </span>
              <h3 class="mt-1 font-display text-lg font-bold text-ink-primary">
                Таймер паузы
              </h3>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary hover:text-ink-primary"
              aria-label="Закрыть таймер"
              @click="timerOpen = false"
            >
              <X class="h-5 w-5" />
            </button>
          </div>
          <SilenceTimerRing :initial-seconds="timerSeconds" />
          <p class="mt-4 text-center text-xs text-ink-muted">
            Уберите взгляд от экрана и просто держите контакт.
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>
