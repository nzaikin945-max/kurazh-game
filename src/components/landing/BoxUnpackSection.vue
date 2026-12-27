<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, MessageCircleHeart, Sparkles, Timer } from 'lucide-vue-next'
import BoxUnpack3D from '@/components/three/BoxUnpack3D.vue'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const unpackProgress = ref(0)
let ctx: gsap.Context | null = null

const features = [
  {
    icon: Sparkles,
    color: 'bg-blue-100 text-him-accent',
    title: 'У него — свои карты',
    text: 'Он держит темп, угадывает её выбор и получает короткие подсказки, как не пережать момент.',
  },
  {
    icon: Heart,
    color: 'bg-berry-soft text-berry',
    title: 'У неё — свои карты',
    text: 'Она задаёт глубину, открывает «Задание 2» и решает, когда подпустить ближе.',
  },
  {
    icon: MessageCircleHeart,
    color: 'bg-tip-bg text-tip-ink',
    title: 'Совет Саши внутри',
    text: 'В каждой карте спрятана живая подсказка от Александра Рудника — нажми и улыбнись.',
  },
  {
    icon: Timer,
    color: 'bg-orange-100 text-both-accent',
    title: 'Таймер и мини-игры',
    text: 'Пары выбора, задания в два шага и мягкий таймер для пауз взглядом без неловкости.',
  },
] as const

onMounted(() => {
  if (!sectionRef.value) return
  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 78%',
      end: 'center 35%',
      scrub: 0.7,
      onUpdate: (self) => {
        unpackProgress.value = self.progress
      },
    })

    gsap.from('.mech-card', {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.mech-grid',
        start: 'top 84%',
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
  <section id="mechanics" ref="sectionRef" class="bg-blush py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <!-- Left 3D Unpacking Collector Box -->
        <div class="lg:col-span-5">
          <div class="relative rounded-[32px] border border-blush-border bg-gradient-to-br from-white via-[#FFF2F7] to-[#FCE4EE] p-4 shadow-berry-soft">
            <BoxUnpack3D :progress="unpackProgress" />
            <p class="pb-2 text-center font-mono text-[11px] font-medium text-plum-secondary">
              Листайте — коробка открывается сама
            </p>
          </div>
        </div>

        <!-- Right Features -->
        <div class="lg:col-span-7">
          <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
            Что это за игра
          </p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[40px]">
            Свидание, которое <span class="font-serif-italic font-semibold text-berry">ведёт вас само</span>
          </h2>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-plum-secondary">
            Не нужно придумывать темы или спасать паузы. Вы просто открываете следующую карту — а
            вечер сам набирает лёгкость, азарт и тепло.
          </p>

          <div class="mech-grid mt-8 grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in features"
              :key="item.title"
              class="mech-card rounded-[24px] border border-blush-border bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-berry-soft"
            >
              <span class="flex h-10 w-10 items-center justify-center rounded-2xl" :class="item.color">
                <component :is="item.icon" class="h-5 w-5" />
              </span>
              <h3 class="mt-4 text-base font-bold text-plum-ink">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-plum-secondary">
                {{ item.text }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
