<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Flame, HeartHandshake, MessageCircle, Sparkles, Zap } from 'lucide-vue-next'
import SimsCrystal3D from '@/components/three/SimsCrystal3D.vue'
import SimsMetersHud from '@/components/shared/SimsMetersHud.vue'
import { BRAND } from '@/config/brand'
import type { FloatFx, StageId } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const base = import.meta.env.BASE_URL

const contact = ref(24)
const chemistry = ref(18)
const moodStage = ref<StageId>(1)
const pulseKey = ref(0)
const activeChip = ref<'flirt' | 'challenge' | 'honest' | 'bold'>('flirt')
const fx = ref<FloatFx[]>([])
let fxSeq = 1

const PIE_ACTIONS = [
  {
    id: 'flirt' as const,
    label: 'Флирт',
    icon: Sparkles,
    tone: 'text-sims-cyan border-sims-cyan/30',
    dContact: 8,
    dChem: 10,
    line: 'Поймайте взгляд и скажите одну вещь, которую заметили сразу.',
    speaker: 'she' as const,
  },
  {
    id: 'challenge' as const,
    label: 'Движ / Челлендж',
    icon: Zap,
    tone: 'text-sims-emerald border-sims-emerald/30',
    dContact: 12,
    dChem: 7,
    line: 'Поспорьте на мелочь за столом — кто проиграл, выбирает следующую песню.',
    speaker: 'he' as const,
  },
  {
    id: 'honest' as const,
    label: 'Откровенно',
    icon: MessageCircle,
    tone: 'text-sims-gold border-sims-gold/30',
    dContact: 11,
    dChem: 11,
    line: 'Назовите одно правило, которое обычно держите, но сегодня готовы нарушить.',
    speaker: 'she' as const,
  },
  {
    id: 'bold' as const,
    label: 'Смелее 18+',
    icon: Flame,
    tone: 'text-sims-amber border-sims-amber/30',
    dContact: 9,
    dChem: 16,
    line: 'Сделайте паузу на 10 секунд чуть ближе обычного — без единого слова.',
    speaker: 'he' as const,
  },
] as const

const currentAction = ref<(typeof PIE_ACTIONS)[number]>(PIE_ACTIONS[0])

function pushFx(label: string, tone: FloatFx['tone']) {
  const id = fxSeq++
  fx.value = [...fx.value.slice(-3), { id, label, tone }]
  window.setTimeout(() => {
    fx.value = fx.value.filter((i) => i.id !== id)
  }, 1150)
}

function triggerPie(action: (typeof PIE_ACTIONS)[number]) {
  activeChip.value = action.id
  currentAction.value = action
  contact.value = contact.value + action.dContact > 100 ? 28 : contact.value + action.dContact
  chemistry.value = chemistry.value + action.dChem > 100 ? 22 : chemistry.value + action.dChem
  const avg = (contact.value + chemistry.value) / 2
  moodStage.value = avg >= 82 ? 5 : avg >= 64 ? 4 : avg >= 48 ? 3 : avg >= 32 ? 2 : 1
  pulseKey.value++
  pushFx(`+${action.dContact} ++`, 'emerald')
  pushFx(`+${action.dChem} 🔥`, 'amber')
}
</script>

