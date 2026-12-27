<script setup lang="ts">
import { ref, computed } from 'vue'
import FlipCard from '@/components/shared/FlipCard.vue'
import { getDemoCardsByRole } from '@/data/cards'
import type { ActiveSide } from '@/types/game'

const role = ref<ActiveSide>('he')
const flippedMap = ref<Record<string, boolean>>({})

const cards = computed(() => getDemoCardsByRole(role.value))

function selectRole(next: ActiveSide) {
  role.value = next
  flippedMap.value = {}
}

function toggleFlip(id: string) {
  flippedMap.value[id] = !flippedMap.value[id]
}
</script>

<template>
  <section id="demo" class="border-t border-white/[0.08] py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div class="max-w-lg">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
            Демо
          </p>
          <h2 class="mt-3 text-2xl font-semibold leading-tight text-ink-primary sm:text-[36px]">
            Попробуйте 3 карты прямо сейчас
          </h2>
        </div>

        <!-- Clean 2-option toggle -->
        <div
          class="inline-flex w-fit items-center rounded-full border border-white/[0.08] bg-surface p-1"
          role="tablist"
          aria-label="Выбор роли"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="role === 'he'"
            class="min-h-[38px] rounded-full px-5 text-sm font-medium transition-colors"
            :class="role === 'he' ? 'bg-wine text-white' : 'text-ink-secondary hover:text-ink-primary'"
            @click="selectRole('he')"
          >
            Для него
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="role === 'she'"
            class="min-h-[38px] rounded-full px-5 text-sm font-medium transition-colors"
            :class="role === 'she' ? 'bg-wine text-white' : 'text-ink-secondary hover:text-ink-primary'"
            @click="selectRole('she')"
          >
            Для неё
          </button>
        </div>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <FlipCard
          v-for="card in cards"
          :key="card.id"
          :card="card"
          :flipped="Boolean(flippedMap[card.id])"
          cover-mode
          @toggle="toggleFlip(card.id)"
        />
      </div>
    </div>
  </section>
</template>
