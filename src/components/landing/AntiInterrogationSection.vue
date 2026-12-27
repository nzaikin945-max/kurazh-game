<script setup lang="ts">
import { ArrowDownRight, Minus, Sparkles } from 'lucide-vue-next'
import { ANTI_INTERROGATION_ROWS } from '@/data/landing'
</script>

<template>
  <section id="anti-interview" class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text">
          Суть игры
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Смена ритма вместо вечера знакомств
        </h2>
        <p class="mt-4 text-base text-ink-secondary sm:text-lg">
          Анкетные вопросы гасят искру. «КУРАЖ» включает азарт с третьей минуты.
        </p>
      </div>

      <div class="reveal-item mt-10 grid gap-4 md:grid-cols-2 lg:gap-6">
        <!-- Ordinary Date -->
        <div class="rounded-panel border border-white/[0.08] bg-surface/60 p-6 sm:p-8">
          <div class="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
            <span class="font-display text-base font-semibold text-ink-secondary sm:text-lg">
              Обычное свидание
            </span>
            <span class="font-mono text-xs text-ink-muted">Допрос</span>
          </div>
          <ul class="space-y-4">
            <li
              v-for="row in ANTI_INTERROGATION_ROWS"
              :key="row.boring"
              class="flex items-start gap-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
            >
              <Minus class="mt-1 h-4 w-4 shrink-0 text-ink-muted/70" />
              <span>{{ row.boring }}</span>
            </li>
          </ul>
        </div>

        <!-- KURAZH Game -->
        <div
          class="spotlight-card rounded-panel border border-crimson/35 bg-gradient-to-br from-[#1d0e14] via-surface to-surface p-6 sm:p-8"
        >
          <div class="mb-6 flex items-center justify-between border-b border-crimson/20 pb-4">
            <span class="font-display text-base font-semibold text-ink-primary sm:text-lg">
              Игра «КУРАЖ»
            </span>
            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-amber-kurazh/35 bg-amber-kurazh/15 px-3 py-1 font-mono text-[11px] font-medium text-amber-bright"
            >
              <Sparkles class="h-3 w-3" />
              Фрейм и азарт
            </span>
          </div>
          <ul class="space-y-4">
            <li
              v-for="row in ANTI_INTERROGATION_ROWS"
              :key="row.kurazh"
              class="flex items-start gap-3 text-sm font-medium leading-relaxed text-ink-primary sm:text-[15px]"
            >
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson"></span>
              <span>{{ row.kurazh }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="reveal-item mt-8">
        <a
          href="#stages"
          class="inline-flex items-center gap-2 text-sm font-semibold text-amber-bright transition-colors hover:text-ink-primary"
        >
          <span>Смотреть, как растёт градус</span>
          <ArrowDownRight class="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
</template>
