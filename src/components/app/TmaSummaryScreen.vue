<script setup lang="ts">
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import type { StageId } from '@/types/game'

defineProps<{
  contact: number
  chemistry: number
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
  <section class="flex flex-1 flex-col justify-between gap-6 bg-sims-bg px-5 pb-8 pt-10 text-center">
    <div>
      <div class="flex items-center justify-center gap-4">
        <img
          :src="`${base}characters/he-tease.webp`"
          alt="Макс"
          class="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-sims-cyan/60"
        />
        <PlumbobDiamond :stage="stage" size="lg" bob />
        <img
          :src="`${base}characters/she-tease.webp`"
          alt="Лия"
          class="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-sims-amber/60"
        />
      </div>

      <p class="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-sims-emerald">
        Вечер пройден · {{ completedCount }} действий
      </p>
      <h1 class="mt-2 text-3xl font-extrabold text-sims-ink">
        Дальше — без экрана
      </h1>
      <p class="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-sims-muted">
        Макс и Лия своё дело сделали. Можно отложить телефон — или зайти на второй круг.
      </p>

      <div class="mt-6 text-left">
        <SimsMetersHud :contact="contact" :chemistry="chemistry" :stage="stage" />
      </div>
    </div>

    <div class="space-y-2.5">
      <button
        type="button"
        class="btn-sims-primary flex min-h-[50px] w-full items-center justify-center rounded-full text-sm"
        @click="emit('chooseStage')"
      >
        Выбрать мудлет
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
        class="flex min-h-[42px] w-full items-center justify-center rounded-full text-xs font-bold text-sims-cyan transition-colors hover:bg-sims-cyan/10"
        @click="emit('share')"
      >
        Поделиться в Telegram
      </button>
    </div>
  </section>
</template>
