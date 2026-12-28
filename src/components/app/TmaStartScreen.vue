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
  <section class="flex flex-1 flex-col justify-between gap-6 bg-sims-canvas px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-5">
    <div>
      <div class="start-intro">
        <h1 class="font-display text-2xl leading-tight tracking-tight text-white">
          {{ userName ? `Свидание, ${userName}` : 'Выберите стадию' }}
        </h1>
        <p class="mt-1.5 text-sm text-[#F6D7E1]">
          Один телефон на двоих
        </p>
      </div>

      <div class="mt-4">
        <SimsMetersHud :sympathy="sympathy" :stage="selectedStage" />
      </div>

      <div class="mt-4 space-y-2">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border p-3 text-left transition-colors"
          :aria-pressed="isUnlocked(stage.id) ? selectedStage === stage.id : undefined"
          :class="
            selectedStage === stage.id && isUnlocked(stage.id)
              ? 'border-sims-green bg-sims-white shadow-btn'
              : isUnlocked(stage.id)
                ? 'border-sims-line bg-sims-white hover:border-sims-line-strong hover:bg-sims-mint/60'
                : 'border-sims-line/80 bg-sims-mint/80 hover:border-sims-line-strong'
          "
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="flex min-w-0 items-center gap-3">
            <img
              :src="`${base}renders/mood-${stage.id}.webp?v=2`"
              alt=""
              aria-hidden="true"
              class="h-10 w-10 shrink-0 rounded-[8px] border border-sims-line/70 bg-sims-canvas object-contain p-1"
            />
            <div class="min-w-0">
              <p
                class="truncate text-sm leading-snug text-sims-ink"
                :class="selectedStage === stage.id && isUnlocked(stage.id) ? 'font-semibold' : 'font-medium'"
              >
                <span class="mr-2 font-mono text-xs font-medium tabular-nums text-sims-green-ink">{{ stage.code }}</span>
                {{ stage.title }}
              </p>
              <p class="truncate text-xs text-sims-muted">{{ stage.moodLabel }}</p>
            </div>
          </div>

          <template v-if="!isUnlocked(stage.id)">
            <Lock class="h-4 w-4 shrink-0 text-sims-dim" aria-hidden="true" />
            <span class="sr-only">Заблокировано</span>
          </template>
          <span
            v-else-if="stage.isFree"
            class="shrink-0 rounded-[6px] bg-sims-soft px-2 py-0.5 text-xs font-medium text-sims-green-ink"
          >
            Бесплатно
          </span>
        </button>
      </div>

      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-3 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-sims-line bg-sims-white px-4 text-xs font-medium text-sims-green-ink transition-colors hover:border-sims-line-strong hover:bg-sims-mint active:bg-sims-soft"
        @click="emit('unlockDemo')"
      >
        Открыть все стадии для теста
      </button>
    </div>

    <button
      type="button"
      class="btn-sims-primary flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-sm"
      @click="emit('start', selectedStage)"
    >
      <span>Начать игру</span>
      <ArrowRight class="h-4 w-4" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped>
.start-intro {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 20px;
  border: 1px solid rgba(246, 215, 225, 0.25);
  border-radius: 20px;
  background: linear-gradient(125deg, #220d1e, #6e1038);
}
.start-intro::after {
  position: absolute;
  z-index: -1;
  top: -40px;
  right: -40px;
  width: 130px;
  height: 130px;
  border: 1px solid rgba(246, 215, 225, 0.24);
  border-radius: 50%;
  box-shadow:
    0 0 0 15px rgba(246, 215, 225, 0.08),
    0 0 0 30px rgba(246, 215, 225, 0.05);
  content: '';
}
</style>
