<script setup lang="ts">
import { Send } from 'lucide-vue-next'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <header
    class="surface-glass sticky top-0 z-50 border-x-0 border-t-0 border-b border-white/[0.08]"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="inline-flex shrink-0 items-center gap-2.5 group">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-xl border border-crimson/40 bg-crimson/15 transition-colors group-hover:bg-crimson/25"
        >
          <span class="h-2.5 w-2.5 rotate-45 bg-amber-kurazh"></span>
        </span>
        <span class="font-display text-sm font-bold tracking-[0.06em] text-ink-primary sm:text-base">
          КУРАЖ
        </span>
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Навигация">
        <a href="#anti-interview" class="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary">
          Суть
        </a>
        <a href="#stages" class="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary">
          Стадии
        </a>
        <a href="#demo" class="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary">
          Демо
        </a>
        <a href="#pricing" class="text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary">
          Доступ
        </a>
      </nav>

      <a
        :href="appUrl"
        class="btn-crimson inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold sm:px-5 sm:text-sm"
      >
        <Send class="h-3.5 w-3.5" />
        <span class="hidden sm:inline">Открыть в Telegram</span>
        <span class="sm:hidden">Telegram</span>
      </a>
    </div>
  </header>
</template>
