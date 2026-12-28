<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME, BRAND } from '@/config/brand'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <header class="sims-header-glass sticky top-0 z-50 border-b border-white/[0.08]">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="inline-flex shrink-0 items-center gap-2.5 group">
        <PlumbobDiamond :stage="1" size="sm" />
        <span class="text-lg font-extrabold tracking-tight text-sims-ink">
          {{ APP_NAME }}
        </span>
        <span class="rounded-md border border-sims-emerald/30 bg-sims-emerald/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sims-emerald">
          {{ BRAND.age }}
        </span>
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Навигация">
        <a href="#companions" class="text-sm font-medium text-sims-muted transition-colors hover:text-sims-ink">
          Помощники
        </a>
        <a href="#moodlets" class="text-sm font-medium text-sims-muted transition-colors hover:text-sims-ink">
          Мудлеты
        </a>
        <a href="#demo" class="text-sm font-medium text-sims-muted transition-colors hover:text-sims-ink">
          Демо
        </a>
        <a href="#pricing" class="text-sm font-medium text-sims-muted transition-colors hover:text-sims-ink">
          Доступ
        </a>
        <a href="#faq" class="text-sm font-medium text-sims-muted transition-colors hover:text-sims-ink">
          FAQ
        </a>
      </nav>

      <div class="flex items-center gap-2.5">
        <a
          :href="appUrl"
          class="hidden rounded-full border border-white/15 bg-sims-surface px-4 py-2 text-xs font-bold text-sims-ink transition-colors hover:border-sims-cyan/45 sm:inline-flex"
        >
          Веб-демо
        </a>
        <a
          :href="BRAND.botUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-sims-primary inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 text-xs sm:px-5 sm:text-sm"
        >
          Открыть в Telegram
        </a>
      </div>
    </div>
  </header>
</template>
