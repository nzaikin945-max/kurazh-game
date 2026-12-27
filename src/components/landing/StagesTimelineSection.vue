<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STAGES } from '@/data/stages'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (!sectionRef.value) return
  ctx = gsap.context(() => {
    gsap.from('.chapter-item', {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.chapters-grid',
        start: 'top 82%',
        once: true,
      },
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section id="stages" ref="sectionRef" class="bg-plum-night py-20 text-white sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-pink-300">
          Путь игры
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight sm:text-[42px]">
          Один вечер. <span class="font-serif-italic font-semibold text-pink-300">Пять глав.</span>
        </h2>
        <p class="mt-4 text-base text-pink-100/75">
          Начинаете легко и сами чувствуете момент, когда пора перейти на следующий уровень.
        </p>
      </div>

      <div class="chapters-grid mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <article
          v-for="stage in STAGES"
          :key="stage.id"
          class="chapter-item flex flex-col justify-between rounded-[24px] border border-white/10 bg-plum-night-soft/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/50"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-2xl font-bold text-pink-300">
                {{ stage.code }}
              </span>
              <span
                v-if="stage.isFree"
                class="rounded-full bg-pink-500/20 px-2.5 py-0.5 text-[10px] font-bold text-pink-200"
              >
                0 ₽
              </span>
            </div>

            <h3 class="mt-4 text-lg font-bold text-white">
              {{ stage.title }}
            </h3>
            <p class="mt-1 text-xs font-medium text-pink-300/85">
              {{ stage.archetype }}
            </p>
          </div>

          <p class="mt-5 text-xs leading-relaxed text-pink-100/70">
            {{ stage.subtitle }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
