<script setup lang="ts">
import { ArrowRight, Lock, Sparkles, Zap } from 'lucide-vue-next'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

const props = defineProps<{
  selectedStage: StageId
  demoUnlockedAll: boolean
  userName?: string | null
  contact: number
  chemistry: number
}>()

const base = import.meta.env.BASE_URL

const emit = defineEmits<{
  start: [stageId: StageId]
  startGuess: []
  unlockDemo: []
  selectStage: [stageId: StageId]
}>()

function isUnlocked(id: StageId): boolean {
  return id === 1 || props.demoUnlockedAll
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-5 bg-sims-bg px-4 pb-6 pt-5">
    <div>
      <!-- Duo Stream Companions Header -->
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h1 class="text-2xl font-extrabold leading-tight text-sims-ink">
            Привет{{ userName ? `, ${userName}` : '' }}
          </h1>
          <p class="mt-0.5 text-xs text-sims-muted">
            Один телефон на двоих · {{ BRAND.age }}
          </p>
        </div>

        <div class="flex shrink-0 -space-x-2">
          <img
            :src="`${base}characters/he.webp`"
            alt="Макс"
            class="h-11 w-11 rounded-full object-cover object-top ring-2 ring-sims-cyan"
          />
          <img
            :src="`${base}characters/she.webp`"
            alt="Лия"
            class="h-11 w-11 rounded-full object-cover object-top ring-2 ring-sims-amber"
          />
        </div>
      </div>

      <!-- Current Relationship Meters -->
      <div class="mt-4">
        <SimsMetersHud
          :contact="contact"
          :chemistry="chemistry"
          :stage="selectedStage"
        />
      </div>

      <!-- Mode Cards -->
      <div class="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          class="flex flex-col items-start rounded-2xl border border-sims-emerald/45 bg-sims-surface p-3.5 text-left transition-colors hover:bg-sims-elevated"
          @click="emit('start', selectedStage)"
        >
          <span class="rounded-md bg-sims-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sims-emerald">
            Основной
          </span>
          <span class="mt-2 text-sm font-extrabold text-sims-ink">
            По мудлетам
          </span>
          <span class="mt-0.5 text-[11px] text-sims-muted">
            01 → 05 по порядку
          </span>
        </button>

        <button
          type="button"
          class="flex flex-col items-start rounded-2xl border border-sims-cyan/35 bg-sims-surface p-3.5 text-left transition-colors hover:bg-sims-elevated"
          @click="emit('startGuess')"
        >
          <span class="inline-flex items-center gap-1 rounded-md bg-sims-cyan/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sims-cyan">
            <Zap class="h-3 w-3" />
            Разминка
          </span>
          <span class="mt-2 text-sm font-extrabold text-sims-ink">
            Угадай выбор
          </span>
          <span class="mt-0.5 text-[11px] text-sims-muted">
            Быстрые пары сразу
          </span>
        </button>
      </div>

      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-3 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-sims-cyan/35 bg-sims-cyan/10 text-xs font-bold text-sims-cyan transition-colors hover:bg-sims-cyan/20"
        @click="emit('unlockDemo')"
      >
        <Sparkles class="h-3.5 w-3.5" />
        <span>Открыть все 5 мудлетов для теста</span>
      </button>

      <!-- 5 Moodlets List -->
      <div class="mt-4 space-y-2">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all"
          :class="
            selectedStage === stage.id && isUnlocked(stage.id)
              ? 'border-sims-emerald/60 bg-sims-elevated'
              : isUnlocked(stage.id)
                ? 'border-white/[0.08] bg-sims-surface hover:border-white/20'
                : 'border-white/[0.05] bg-sims-surface/50 opacity-65'
          "
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="flex min-w-0 items-center gap-3">
            <img
              :src="`${base}renders/mood-${stage.id}.webp`"
              :alt="stage.title"
              class="h-10 w-10 shrink-0 rounded-xl bg-sims-bg object-contain p-1"
            />
            <div class="min-w-0">
              <p class="truncate text-sm font-bold text-sims-ink">
                <span class="mr-1.5 font-mono text-xs" :style="{ color: stage.accent }">{{ stage.code }}</span>
                {{ stage.title }}
              </p>
              <p class="truncate text-[11px] text-sims-muted">{{ stage.moodletLabel }}</p>
            </div>
          </div>

          <Lock v-if="!isUnlocked(stage.id)" class="h-3.5 w-3.5 shrink-0 text-sims-dim" />
          <span
            v-else-if="stage.isFree"
            class="rounded-full bg-sims-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sims-emerald"
          >
            0 ₽
          </span>
        </button>
      </div>
    </div>

    <button
      type="button"
      class="btn-sims-primary flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full text-sm"
      @click="emit('start', selectedStage)"
    >
      <span>Начать вечер</span>
      <ArrowRight class="h-4 w-4" />
    </button>
  </section>
</template>
