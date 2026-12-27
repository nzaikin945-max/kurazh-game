<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import { DEMO_GUESS_CARD, DEMO_HE_CARD, DEMO_SHE_CARD } from '@/data/cards'

const appUrl = `${import.meta.env.BASE_URL}app/`
const berryImg = `${import.meta.env.BASE_URL}renders/berry-studio.webp`

type DemoTab = 'guess' | 'she' | 'he'
const activeTab = ref<DemoTab>('guess')
const deckRef = ref<HTMLElement | null>(null)

watch(activeTab, () => {
  if (deckRef.value) {
    gsap.fromTo(
      deckRef.value,
      { scale: 0.96, y: 10 },
      { scale: 1, y: 0, duration: 0.42, ease: 'back.out(1.4)' },
    )
  }
})

const activeCard = computed(() => {
  if (activeTab.value === 'she') return DEMO_SHE_CARD
  if (activeTab.value === 'he') return DEMO_HE_CARD
  return DEMO_GUESS_CARD
})

const tabs: readonly { id: DemoTab; label: string }[] = [
  { id: 'guess', label: 'Угадай выбор' },
  { id: 'she', label: 'Для неё + Задание 2' },
  { id: 'he', label: 'Для него + Таймер' },
]
</script>

<template>
  <section id="demo" class="relative overflow-hidden bg-gradient-to-b from-blush to-[#FFF0F6] py-20 sm:py-28">
    <!-- Floating Blender sculpted raspberry accents on desktop -->
    <img
      :src="berryImg"
      alt=""
      aria-hidden="true"
      class="animate-float-slow pointer-events-none absolute -left-8 top-24 hidden w-36 rotate-[-18deg] opacity-90 drop-shadow-[0_18px_28px_rgba(216,27,96,0.22)] lg:block"
      loading="lazy"
    />
    <img
      :src="berryImg"
      alt=""
      aria-hidden="true"
      class="animate-float-slow pointer-events-none absolute -right-10 bottom-20 hidden w-44 rotate-[16deg] opacity-85 drop-shadow-[0_18px_28px_rgba(216,27,96,0.22)] lg:block"
      loading="lazy"
    />

    <div class="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
          Живое демо
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[42px]">
          Сыграйте <span class="font-serif-italic font-semibold text-berry">прямо сейчас</span>
        </h2>
        <p class="mt-3 text-base text-plum-secondary">
          Все три механики из реальной колоды — нажимайте на пары, открывайте второе задание,
          запускайте таймер и Совет Саши.
        </p>
      </div>

      <!-- Format Tabs -->
      <div class="mt-9 flex flex-wrap justify-center gap-2">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          class="min-h-[42px] rounded-full border px-5 text-xs font-bold transition-all sm:text-sm"
          :class="
            activeTab === tab.id
              ? 'border-berry bg-berry text-white shadow-berry-soft'
              : 'border-blush-border bg-white text-plum-secondary hover:border-berry/40 hover:text-plum-ink'
          "
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Physical Stacked Card Deck Wrapper -->
      <div ref="deckRef" class="relative mx-auto mt-10 max-w-[468px]">
        <!-- Back stacked cards peeking out for real physical depth -->
        <div
          class="pointer-events-none absolute inset-0 translate-y-2 -rotate-2 rounded-[28px] border border-him-border bg-him-bg/80 shadow-sm"
          aria-hidden="true"
        ></div>
        <div
          class="pointer-events-none absolute inset-0 translate-y-1 rotate-2 rounded-[28px] border border-her-border bg-her-bg/90 shadow-sm"
          aria-hidden="true"
        ></div>

        <div class="relative z-10">
          <InteractiveCard :card="activeCard" />
        </div>
      </div>

      <div class="mt-10 text-center">
        <a
          :href="appUrl"
          class="btn-berry inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
        >
          <span>Открыть все 35 карт</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <p class="mt-2.5 text-xs text-plum-secondary">
          Первая глава бесплатно · можно попробовать прямо в браузере
        </p>
      </div>
    </div>
  </section>
</template>
