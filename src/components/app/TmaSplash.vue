<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME } from '@/config/brand'
</script>

<template>
  <section class="flex flex-1 flex-col items-center justify-center bg-sims-mint px-6 text-center">
    <PlumbobDiamond :stage="1" size="lg" bob />
    <h1 class="mt-5 text-2xl font-bold tracking-tight text-sims-ink">
      {{ APP_NAME }}
    </h1>
    <p class="mt-1.5 text-sm text-sims-muted">
      Готовим колоду
    </p>
  </section>
</template>
