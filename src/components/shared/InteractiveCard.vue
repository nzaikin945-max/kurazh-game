<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ChevronRight, Plus, Sparkles } from 'lucide-vue-next'
import ChoiceIllustration from '@/components/shared/ChoiceIllustration.vue'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
import { ROLE_LABELS, type GameCard } from '@/types/game'

const props = defineProps<{
  card: GameCard
}>()

const emit = defineEmits<{
  timerComplete: []
  choicePicked: [pairId: string, side: 'left' | 'right']
}>()

const avatarUrl = `${import.meta.env.BASE_URL}founder/alex-avatar.jpg`

const task2Open = ref(false)
const bonusOpen = ref(false)
const tipOpen = ref(false)
const pairIdx = ref(0)
const selectedChoices = ref<Record<string, 'left' | 'right'>>({})

watch(
  () => props.card.id,
  () => {
    task2Open.value = false
    bonusOpen.value = false
    tipOpen.value = false
    pairIdx.value = 0
    selectedChoices.value = {}
  },
)

const theme = computed(() => {
  if (props.card.role === 'he') {
    return {
      card: 'bg-him-bg border-him-border shadow-blue-soft',
      badge: 'bg-blue-100 text-him-accent',
      accentText: 'text-him-accent',
      accentBorder: 'border-him-border',
      activeChoice: 'border-him-accent bg-white ring-2 ring-blue-500/20',
      dotActive: 'bg-him-accent',
      timerAccent: 'blue' as const,
    }
  }
  if (props.card.role === 'she') {
    return {
      card: 'bg-her-bg border-her-border shadow-berry-soft',
      badge: 'bg-berry-soft text-berry',
      accentText: 'text-berry',
      accentBorder: 'border-her-border',
      activeChoice: 'border-berry bg-white ring-2 ring-berry/20',
      dotActive: 'bg-berry',
      timerAccent: 'berry' as const,
    }
  }
  return {
    card: 'bg-both-bg border-both-border shadow-card-float',
    badge: 'bg-orange-100 text-both-accent',
    accentText: 'text-both-accent',
    accentBorder: 'border-both-border',
    activeChoice: 'border-both-accent bg-white ring-2 ring-orange-500/20',
    dotActive: 'bg-both-accent',
    timerAccent: 'orange' as const,
  }
})

const activePair = computed(() => {
  const pairs = props.card.guessPairs
  if (!pairs || pairs.length === 0) return null
  return pairs[pairIdx.value % pairs.length]
})

function pickChoice(side: 'left' | 'right') {
  if (!activePair.value) return
  selectedChoices.value[activePair.value.id] = side
  emit('choicePicked', activePair.value.id, side)
}

function nextPair() {
  if (!props.card.guessPairs) return
  if (pairIdx.value < props.card.guessPairs.length - 1) {
    pairIdx.value += 1
  }
}
</script>

