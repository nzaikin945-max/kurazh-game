<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { MessageCircle, X } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import type { ActiveSide } from '@/types/game'

const props = defineProps<{
  side: ActiveSide
  line: string
  cardId: string
}>()

const isOpen = ref(false)
const base = import.meta.env.BASE_URL
const info = computed(() => BRAND.companions[props.side])
const portraitUrl = computed(() => `${base}characters/${props.side}.webp`)

watch(
  () => props.cardId,
  () => {
    isOpen.value = false
  },
)

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) isOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>

<template>
  <!-- Scoped backdrop inside Mini App shell -->
  <div
    v-if="isOpen"
    class="absolute inset-0 z-40 bg-sims-ink/25 backdrop-blur-[2px] transition-opacity duration-200"
    aria-hidden="true"
    @click="isOpen = false"
  ></div>

  <!-- Peek state: anchored to right edge of the Mini App shell -->
  <button
    v-show="!isOpen"
    type="button"
    class="absolute bottom-24 right-0 z-30 flex min-h-[56px] cursor-pointer items-center gap-1 rounded-l-full border border-r-0 border-sims-line bg-sims-white py-1 pl-2.5 pr-0 shadow-sims transition-transform duration-200 hover:-translate-x-1"
    :aria-label="`Открыть подсказку от ${info.name}`"
    @click="isOpen = true"
  >
    <span class="flex items-center gap-1 rounded-full bg-sims-soft px-2.5 py-1 text-xs font-semibold text-sims-green-ink">
      <MessageCircle class="h-3.5 w-3.5" />
      <span>Подсказка</span>
    </span>
    <span class="relative -mr-4 h-14 w-14 shrink-0 overflow-hidden">
      <img
        :src="portraitUrl"
        :alt="info.name"
        decoding="async"
        class="h-full w-full object-contain object-bottom"
      />
    </span>
  </button>

  <!-- Expanded slide-out drawer anchored inside Mini App shell -->
  <div
    class="absolute bottom-4 right-3 z-50 w-[calc(100%-24px)] max-w-[360px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="isOpen ? 'translate-x-0' : 'pointer-events-none translate-x-[112%]'"
    :aria-hidden="!isOpen"
    :inert="!isOpen || undefined"
    role="dialog"
    aria-modal="true"
    :aria-label="`Подсказка от ${info.name}`"
  >
    <div class="relative overflow-hidden rounded-[24px] border border-sims-line bg-sims-white p-5 shadow-sims">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-sm font-bold text-sims-ink">{{ info.name }}</p>
          <p class="text-xs font-semibold text-sims-green-ink">{{ info.roleLabel }}</p>
        </div>
        <button
          type="button"
          class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sims-line text-sims-muted hover:text-sims-ink"
          aria-label="Скрыть подсказку"
          @click="isOpen = false"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="mt-3 flex items-end gap-3">
        <div class="h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-sims-line bg-sims-mint">
          <img
            :src="portraitUrl"
            :alt="info.name"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </div>

        <div class="min-w-0 flex-1 rounded-2xl border border-sims-line bg-sims-mint p-3.5 text-sm leading-relaxed text-sims-ink">
          {{ line }}
        </div>
      </div>

      <button
        type="button"
        class="btn-sims-secondary mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-xs"
        @click="isOpen = false"
      >
        Понятно, скрыть
      </button>
    </div>
  </div>
</template>
