<script setup lang="ts">
import { ref, computed } from 'vue'
import { Flame, Send } from 'lucide-vue-next'
import FlipCard from '@/components/shared/FlipCard.vue'
import { DEMO_CARDS } from '@/data/cards'

const appUrl = `${import.meta.env.BASE_URL}app/`

type DemoFilter = 'all' | 'he' | 'she' | 'both'
const filter = ref<DemoFilter>('all')
const flippedMap = ref<Record<string, boolean>>({})

const emit = defineEmits<{
  openTimer: [seconds: 30 | 45 | 60]
}>()

const visibleCards = computed(() => {
  if (filter.value === 'all') return DEMO_CARDS
  return DEMO_CARDS.filter((c) => c.role === filter.value)
})

function toggleFlip(id: string) {
  flippedMap.value[id] = !flippedMap.value[id]
}

const filters: readonly { id: DemoFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'he', label: 'Для него' },
  { id: 'she', label: 'Для неё' },
  { id: 'both', label: 'Общая' },
]
</script>

<template>
  <section id="demo" class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div class="max-w-xl">
          <p class="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text">
            Живое демо
          </p>
          <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
            Проверь тон прямо сейчас
          </h2>
          <p class="mt-4 text-base text-ink-secondary">
            Три карты из рабочей колоды. Нажми любую, чтобы вскрыть подачу и фрейм.
          </p>
        </div>

        <!-- Role switcher -->
        <div class="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-white/[0.08] bg-surface p-1">
          <button
            v-for="item in filters"
            :key="item.id"
            type="button"
            class="min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm"
            :class="
              filter === item.id
                ? 'bg-crimson text-white'
                : 'text-ink-secondary hover:text-ink-primary'
            "
            @click="filter = item.id"
          >
            {{ item.label }}
          </button>
        </div>
      </div>

      <!-- 3 Playable 3D Cards (static wrapper keeps reveal-item class safe from reactive :class) -->
      <div class="reveal-item mt-10">
        <div
          class="grid gap-6"
          :class="visibleCards.length === 1 ? 'mx-auto max-w-md' : 'md:grid-cols-2 lg:grid-cols-3'"
        >
          <div v-for="card in visibleCards" :key="card.id" class="flex flex-col gap-3">
            <FlipCard
              :card="card"
              :flipped="Boolean(flippedMap[card.id])"
              @toggle="toggleFlip(card.id)"
              @open-timer="(sec) => emit('openTimer', sec)"
            />
            <p class="text-center font-mono text-[11px] text-ink-muted">
              Стадия 0{{ card.stage }} · +{{ card.heatPoints }} к куражу · можно пропустить
            </p>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="reveal-item mt-10 flex flex-col items-center justify-between gap-4 rounded-panel border border-white/[0.08] bg-surface p-6 sm:flex-row sm:px-8"
      >
        <div class="flex items-center gap-3 text-center sm:text-left">
          <div class="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-kurazh/30 bg-amber-kurazh/15 sm:flex">
            <Flame class="h-5 w-5 text-amber-bright" />
          </div>
          <div>
            <p class="font-display text-sm font-semibold text-ink-primary sm:text-base">
              В полной колоде 35 карт и 10 скрытых миссий
            </p>
            <p class="mt-0.5 text-xs text-ink-secondary">
              Открывается в Telegram Mini App · 1-я стадия бесплатно
            </p>
          </div>
        </div>

        <a
          :href="appUrl"
          class="btn-crimson inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full px-6 text-sm font-semibold"
        >
          <Send class="h-4 w-4" />
          <span>Поднять градус</span>
        </a>
      </div>
    </div>
  </section>
</template>
