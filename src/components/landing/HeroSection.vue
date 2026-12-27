<script setup lang="ts">
import { ref } from 'vue'
import FlipCard from '@/components/shared/FlipCard.vue'
import { HERO_PREVIEW_CARD } from '@/data/cards'

const appUrl = `${import.meta.env.BASE_URL}app/`
const isFlipped = ref(false)
</script>

<template>
  <section id="top" class="py-20 sm:py-28 lg:py-32">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <!-- Left Copy -->
        <div class="lg:col-span-7">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
            18+ · Telegram и браузер
          </p>

          <h1 class="mt-5 text-[34px] font-semibold leading-[1.1] text-ink-primary sm:text-[46px] lg:text-[52px]">
            Игра для свидания, где не бывает неловких пауз
          </h1>

          <p class="mt-6 max-w-lg text-base leading-relaxed text-ink-secondary sm:text-lg">
            Пять стадий от лёгких вопросов до смелых действий и пауз. Один телефон между вами.
          </p>

          <div class="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              :href="appUrl"
              class="btn-wine inline-flex min-h-[50px] items-center justify-center rounded-full px-7 text-sm font-semibold"
            >
              Открыть игру в Telegram
            </a>

            <a
              href="#demo"
              class="border-b border-white/25 pb-0.5 text-sm font-medium text-ink-primary transition-colors hover:border-ink-primary"
            >
              Попробовать карту
            </a>
          </div>

          <p class="mt-4 text-xs text-ink-secondary">
            Первая стадия бесплатно · без регистрации
          </p>
        </div>

        <!-- Right Interactive Card -->
        <div class="lg:col-span-5">
          <div class="mx-auto max-w-[360px]">
            <FlipCard
              :card="HERO_PREVIEW_CARD"
              :flipped="isFlipped"
              cover-mode
              @toggle="isFlipped = !isFlipped"
            />
            <p class="mt-3 text-center text-xs text-ink-secondary">
              Нажмите на карту, чтобы перевернуть
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
