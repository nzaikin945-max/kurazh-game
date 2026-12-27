<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Quote } from 'lucide-vue-next'
import { FOUNDER_BIO } from '@/data/landing'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const portraitImg = `${import.meta.env.BASE_URL}founder/alex-portrait.jpg`
const sunsetImg = `${import.meta.env.BASE_URL}founder/alex-sunset.jpg`
const editorialImg = `${import.meta.env.BASE_URL}founder/alex-editorial.jpg`

let ctx: gsap.Context | null = null

onMounted(() => {
  if (!sectionRef.value) return
  ctx = gsap.context(() => {
    gsap.from('.founder-reveal', {
      y: 26,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 78%',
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
  <section id="author" ref="sectionRef" class="bg-white py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <!-- Left Photo Collage (ONLY verified solo photos of Alexander Rudnik) -->
        <div class="founder-reveal grid grid-cols-12 gap-3.5 lg:col-span-6">
          <div class="col-span-7 overflow-hidden rounded-[26px] border border-blush-border bg-blush shadow-berry-soft">
            <img
              :src="editorialImg"
              alt="Александр Рудник — создатель игры Малинка"
              class="h-[340px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] sm:h-[390px]"
              loading="lazy"
            />
          </div>

          <div class="col-span-5 flex flex-col gap-3.5">
            <div class="overflow-hidden rounded-[22px] border border-blush-border bg-blush shadow-sm">
              <img
                :src="portraitImg"
                alt="Александр Рудник, портрет"
                class="h-[164px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04] sm:h-[188px]"
                loading="lazy"
              />
            </div>
            <div class="overflow-hidden rounded-[22px] border border-blush-border bg-blush shadow-sm">
              <img
                :src="sunsetImg"
                alt="Александр Рудник на закате у океана"
                class="h-[162px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.04] sm:h-[188px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <!-- Right Authentic Bio -->
        <div class="founder-reveal lg:col-span-6">
          <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
            Кто придумал игру
          </p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[40px]">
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

          <!-- Quote -->
          <blockquote class="mt-7 rounded-[22px] border border-blush-border bg-blush p-5">
            <Quote class="h-5 w-5 text-berry/70" />
            <p class="mt-2 font-serif-italic text-lg leading-snug text-plum-ink">
              «{{ FOUNDER_BIO.quote }}»
            </p>
          </blockquote>

          <!-- Highlights -->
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
