<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ArrowDownRight, ArrowRight, Check, Move } from 'lucide-vue-next'
import ShaderGradientBackdrop from '@/components/three/ShaderGradientBackdrop.vue'
import SimsCrystal3D from '@/components/three/SimsCrystal3D.vue'
import { BRAND } from '@/config/brand'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import type { StageId } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const stageStepIdx = ref(0)
const stageSteps = [18, 40, 62, 82, 100] as const
const evolutionLabels = ['Кристалл', 'Вторая орбита', 'Знаки и грани', 'Карты и искры', 'Полный заряд']
const proofPoints = [
  '1-я стадия бесплатно',
  'Один телефон на двоих',
  'Запуск за 3 секунды',
] as const

const activeStage = computed<StageId>(() => (stageStepIdx.value + 1) as StageId)
const sympathy = computed(() => stageSteps[stageStepIdx.value])
const currentCard = computed(() => getCardById(STAGES[stageStepIdx.value].sampleCardId))
const orbitRef = ref<HTMLElement | null>(null)
let moveX: ReturnType<typeof gsap.quickTo> | undefined
let moveY: ReturnType<typeof gsap.quickTo> | undefined

onMounted(() => {
  if (!orbitRef.value) return
  moveX = gsap.quickTo(orbitRef.value, 'x', { duration: 0.4, ease: 'power2.out' })
  moveY = gsap.quickTo(orbitRef.value, 'y', { duration: 0.4, ease: 'power2.out' })
})
onUnmounted(() => {
  moveX?.tween.kill()
  moveY?.tween.kill()
})

function moveOrbits(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
  moveX?.(((event.clientX - bounds.left) / bounds.width - 0.5) * 12)
  moveY?.(((event.clientY - bounds.top) / bounds.height - 0.5) * 12)
}

function resetOrbits() {
  moveX?.(0)
  moveY?.(0)
}

function selectLevel(index: number) {
  stageStepIdx.value = index
}

function advanceLevel() {
  selectLevel((stageStepIdx.value + 1) % stageSteps.length)
}
</script>

<template>
  <section id="top" class="hero-section">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="hero-grid">
        <div class="hero-copy min-w-0">
          <h1 class="hero-title">
            Свидание без <em>неловких пауз</em> <span class="hero-last">и допросов</span>
          </h1>
          <p class="hero-description">
            Пять стадий, 35 живых действий и один телефон на двоих. Игра помогает начать разговор и почувствовать себя свободнее рядом друг с другом.
          </p>
          <ul class="hero-proof" aria-label="Ключевые условия">
            <li v-for="point in proofPoints" :key="point">
              <Check class="h-4 w-4 shrink-0" :stroke-width="2" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>
          <div class="hero-actions">
            <a :href="BRAND.botUrl" target="_blank" rel="noopener noreferrer" class="btn-sims-primary hero-primary">
              <span>Открыть 1-ю стадию бесплатно</span>
              <ArrowRight class="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a :href="appUrl" class="hero-secondary">
              Играть в браузере
              <ArrowDownRight class="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p class="hero-note">
            <Check class="h-4 w-4 shrink-0" aria-hidden="true" />
            Без регистрации и привязки карты
          </p>
          <div class="hero-facts" aria-label="Об игре">
            <div><strong>05</strong><span>стадий</span></div>
            <div><strong>35</strong><span>действий</span></div>
            <div><strong>02</strong><span>помощника</span></div>
          </div>
        </div>

        <div class="hero-demo">
          <div class="demo-visual" @pointermove="moveOrbits" @pointerleave="resetOrbits">
            <ShaderGradientBackdrop :stage="activeStage" />
            <div class="demo-orbits" aria-hidden="true">
              <div ref="orbitRef" class="orbit-motion"><i></i><i></i><i></i></div>
            </div>
            <div class="demo-topline">
              <span class="demo-pill liquid-glass-pill">
                <i class="demo-live-dot" aria-hidden="true"></i>
                Живое демо
              </span>
              <span class="demo-pill liquid-glass-pill demo-count">0{{ activeStage }} / 05</span>
            </div>
            <SimsCrystal3D :pulse-key="stageStepIdx" :stage="activeStage" :sympathy="sympathy" />
            <div class="demo-visual-caption">
              <span class="demo-pill liquid-glass-pill">{{ evolutionLabels[stageStepIdx] }}</span>
              <span class="demo-pill liquid-glass-pill demo-drag">
                <Move class="h-3.5 w-3.5" aria-hidden="true" />
                Поверните кристалл
              </span>
            </div>
          </div>
          <div class="demo-controls">
            <div class="flex items-center justify-between gap-3">
              <p class="demo-label">Шкала симпатии</p>
              <span class="demo-percent">{{ sympathy }}%</span>
            </div>
            <div class="demo-steps" aria-label="Выбрать уровень демо">
              <button
                v-for="(stage, index) in STAGES"
                :key="stage.id"
                type="button"
                :class="{ 'is-filled': index <= stageStepIdx }"
                :aria-label="`Уровень ${index + 1}: ${stage.title}`"
                :aria-pressed="index === stageStepIdx"
                @click="selectLevel(index)"
              ><span></span></button>
            </div>
            <div class="demo-card">
              <div class="min-w-0" aria-live="polite">
                <p class="demo-card-title">{{ currentCard.title }}</p>
                <p class="demo-card-prompt">{{ currentCard.prompt }}</p>
              </div>
              <button type="button" class="demo-next" aria-label="Сделали, перейти к следующему уровню" @click="advanceLevel">
                <Check class="h-4 w-4" aria-hidden="true" />
                <span>Сделали</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
