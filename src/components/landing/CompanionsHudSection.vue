<script setup lang="ts">
import { ref } from 'vue'
import { Compass, Gauge, Target } from 'lucide-vue-next'
import { COMPANION_PROFILES } from '@/data/landing'

const base = import.meta.env.BASE_URL
const mood = ref<'calm' | 'tease'>('calm')

const systems = [
  {
    icon: Compass,
    accent: 'text-sims-cyan',
    title: 'Меню взаимодействий',
    text: 'Выбирайте тон хода в один тап: Флирт, Движ / Челлендж, Откровенно или Смелее 18+.',
  },
  {
    icon: Gauge,
    accent: 'text-sims-emerald',
    title: 'Шкалы Контакт и Химия',
    text: 'Нажимайте «Сделали ++» после действия — шкалы растут с откликом и меняют цвет кристалла.',
  },
  {
    icon: Target,
    accent: 'text-sims-amber',
    title: 'Тайные желания и таймер',
    text: 'У каждого есть секретный вызов на вечер и встроенный таймер на паузы без неловкости.',
  },
] as const
</script>

<template>
  <section id="companions" class="border-b border-white/[0.06] bg-sims-bg py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sims-cyan">
            Помощники со стрима
          </p>
          <h2 class="mt-2 text-3xl font-extrabold leading-tight text-sims-ink sm:text-[40px]">
            Макс и Лия ведут вечер вместе с вами
          </h2>
        </div>

        <div class="inline-flex rounded-full border border-white/[0.1] bg-sims-surface p-1">
          <button
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-bold transition-colors"
            :class="mood === 'calm' ? 'bg-sims-elevated text-sims-ink' : 'text-sims-muted hover:text-sims-ink'"
            @click="mood = 'calm'"
          >
            Спокойно
          </button>
          <button
            type="button"
            class="rounded-full px-4 py-1.5 text-xs font-bold transition-colors"
            :class="mood === 'tease' ? 'bg-sims-emerald text-sims-emerald-ink' : 'text-sims-muted hover:text-sims-ink'"
            @click="mood = 'tease'"
          >
            Провокация
          </button>
        </div>
      </div>

      <!-- Two Stream Companion Cards -->
      <div class="mt-10 grid gap-5 md:grid-cols-2">
        <article
          v-for="person in COMPANION_PROFILES"
          :key="person.id"
          class="flex flex-col gap-5 rounded-[24px] border border-white/[0.09] bg-sims-surface p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div
            class="mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-2xl bg-sims-bg ring-2 sm:mx-0"
            :class="person.id === 'he' ? 'ring-sims-cyan/45' : 'ring-sims-amber/45'"
          >
            <img
              :src="`${base}characters/${mood === 'tease' ? `${person.id}-tease` : person.id}.webp`"
              :alt="person.name"
              decoding="async"
              class="h-full w-full object-cover object-top"
            />
          </div>

          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xl font-extrabold text-sims-ink">
                {{ person.name }}
              </h3>
              <span
                class="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                :class="
                  person.id === 'he'
                    ? 'bg-sims-cyan/15 text-sims-cyan'
                    : 'bg-sims-amber/15 text-sims-amber'
                "
              >
                {{ person.role }}
              </span>
            </div>

            <p class="mt-3 rounded-2xl border border-white/[0.08] bg-sims-bg/80 p-3.5 text-sm leading-relaxed text-sims-ink/90">
              «{{ mood === 'tease' ? person.teaseLine : person.calmLine }}»
            </p>

            <div class="mt-3 flex flex-wrap gap-1.5">
              <span
                v-for="trait in person.traits"
                :key="trait"
                class="rounded-lg border border-white/[0.08] bg-sims-elevated px-2.5 py-1 text-[11px] font-semibold text-sims-muted"
              >
                {{ trait }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- 3 Core Sims Systems -->
      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <div
          v-for="sys in systems"
          :key="sys.title"
          class="rounded-2xl border border-white/[0.08] bg-sims-surface p-5"
        >
          <component :is="sys.icon" class="h-5 w-5" :class="sys.accent" />
          <h3 class="mt-3 text-base font-extrabold text-sims-ink">
            {{ sys.title }}
          </h3>
          <p class="mt-1.5 text-sm leading-relaxed text-sims-muted">
            {{ sys.text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
