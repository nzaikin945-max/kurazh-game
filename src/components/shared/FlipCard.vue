<script setup lang="ts">
import { computed } from 'vue'
import { RotateCw } from 'lucide-vue-next'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import { CARD_TYPE_LABELS, ROLE_LABELS, type GameCard } from '@/types/game'

interface Props {
  card: GameCard
  flipped: boolean
  coverMode?: boolean
  tall?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  coverMode: true,
  tall: false,
})

const emit = defineEmits<{
  toggle: []
  timerComplete: []
}>()

const topLineColor = computed(() => {
  if (props.card.role === 'she') return 'bg-wine'
  if (props.card.role === 'he') return 'bg-[#D4D4D8]/60'
  return 'bg-[#F5F5F7]/30'
})

const roleTextColor = computed(() => {
  if (props.card.role === 'she') return 'text-wine-muted'
  if (props.card.role === 'he') return 'text-[#D4D4D8]'
  return 'text-[#B5B5BC]'
})

const stageCode = computed(() => `0${props.card.stage}`)
</script>

<template>
  <div
    class="flip-scene w-full cursor-pointer select-none"
    :class="tall ? 'h-full min-h-[400px]' : 'h-[360px] sm:h-[380px]'"
    role="button"
    tabindex="0"
    :aria-label="flipped ? 'Показать лицевую сторону карты' : 'Перевернуть карту'"
    @click="emit('toggle')"
    @keydown.enter.prevent="emit('toggle')"
    @keydown.space.prevent="emit('toggle')"
  >
    <div class="flip-inner" :class="{ 'is-flipped': flipped }">
      <!-- FRONT FACE -->
      <div
        class="flip-face flex flex-col justify-between p-7 sm:p-8"
        :aria-hidden="flipped"
      >
        <!-- Delicate role accent hairline -->
        <div class="absolute inset-x-0 top-0 h-[2px]" :class="topLineColor"></div>

        <!-- Card Header -->
        <div class="flex items-center justify-between gap-3">
          <span
            class="font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
            :class="roleTextColor"
          >
            {{ ROLE_LABELS[card.role] }}
          </span>
          <span class="font-mono text-[11px] text-ink-secondary">
            {{ stageCode }} / 05 · {{ CARD_TYPE_LABELS[card.type] }}
          </span>
        </div>

        <!-- Cover Mode (Landing Hero / Live Demo) -->
        <div v-if="coverMode" class="my-auto flex flex-col items-start py-4">
          <h3 class="text-2xl font-semibold leading-tight text-ink-primary sm:text-[26px]">
            {{ card.title }}
          </h3>
          <p class="mt-3 text-sm text-ink-secondary">
            Нажмите на карту, чтобы открыть задание.
          </p>
        </div>

        <!-- Live Game Mode (Telegram Mini App: prompt visible immediately) -->
        <div v-else class="my-auto flex flex-col gap-6 py-4">
          <p class="text-[22px] font-medium leading-[1.35] text-ink-primary sm:text-[24px]">
            {{ card.prompt }}
          </p>

          <SilenceTimerRing
            v-if="card.timerSeconds"
            :seconds="card.timerSeconds"
            @complete="emit('timerComplete')"
          />
        </div>

        <!-- Card Footer -->
        <div class="flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-ink-secondary">
          <span>{{ coverMode ? 'Закрытая карта' : card.title }}</span>
          <span class="inline-flex items-center gap-1.5">
            <RotateCw class="h-3.5 w-3.5" />
            <span>{{ coverMode ? 'Открыть' : 'Подсказка' }}</span>
          </span>
        </div>
      </div>

      <!-- BACK FACE -->
      <div
        class="flip-face flip-face-back flex flex-col justify-between p-7 sm:p-8"
        :aria-hidden="!flipped"
      >
        <div class="absolute inset-x-0 top-0 h-[2px]" :class="topLineColor"></div>

        <div class="flex items-center justify-between gap-3">
          <span
            class="font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
            :class="roleTextColor"
          >
            {{ ROLE_LABELS[card.role] }}
          </span>
          <span class="font-mono text-[11px] text-ink-secondary">
            {{ coverMode ? `${stageCode} · ${CARD_TYPE_LABELS[card.type]}` : 'Подсказка' }}
          </span>
        </div>

        <!-- Back for Cover Mode (shows full prompt + cue + inline timer if timed) -->
        <div v-if="coverMode" class="my-auto flex flex-col gap-5 py-3">
          <p class="text-lg font-medium leading-[1.42] text-ink-primary sm:text-[19px]">
            {{ card.prompt }}
          </p>
          <p class="border-l border-white/15 pl-4 text-sm leading-relaxed text-ink-secondary">
            {{ card.cue }}
          </p>
          <SilenceTimerRing
            v-if="card.timerSeconds"
            :seconds="card.timerSeconds"
            @complete="emit('timerComplete')"
          />
        </div>

        <!-- Back for Live Game Mode (calm 1-line cue) -->
        <div v-else class="my-auto flex flex-col gap-4 py-4">
          <p class="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
            {{ card.title }}
          </p>
          <p class="text-xl font-medium leading-[1.45] text-ink-primary">
            {{ card.cue }}
          </p>
        </div>

        <div class="flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-ink-secondary">
          <span>Любую карту можно пропустить</span>
          <span class="inline-flex items-center gap-1.5">
            <RotateCw class="h-3.5 w-3.5" />
            <span>Вернуть</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
