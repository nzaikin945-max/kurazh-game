<script setup lang="ts">
import { computed, ref } from 'vue'
import CompanionAvatar from '@/components/shared/CompanionAvatar.vue'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'
import { CATEGORY_LABELS, ROLE_SHORT_LABELS, type StageId } from '@/types/game'

const base = import.meta.env.BASE_URL
const activeId = ref<StageId>(1)

const stageItems = STAGES.map((stage) => ({
  stage,
  card: getCardById(stage.sampleCardId),
}))

const activeItem = computed(() => stageItems.find((i) => i.stage.id === activeId.value) ?? stageItems[0])
</script>

<template>
  <section id="moodlets" class="border-b border-white/[0.06] bg-sims-surface/40 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-sims-emerald">
          Пять мудлетов вечера
        </p>
        <h2 class="mt-2 text-3xl font-extrabold leading-tight text-sims-ink sm:text-[40px]">
          От первого смеха до «На грани»
        </h2>
        <p class="mt-3 text-sm text-sims-muted sm:text-base">
          Настроение пары меняется вместе со шкалами. Первая стадия открыта бесплатно.
        </p>
      </div>

      <!-- 5 Moodlet Cards (horizontal on mobile, 5-column on desktop) -->
      <div class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <button
          v-for="item in stageItems"
          :key="item.stage.id"
          type="button"
          class="flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all lg:flex-col lg:items-start lg:p-4"
          :class="
            activeId === item.stage.id
              ? 'border-sims-emerald/60 bg-sims-elevated shadow-sims'
              : 'border-white/[0.08] bg-sims-surface hover:border-white/20'
          "
          @click="activeId = item.stage.id"
        >
          <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-sims-bg p-1.5 lg:h-24 lg:w-full">
            <img
              :src="`${base}renders/mood-${item.stage.id}.webp`"
              :alt="item.stage.title"
              decoding="async"
              class="h-14 w-14 object-contain lg:h-20 lg:w-20"
            />
          </div>

          <div class="min-w-0 flex-1 lg:w-full">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs font-bold" :style="{ color: item.stage.accent }">
                {{ item.stage.code }}
              </span>
              <span
                v-if="item.stage.isFree"
                class="rounded-full bg-sims-emerald/15 px-2 py-0.5 text-[10px] font-bold text-sims-emerald"
              >
                0 ₽
              </span>
              <span v-else class="font-mono text-[10px] text-sims-dim">
                7 карт
              </span>
            </div>
            <p class="mt-1 text-base font-extrabold text-sims-ink">
              {{ item.stage.title }}
            </p>
            <p class="mt-0.5 text-xs text-sims-muted">
              {{ item.stage.moodletLabel }}
            </p>
          </div>
        </button>
      </div>

      <!-- Height-locked Moodlet Preview Panel (0px height jump across all 5 stages!) -->
      <div class="mt-6 rounded-[24px] border border-white/[0.09] bg-sims-surface p-5 sm:p-7">
        <div class="grid items-center gap-6 lg:grid-cols-12">
          <!-- Left: Moodlet info (CSS Grid overlay) -->
          <div class="grid lg:col-span-5">
            <div
              v-for="item in stageItems"
              :key="item.stage.id"
              class="col-start-1 row-start-1 flex flex-col justify-center"
              :class="activeId === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
              :aria-hidden="activeId !== item.stage.id"
            >
              <div class="flex items-center gap-3">
                <PlumbobDiamond :stage="item.stage.id" size="md" />
                <div>
                  <p class="font-mono text-xs font-semibold" :style="{ color: item.stage.accent }">
                    Мудлет {{ item.stage.code }} / 05
                  </p>
                  <h3 class="text-2xl font-extrabold text-sims-ink">
                    {{ item.stage.title }}
                  </h3>
                </div>
              </div>
              <p class="mt-3 text-sm leading-relaxed text-sims-muted sm:text-[15px]">
                {{ item.stage.subtitle }}
              </p>
            </div>
          </div>

          <!-- Right: Sample action card (CSS Grid overlay) -->
          <div class="grid lg:col-span-7">
            <div
              v-for="item in stageItems"
              :key="item.stage.id"
              class="col-start-1 row-start-1 flex flex-col rounded-2xl border border-white/[0.08] bg-sims-bg p-5"
              :class="activeId === item.stage.id ? 'opacity-100' : 'invisible pointer-events-none select-none'"
              :aria-hidden="activeId !== item.stage.id"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="rounded-full bg-sims-elevated px-2.5 py-0.5 text-[11px] font-bold text-sims-ink">
                    {{ ROLE_SHORT_LABELS[item.card.role] }}
                  </span>
                  <span class="font-mono text-[11px] font-semibold text-sims-cyan">
                    {{ CATEGORY_LABELS[item.card.category] }}
                  </span>
                </div>
                <span class="font-mono text-[11px] text-sims-emerald">
                  +{{ item.card.contactGain }} Контакт · +{{ item.card.chemistryGain }} 🔥
                </span>
              </div>

              <h4 class="mt-3 text-lg font-extrabold text-sims-ink">
                {{ item.card.title }}
              </h4>
              <p class="mt-1.5 text-sm leading-relaxed text-sims-muted">
                {{ item.card.prompt }}
              </p>

              <div class="mt-auto pt-4">
                <CompanionAvatar
                  :side="item.card.companion"
                  mood="calm"
                  :line="item.card.companionLine"
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <span class="sr-only">Активная стадия: {{ activeItem.stage.title }}</span>
    </div>
  </section>
</template>
