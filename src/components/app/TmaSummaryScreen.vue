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
  <section class="flex flex-1 flex-col justify-between gap-6 bg-sims-mint px-5 pb-8 pt-10 text-center">
    <div>
      <div class="flex items-center justify-center gap-4">
        <img
          :src="`${base}characters/he.webp`"
          alt="Макс"
          class="h-20 w-20 rounded-2xl border border-sims-line bg-sims-white object-cover object-top"
        />
        <PlumbobDiamond :stage="stage" size="lg" bob />
        <img
          :src="`${base}characters/she.webp`"
          alt="Лия"
          class="h-20 w-20 rounded-2xl border border-sims-line bg-sims-white object-cover object-top"
        />
      </div>

      <p class="mt-5 font-mono text-xs font-semibold text-sims-green-ink">
        Пройдено действий: {{ completedCount }}
      </p>
      <h1 class="mt-2 text-3xl font-bold text-sims-ink">
        Дальше — без экрана
      </h1>
      <p class="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-sims-muted">
        Можно отложить телефон или вернуться к любой стадии.
      </p>

      <div class="mt-6 text-left">
        <SimsMetersHud :sympathy="sympathy" :stage="stage" />
      </div>
    </div>

    <div class="space-y-2.5">
      <button
        type="button"
        class="btn-sims-primary flex min-h-[50px] w-full items-center justify-center rounded-full text-sm"
        @click="emit('chooseStage')"
      >
        Выбрать стадию
      </button>
      <button
        type="button"
        class="btn-sims-secondary flex min-h-[46px] w-full items-center justify-center rounded-full text-sm"
        @click="emit('replay')"
      >
        Начать заново
      </button>
      <button
        type="button"
        class="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full text-xs font-semibold text-sims-green-ink hover:bg-sims-soft"
        @click="emit('share')"
      >
        Поделиться в Telegram
      </button>
    </div>
  </section>
</template>
