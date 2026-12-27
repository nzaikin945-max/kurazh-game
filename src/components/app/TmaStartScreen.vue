<script setup lang="ts">
import { ArrowRight, Lock, Sparkles } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

const props = defineProps<{
  selectedStage: StageId
  demoUnlockedAll: boolean
  userName?: string | null
}>()

const berryUrl = `${import.meta.env.BASE_URL}renders/berry-studio.webp`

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
  <section class="flex flex-1 flex-col justify-between gap-6 bg-gradient-to-b from-blush via-[#FFF2F7] to-blush px-5 pb-7 pt-6">
    <div>
      <div class="flex items-center gap-3.5">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-berry-soft">
          <img
            :src="berryUrl"
            :alt="BRAND.name"
            class="h-12 w-12 object-contain"
          />
        </div>
        <div>
          <h1 class="text-2xl font-extrabold leading-tight text-plum-ink">
            Во что играем{{ userName ? `, ${userName}` : '' }}?
          </h1>
          <p class="text-xs text-plum-secondary">
            Один телефон на двоих · {{ BRAND.age }}
          </p>
        </div>
      </div>

      <!-- Mode quick cards -->
      <div class="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          class="flex flex-col items-start rounded-[22px] border-2 border-berry/40 bg-white p-4 text-left shadow-berry-soft transition-transform hover:-translate-y-0.5"
          @click="emit('start', selectedStage)"
        >
          <span class="rounded-full bg-berry-soft px-2.5 py-0.5 text-[10px] font-bold text-berry">
            Основной
          </span>
          <span class="mt-2.5 text-sm font-extrabold text-plum-ink">
            Игра в паре
          </span>
          <span class="mt-1 text-[11px] leading-snug text-plum-secondary">
            Пять глав по порядку
          </span>
        </button>

        <button
          type="button"
          class="flex flex-col items-start rounded-[22px] border-2 border-him-border bg-him-bg p-4 text-left shadow-sm transition-transform hover:-translate-y-0.5"
          @click="emit('startGuess')"
        >
          <span class="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-him-accent">
            Разминка
          </span>
          <span class="mt-2.5 text-sm font-extrabold text-plum-ink">
            Угадай выбор
          </span>
          <span class="mt-1 text-[11px] leading-snug text-plum-secondary">
            6 весёлых пар сразу
          </span>
        </button>
      </div>

      <button
        v-if="!demoUnlockedAll"
        type="button"
        class="mt-4 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-berry/30 bg-white text-xs font-bold text-berry transition-colors hover:bg-berry-soft"
        @click="emit('unlockDemo')"
      >
        <Sparkles class="h-3.5 w-3.5" />
        <span>Открыть все 5 глав для теста</span>
      </button>

      <!-- 5 Chapters List -->
      <div class="mt-5 space-y-2">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          class="flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all"
          :class="
            selectedStage === stage.id && isUnlocked(stage.id)
              ? 'border-berry bg-white shadow-berry-soft'
              : isUnlocked(stage.id)
                ? 'border-blush-border bg-white/85 hover:border-berry/40'
                : 'border-blush-border/60 bg-white/55 opacity-70'
          "
          @click="isUnlocked(stage.id) ? emit('selectStage', stage.id) : emit('unlockDemo')"
        >
          <div class="flex min-w-0 items-center gap-3">
            <span class="font-mono text-xs font-bold text-berry">{{ stage.code }}</span>
            <div class="min-w-0">
              <p class="truncate text-sm font-bold text-plum-ink">{{ stage.title }}</p>
              <p class="truncate text-[11px] text-plum-secondary">{{ stage.archetype }}</p>
            </div>
          </div>

          <Lock v-if="!isUnlocked(stage.id)" class="h-3.5 w-3.5 shrink-0 text-plum-muted" />
          <span v-else-if="stage.isFree" class="rounded-full bg-berry-soft px-2 py-0.5 text-[10px] font-bold text-berry">
            0 ₽
          </span>
        </button>
      </div>
    </div>

    <button
      type="button"
      class="btn-berry flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
      @click="emit('start', selectedStage)"
    >
      <span>Начать вечер</span>
      <ArrowRight class="h-4 w-4" />
    </button>
  </section>
</template>
