<script setup lang="ts">
import { computed } from 'vue'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { getStageMeta } from '@/data/stages'
import type { FloatFx, StageId } from '@/types/game'

const props = withDefaults(
  defineProps<{
    sympathy: number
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
const pct = computed(() => Math.min(100, Math.max(0, Math.round(props.sympathy))))
const scaleX = computed(() => pct.value / 100)
</script>

<template>
  <div
    class="relative rounded-2xl border border-sims-line bg-sims-white"
    :class="compact ? 'px-3 py-2' : 'p-4'"
  >
    <div
      class="pointer-events-none absolute right-3 z-20 flex flex-col items-end gap-1"
      :class="compact ? 'top-full mt-1.5' : '-top-2'"
      aria-live="polite"
    >
      <span
        v-for="item in fx"
        :key="item.id"
        class="animate-sims-plus rounded-full border border-sims-line bg-sims-white px-2.5 py-0.5 font-mono text-xs font-bold text-sims-green-ink shadow-sims"
      >
        {{ item.label }}
      </span>
    </div>

    <div class="flex items-center justify-between gap-2" :class="compact ? 'mb-1.5' : 'mb-2.5'">
      <div class="flex min-w-0 items-center gap-2">
        <PlumbobDiamond :stage="stage" size="sm" />
        <p class="truncate text-xs font-bold text-sims-ink sm:text-sm">
          {{ stageMeta.code }} · {{ stageMeta.title }}
        </p>
      </div>
      <span class="font-mono text-xs font-bold text-sims-green-ink">
        {{ pct }}%
      </span>
    </div>

    <div
      class="relative h-2.5 w-full overflow-hidden rounded-full bg-sims-soft"
      role="progressbar"
      :aria-valuenow="pct"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Шкала симпатии"
    >
      <div
        class="h-full w-full origin-left rounded-full bg-gradient-to-r from-sims-emerald to-sims-green transition-transform duration-500 ease-out"
        :style="{ transform: `scaleX(${scaleX})` }"
      ></div>
    </div>
  </div>
</template>
