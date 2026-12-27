<script setup lang="ts">
import LandingHeader from '@/components/landing/LandingHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import StagesTimelineSection from '@/components/landing/StagesTimelineSection.vue'
import LiveDemoSection from '@/components/landing/LiveDemoSection.vue'
import PricingSection from '@/components/landing/PricingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink-primary">
    <LandingHeader />

    <main>
      <HeroSection />
      <StagesTimelineSection />
      <LiveDemoSection />
      <PricingSection />
      <FaqSection />
    </main>

    <LandingFooter />
  </div>
</template>
