<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME } from '@/config/brand'
</script>

<template>
  <section class="flex flex-1 flex-col items-center justify-center bg-sims-bg px-6 text-center">
    <PlumbobDiamond :stage="1" size="lg" bob />
    <h1 class="mt-5 text-2xl font-extrabold tracking-tight text-sims-ink">
      {{ APP_NAME }}
    </h1>
    <p class="mt-1.5 font-mono text-xs text-sims-muted">
      Загружаем колоду и помощников...
    </p>
  </section>
</template>
