<script setup lang="ts">
import { Quote } from 'lucide-vue-next'
import { FOUNDER_BIO } from '@/data/landing'

const portraitImg = `${import.meta.env.BASE_URL}founder/alex-portrait.jpg`
const sunsetImg = `${import.meta.env.BASE_URL}founder/alex-sunset.jpg`
const editorialImg = `${import.meta.env.BASE_URL}founder/alex-editorial.jpg`
</script>

<template>
  <section id="author" class="bg-white py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <!-- Left Photo Collage (ONLY verified solo photos of Alexander Rudnik, zero opacity:0 trap!) -->
        <div class="grid grid-cols-12 items-center gap-4 lg:col-span-6">
          <div
            class="col-span-7 -rotate-1 rounded-[28px] border border-blush-border bg-white p-2.5 shadow-berry transition-transform duration-300 hover:rotate-0"
          >
            <img
              :src="editorialImg"
              alt="Александр Рудник — создатель игры Малинка"
              class="h-[340px] w-full rounded-[20px] object-cover object-top sm:h-[400px]"
              loading="lazy"
            />
          </div>

          <div class="col-span-5 flex flex-col gap-4">
            <div
              class="rotate-2 rounded-[24px] border border-blush-border bg-white p-2 shadow-berry-soft transition-transform duration-300 hover:rotate-0"
            >
              <img
                :src="portraitImg"
                alt="Александр Рудник, портрет"
                class="h-[164px] w-full rounded-[16px] object-cover object-top sm:h-[188px]"
                loading="lazy"
              />
            </div>
            <div
              class="-rotate-2 rounded-[24px] border border-blush-border bg-white p-2 shadow-berry-soft transition-transform duration-300 hover:rotate-0"
            >
              <img
                :src="sunsetImg"
                alt="Александр Рудник на закате у океана"
                class="h-[164px] w-full rounded-[16px] object-cover object-center sm:h-[188px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <!-- Right Authentic Bio -->
        <div class="lg:col-span-6">
          <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
            Кто придумал игру
          </p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[42px]">
            {{ FOUNDER_BIO.name }}
          </h2>
          <p class="mt-1.5 text-sm font-semibold text-plum-secondary">
            {{ FOUNDER_BIO.role }}
          </p>

          <div class="mt-6 space-y-4 text-[15px] leading-relaxed text-plum-secondary">
            <p v-for="(paragraph, i) in FOUNDER_BIO.paragraphs" :key="i">
              {{ paragraph }}
            </p>
          </div>

          <blockquote class="mt-7 rounded-[24px] border border-blush-border bg-blush p-6 shadow-sm">
            <Quote class="h-5 w-5 text-berry/70" />
            <p class="mt-2 font-serif-italic text-lg leading-snug text-plum-ink">
              «{{ FOUNDER_BIO.quote }}»
            </p>
          </blockquote>

          <div class="mt-7 grid grid-cols-3 gap-3 border-t border-blush-border pt-6">
            <div v-for="item in FOUNDER_BIO.highlights" :key="item.value">
              <p class="text-lg font-extrabold text-berry sm:text-xl">
                {{ item.value }}
              </p>
              <p class="mt-0.5 text-[11px] leading-snug text-plum-secondary">
                {{ item.label }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
