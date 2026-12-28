<script setup lang="ts">
import { computed } from 'vue'
import { Flame, Handshake } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { getStageMeta } from '@/data/stages'
import type { FloatFx, StageId } from '@/types/game'

const props = withDefaults(
  defineProps<{
    contact: number
    chemistry: number
    stage: StageId
    fx?: FloatFx[]
    compact?: boolean
  }>(),
  {
    fx: () => [],
    compact: false,
  },
)

const stageMeta = computed(() => getStageMeta(props.stage))
const clampedContact = computed(() => Math.min(100, Math.max(0, Math.round(props.contact))))
const clampedChemistry = computed(() => Math.min(100, Math.max(0, Math.round(props.chemistry))))
</script>

<template>
  <div
    class="relative rounded-2xl border border-white/[0.09] bg-sims-surface"
    :class="compact ? 'px-3 py-2.5' : 'p-4'"
  >
    <!-- Floating Sims reactions (++, +⚡️, +🔥) -->
    <div
      class="pointer-events-none absolute -top-2 right-3 z-20 flex flex-col items-end gap-1"
      aria-live="polite"
    >
      <span
        v-for="item in fx"
        :key="item.id"
        class="animate-sims-float rounded-full border border-white/15 bg-sims-elevated px-2.5 py-0.5 font-mono text-[11px] font-bold shadow-sims"
        :class="
          item.tone === 'emerald'
            ? 'text-sims-emerald'
            : item.tone === 'cyan'
              ? 'text-sims-cyan'
              : 'text-sims-amber'
        "
      >
        {{ item.label }}
      </span>
    </div>

    <!-- Active Moodlet Row -->
    <div v-if="!compact" class="mb-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <PlumbobDiamond :stage="stage" size="sm" />
        <div class="min-w-0">
          <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-sims-dim">
            Мудлет {{ stageMeta.code }} / 05
          </p>
          <p class="truncate text-sm font-extrabold text-sims-ink">
            {{ stageMeta.title }}
            <span class="font-medium text-sims-muted">· {{ stageMeta.moodletLabel }}</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Dual Relationship Meters -->
    <div :class="compact ? 'grid grid-cols-2 gap-3' : 'space-y-2.5'">
      <!-- Контакт (Sims green) -->
      <div>
        <div class="mb-1 flex items-center justify-between text-[11px] font-bold">
          <span class="inline-flex items-center gap-1 text-sims-emerald">
            <Handshake class="h-3.5 w-3.5" />
            <span>Контакт</span>
          </span>
          <span class="font-mono text-sims-ink">{{ clampedContact }}%</span>
        </div>
        <div class="h-2.5 w-full overflow-hidden rounded-full bg-sims-bg p-[2px] ring-1 ring-white/[0.06]">
          <div
            class="h-full rounded-full bg-sims-emerald transition-[width] duration-500 ease-out"
            :style="{ width: `${clampedContact}%` }"
          ></div>
        </div>
      </div>

      <!-- Химия (warm amber/coral gradient) -->
      <div>
        <div class="mb-1 flex items-center justify-between text-[11px] font-bold">
          <span class="inline-flex items-center gap-1 text-sims-amber">
            <Flame class="h-3.5 w-3.5" />
            <span>Химия</span>
          </span>
          <span class="font-mono text-sims-ink">{{ clampedChemistry }}%</span>
        </div>
        <div class="h-2.5 w-full overflow-hidden rounded-full bg-sims-bg p-[2px] ring-1 ring-white/[0.06]">
          <div
            class="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#F97316] transition-[width] duration-500 ease-out"
            :style="{ width: `${clampedChemistry}%` }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>
