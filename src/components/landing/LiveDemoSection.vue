<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { ArrowRight, Check, ChevronDown, MessageCircle, SkipForward } from 'lucide-vue-next'
import InteractiveCard from '@/components/shared/InteractiveCard.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import { DEMO_CARDS } from '@/data/cards'
import { DATE_SITUATIONS, COMPANION_PROFILES } from '@/data/landing'
import type { ActiveSide, FloatFx, StageId } from '@/types/game'

const base = import.meta.env.BASE_URL
const appUrl = `${base}app/`
const activeIdx = ref(0)
const sympathy = ref(32)
const fx = ref<FloatFx[]>([])
const openSituation = ref<string | null>(DATE_SITUATIONS[0].id)
const reducedMotion = ref(false)
let motionQuery: MediaQueryList | undefined
function updateMotionPreference() {
  reducedMotion.value = motionQuery?.matches ?? false
}
onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotionPreference()
  motionQuery.addEventListener('change', updateMotionPreference)
})
onUnmounted(() => motionQuery?.removeEventListener('change', updateMotionPreference))
let fxSeq = 1

const activeCard = computed(() => DEMO_CARDS[activeIdx.value].card)
const activeSpeaker = ref<ActiveSide>(activeCard.value.companion)

watch(activeIdx, () => {
  activeSpeaker.value = activeCard.value.companion
})

const currentStage = computed<StageId>(() => {
  if (sympathy.value >= 84) return 5
  if (sympathy.value >= 66) return 4
  if (sympathy.value >= 48) return 3
  if (sympathy.value >= 32) return 2
  return 1
})

const speakerProfile = computed(
  () => COMPANION_PROFILES.find((p) => p.side === activeSpeaker.value) ?? COMPANION_PROFILES[0],
)

const speakerLine = computed(() =>
  activeSpeaker.value === activeCard.value.companion
    ? activeCard.value.companionLine
    : speakerProfile.value.greeting,
)

function pushFx(label: string) {
  const id = fxSeq++
  fx.value = [...fx.value.slice(-3), { id, label }]
  window.setTimeout(() => {
    fx.value = fx.value.filter((i) => i.id !== id)
  }, 1050)
}

function handleDone() {
  const gain = activeCard.value.contactGain ?? 8
  sympathy.value = sympathy.value + gain > 100 ? 32 : sympathy.value + gain
  pushFx(`++ ${gain}`)
  activeIdx.value = (activeIdx.value + 1) % DEMO_CARDS.length
}

function handleSkip() {
  activeIdx.value = (activeIdx.value + 1) % DEMO_CARDS.length
}
</script>

