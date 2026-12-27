<script setup lang="ts">
import { Lock, Play, ShieldCheck, Sparkles, Unlock } from 'lucide-vue-next'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

interface Props {
  selectedStage: StageId
  demoUnlockedAll: boolean
  completedCount: number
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
  <section class="flex flex-1 flex-col justify-between gap-6 px-4 pb-6 pt-5">
    <div>
      <div class="inline-flex items-center gap-2 rounded-full border border-crimson/35 bg-crimson/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-primary">
        <span class="h-1.5 w-1.5 rounded-full bg-crimson"></span>
        <span>Один телефон на столе · 18+</span>
      </div>

      <h1 class="mt-4 font-display text-2xl font-extrabold leading-tight text-ink-primary">
        Выбери градус на этот вечер
      </h1>
      <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
        Пять стадий от лёгкости до «На грани». Тапай для переворота, свайпай влево для пропуска.
      </p>

      <!-- Demo unlock all CTA for reviewers/clients -->
      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-amber-kurazh/40 bg-amber-kurazh/15 px-4 text-xs font-semibold text-amber-bright transition-colors hover:bg-amber-kurazh/25"
        @click="emit('unlockDemo')"
      >
        <Sparkles class="h-3.5 w-3.5" />
        <span>Открыть демо всех 5 стадий</span>
      </button>
      <div
        v-else
        class="mt-4 flex items-center justify-center gap-2 rounded-full border border-amber-kurazh/30 bg-amber-kurazh/10 px-4 py-2 font-mono text-[11px] text-amber-bright"
      >
        <Unlock class="h-3.5 w-3.5" />
        <span>Все 5 стадий открыты в демо-режиме</span>
      </div>

      <!-- 5 Stage cards -->
      <div class="mt-5 space-y-2.5">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all"
          :class="[
            selectedStage === stage.id && isUnlocked(stage.id)
              ? 'border-crimson bg-crimson/15'
              : isUnlocked(stage.id)
                ? 'border-white/[0.1] bg-surface hover:border-white/25'
                : 'border-white/[0.06] bg-surface/50 opacity-75',
          ]"
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-semibold" :style="{ color: stage.accentColor }">
                {{ stage.code }}
              </span>
              <span class="font-display text-sm font-bold text-ink-primary">
                {{ stage.shortTitle }}
              </span>
              <span
                v-if="stage.isFree"
                class="rounded-full border border-amber-kurazh/35 bg-amber-kurazh/15 px-2 py-0.5 font-mono text-[10px] text-amber-bright"
              >
                0 ₽
              </span>
            </div>
            <p class="mt-1 truncate text-xs text-ink-secondary">
              {{ stage.heatLabel }}
            </p>
          </div>

          <div class="shrink-0">
            <span
              v-if="!isUnlocked(stage.id)"
              class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/40 text-ink-muted"
            >
              <Lock class="h-3.5 w-3.5" />
            </span>
            <span
              v-else
              class="font-mono text-[11px] font-semibold"
              :class="selectedStage === stage.id ? 'text-amber-bright' : 'text-ink-muted'"
            >
              {{ stage.heatPercent }}%
            </span>
          </div>
        </button>
      </div>
    </div>

    <div class="space-y-3">
      <div class="flex items-start gap-2.5 rounded-2xl border border-white/[0.08] bg-surface/80 p-3.5 text-xs leading-relaxed text-ink-secondary">
        <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-amber-kurazh" />
        <span>
          Правило границ: любую карту можно пропустить без объяснений и штрафов. Только 18+ и
          взаимный интерес.
        </span>
      </div>

      <button
        type="button"
        class="btn-crimson flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full text-sm font-semibold"
        @click="emit('start', selectedStage)"
      >
        <Play class="h-4 w-4" />
        <span>{{ completedCount > 0 ? 'Продолжить партию' : 'Начать вечер' }}</span>
      </button>
    </div>
  </section>
</template>
