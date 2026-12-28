<script setup lang="ts">
import { Quote } from 'lucide-vue-next'
import { APP_NAME } from '@/config/brand'
import { ALEXANDER_PRINCIPLES, FOUNDER_BIO } from '@/data/landing'

const base = import.meta.env.BASE_URL
const portraitImg = `${base}founder/alex-portrait.jpg`
const sunsetImg = `${base}founder/alex-sunset.jpg`
const editorialImg = `${base}founder/alex-editorial.jpg`
</script>

<template>
  <section id="author" class="overflow-x-clip border-t border-sims-line bg-sims-white py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <!-- Left 3-Photo Editorial Collage (Alexander Rudnik) -->
        <div class="grid grid-cols-12 items-center gap-4 lg:col-span-6">
          <div
            class="col-span-7 -rotate-1 rounded-[28px] border border-sims-line bg-sims-white p-2.5 shadow-sims transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1"
          >
            <img
              :src="editorialImg"
              :alt="`${FOUNDER_BIO.name} — создатель игры ${APP_NAME}`"
              class="h-[320px] w-full rounded-[20px] object-cover object-top sm:h-[396px]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div class="col-span-5 flex flex-col gap-4">
            <div
              class="rotate-2 rounded-[24px] border border-sims-line bg-sims-white p-2 shadow-sims transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1"
            >
              <img
                :src="portraitImg"
                :alt="`${FOUNDER_BIO.name}, портрет`"
                class="h-[152px] w-full rounded-[16px] object-cover object-top sm:h-[188px]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              class="-rotate-2 rounded-[24px] border border-sims-line bg-sims-white p-2 shadow-sims transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1"
            >
              <img
                :src="sunsetImg"
                :alt="`${FOUNDER_BIO.name} на закате у океана`"
                class="h-[152px] w-full rounded-[16px] object-cover object-center sm:h-[188px]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <!-- Right Authentic Bio -->
        <div class="min-w-0 lg:col-span-6">
          <p class="font-mono text-xs font-semibold text-sims-green-ink">
            Кто придумал игру
          </p>
          <h2 class="mt-2.5 text-3xl font-bold leading-tight text-sims-ink sm:text-[42px]">
            {{ FOUNDER_BIO.name }}
          </h2>
          <p class="mt-1.5 text-sm font-semibold text-sims-muted">
            {{ FOUNDER_BIO.role }}
          </p>

          <div class="mt-6 space-y-4 text-[15px] leading-relaxed text-sims-muted">
            <p v-for="(paragraph, i) in FOUNDER_BIO.paragraphs" :key="i">
              {{ paragraph }}
            </p>
          </div>

          <blockquote class="mt-7 rounded-[24px] border border-sims-line bg-sims-mint p-6 shadow-sm">
            <Quote class="h-5 w-5 text-sims-green/70" aria-hidden="true" />
            <p class="font-serif-italic mt-2 text-lg leading-snug text-sims-ink sm:text-xl">
              «{{ FOUNDER_BIO.quote }}»
            </p>
          </blockquote>

          <div class="mt-7 grid grid-cols-3 gap-4 border-t border-sims-line pt-6">
            <div v-for="item in FOUNDER_BIO.highlights" :key="item.value">
              <p class="text-lg font-bold text-sims-green-ink sm:text-xl">
                {{ item.value }}
              </p>
              <p class="mt-0.5 text-xs leading-snug text-sims-muted">
                {{ item.label }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Authentic principles distilled from Alexander's Telegram channel -->
      <div class="mt-14 border-t border-sims-line pt-12">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="font-mono text-xs font-semibold text-sims-green-ink">
              Из тетрадок Саши
            </p>
            <h3 class="mt-1.5 text-2xl font-bold text-sims-ink sm:text-[28px]">
              Четыре правила <span class="font-serif-italic font-semibold text-sims-green">живого вечера</span>
            </h3>
          </div>
        </div>

        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in ALEXANDER_PRINCIPLES"
            :key="item.code"
            class="rounded-2xl border border-sims-line bg-sims-mint p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5"
          >
            <span class="font-mono text-xs font-semibold text-sims-green-ink">
              {{ item.code }}
            </span>
            <h4 class="mt-2 text-base font-bold leading-snug text-sims-ink">
              {{ item.title }}
            </h4>
            <p class="mt-2 text-sm leading-relaxed text-sims-muted">
              {{ item.text }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
