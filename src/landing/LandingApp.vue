<script setup lang="ts">
import LandingHeader from '@/components/landing/LandingHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import BoxUnpackSection from '@/components/landing/BoxUnpackSection.vue'
import FlavorSliderSection from '@/components/landing/FlavorSliderSection.vue'
import StagesTimelineSection from '@/components/landing/StagesTimelineSection.vue'
import LiveDemoSection from '@/components/landing/LiveDemoSection.vue'
import FounderSection from '@/components/landing/FounderSection.vue'
import PricingSection from '@/components/landing/PricingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'
</script>

<template>
  <div class="min-h-screen bg-blush text-plum-ink">
    <LandingHeader />

    <main>
      <HeroSection />
      <BoxUnpackSection />
      <FlavorSliderSection />
      <StagesTimelineSection />
      <LiveDemoSection />
      <FounderSection />
      <PricingSection />
      <FaqSection />
    </main>

    <LandingFooter />
  </div>
</template>
