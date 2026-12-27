<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { PRICING_PLANS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <section id="pricing" class="border-t border-white/[0.08] py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="max-w-lg">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
          Доступ
        </p>
        <h2 class="mt-3 text-2xl font-semibold leading-tight text-ink-primary sm:text-[36px]">
          Начните бесплатно
        </h2>
        <p class="mt-3 text-sm text-ink-secondary sm:text-base">
          Если формат подойдёт, полная колода открывается один раз без подписки.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <article
          v-for="plan in PRICING_PLANS"
          :key="plan.id"
          class="flex flex-col justify-between rounded-panel border bg-surface p-8 sm:p-10"
          :class="plan.primary ? 'border-white/[0.16]' : 'border-white/[0.08]'"
        >
          <div>
            <h3 class="text-lg font-semibold text-ink-primary">
              {{ plan.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              {{ plan.description }}
            </p>

            <div class="mt-8 border-b border-white/[0.08] pb-6">
              <p class="text-4xl font-semibold tracking-tight text-ink-primary">
                {{ plan.price }}
              </p>
              <p class="mt-1.5 text-xs text-ink-secondary">
                {{ plan.periodNote }}
              </p>
            </div>

            <ul class="mt-6 space-y-3 text-sm text-ink-primary">
              <li v-for="point in plan.points" :key="point" class="flex items-start gap-2.5">
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-ink-secondary" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>

          <a
            :href="appUrl"
            class="mt-9 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors"
            :class="
              plan.primary
                ? 'btn-wine'
                : 'border border-white/15 text-ink-primary hover:border-white/30'
            "
          >
            {{ plan.ctaLabel }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
