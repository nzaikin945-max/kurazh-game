<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { SCENARIOS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text">
          Сценарии
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Под любой градус вечера
        </h2>
        <p class="mt-4 text-base text-ink-secondary">
          Выберите точку входа. Игра подберёт нужную стадию колоды.
        </p>
      </div>

      <div class="reveal-item mt-10 grid gap-5 md:grid-cols-3">
        <div
          v-for="(item, idx) in SCENARIOS"
          :key="item.id"
          class="spotlight-card flex flex-col justify-between rounded-panel p-6 sm:p-7"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] text-amber-bright">
                {{ item.badge }}
              </span>
              <span class="font-mono text-xs text-ink-muted">0{{ idx + 1 }}</span>
            </div>
            <h3 class="mt-4 font-display text-xl font-bold text-ink-primary">
              {{ item.title }}
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-ink-secondary">
              {{ item.description }}
            </p>
            <p class="mt-4 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-ink-primary/85">
              {{ item.accent }}
            </p>
          </div>

          <a
            :href="`${appUrl}?stage=${item.targetStage}`"
            class="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-ink-primary transition-colors hover:border-crimson/50 hover:bg-crimson/15"
          >
            <span>Попробовать карту</span>
            <ArrowUpRight class="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
