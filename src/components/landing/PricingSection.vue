<script setup lang="ts">
import { Check, Flame, Send } from 'lucide-vue-next'
import { PRICING_TIERS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <section id="pricing" class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text">
          Доступ
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Начни бесплатно. Плати, если поймал искру
        </h2>
        <p class="mt-4 text-base text-ink-secondary">
          Разовый доступ без автосписаний. Проверил первую стадию — решил сам.
        </p>
      </div>

      <div class="reveal-item mt-12 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
        <div
          v-for="tier in PRICING_TIERS"
          :key="tier.id"
          class="relative flex flex-col justify-between rounded-panel p-6 sm:p-8"
          :class="
            tier.featured
              ? 'border border-crimson bg-gradient-to-b from-[#230b14] via-surface to-surface shadow-[0_24px_64px_-24px_rgba(225,29,72,0.45)] lg:-my-3 lg:py-10'
              : 'border border-white/[0.08] bg-surface'
          "
        >
          <span
            v-if="tier.badge"
            class="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-crimson px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white"
          >
            <Flame class="h-3.5 w-3.5" />
            {{ tier.badge }}
          </span>

          <div>
            <h3 class="font-display text-lg font-bold text-ink-primary sm:text-xl">
              {{ tier.name }}
            </h3>
            <p class="mt-1.5 text-sm text-ink-secondary">
              {{ tier.tagline }}
            </p>

            <div class="mt-6 flex items-baseline gap-2 border-b border-white/[0.08] pb-6">
              <span class="font-display text-3xl font-extrabold text-ink-primary sm:text-4xl">
                {{ tier.price }}
              </span>
            </div>
            <p class="mt-3 font-mono text-[11px] text-amber-bright">
              {{ tier.note }}
            </p>

            <ul class="mt-6 space-y-3.5">
              <li
                v-for="row in tier.rows"
                :key="row.label"
                class="flex items-start gap-2.5 text-sm"
              >
                <Check
                  class="mt-0.5 h-4 w-4 shrink-0"
                  :class="tier.featured ? 'text-crimson-text' : 'text-ink-muted'"
                />
                <span>
                  <span class="text-ink-muted">{{ row.label }}:</span>
                  <span class="ml-1 text-ink-primary">{{ row.value }}</span>
                </span>
              </li>
            </ul>
          </div>

          <div class="mt-8">
            <a
              :href="appUrl"
              class="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors"
              :class="
                tier.featured
                  ? 'btn-crimson'
                  : 'border border-white/15 bg-white/[0.04] text-ink-primary hover:border-white/30 hover:bg-white/[0.08]'
              "
            >
              <Send class="h-4 w-4" />
              <span>{{ tier.ctaLabel }}</span>
            </a>
            <p class="mt-2.5 text-center font-mono text-[11px] text-ink-muted">
              {{ tier.ctaMicro }}
            </p>
          </div>
        </div>
      </div>

      <p class="reveal-item mt-8 text-center text-sm text-ink-secondary">
        Сомневаешься — начни с 0 ₽. В демо-версии Mini App можно сразу открыть все 5 стадий для теста.
      </p>
    </div>
  </section>
</template>