<template>
  <section id="demo" class="overflow-x-clip border-t border-sims-line bg-sims-canvas py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="situations-layout">
        <div>
          <div class="section-rule" aria-hidden="true"></div>
          <h2 class="section-heading">Когда пригодится игра</h2>
          <p class="mt-3 max-w-sm text-base leading-relaxed text-sims-muted">
            Выберите ситуацию и посмотрите, как может помочь следующая карта.
          </p>
        </div>
        <div class="situations-list">
        <article
          v-for="item in DATE_SITUATIONS"
          :key="item.id"
          class="situation-row"
        >
          <h3>
            <button type="button" class="situation-toggle"
              :aria-expanded="openSituation === item.id"
              @click="openSituation = openSituation === item.id ? null : item.id">
              <span class="font-mono text-xs text-sims-green-ink">{{ item.code }}</span>
              <span class="flex-1">{{ item.situation }}</span>
              <ChevronDown class="h-5 w-5 shrink-0 text-sims-green-ink transition-transform"
                :class="{ 'rotate-180': openSituation === item.id }" aria-hidden="true" />
            </button>
          </h3>
          <AnimatePresence :initial="false">
            <motion.div v-if="openSituation === item.id" :key="item.id"
              :initial="reducedMotion ? false : { height: 0, opacity: 0 }"
              :animate="{ height: 'auto', opacity: 1 }"
              :exit="{ height: 0, opacity: 0 }"
              :transition="{ duration: reducedMotion ? 0 : 0.24 }"
              class="overflow-hidden">
              <div class="situation-detail">
                <p class="text-sm leading-relaxed text-sims-muted">{{ item.problem }}</p>
                <p class="mt-2 text-sm leading-relaxed text-sims-green-ink">{{ item.fix }}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
        </div>
      </div>

      <div class="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <!-- Left Intro + Large Interactive Max & Liya Characters -->
        <div class="min-w-0 lg:col-span-5">
          <h2 class="font-display text-3xl leading-tight tracking-tight text-sims-ink sm:text-[40px]">
            Попробуйте <span class="font-serif-italic font-semibold text-sims-green">прямо сейчас</span>
          </h2>
          <p class="mt-3 text-base font-normal leading-relaxed text-sims-muted">
            Нажмите на Макса или Лию — они выйдут вперёд и подскажут живой ход для текущей карты.
          </p>

          <!-- Big Living Companion Cards -->
          <div class="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <button
              v-for="person in COMPANION_PROFILES"
              :key="person.side"
              type="button"
              class="group relative flex cursor-pointer flex-col overflow-hidden rounded-[16px] border text-left transition-[background-color,border-color,color,transform] duration-200 ease-out"
              :class="
                activeSpeaker === person.side
                  ? 'border-sims-green bg-sims-soft shadow-btn'
                  : 'border-sims-line bg-sims-mint/80 hover:border-sims-line-strong hover:bg-sims-soft/60'
              "
              :aria-pressed="activeSpeaker === person.side"
              @click="activeSpeaker = person.side"
            >
              <div class="relative flex h-44 w-full items-end justify-center overflow-hidden px-2 pt-3 sm:h-52">
                <img
                  :key="`${person.side}-${activeSpeaker === person.side ? 'talk' : 'idle'}`"
                  :src="`${base}characters/${person.side}${activeSpeaker === person.side ? '-talk' : ''}.webp?v=2`"
                  :alt="person.name"
                  decoding="async"
                  class="h-full w-auto max-w-none object-contain object-bottom"
                  :class="
                    activeSpeaker === person.side
                      ? 'animate-companion-enter'
                      : 'transition-transform duration-200 ease-out group-hover:scale-[1.02]'
                  "
                />
                <span
                  v-if="activeSpeaker === person.side"
                  class="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-[10px] bg-sims-green text-sims-white"
                  aria-hidden="true"
                >
                  <MessageCircle class="h-3.5 w-3.5" />
                </span>
              </div>

              <div class="border-t border-sims-line bg-sims-white px-3.5 py-2.5">
                <p class="text-sm font-semibold text-sims-ink">{{ person.name }}</p>
                <p class="text-xs font-medium text-sims-green-ink">{{ person.role }}</p>
              </div>
            </button>
          </div>

          <!-- Animated Speech Bubble from the active companion -->
          <div
            :key="`${activeSpeaker}-${activeCard.id}`"
            class="animate-bubble-pop relative mt-4 rounded-[14px] border border-sims-line bg-sims-white p-4"
          >
            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-sims-green" aria-hidden="true"></span>
              <span class="text-xs font-semibold text-sims-green-ink">
                {{ speakerProfile.name }} подсказывает
              </span>
            </div>
            <p class="mt-1.5 text-sm font-normal leading-relaxed text-sims-ink">
              «{{ speakerLine }}»
            </p>
          </div>

          <!-- Mode tabs -->
          <div class="mt-5 flex flex-wrap gap-2">
            <button
              v-for="(item, idx) in DEMO_CARDS"
              :key="item.id"
              type="button"
              class="min-h-[44px] cursor-pointer rounded-[10px] border px-4 text-xs font-medium transition-[background-color,border-color,color] duration-150 ease-out"
              :class="
                activeIdx === idx
                  ? 'border-sims-green bg-sims-green text-sims-white'
                  : 'border-sims-line bg-sims-white text-sims-muted hover:border-sims-line-strong hover:text-sims-ink'
              "
              @click="activeIdx = idx"
            >
              {{ item.label }}
            </button>
          </div>
        </div>

        <!-- Right Interactive Card -->
        <div class="min-w-0 space-y-4 lg:col-span-7 lg:pt-1">
          <SimsMetersHud :sympathy="sympathy" :stage="currentStage" :fx="fx" />

          <InteractiveCard
            :card="activeCard"
            @timer-complete="() => pushFx('Готово')"
          />

          <div class="grid grid-cols-2 gap-3">
            <button
              type="button"
              class="btn-sims-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-5 text-sm"
              @click="handleSkip"
            >
              <SkipForward class="h-4 w-4" />
              <span>Пропустить</span>
            </button>

            <button
              type="button"
              class="btn-sims-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-5 text-sm"
              @click="handleDone"
            >
              <Check class="h-4 w-4" />
              <span>Сделали ++</span>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-center gap-3">
        <a
          :href="BRAND.botUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-sims-primary inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-7 text-sm"
        >
          <span>Открыть полную игру</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <a
          :href="appUrl"
          class="btn-sims-secondary inline-flex min-h-[48px] items-center rounded-[10px] px-6 text-sm"
        >
          Демо в браузере
        </a>
      </div>
    </div>
  </section>
</template>
