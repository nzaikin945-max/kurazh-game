<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { Check } from 'lucide-vue-next'
import ChoiceIllustration from '@/components/shared/ChoiceIllustration.vue'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import { BRAND } from '@/config/brand'
import { ROLE_SHORT_LABELS, type GameCard } from '@/types/game'

const props = withDefaults(
  defineProps<{
    card: GameCard
    showInlineHelper?: boolean
  }>(),
  {
    showInlineHelper: false,
  },
)

const emit = defineEmits<{ timerComplete: [] }>()

const base = import.meta.env.BASE_URL
const pickedSide = reactive<Record<string, 'left' | 'right'>>({})
const tiltX = ref(0)
const tiltY = ref(0)

watch(
  () => props.card.id,
  () => {
    Object.keys(pickedSide).forEach((k) => delete pickedSide[k])
  },
)

function onTilt(e: PointerEvent) {
  if (window.innerWidth < 1024) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
  const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1
  tiltY.value = nx * 2.8
  tiltX.value = -ny * 2.8
}

function resetTilt() {
  tiltX.value = 0
  tiltY.value = 0
}
</script>

<template>
  <article
    :key="card.id"
    class="animate-card-deal overflow-hidden rounded-[16px] border border-sims-line bg-sims-white shadow-sims transition-transform duration-200 ease-out"
    :style="{ transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }"
    @pointermove="onTilt"
    @pointerleave="resetTilt"
  >
    <div class="card-banner">
      <span class="font-mono text-xs font-medium">{{ ROLE_SHORT_LABELS[card.role] }}</span>
      <span class="card-gain font-mono text-xs font-semibold">+{{ card.contactGain }}</span>
    </div>

    <div class="p-5 sm:p-6">
      <h3 class="text-xl font-semibold leading-snug tracking-tight text-sims-ink sm:text-2xl">
        {{ card.title }}
      </h3>
      <p class="mt-2 text-sm font-normal leading-relaxed text-sims-muted sm:text-base">
        {{ card.prompt }}
      </p>

      <!-- Guess Pairs -->
      <div v-if="card.guessPairs && card.guessPairs.length > 0" class="mt-4 space-y-2">
        <div
          v-for="pair in card.guessPairs"
          :key="pair.id"
          class="grid grid-cols-2 gap-2"
        >
          <button
            type="button"
            class="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[10px] border px-2.5 text-left transition-[background-color,border-color,color] duration-150 ease-out"
            :class="
              pickedSide[pair.id] === 'left'
                ? 'border-sims-green bg-sims-soft text-sims-ink'
                : 'border-sims-line bg-sims-canvas text-sims-muted hover:border-sims-line-strong hover:text-sims-ink'
            "
            @click="pickedSide[pair.id] = 'left'"
          >
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-sims-line/70 bg-sims-white">
              <ChoiceIllustration :name="pair.leftIcon" class="h-4 w-4" />
            </span>
            <span class="min-w-0 flex-1 truncate text-xs font-medium">{{ pair.leftLabel }}</span>
            <Check v-if="pickedSide[pair.id] === 'left'" class="h-3.5 w-3.5 shrink-0 text-sims-green" />
          </button>

          <button
            type="button"
            class="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[10px] border px-2.5 text-left transition-[background-color,border-color,color] duration-150 ease-out"
            :class="
              pickedSide[pair.id] === 'right'
                ? 'border-sims-green bg-sims-soft text-sims-ink'
                : 'border-sims-line bg-sims-canvas text-sims-muted hover:border-sims-line-strong hover:text-sims-ink'
            "
            @click="pickedSide[pair.id] = 'right'"
          >
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-sims-line/70 bg-sims-white">
              <ChoiceIllustration :name="pair.rightIcon" class="h-4 w-4" />
            </span>
            <span class="min-w-0 flex-1 truncate text-xs font-medium">{{ pair.rightLabel }}</span>
            <Check v-if="pickedSide[pair.id] === 'right'" class="h-3.5 w-3.5 shrink-0 text-sims-green" />
          </button>
        </div>
      </div>

      <!-- Inline Circular Timer -->
      <div v-if="card.timerSeconds" class="mt-4">
        <SilenceTimerRing
          :seconds="card.timerSeconds"
          :reset-key="card.id"
          @complete="emit('timerComplete')"
        />
      </div>

      <!-- Optional inline helper (landing demo only; TMA uses right-edge peek helper) -->
      <div v-if="showInlineHelper" class="mt-5 flex items-center gap-3 border-t border-sims-line pt-4">
        <img
          :src="`${base}characters/${card.companion}.webp`"
          :alt="BRAND.companions[card.companion].name"
          decoding="async"
          class="h-11 w-11 shrink-0 rounded-[10px] border border-sims-line bg-sims-mint object-cover object-top"
        />
        <p class="min-w-0 flex-1 text-xs font-normal leading-relaxed text-sims-muted sm:text-sm">
          <span class="font-semibold text-sims-ink">{{ BRAND.companions[card.companion].name }}:</span>
          {{ card.companionLine }}
        </p>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 20px;
  background: linear-gradient(115deg, #2b1328, #7a1440);
  color: #fceaf0;
}
.card-gain {
  padding: 3px 9px;
  border: 1px solid rgba(252, 234, 240, 0.3);
  border-radius: 9999px;
  color: #fceaf0;
}
</style>
