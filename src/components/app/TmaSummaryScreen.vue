<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import type { StageId } from '@/types/game'

defineProps<{
  sympathy: number
  completedCount: number
  stage: StageId
}>()

const emit = defineEmits<{
  replay: []
  chooseStage: []
  share: []
}>()

const base = import.meta.env.BASE_URL
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-6 bg-sims-canvas px-4 pb-[max(32px,env(safe-area-inset-bottom))] pt-10 text-center sm:px-5">
    <div>
      <div class="flex items-center justify-center gap-4">
        <img
          :src="`${base}characters/he.webp?v=2`"
          alt="Макс"
          decoding="async"
          class="h-20 w-20 rounded-[16px] border border-sims-line bg-sims-white object-cover object-top"
        />
        <PlumbobDiamond :stage="stage" size="lg" bob />
        <img
          :src="`${base}characters/she.webp?v=2`"
          alt="Лия"
          decoding="async"
          class="h-20 w-20 rounded-[16px] border border-sims-line bg-sims-white object-cover object-top"
        />
      </div>

      <p class="mt-6 font-mono text-xs font-medium tabular-nums text-sims-green-ink">
        Пройдено действий: {{ completedCount }}
      </p>
      <h1 class="mt-2 text-2xl font-semibold tracking-tight text-sims-ink sm:text-3xl">
        Дальше — без экрана
      </h1>
      <p class="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-sims-muted">
        Можно отложить телефон или вернуться к любой стадии
      </p>

      <div class="mt-6 text-left">
        <SimsMetersHud :sympathy="sympathy" :stage="stage" />
      </div>
    </div>

    <div class="space-y-2">
      <button
        type="button"
        class="btn-sims-primary flex min-h-[52px] w-full items-center justify-center rounded-[10px] px-4 text-sm"
        @click="emit('chooseStage')"
      >
        Выбрать стадию
      </button>
      <button
        type="button"
        class="btn-sims-secondary flex min-h-[48px] w-full items-center justify-center rounded-[10px] px-4 text-sm"
        @click="emit('replay')"
      >
        Начать заново
      </button>
      <button
        type="button"
        class="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] px-4 text-sm font-medium text-sims-green-ink transition-colors hover:bg-sims-soft active:bg-sims-chip"
        @click="emit('share')"
      >
        Поделиться в Telegram
      </button>
    </div>
  </section>
</template>
