<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { SASHA_STAGE_NOTES } from '@/data/landing'
import type { ActiveSide, StageId } from '@/types/game'

const props = defineProps<{
  side: ActiveSide
  line: string
  cardId: string
  stage: StageId
}>()

const sashaNote = computed(() => SASHA_STAGE_NOTES[props.stage] ?? SASHA_STAGE_NOTES[1])

const isOpen = ref(false)
const revealedText = ref('')
let typeTimer: number | null = null

const base = import.meta.env.BASE_URL
const info = computed(() => BRAND.companions[props.side])
const peekUrl = computed(() => `${base}characters/${props.side}-peek.webp?v=2`)
const talkUrl = computed(() => `${base}characters/${props.side}-talk.webp?v=2`)

function stopTyping() {
  if (typeTimer !== null) {
    window.clearInterval(typeTimer)
    typeTimer = null
  }
}

function startReveal() {
  stopTyping()
  const full = props.line
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reduced) {
    revealedText.value = full
    return
  }
  const words = full.split(' ')
  let i = 1
  revealedText.value = words[0] ?? ''
  typeTimer = window.setInterval(() => {
    i += 1
    if (i >= words.length) {
      revealedText.value = full
      stopTyping()
      return
    }
    revealedText.value = words.slice(0, i).join(' ')
  }, 65)
}

watch(isOpen, (open) => {
  if (open) startReveal()
  else stopTyping()
})

watch(
  () => props.line,
  () => {
    if (isOpen.value) startReveal()
  },
)

watch(
  () => props.cardId,
  () => {
    isOpen.value = false
    stopTyping()
  },
)

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) isOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => {
  stopTyping()
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <!-- In-flow right-edge peeking strip: physically reserves space above bottom buttons so zero overlap with InteractiveCard -->
  <div class="relative -mr-4 flex min-h-[104px] items-end justify-end">
    <!-- Subtle vertical wall shadow on the right edge when peeking -->
    <div
      v-show="!isOpen"
      class="pointer-events-none absolute bottom-0 right-0 z-10 h-28 w-2 bg-gradient-to-l from-sims-ink/[0.08] to-transparent"
      aria-hidden="true"
    ></div>

    <button
      type="button"
      class="group relative z-20 flex min-h-[96px] cursor-pointer items-end justify-end transition-opacity duration-200 focus-visible:outline-offset-[-2px]"
      :class="isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'"
      :aria-hidden="isOpen"
      :aria-expanded="isOpen"
      :tabindex="isOpen ? -1 : 0"
      :aria-label="`Открыть подсказку от ${info.name}`"
      @click="isOpen = true"
    >
      <span class="block h-[120px] w-auto overflow-hidden transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1.5 group-focus-visible:-translate-x-1.5 group-active:-translate-x-1 sm:h-[132px]">
        <img
          :src="peekUrl"
          alt=""
          aria-hidden="true"
          decoding="async"
          class="h-full w-auto max-w-none object-contain object-right-bottom drop-shadow-[-5px_4px_10px_rgba(32,26,43,0.16)]"
        />
      </span>
    </button>
  </div>

  <!-- Scoped backdrop inside Mini App shell -->
  <div
    v-if="isOpen"
    class="absolute inset-0 z-40 bg-sims-ink/25 backdrop-blur-[2px] transition-opacity duration-200"
    aria-hidden="true"
    @click="isOpen = false"
  ></div>

  <!-- Stepped-out talking character & animated speech bubble -->
  <div
    class="absolute bottom-3 right-0 z-50 w-full max-w-[396px] pl-3 pr-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="isOpen ? 'translate-x-0' : 'pointer-events-none translate-x-[112%]'"
    :aria-hidden="!isOpen"
    :inert="!isOpen || undefined"
    role="dialog"
    aria-modal="true"
    :aria-label="`Подсказка от ${info.name}`"
  >
    <div class="relative flex items-end gap-2">
      <!-- Speech bubble on the left of the stepped-out character -->
      <div
        :key="`bubble-${props.cardId}-${isOpen}`"
        class="relative mb-4 min-w-0 flex-1 rounded-[16px] rounded-br-[6px] border border-sims-line bg-sims-white p-4 shadow-sims"
        :class="isOpen ? 'animate-bubble-pop' : ''"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <p class="font-hand text-2xl font-semibold leading-none text-sims-green">{{ info.name }}</p>
          </div>
          <button
            type="button"
            class="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-sims-line bg-sims-white text-sims-muted transition-colors hover:border-sims-line-strong hover:bg-sims-mint hover:text-sims-ink active:bg-sims-soft"
            aria-label="Спрятать подсказку"
            @click="isOpen = false"
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p class="mt-2 min-h-[56px] text-sm leading-relaxed text-sims-ink">
          <span class="sr-only">{{ line }}</span>
          <span aria-hidden="true">{{ revealedText }}</span>
        </p>

        <p class="mt-3 rounded-[10px] border border-sims-line bg-sims-canvas px-3 py-2 text-xs leading-snug text-sims-muted">
          <span class="font-hand mr-1 text-base font-semibold text-sims-green-ink">От Саши:</span>
          {{ sashaNote }}
        </p>

        <button
          type="button"
          class="btn-sims-secondary mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] text-sm"
          @click="isOpen = false"
        >
          Понятно
        </button>
      </div>

      <!-- Full waist-up stepped-out talking character gesturing -->
      <div class="pointer-events-none h-[176px] w-[104px] shrink-0 overflow-visible sm:h-[236px] sm:w-[148px]">
        <img
          :src="talkUrl"
          alt=""
          aria-hidden="true"
          decoding="async"
          class="h-full w-full object-contain object-bottom drop-shadow-[0_12px_20px_rgba(32,26,43,0.18)]"
          :class="isOpen ? 'animate-companion-enter' : ''"
        />
      </div>
    </div>
  </div>
</template>
