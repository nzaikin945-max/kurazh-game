<script setup lang="ts">
import { ArrowRight, Check } from 'lucide-vue-next'
import { PRICING_PLANS } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
const boxBeautyUrl = `${import.meta.env.BASE_URL}renders/box-open-beauty.png`
</script>

<template>
  <section id="pricing" class="bg-gradient-to-b from-blush-soft/75 to-blush py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Physical Collector Edition Highlight Banner with Real Blender Render -->
      <div class="mb-16 grid items-center gap-8 rounded-[32px] border border-blush-border bg-white p-7 shadow-berry sm:p-10 lg:grid-cols-12">
        <div class="flex justify-center lg:col-span-6">
          <img
            :src="boxBeautyUrl"
            alt="Печатная подарочная коробка Малинка — 3D-визуализация"
            class="h-auto max-h-[340px] w-auto object-contain drop-shadow-[0_24px_36px_rgba(216,27,96,0.2)] transition-transform duration-500 hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        <div class="lg:col-span-6">
          <span class="inline-flex rounded-full bg-berry-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-berry">
            Скоро в печати · предзаказ
          </span>
          <h2 class="mt-4 text-2xl font-extrabold leading-tight text-plum-ink sm:text-[36px]">
            Есть отдельная <span class="font-serif-italic font-semibold text-berry">печатная коробка</span>
          </h2>
          <p class="mt-3 text-base leading-relaxed text-plum-secondary">
            Плотные скруглённые карты, бархатистая бело-розовая коробка с золотым кантом и свежий
            повод убрать телефоны подальше на целый вечер.
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a
              :href="appUrl"
              class="btn-berry inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-bold"
            >
              <span>Попробовать онлайн сначала</span>
              <ArrowRight class="h-4 w-4" />
            </a>
            <span class="font-mono text-xs text-plum-secondary">
              35 карт · 5 глав · цифровой доступ в подарок
            </span>
          </div>
        </div>
      </div>

      <!-- Pricing Grid -->
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
          Доступ
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[42px]">
          Начните бесплатно. <span class="font-serif-italic font-semibold text-berry">Дальше — по желанию</span>
        </h2>
        <p class="mt-3 text-base text-plum-secondary">
          Никаких скрытых списаний и автопродления. Цены помечены как заглушки в конфиге.
        </p>
      </div>

      <div class="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
        <article
          v-for="plan in PRICING_PLANS"
          :key="plan.id"
          class="relative flex flex-col justify-between rounded-[28px] border bg-white p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
          :class="
            plan.primary
              ? 'border-berry/50 shadow-berry ring-2 ring-berry/10'
              : 'border-blush-border shadow-sm'
          "
        >
          <span
            v-if="plan.badge"
            class="absolute -top-3 left-7 rounded-full px-3.5 py-1 text-[11px] font-bold"
            :class="
              plan.primary
                ? 'bg-berry text-white shadow-sm'
                : 'border border-blush-border bg-white text-plum-ink'
            "
          >
            {{ plan.badge }}
          </span>

          <div>
            <h3 class="text-xl font-extrabold text-plum-ink">
              {{ plan.title }}
            </h3>
            <p class="mt-1.5 text-sm text-plum-secondary">
              {{ plan.description }}
            </p>

            <div class="mt-6 border-b border-blush-border pb-5">
              <p class="text-4xl font-extrabold tracking-tight text-plum-ink">
                {{ plan.price }}
              </p>
              <p class="mt-1 text-xs font-medium text-berry">
                {{ plan.periodNote }}
              </p>
            </div>

            <ul class="mt-6 space-y-3 text-sm text-plum-ink">
              <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2.5">
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <a
            :href="appUrl"
            class="mt-8 inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-6 text-sm font-bold"
            :class="plan.primary ? 'btn-berry' : 'btn-outline-blush'"
          >
            {{ plan.ctaLabel }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