<template>
  <section id="top" class="border-b border-white/[0.06] bg-sims-bg pb-16 pt-10 sm:pb-24 sm:pt-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <!-- Left Copy -->
        <div class="lg:col-span-6">
          <div class="inline-flex items-center gap-2 rounded-full border border-sims-emerald/25 bg-sims-surface px-3.5 py-1.5 font-mono text-[11px] font-semibold text-sims-emerald">
            <span class="h-1.5 w-1.5 rounded-full bg-sims-emerald"></span>
            <span>{{ BRAND.age }} · {{ BRAND.tagline }}</span>
          </div>

          <h1 class="mt-5 text-[36px] font-extrabold leading-[1.08] tracking-tight text-sims-ink sm:text-[48px] lg:text-[54px]">
            Свидание с живой
            <span class="text-sims-emerald">химией</span>
            и действиями
          </h1>

          <p class="mt-4 max-w-lg text-base leading-relaxed text-sims-muted sm:text-[17px]">
            Вместо скучных анкет — карточки-действия, шкалы «Контакт» и «Химия», 5 мудлетов и два
            персонажа-помощника, которые держат драйв вечера.
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="BRAND.botUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-sims-primary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 text-sm sm:text-[15px]"
            >
              <span>Открыть в Telegram</span>
              <ArrowRight class="h-4 w-4" />
            </a>

            <a
              :href="appUrl"
              class="btn-sims-secondary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 text-sm"
            >
              <span>Демо в браузере</span>
            </a>
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-sims-dim">
            <span class="inline-flex items-center gap-1.5">
              <HeartHandshake class="h-3.5 w-3.5 text-sims-emerald" />
              1-я стадия бесплатно
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Sparkles class="h-3.5 w-3.5 text-sims-cyan" />
              Один телефон на двоих
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Flame class="h-3.5 w-3.5 text-sims-amber" />
              Без пошлости и мата
            </span>
          </div>
        </div>

        <!-- Right Interactive Sims HUD Panel -->
        <div class="lg:col-span-6">
          <div class="rounded-[24px] border border-white/[0.09] bg-sims-surface p-4 shadow-sims sm:p-5">
            <!-- Top Row: 3D Crystal + Duo Stream Companions -->
            <div class="grid items-center gap-3 sm:grid-cols-12">
              <div class="sm:col-span-6">
                <SimsCrystal3D :mood-stage="moodStage" :pulse-key="pulseKey" />
              </div>

              <div class="grid grid-cols-2 gap-2.5 sm:col-span-6">
                <div
                  class="overflow-hidden rounded-2xl border bg-sims-bg transition-all duration-200"
                  :class="currentAction.speaker === 'he' ? 'border-sims-cyan/70 ring-1 ring-sims-cyan/30' : 'border-white/[0.08]'"
                >
                  <img
                    :src="`${base}characters/${currentAction.speaker === 'he' ? 'he-tease' : 'he'}.webp`"
                    alt="Макс"
                    fetchpriority="high"
                    class="aspect-square w-full object-cover object-top"
                  />
                  <div class="flex items-center justify-between px-2.5 py-1.5">
                    <span class="text-xs font-bold text-sims-ink">Макс</span>
                    <span class="font-mono text-[10px] font-semibold text-sims-cyan">ОН</span>
                  </div>
                </div>

                <div
                  class="overflow-hidden rounded-2xl border bg-sims-bg transition-all duration-200"
                  :class="currentAction.speaker === 'she' ? 'border-sims-amber/70 ring-1 ring-sims-amber/30' : 'border-white/[0.08]'"
                >
                  <img
                    :src="`${base}characters/${currentAction.speaker === 'she' ? 'she-tease' : 'she'}.webp`"
                    alt="Лия"
                    fetchpriority="high"
                    class="aspect-square w-full object-cover object-top"
                  />
                  <div class="flex items-center justify-between px-2.5 py-1.5">
                    <span class="text-xs font-bold text-sims-ink">Лия</span>
                    <span class="font-mono text-[10px] font-semibold text-sims-amber">ОНА</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Live Meters -->
            <div class="mt-3">
              <SimsMetersHud
                :contact="contact"
                :chemistry="chemistry"
                :stage="moodStage"
                :fx="fx"
              />
            </div>

            <!-- Interactive Sims Pie-Menu Chips -->
            <div class="mt-3 grid grid-cols-2 gap-2">
              <button
                v-for="action in PIE_ACTIONS"
                :key="action.id"
                type="button"
                class="flex min-h-[42px] items-center gap-2 rounded-xl border px-3 text-left text-xs font-bold transition-all active:scale-[0.98]"
                :class="
                  activeChip === action.id
                    ? `${action.tone} bg-sims-elevated`
                    : 'border-white/[0.08] bg-sims-bg/70 text-sims-muted hover:border-white/20 hover:text-sims-ink'
                "
                @click="triggerPie(action)"
              >
                <component :is="action.icon" class="h-3.5 w-3.5 shrink-0" />
                <span class="truncate">{{ action.label }}</span>
              </button>
            </div>

            <p class="mt-3 rounded-xl border border-white/[0.07] bg-sims-bg/65 px-3.5 py-2.5 text-xs leading-relaxed text-sims-ink/90">
              <span
                class="mr-1.5 font-extrabold"
                :class="currentAction.speaker === 'he' ? 'text-sims-cyan' : 'text-sims-amber'"
              >
                {{ currentAction.speaker === 'he' ? 'Макс:' : 'Лия:' }}
              </span>
              {{ currentAction.line }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
