<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { PRICING_PLANS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <section id="pricing" class="border-b border-white/[0.06] bg-sims-surface/40 py-16 sm:py-24">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sims-emerald">
          Доступ
        </p>
        <h2 class="mt-2 text-3xl font-extrabold leading-tight text-sims-ink sm:text-[40px]">
          Начните бесплатно. Полная колода — разово
        </h2>
        <p class="mt-3 text-sm text-sims-muted sm:text-base">
          Без подписок и автосписаний. Цены помечены как заглушки в конфиге.
        </p>
      </div>

      <div class="mt-10 grid items-stretch gap-5 md:grid-cols-2">
        <article
          v-for="plan in PRICING_PLANS"
          :key="plan.id"
          class="relative flex flex-col justify-between rounded-[24px] border p-6 sm:p-8"
          :class="
            plan.primary
              ? 'border-sims-emerald/55 bg-sims-elevated shadow-sims'
              : 'border-white/[0.09] bg-sims-surface'
          "
        >
          <span
            v-if="plan.badge"
            class="absolute -top-3 left-6 rounded-full bg-sims-emerald px-3 py-0.5 text-[11px] font-extrabold text-sims-emerald-ink"
          >
            {{ plan.badge }}
          </span>

          <div>
            <h3 class="text-xl font-extrabold text-sims-ink">
              {{ plan.title }}
            </h3>
            <p class="mt-1.5 text-sm text-sims-muted">
              {{ plan.description }}
            </p>

            <div class="mt-6 border-b border-white/[0.08] pb-5">
              <p class="font-mono text-4xl font-bold tracking-tight text-sims-ink">
                {{ plan.price }}
              </p>
              <p class="mt-1 text-xs font-semibold text-sims-emerald">
                {{ plan.periodNote }}
              </p>
            </div>

            <ul class="mt-6 space-y-3 text-sm text-sims-ink/90">
              <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2.5">
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-sims-emerald" />
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <a
            :href="plan.ctaKind === 'bot' ? BRAND.botUrl : appUrl"
            :target="plan.ctaKind === 'bot' ? '_blank' : undefined"
            :rel="plan.ctaKind === 'bot' ? 'noopener noreferrer' : undefined"
            class="mt-8 inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-6 text-sm"
            :class="plan.primary ? 'btn-sims-primary' : 'btn-sims-secondary'"
          >
            {{ plan.ctaLabel }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
