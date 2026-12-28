<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME, BRAND } from '@/config/brand'
</script>

<template>
  <header class="sims-header-glass sticky top-0 z-50 border-b border-sims-line">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="inline-flex min-h-[44px] shrink-0 items-center gap-2.5">
        <PlumbobDiamond :stage="1" size="sm" />
        <span class="font-serif-italic text-[21px] font-semibold leading-none tracking-tight text-sims-ink">
          {{ APP_NAME }}
        </span>
      </a>

      <nav class="hidden items-center gap-6 md:flex lg:gap-8" aria-label="Навигация">
        <a
          href="#stages"
          class="inline-flex min-h-[44px] items-center text-sm font-medium text-sims-muted transition-colors duration-150 hover:text-sims-green-ink"
        >
          Стадии
        </a>
        <a
          href="#demo"
          class="inline-flex min-h-[44px] items-center text-sm font-medium text-sims-muted transition-colors duration-150 hover:text-sims-green-ink"
        >
          Как играть
        </a>
        <a
          href="#author"
          class="inline-flex min-h-[44px] items-center text-sm font-medium text-sims-muted transition-colors duration-150 hover:text-sims-green-ink"
        >
          Об авторе
        </a>
        <a
          href="#faq"
          class="inline-flex min-h-[44px] items-center text-sm font-medium text-sims-muted transition-colors duration-150 hover:text-sims-green-ink"
        >
          Вопросы
        </a>
      </nav>

      <a
        :href="BRAND.botUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-sims-primary inline-flex min-h-[44px] shrink-0 items-center rounded-[10px] px-5 text-sm font-medium"
      >
        Открыть игру
      </a>
    </div>
  </header>
</template>
