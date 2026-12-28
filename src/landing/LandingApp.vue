<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LandingHeader from '@/components/landing/LandingHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import MoodletsSection from '@/components/landing/MoodletsSection.vue'
import LiveDemoSection from '@/components/landing/LiveDemoSection.vue'
import FounderSection from '@/components/landing/FounderSection.vue'
import PricingSection from '@/components/landing/PricingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'

let motionContext: gsap.MatchMedia | undefined
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  motionContext = gsap.matchMedia()
  motionContext.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.section-rule', {
      scaleX: 0.25,
      transformOrigin: 'left center',
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.situations-layout', start: 'top 85%', once: true },
    })
  })
})
onUnmounted(() => motionContext?.revert())
</script>

<template>
  <div class="min-h-screen bg-sims-canvas text-sims-ink">
    <LandingHeader />
    <main>
      <HeroSection />
      <MoodletsSection />
      <LiveDemoSection />
      <FounderSection />
      <PricingSection />
      <FaqSection />
    </main>
    <LandingFooter />
  </div>
</template>
