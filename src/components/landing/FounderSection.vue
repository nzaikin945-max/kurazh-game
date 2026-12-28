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
        <div class="grid grid-cols-12 items-stretch gap-3 lg:col-span-6">
          <div
            class="col-span-7 overflow-hidden rounded-[16px] border border-sims-line bg-sims-canvas p-1.5 transition-[border-color] duration-200 ease-out hover:border-sims-line-strong"
          >
            <img
              :src="editorialImg"
              :alt="`${FOUNDER_BIO.name} — создатель игры ${APP_NAME}`"
              class="h-[320px] w-full rounded-[11px] object-cover object-top sm:h-[404px]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div class="col-span-5 flex flex-col gap-3">
            <div
              class="overflow-hidden rounded-[16px] border border-sims-line bg-sims-canvas p-1.5 transition-[border-color] duration-200 ease-out hover:border-sims-line-strong"
            >
              <img
                :src="portraitImg"
                :alt="`${FOUNDER_BIO.name}, портрет`"
                class="h-[148px] w-full rounded-[11px] object-cover object-top sm:h-[190px]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              class="overflow-hidden rounded-[16px] border border-sims-line bg-sims-canvas p-1.5 transition-[border-color] duration-200 ease-out hover:border-sims-line-strong"
            >
              <img
                :src="sunsetImg"
                :alt="`${FOUNDER_BIO.name} на закате у океана`"
                class="h-[148px] w-full rounded-[11px] object-cover object-center sm:h-[190px]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <!-- Right Authentic Bio -->
        <div class="min-w-0 lg:col-span-6">
          <p class="font-mono text-xs font-medium text-sims-green-ink">
            Кто придумал игру
          </p>
          <h2 class="mt-2.5 text-3xl font-semibold leading-tight tracking-tight text-sims-ink sm:text-[40px]">
            {{ FOUNDER_BIO.name }}
          </h2>
          <p class="mt-1.5 text-sm font-medium text-sims-muted">
            {{ FOUNDER_BIO.role }}
          </p>

          <div class="mt-6 space-y-4 text-[15px] font-normal leading-relaxed text-sims-muted">
            <p v-for="(paragraph, i) in FOUNDER_BIO.paragraphs" :key="i">
              {{ paragraph }}
            </p>
          </div>

          <blockquote class="mt-7 rounded-[16px] border border-sims-line bg-sims-mint p-6">
            <Quote class="h-5 w-5 text-sims-green" aria-hidden="true" />
            <p class="font-serif-italic mt-2.5 text-lg font-normal leading-snug text-sims-ink sm:text-xl">
              «{{ FOUNDER_BIO.quote }}»
            </p>
          </blockquote>

          <div class="mt-7 grid grid-cols-3 gap-4 border-t border-sims-line pt-6">
            <div v-for="item in FOUNDER_BIO.highlights" :key="item.value">
              <p class="text-lg font-semibold text-sims-green-ink sm:text-xl">
                {{ item.value }}
              </p>
              <p class="mt-0.5 text-xs font-normal leading-snug text-sims-muted">
                {{ item.label }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Authentic principles distilled from Alexander's Telegram channel -->
      <div class="mt-14 border-t border-sims-line pt-12">
        <div>
          <p class="font-mono text-xs font-medium text-sims-green-ink">
            Из тетрадок Саши
          </p>
          <h3 class="mt-1.5 text-2xl font-semibold tracking-tight text-sims-ink sm:text-[28px]">
            Четыре правила <span class="font-serif-italic font-normal text-sims-green">живого вечера</span>
          </h3>
        </div>

        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <article
            v-for="item in ALEXANDER_PRINCIPLES"
            :key="item.code"
            class="flex items-start gap-4 rounded-[14px] border border-sims-line bg-sims-canvas p-5 transition-[border-color] duration-200 ease-out hover:border-sims-line-strong sm:p-6"
          >
            <span class="shrink-0 pt-0.5 font-mono text-xs font-medium text-sims-green-ink">
              {{ item.code }}
            </span>
            <div class="min-w-0">
              <h4 class="text-base font-semibold leading-snug text-sims-ink">
                {{ item.title }}
              </h4>
              <p class="mt-1.5 text-sm font-normal leading-relaxed text-sims-muted">
                {{ item.text }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
