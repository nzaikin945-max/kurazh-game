<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Check, Flame, Handshake, Lock, Unlock } from 'lucide-vue-next'
import ChoiceIllustration from '@/components/shared/ChoiceIllustration.vue'
import CompanionAvatar from '@/components/shared/CompanionAvatar.vue'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import {
  CATEGORY_LABELS,
  ROLE_SHORT_LABELS,
  type GameCard,
} from '@/types/game'

const props = defineProps<{
  card: GameCard
}>()

const emit = defineEmits<{
  bonusUnlocked: [amount: number]
  timerComplete: []
  interact: []
}>()

const pickedSide = reactive<Record<string, 'left' | 'right'>>({})
const stepTwoOpen = ref(false)
const companionMood = ref<'calm' | 'tease'>('calm')

watch(
  () => props.card.id,
  () => {
    Object.keys(pickedSide).forEach((k) => delete pickedSide[k])
    stepTwoOpen.value = false
    companionMood.value = 'calm'
  },
)

const roleBadgeClass = computed(() => {
  if (props.card.role === 'he') return 'bg-sims-cyan/15 text-sims-cyan border-sims-cyan/30'
  if (props.card.role === 'she') return 'bg-sims-amber/15 text-sims-amber border-sims-amber/30'
  return 'bg-sims-emerald/15 text-sims-emerald border-sims-emerald/30'
})

const categoryBadgeClass = computed(() => {
  if (props.card.category === 'bold') return 'text-sims-amber'
  if (props.card.category === 'honest') return 'text-sims-gold'
  if (props.card.category === 'flirt') return 'text-sims-cyan'
  return 'text-sims-emerald'
})

function pickPair(pairId: string, side: 'left' | 'right') {
  pickedSide[pairId] = side
  companionMood.value = 'tease'
  emit('interact')
}

function unlockStepTwo() {
  if (stepTwoOpen.value) return
  stepTwoOpen.value = true
  companionMood.value = 'tease'
  emit('bonusUnlocked', 6)
}

function handleTimerDone() {
  companionMood.value = 'tease'
  emit('timerComplete')
}
</script>

<template>
  <article class="rounded-[24px] border border-white/[0.1] bg-sims-surface p-5 shadow-sims sm:p-6">
    <!-- Top Sims HUD Metadata -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span
          class="rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
          :class="roleBadgeClass"
        >
          {{ ROLE_SHORT_LABELS[card.role] }}
        </span>
        <span class="font-mono text-[11px] font-semibold" :class="categoryBadgeClass">
          {{ CATEGORY_LABELS[card.category] }}
        </span>
      </div>

      <div class="flex items-center gap-2 font-mono text-[11px] font-bold">
        <span class="inline-flex items-center gap-1 rounded-full bg-sims-emerald/10 px-2 py-0.5 text-sims-emerald">
          <Handshake class="h-3 w-3" />
          +{{ card.contactGain }}
        </span>
        <span class="inline-flex items-center gap-1 rounded-full bg-sims-amber/10 px-2 py-0.5 text-sims-amber">
          <Flame class="h-3 w-3" />
          +{{ card.chemistryGain }}
        </span>
      </div>
    </div>

    <!-- Action Title & Prompt -->
    <h3 class="mt-4 text-xl font-extrabold leading-snug text-sims-ink sm:text-2xl">
      {{ card.title }}
    </h3>
    <p class="mt-2 text-sm leading-relaxed text-sims-muted sm:text-[15px]">
      {{ card.prompt }}
    </p>

    <!-- Guess Pairs Interactive Widget -->
    <div v-if="card.guessPairs && card.guessPairs.length > 0" class="mt-4 space-y-2.5">
      <div
        v-for="pair in card.guessPairs"
        :key="pair.id"
        class="grid grid-cols-2 gap-2"
      >
        <button
          type="button"
          class="flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all"
          :class="
            pickedSide[pair.id] === 'left'
              ? 'border-sims-emerald bg-sims-emerald/12 text-sims-ink'
              : 'border-white/[0.08] bg-sims-bg/70 text-sims-muted hover:border-white/20 hover:text-sims-ink'
          "
          @click="pickPair(pair.id, 'left')"
        >
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sims-elevated">
            <ChoiceIllustration :name="pair.leftIcon" class="h-5 w-5" />
          </span>
          <span class="min-w-0 flex-1 truncate text-xs font-bold">{{ pair.leftLabel }}</span>
          <Check v-if="pickedSide[pair.id] === 'left'" class="h-3.5 w-3.5 shrink-0 text-sims-emerald" />
        </button>

        <button
          type="button"
          class="flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all"
          :class="
            pickedSide[pair.id] === 'right'
              ? 'border-sims-cyan bg-sims-cyan/12 text-sims-ink'
              : 'border-white/[0.08] bg-sims-bg/70 text-sims-muted hover:border-white/20 hover:text-sims-ink'
          "
          @click="pickPair(pair.id, 'right')"
        >
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sims-elevated">
            <ChoiceIllustration :name="pair.rightIcon" class="h-5 w-5" />
          </span>
          <span class="min-w-0 flex-1 truncate text-xs font-bold">{{ pair.rightLabel }}</span>
          <Check v-if="pickedSide[pair.id] === 'right'" class="h-3.5 w-3.5 shrink-0 text-sims-cyan" />
        </button>
      </div>
    </div>

    <!-- Step 2 Unlockable Bonus Action -->
    <div v-if="card.secondTask && card.secondTask.length > 0" class="mt-4">
      <button
        type="button"
        class="flex w-full items-center justify-between gap-3 rounded-2xl border border-dashed px-4 py-3 text-left transition-all"
        :class="
          stepTwoOpen
            ? 'border-sims-amber/50 bg-sims-amber/10'
            : 'border-white/20 bg-sims-bg/60 hover:border-sims-amber/50'
        "
        @click="unlockStepTwo"
      >
        <div class="min-w-0 flex-1">
          <p class="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-sims-amber">
            {{ stepTwoOpen ? 'Второй шаг открыт · +6 Химии' : 'Усложнить ход · +6 Химии' }}
          </p>
          <ul v-if="stepTwoOpen" class="mt-1.5 space-y-1 text-xs leading-relaxed text-sims-ink">
            <li v-for="(line, idx) in card.secondTask" :key="idx">
              {{ line }}
            </li>
          </ul>
          <p v-else class="mt-0.5 text-xs text-sims-muted">
            Нажмите, если готовы поднять ставку
          </p>
        </div>
        <Unlock v-if="stepTwoOpen" class="h-4 w-4 shrink-0 text-sims-amber" />
        <Lock v-else class="h-4 w-4 shrink-0 text-sims-dim" />
      </button>
    </div>

    <!-- Inline Circular Timer -->
    <div v-if="card.timerSeconds" class="mt-4">
      <SilenceTimerRing
        :seconds="card.timerSeconds"
        :reset-key="card.id"
        @complete="handleTimerDone"
      />
    </div>

    <!-- Stream Companion Dialogue Bubble (Макс / Лия) -->
    <div class="mt-5 border-t border-white/[0.08] pt-4">
      <CompanionAvatar
        :side="card.companion"
        :mood="companionMood"
        :line="card.companionLine"
        size="sm"
      />
    </div>
  </article>
</template>
