<script setup lang="ts">
import { computed } from 'vue'
import { Check, Sparkles, X } from 'lucide-vue-next'
import CompanionAvatar from '@/components/shared/CompanionAvatar.vue'
import { getWhimsByRole } from '@/data/cards'
import type { ActiveSide } from '@/types/game'

const props = defineProps<{
  open: boolean
  activeSide: ActiveSide
  completedIds: string[]
}>()

const emit = defineEmits<{
  close: []
  complete: [whimId: string, bonus: number]
}>()

const whims = computed(() => getWhimsByRole(props.activeSide))
const helperLine = computed(() =>
  props.activeSide === 'he'
    ? 'Держи желание в секрете. Выполнил — жми кнопку и забирай +15 к химии.'
    : 'Можешь сделать его незаметно в любой момент вечера.',
)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Тайные желания"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-[440px] rounded-t-[24px] border border-white/[0.12] bg-sims-surface p-5 shadow-sims sm:rounded-[24px]">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <Sparkles class="h-4 w-4 text-sims-amber" />
            <h2 class="text-base font-extrabold text-sims-ink">
              Тайные желания · {{ activeSide === 'he' ? 'Он' : 'Она' }}
            </h2>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sims-muted hover:text-sims-ink"
            aria-label="Закрыть"
            @click="emit('close')"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="mt-4">
          <CompanionAvatar
            :side="activeSide"
            mood="tease"
            :line="helperLine"
            size="sm"
          />
        </div>

        <div class="mt-4 space-y-2.5">
          <div
            v-for="whim in whims"
            :key="whim.id"
            class="rounded-2xl border p-3.5 transition-colors"
            :class="
              completedIds.includes(whim.id)
                ? 'border-sims-emerald/45 bg-sims-emerald/10'
                : 'border-white/[0.08] bg-sims-bg'
            "
          >
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="text-sm font-extrabold text-sims-ink">
                  {{ whim.title }}
                </p>
                <p class="mt-1 text-xs leading-relaxed text-sims-muted">
                  {{ whim.objective }}
                </p>
              </div>
              <span class="shrink-0 rounded-full bg-sims-amber/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sims-amber">
                +{{ whim.chemistryBonus }} 🔥
              </span>
            </div>

            <button
              type="button"
              class="mt-3 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition-colors"
              :class="
                completedIds.includes(whim.id)
                  ? 'bg-sims-emerald/20 text-sims-emerald'
                  : 'bg-sims-elevated text-sims-ink hover:bg-sims-emerald hover:text-sims-emerald-ink'
              "
              :disabled="completedIds.includes(whim.id)"
              @click="emit('complete', whim.id, whim.chemistryBonus)"
            >
              <Check class="h-3.5 w-3.5" />
              <span>{{ completedIds.includes(whim.id) ? 'Выполнено' : 'Отметить выполненным' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
