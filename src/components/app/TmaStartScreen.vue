<script setup lang="ts">
import { Lock } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

interface Props {
  selectedStage: StageId
  demoUnlockedAll: boolean
}

const props = defineProps<Props>()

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
  <section class="flex flex-1 flex-col justify-between gap-8 px-5 pb-7 pt-8">
    <div>
      <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
        {{ BRAND.age }} · для двоих
      </p>
      <h1 class="mt-3 text-3xl font-semibold tracking-tight text-ink-primary">
        {{ BRAND.name }}
      </h1>
      <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
        Выберите стадию и положите телефон между вами. Любую карту можно пропустить.
      </p>

      <!-- Clean hairline stage list -->
      <div class="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors"
          :class="isUnlocked(stage.id) ? 'hover:opacity-100' : 'opacity-60 hover:opacity-90'"
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="flex min-w-0 items-baseline gap-3.5">
            <span
              class="font-mono text-xs"
              :class="selectedStage === stage.id && isUnlocked(stage.id) ? 'text-wine-muted' : 'text-ink-secondary'"
            >
              {{ stage.code }}
            </span>
            <span
              class="text-[15px] font-medium"
              :class="selectedStage === stage.id && isUnlocked(stage.id) ? 'text-ink-primary' : 'text-ink-primary/85'"
            >
              {{ stage.title }}
            </span>
          </div>

          <div class="shrink-0">
            <Lock v-if="!isUnlocked(stage.id)" class="h-3.5 w-3.5 text-ink-secondary" />
            <span
              v-else-if="stage.isFree"
              class="font-mono text-[11px] text-ink-secondary"
            >
              Бесплатно
            </span>
          </div>
        </button>
      </div>

      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-5 text-xs font-medium text-ink-secondary underline decoration-white/20 underline-offset-4 transition-colors hover:text-ink-primary"
        @click="emit('unlockDemo')"
      >
        Открыть все стадии для теста
      </button>
    </div>

    <button
      type="button"
      class="btn-wine flex min-h-[54px] w-full items-center justify-center rounded-full text-sm font-semibold"
      @click="emit('start', selectedStage)"
    >
      Начать
    </button>
  </section>
</template>
