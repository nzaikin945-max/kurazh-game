<script setup lang="ts">
import LandingHeader from '@/components/landing/LandingHeader.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import MoodletsSection from '@/components/landing/MoodletsSection.vue'
import LiveDemoSection from '@/components/landing/LiveDemoSection.vue'
import FounderSection from '@/components/landing/FounderSection.vue'
import PricingSection from '@/components/landing/PricingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import LandingFooter from '@/components/landing/LandingFooter.vue'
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