<template>
  <div
    class="relative flex flex-col justify-between rounded-[28px] border-2 p-5 transition-colors duration-300 sm:p-7"
    :class="theme.card"
  >
    <!-- Header row -->
    <div class="flex items-center justify-between gap-2">
      <span
        class="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em]"
        :class="theme.badge"
      >
        {{ ROLE_LABELS[card.role] }}
      </span>
      <span class="font-mono text-[11px] font-medium text-plum-secondary">
        Глава 0{{ card.stage }}
      </span>
    </div>

    <!-- Body -->
    <div class="my-5 flex-1">
      <h3 class="text-xl font-extrabold leading-snug text-plum-ink sm:text-[23px]">
        {{ card.title }}
      </h3>

      <p class="mt-2.5 text-[15px] leading-relaxed text-plum-ink/90 sm:text-base">
        {{ card.prompt }}
      </p>

      <!-- GUESS ROUND (6 pairs with SVG illustrations) -->
      <div v-if="card.format === 'guess' && card.guessPairs && activePair" class="mt-5 space-y-4">
        <!-- Progress dots -->
        <div class="flex items-center justify-center gap-2">
          <button
            v-for="(pair, idx) in card.guessPairs"
            :key="pair.id"
            type="button"
            class="h-2.5 rounded-full transition-all"
            :class="[
              idx === pairIdx ? `w-6 ${theme.dotActive}` : selectedChoices[pair.id] ? 'w-2.5 bg-plum-ink/35' : 'w-2.5 bg-plum-ink/15',
            ]"
            :aria-label="`Пара ${idx + 1}`"
            @click.stop="pairIdx = idx"
          ></button>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <button
            type="button"
            class="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 bg-white/95 px-3 py-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md"
            :class="
              selectedChoices[activePair.id] === 'left'
                ? theme.activeChoice
                : 'border-white shadow-sm'
            "
            @click.stop="pickChoice('left')"
          >
            <ChoiceIllustration :name="activePair.leftIcon" />
            <span class="text-sm font-bold text-plum-ink">{{ activePair.leftLabel }}</span>
          </button>

          <button
            type="button"
            class="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 bg-white/95 px-3 py-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md"
            :class="
              selectedChoices[activePair.id] === 'right'
                ? theme.activeChoice
                : 'border-white shadow-sm'
            "
            @click.stop="pickChoice('right')"
          >
            <ChoiceIllustration :name="activePair.rightIcon" />
            <span class="text-sm font-bold text-plum-ink">{{ activePair.rightLabel }}</span>
          </button>
        </div>

        <div class="flex min-h-[28px] items-center justify-between gap-2 text-xs">
          <span v-if="selectedChoices[activePair.id]" class="font-semibold" :class="theme.accentText">
            Выбор сделан — спроси: «Угадал или мимо?»
          </span>
          <span v-else class="text-plum-secondary">
            Пара {{ pairIdx + 1 }} из {{ card.guessPairs.length }}
          </span>

          <button
            v-if="selectedChoices[activePair.id] && pairIdx < card.guessPairs.length - 1"
            type="button"
            class="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 font-bold text-plum-ink shadow-sm hover:bg-blush-soft"
            @click.stop="nextPair"
          >
            <span>Дальше</span>
            <ChevronRight class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- MULTI-STEP DASHED BOX ("Задание 2 — нажмите, чтобы открыть") -->
      <div v-if="card.secondTask && card.secondTask.length > 0" class="mt-5">
        <button
          v-if="!task2Open"
          type="button"
          class="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed bg-white/60 px-4 py-6 text-center transition-all hover:bg-white"
          :class="theme.accentBorder"
          @click.stop="task2Open = true"
        >
          <span class="text-base font-bold text-plum-ink">Задание 2</span>
          <span class="mt-1 text-xs text-plum-secondary">нажмите, чтобы открыть</span>
        </button>

        <div
          v-else
          class="rounded-2xl border bg-white/95 p-4 shadow-sm"
          :class="theme.accentBorder"
        >
          <p class="mb-2 text-xs font-bold uppercase tracking-wider" :class="theme.accentText">
            Задание 2
          </p>
          <ul class="space-y-1.5 text-sm leading-relaxed text-plum-ink">
            <li v-for="(line, i) in card.secondTask" :key="i" class="flex items-start gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-berry"></span>
              <span>{{ line }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- INLINE TIMER -->
      <div v-if="card.timerSeconds" class="mt-5">
        <SilenceTimerRing
          :seconds="card.timerSeconds"
          :accent="theme.timerAccent"
          @complete="emit('timerComplete')"
        />
      </div>

      <!-- EXPANDABLE BONUS -->
      <div v-if="card.bonusPrompt" class="mt-4">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-xs font-bold transition-colors"
          :class="theme.accentText"
          @click.stop="bonusOpen = !bonusOpen"
        >
          <Plus class="h-3.5 w-3.5 transition-transform" :class="{ 'rotate-45': bonusOpen }" />
          <span>Бонус (если не спешите)</span>
        </button>

        <p
          v-if="bonusOpen"
          class="mt-2 rounded-xl bg-white/80 px-3.5 py-2.5 text-sm leading-relaxed text-plum-secondary"
        >
          {{ card.bonusPrompt }}
        </p>
      </div>
    </div>

    <!-- Совет Саши (cream speech bubble toggle with real avatar) -->
    <div class="mt-1">
      <button
        v-if="!tipOpen"
        type="button"
        class="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-tip-border bg-white/85 px-4 py-2.5 text-xs font-semibold text-tip-ink transition-all hover:bg-tip-bg"
        @click.stop="tipOpen = true"
      >
        <img
          :src="avatarUrl"
          alt="Александр Рудник"
          class="h-6 w-6 rounded-full object-cover ring-1 ring-amber-300"
        />
        <span>Совет Саши</span>
        <span class="font-normal text-tip-ink/70">· нажми, чтобы открыть</span>
      </button>

      <button
        v-else
        type="button"
        class="flex w-full items-start gap-3 rounded-2xl border border-tip-border bg-tip-bg p-3.5 text-left transition-all"
        @click.stop="tipOpen = false"
      >
        <img
          :src="avatarUrl"
          alt="Александр Рудник"
          class="h-8 w-8 shrink-0 rounded-full object-cover ring-2 ring-amber-300"
        />
        <div class="min-w-0">
          <p class="flex items-center gap-1 text-[11px] font-bold text-tip-ink">
            <Sparkles class="h-3 w-3 text-amber-600" />
            <span>Совет Саши</span>
          </p>
          <p class="mt-0.5 text-xs leading-relaxed text-tip-ink/90">
            {{ card.sashaTip }}
          </p>
        </div>
      </button>
    </div>
  </div>
</template>
