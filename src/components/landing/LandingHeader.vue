<script setup lang="ts">
import { BRAND } from '@/config/brand'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/[0.08] bg-canvas/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
      <a href="#top" class="inline-flex shrink-0 items-center gap-2.5">
        <span class="text-[15px] font-semibold tracking-tight text-ink-primary">
          {{ BRAND.name }}
        </span>
        <span class="font-mono text-[11px] text-ink-secondary">
          {{ BRAND.age }}
        </span>
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Навигация">
        <a href="#stages" class="text-sm text-ink-secondary transition-colors hover:text-ink-primary">
          Как это работает
        </a>
        <a href="#demo" class="text-sm text-ink-secondary transition-colors hover:text-ink-primary">
          Демо
        </a>
        <a href="#pricing" class="text-sm text-ink-secondary transition-colors hover:text-ink-primary">
          Доступ
        </a>
      </nav>

      <a
        :href="appUrl"
        class="btn-wine inline-flex min-h-[38px] shrink-0 items-center rounded-full px-4 text-xs font-semibold sm:px-5 sm:text-sm"
      >
        Открыть в Telegram
      </a>
    </div>
  </header>
</template>
