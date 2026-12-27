<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ArrowRight, Gift, Heart, Smartphone, Sparkles, Users } from 'lucide-vue-next'
import MalinkaHero3D from '@/components/three/MalinkaHero3D.vue'
import { BRAND } from '@/config/brand'

const appUrl = `${import.meta.env.BASE_URL}app/`
const heroRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!heroRef.value) return
  ctx = gsap.context(() => {
    gsap.from('.hero-anim', {
      y: 26,
      opacity: 0,
      duration: 0.78,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
  }, heroRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    id="top"
    ref="heroRef"
    class="relative overflow-x-clip bg-gradient-to-b from-blush via-[#FFF0F6] to-blush pb-16 pt-10 sm:pb-24 sm:pt-14"
  >
    <!-- Soft pastel blush circles -->
    <div
      class="pointer-events-none absolute -right-24 -top-20 h-[420px] w-[420px] rounded-full bg-[#FFD6E7]/55 blur-3xl"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#FFE8D6]/55 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <!-- Left Copy -->
        <div class="lg:col-span-6">
          <div
            class="hero-anim inline-flex items-center gap-2 rounded-full border border-blush-border bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-berry shadow-sm"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-berry"></span>
            <span>{{ BRAND.tagline }} · {{ BRAND.age }}</span>
          </div>

          <h1
            class="hero-anim mt-5 text-[38px] font-extrabold leading-[1.06] tracking-tight text-plum-ink sm:text-[50px] lg:text-[58px]"
          >
            Превращает ваше свидание
            <span class="font-serif-italic block font-semibold text-berry">
              в приключение
            </span>
          </h1>

          <p class="hero-anim mt-5 max-w-lg text-base leading-relaxed text-plum-secondary sm:text-lg">
            Он и она по очереди открывают карты, угадывают выбор друг друга, ловят паузы и
            проходят пять глав — от лёгкого смеха до настоящей искры.
          </p>

          <div class="hero-anim mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="appUrl"
              class="btn-berry inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-7 text-sm font-bold sm:text-[15px]"
            >
              <span>Начать вечер в Telegram</span>
              <ArrowRight class="h-4 w-4" />
            </a>

            <a
              href="#demo"
              class="btn-outline-blush inline-flex min-h-[54px] items-center justify-center rounded-full px-6 text-sm font-bold"
            >
              Попробовать 3 карты
            </a>
          </div>

          <!-- Subtle gift pill -->
          <div class="hero-anim mt-4">
            <a
              :href="appUrl"
              class="inline-flex items-center gap-2 rounded-full border border-blush-border bg-white/85 px-4 py-2 text-xs font-semibold text-plum-ink transition-colors hover:border-berry/40 hover:text-berry"
            >
              <Gift class="h-4 w-4 text-berry" />
              <span>Первая глава бесплатно · запуск за 3 секунды</span>
            </a>
          </div>

          <!-- Feature chips -->
          <div class="hero-anim mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-plum-secondary">
            <span class="inline-flex items-center gap-1.5">
              <Sparkles class="h-3.5 w-3.5 text-berry" />
              доступ сразу
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Smartphone class="h-3.5 w-3.5 text-berry" />
              телефон или браузер
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Users class="h-3.5 w-3.5 text-berry" />
              2 игрока
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Heart class="h-3.5 w-3.5 text-berry" />
              18+ без пошлости
            </span>
          </div>
        </div>

        <!-- Right Real-Time 3D Scene -->
        <div class="hero-anim lg:col-span-6">
          <div class="relative mx-auto max-w-[560px]">
            <MalinkaHero3D />
            <!-- Floating subtle label -->
            <div
              class="animate-float-slow pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-blush-border bg-white/95 px-4 py-1.5 text-[11px] font-semibold text-plum-secondary shadow-sm"
            >
              Живая 3D-колода · поводите курсором
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
