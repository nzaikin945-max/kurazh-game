<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { PRICING_PLANS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
</script>

<template>
  <section id="pricing" class="border-y border-sims-line bg-sims-mint py-16 sm:py-24">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold leading-tight text-sims-ink sm:text-[38px]">
          Начните бесплатно
        </h2>
        <p class="mt-3 text-base text-sims-muted">
          Первая стадия открыта сразу. Полная колода — разовая оплата без подписки.
        </p>
      </div>

      <div class="mt-10 grid items-stretch gap-5 md:grid-cols-2">
        <article
          v-for="plan in PRICING_PLANS"
          :key="plan.id"
          class="relative flex flex-col justify-between rounded-[24px] border bg-sims-white p-6 sm:p-8"
          :class="plan.primary ? 'border-sims-green shadow-sims' : 'border-sims-line'"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xl font-bold text-sims-ink">
                {{ plan.title }}
              </h3>
              <span
                v-if="plan.badge"
                class="rounded-full bg-sims-soft px-3 py-1 text-xs font-semibold text-sims-green-ink"
              >
                {{ plan.badge }}
              </span>
            </div>

            <p class="mt-2 text-sm text-sims-muted">
              {{ plan.description }}
            </p>

            <div class="mt-6 border-b border-sims-line pb-5">
              <p class="font-mono text-4xl font-bold tracking-tight text-sims-ink">
                {{ plan.price }}
              </p>
              <p class="mt-1 text-xs font-semibold text-sims-green-ink">
                {{ plan.periodNote }}
              </p>
            </div>

            <ul class="mt-6 space-y-3 text-sm text-sims-ink">
              <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2.5">
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-sims-green" />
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
