<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, MessageCircleHeart, PackageOpen, Sparkles, Timer } from 'lucide-vue-next'
import BoxUnpack3D from '@/components/three/BoxUnpack3D.vue'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const unpackProgress = ref(0.35)
const manualOverride = ref(false)
let ctx: gsap.Context | null = null

const features = [
  {
    num: '01',
    icon: Sparkles,
    color: 'bg-blue-100 text-him-accent',
    title: 'У него — свои карты',
    text: 'Он держит темп, угадывает её выбор и получает короткие подсказки, как не пережать момент.',
  },
  {
    num: '02',
    icon: Heart,
    color: 'bg-berry-soft text-berry',
    title: 'У неё — свои карты',
    text: 'Она задаёт глубину, открывает «Задание 2» и решает, когда подпустить ближе.',
  },
  {
    num: '03',
    icon: MessageCircleHeart,
    color: 'bg-tip-bg text-tip-ink',
    title: 'Совет Саши внутри',
    text: 'В каждой карте спрятана живая подсказка от Александра Рудника — нажми и улыбнись.',
  },
  {
    num: '04',
    icon: Timer,
    color: 'bg-orange-100 text-both-accent',
    title: 'Таймер и мини-игры',
    text: 'Пары выбора, задания в два шага и мягкий таймер для пауз взглядом без неловкости.',
  },
] as const

function toggleBox() {
  manualOverride.value = true
  unpackProgress.value = unpackProgress.value > 0.5 ? 0 : 1
}

onMounted(() => {
  if (!sectionRef.value) return
  ctx = gsap.context(() => {
    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 80%',
      end: 'center 35%',
      scrub: 0.7,
      onUpdate: (self) => {
        if (!manualOverride.value) {
          unpackProgress.value = Math.max(0.15, self.progress)
        }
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
          <div class="relative rounded-[32px] border border-blush-border bg-gradient-to-br from-white via-[#FFF2F7] to-[#FCE4EE] p-4 shadow-berry">
            <BoxUnpack3D :progress="unpackProgress" />

            <div class="flex items-center justify-between gap-3 px-2 pb-2">
              <div class="flex-1">
                <div class="h-1.5 w-full overflow-hidden rounded-full bg-berry/10">
                  <div
                    class="h-full rounded-full bg-berry transition-all duration-300"
                    :style="{ width: `${Math.round(unpackProgress * 100)}%` }"
                  ></div>
                </div>
                <p class="mt-1.5 font-mono text-[10px] text-plum-secondary">
                  Скролльте или нажмите кнопку · {{ Math.round(unpackProgress * 100) }}%
                </p>
              </div>

              <button
                type="button"
                class="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-berry/25 bg-white px-4 text-xs font-bold text-berry shadow-sm transition-colors hover:bg-berry-soft"
                @click="toggleBox"
              >
                <PackageOpen class="h-3.5 w-3.5" />
                <span>{{ unpackProgress > 0.5 ? 'Закрыть' : 'Открыть' }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right Features (100% visible by default) -->
        <div class="lg:col-span-7">
          <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
            Что это за игра
          </p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[42px]">
            Свидание, которое <span class="font-serif-italic font-semibold text-berry">ведёт вас само</span>
          </h2>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-plum-secondary">
            Не нужно придумывать темы или спасать паузы. Вы просто открываете следующую карту — а
            вечер сам набирает лёгкость, азарт и тепло.
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in features"
              :key="item.title"
              class="rounded-[24px] border border-blush-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-berry/35 hover:shadow-berry-soft"
            >
              <div class="flex items-center justify-between">
                <span class="flex h-11 w-11 items-center justify-center rounded-2xl" :class="item.color">
                  <component :is="item.icon" class="h-5 w-5" />
                </span>
                <span class="font-mono text-xs font-medium text-plum-muted">{{ item.num }}</span>
              </div>
              <h3 class="mt-4 text-base font-extrabold text-plum-ink">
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
