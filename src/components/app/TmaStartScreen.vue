<script setup lang="ts">
import { ArrowRight, Lock } from 'lucide-vue-next'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

const props = defineProps<{
  selectedStage: StageId
  demoUnlockedAll: boolean
  userName?: string | null
  sympathy: number
}>()

const base = import.meta.env.BASE_URL

const emit = defineEmits<{
  start: [stageId: StageId]
  unlockDemo: []
  selectStage: [stageId: StageId]
}>()

function isUnlocked(id: StageId): boolean {
  return id === 1 || props.demoUnlockedAll
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-6 bg-sims-mint px-4 pb-6 pt-5">
    <div>
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h1 class="text-2xl font-bold leading-tight text-sims-ink">
            {{ userName ? `Свидание, ${userName}` : 'Выберите стадию' }}
          </h1>
          <p class="mt-0.5 text-sm text-sims-muted">
            Один телефон на двоих
          </p>
        </div>

        <div class="flex shrink-0 -space-x-2">
          <img
            :src="`${base}characters/he.webp`"
            alt="Макс"
            class="h-12 w-12 rounded-full border-2 border-sims-white bg-sims-soft object-cover object-top"
          />
          <img
            :src="`${base}characters/she.webp`"
            alt="Лия"
            class="h-12 w-12 rounded-full border-2 border-sims-white bg-sims-soft object-cover object-top"
          />
        </div>
      </div>

      <div class="mt-4">
        <SimsMetersHud :sympathy="sympathy" :stage="selectedStage" />
      </div>

      <div class="mt-4 space-y-2.5">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors"
          :class="
            selectedStage === stage.id && isUnlocked(stage.id)
              ? 'border-sims-green bg-sims-white shadow-sims'
              : isUnlocked(stage.id)
                ? 'border-sims-line bg-sims-white hover:border-sims-green/50'
                : 'border-sims-line/70 bg-sims-white/70 opacity-75'
          "
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="flex min-w-0 items-center gap-3">
            <img
              :src="`${base}renders/mood-${stage.id}.webp`"
              :alt="stage.title"
              class="h-10 w-10 shrink-0 rounded-xl bg-sims-mint object-contain p-1"
            />
            <div class="min-w-0">
              <p class="truncate text-sm font-bold text-sims-ink">
                <span class="mr-1.5 font-mono text-xs text-sims-green-ink">{{ stage.code }}</span>
                {{ stage.title }}
              </p>
              <p class="truncate text-xs text-sims-muted">{{ stage.moodLabel }}</p>
            </div>
          </div>

          <Lock v-if="!isUnlocked(stage.id)" class="h-4 w-4 shrink-0 text-sims-dim" />
          <span
            v-else-if="stage.isFree"
            class="rounded-full bg-sims-soft px-2.5 py-0.5 text-xs font-semibold text-sims-green-ink"
          >
            Бесплатно
          </span>
        </button>
      </div>

      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-sims-line bg-sims-white text-xs font-semibold text-sims-green-ink transition-colors hover:bg-sims-soft"
        @click="emit('unlockDemo')"
      >
        Открыть все стадии для теста
      </button>
    </div>

    <button
      type="button"
      class="btn-sims-primary flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full text-sm"
      @click="emit('start', selectedStage)"
    >
      <span>Начать игру</span>
      <ArrowRight class="h-4 w-4" />
    </button>
  </section>
</template>
