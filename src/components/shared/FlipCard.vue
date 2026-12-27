<script setup lang="ts">
import { computed } from 'vue'
import { Flame, Sparkles, Timer, RotateCw } from 'lucide-vue-next'
import { CARD_TYPE_LABELS, ROLE_LABELS, type GameCard } from '@/types/game'

interface Props {
  card: GameCard
  flipped: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
})

const emit = defineEmits<{
  toggle: []
  openTimer: [seconds: 30 | 45 | 60]
}>()

const roleClass = computed(() => {
  if (props.card.role === 'he') return 'role-card-him'
  if (props.card.role === 'she') return 'role-card-her'
  return 'role-card-both'
})

const roleDotColor = computed(() => {
  if (props.card.role === 'he') return 'bg-him-ink'
  if (props.card.role === 'she') return 'bg-her-accent'
  return 'bg-amber-kurazh'
})

const roleBadgeClass = computed(() => {
  if (props.card.role === 'he') return 'border-him-ink/25 bg-him-ink/10 text-him-ink'
  if (props.card.role === 'she') return 'border-her-accent/35 bg-her-accent/15 text-her-ink'
  return 'border-amber-kurazh/35 bg-amber-kurazh/15 text-amber-bright'
})

const stageCode = computed(() => `0${props.card.stage}`)
</script>

<template>
  <div
    class="flip-scene w-full cursor-pointer select-none"
    :class="compact ? 'h-[310px]' : 'h-[390px] sm:h-[420px]'"
    role="button"
    tabindex="0"
    :aria-label="flipped ? 'Показать лицевую сторону карты' : 'Перевернуть карту'"
    @click="emit('toggle')"
    @keydown.enter.prevent="emit('toggle')"
    @keydown.space.prevent="emit('toggle')"
  >
    <div class="flip-inner" :class="{ 'is-flipped': flipped }">
      <!-- Front Cover (Mystery side) -->
      <div
        class="flip-face flex flex-col justify-between p-6 shadow-floating"
        :class="roleClass"
        :aria-hidden="flipped"
      >
        <div class="flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider"
            :class="roleBadgeClass"
          >
            <span class="h-1.5 w-1.5 rounded-full" :class="roleDotColor"></span>
            {{ ROLE_LABELS[card.role] }}
          </span>
          <span class="font-mono text-xs text-ink-secondary">
            {{ stageCode }} / 05
          </span>
        </div>

        <div class="my-auto flex flex-col items-center text-center">
          <div
            class="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-black/30"
          >
            <Flame v-if="card.stage >= 4" class="h-7 w-7 text-crimson-text" />
            <Timer v-else-if="card.type === 'silence'" class="h-7 w-7 text-amber-kurazh" />
            <Sparkles v-else class="h-7 w-7 text-ink-primary" />
          </div>
          <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-bright">
            {{ CARD_TYPE_LABELS[card.type] }}
          </p>
          <h3 class="mt-2 font-display text-lg font-bold leading-snug text-ink-primary sm:text-xl">
            {{ card.title }}
          </h3>
          <p class="mt-3 text-xs text-ink-secondary">
            Нажми, чтобы вскрыть карту
          </p>
        </div>

        <div class="flex items-center justify-between border-t border-white/10 pt-3">
          <span class="font-mono text-[11px] text-ink-secondary">
            +{{ card.heatPoints }} к куражу
          </span>
          <span class="inline-flex items-center gap-1.5 text-xs font-medium text-ink-primary">
            <RotateCw class="h-3.5 w-3.5" />
            Открыть
          </span>
        </div>
      </div>

      <!-- Back Face (Card Prompt) -->
      <div
        class="flip-face flip-face-back flex flex-col justify-between p-6 shadow-floating"
        :class="roleClass"
        :aria-hidden="!flipped"
      >
        <div class="flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider"
            :class="roleBadgeClass"
          >
            {{ CARD_TYPE_LABELS[card.type] }}
          </span>
          <span class="font-mono text-xs text-amber-bright">
            {{ stageCode }} · {{ ROLE_LABELS[card.role] }}
          </span>
        </div>

        <div class="my-auto flex flex-col gap-4 py-2">
          <p class="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
            {{ card.title }}
          </p>
          <p
            class="font-medium leading-relaxed text-ink-primary"
            :class="compact ? 'text-[15px]' : 'text-lg sm:text-[19px]'"
          >
            {{ card.prompt }}
          </p>
          <div class="rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
            <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-bright">
              Подача и фрейм
            </p>
            <p class="mt-1 text-xs leading-relaxed text-ink-secondary">
              {{ card.hint }}
            </p>
          </div>
        </div>

        <div class="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
          <button
            v-if="card.timerSeconds"
            type="button"
            class="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-amber-kurazh/45 bg-amber-kurazh/15 px-3.5 font-mono text-xs font-medium text-amber-bright transition-colors hover:bg-amber-kurazh/25"
            @click.stop="emit('openTimer', card.timerSeconds)"
          >
            <Timer class="h-3.5 w-3.5" />
            Таймер {{ card.timerSeconds }} сек
          </button>
          <span v-else class="text-[11px] text-ink-secondary">
            Можно пропустить
          </span>
          <span class="font-mono text-[11px] text-ink-secondary">
            Тап — скрыть
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
