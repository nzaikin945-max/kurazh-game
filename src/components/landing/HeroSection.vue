<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { ArrowDown, RotateCw, Send, ShieldCheck } from 'lucide-vue-next'
import FlipCard from '@/components/shared/FlipCard.vue'
import { DEMO_CARDS, HERO_PREVIEW_CARD } from '@/data/cards'

const emit = defineEmits<{
  openTimer: [seconds: 30 | 45 | 60]
}>()

const appUrl = `${import.meta.env.BASE_URL}app/`
const heroBg = `${import.meta.env.BASE_URL}images/hero-atmosphere.jpg`

const previewDeck = [HERO_PREVIEW_CARD, ...DEMO_CARDS]
const activeIdx = ref(0)
const isFlipped = ref(false)
let nextCardTimer: number | null = null

function nextCard() {
  isFlipped.value = false
  if (nextCardTimer !== null) window.clearTimeout(nextCardTimer)
  nextCardTimer = window.setTimeout(() => {
    activeIdx.value = (activeIdx.value + 1) % previewDeck.length
    nextCardTimer = null
  }, 180)
}

onUnmounted(() => {
  if (nextCardTimer !== null) window.clearTimeout(nextCardTimer)
})
</script>

<template>
  <section id="top" class="relative overflow-x-clip pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
    <!-- Subtle nocturnal editorial backdrop -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        :src="heroBg"
        alt=""
        class="editorial-media h-full w-full object-cover object-center opacity-[0.22]"
      />
      <div
        class="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian"
      ></div>
      <div
        class="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/60 to-transparent"
      ></div>
    </div>

    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left 60% (7 cols) -->
        <div class="flex flex-col items-start lg:col-span-7">
          <!-- Logic 13 badge -->
          <div
            class="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-crimson/35 bg-crimson/10 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-primary sm:text-[11px]"
          >
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"></span>
            <span>18+ · БЕЗ ИНТЕРВЬЮ И НЕЛОВКИХ ПАУЗ · WEB + TELEGRAM</span>
          </div>

          <h1
            class="font-display text-[32px] font-extrabold leading-[1.08] text-ink-primary sm:text-[44px] lg:text-[52px]"
          >
            Хватит допрашивать друг друга на свидании
          </h1>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Замените вопросы про работу на фрейм, тишину и азарт. Пять стадий от лёгкого старта до
            момента на грани. Один телефон на столе.
          </p>

          <!-- CTAs (Logic 12 & 34) -->
          <div class="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              :href="appUrl"
              class="btn-crimson inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold sm:text-[15px]"
            >
              <Send class="h-4 w-4" />
              <span>Запустить в Telegram</span>
            </a>

            <a
              href="#demo"
              class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-ink-primary transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              <span>Попробовать карту</span>
              <ArrowDown class="h-4 w-4" />
            </a>
          </div>

          <p class="mt-3 font-mono text-xs text-ink-muted">
            1-я стадия бесплатно · запуск за 3 сек · без регистрации
          </p>

          <!-- Trust line -->
          <div
            class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-ink-secondary sm:text-sm"
          >
            <span class="inline-flex items-center gap-2">
              <span class="h-1.5 w-1.5 rounded-full bg-amber-kurazh"></span>
              5 стадий сближения
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="h-1.5 w-1.5 rounded-full bg-crimson-text"></span>
              35 карт и 10 скрытых миссий
            </span>
            <span class="inline-flex items-center gap-2">
              <ShieldCheck class="h-4 w-4 text-ink-muted" />
              Любую карту можно пропустить
            </span>
          </div>
        </div>

        <!-- Right 40% (5 cols) — Interactive phone mockup with live 3D flip card -->
        <div class="flex flex-col items-center lg:col-span-5 lg:items-end">
          <div
            class="relative w-full max-w-[348px] rounded-[36px] border border-white/[0.12] bg-[#0e0e12]/95 p-3 shadow-floating"
          >
            <!-- Top notch bar -->
            <div class="mb-3 flex items-center justify-between px-3 pt-1">
              <span class="font-mono text-[10px] text-ink-muted">
                Стадия 0{{ previewDeck[activeIdx].stage }}
              </span>
              <div class="h-1.5 w-16 rounded-full bg-white/10"></div>
              <span class="font-mono text-[10px] text-amber-bright">
                {{ previewDeck[activeIdx].stage }}/5
              </span>
            </div>

            <!-- Live 3D Flip Card -->
            <FlipCard
              :card="previewDeck[activeIdx]"
              :flipped="isFlipped"
              compact
              @toggle="isFlipped = !isFlipped"
              @open-timer="(sec) => emit('openTimer', sec)"
            />

            <!-- Mockup bottom actions -->
            <div class="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
              <button
                type="button"
                class="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-ink-primary transition-colors hover:border-white/25"
                @click="isFlipped = !isFlipped"
              >
                <RotateCw class="h-3.5 w-3.5" />
                {{ isFlipped ? 'Скрыть' : 'Открыть подачу' }}
              </button>
              <button
                type="button"
                class="inline-flex min-h-[40px] items-center justify-center rounded-full border border-crimson/40 bg-crimson/15 px-4 text-xs font-semibold text-ink-primary transition-colors hover:bg-crimson/25"
                @click="nextCard"
              >
                Следующая
              </button>
            </div>
          </div>
          <p class="mt-3 text-center font-mono text-[11px] text-ink-muted">
            Живое превью · тапни по карте прямо сейчас
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
