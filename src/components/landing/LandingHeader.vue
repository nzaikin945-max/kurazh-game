<script setup lang="ts">
import { BRAND } from '@/config/brand'

const faviconUrl = `${import.meta.env.BASE_URL}favicon.svg`
</script>

<template>
  <header class="header-blush sticky top-0 z-50 border-b border-blush-border/80">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="inline-flex shrink-0 items-center gap-2.5 group">
        <img
          :src="faviconUrl"
          alt=""
          class="h-8 w-8 rounded-xl shadow-sm transition-transform group-hover:scale-105"
        />
        <span class="font-serif-italic text-xl font-semibold tracking-tight text-plum-ink">
          {{ BRAND.name }}
        </span>
        <span class="rounded-full bg-berry-soft px-2 py-0.5 font-mono text-[10px] font-medium text-berry">
          {{ BRAND.age }}
        </span>
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Навигация">
        <a href="#mechanics" class="text-sm font-medium text-plum-secondary transition-colors hover:text-berry">
          Механика
        </a>
        <a href="#stages" class="text-sm font-medium text-plum-secondary transition-colors hover:text-berry">
          Пять глав
        </a>
        <a href="#demo" class="text-sm font-medium text-plum-secondary transition-colors hover:text-berry">
          Демо
        </a>
        <a href="#author" class="text-sm font-medium text-plum-secondary transition-colors hover:text-berry">
          Об авторе
        </a>
        <a href="#pricing" class="text-sm font-medium text-plum-secondary transition-colors hover:text-berry">
          Доступ
        </a>
      </nav>

      <a
        :href="BRAND.botUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-berry inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 text-xs font-bold sm:px-5 sm:text-sm"
      >
        Играть в Telegram
      </a>
    </div>
  </header>
</template>
