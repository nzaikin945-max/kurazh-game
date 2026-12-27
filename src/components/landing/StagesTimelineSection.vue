<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { getCardById } from '@/data/cards'
import { STAGES } from '@/data/stages'

const openStageId = ref<number | null>(null)
const base = import.meta.env.BASE_URL

function toggleExample(id: number) {
  openStageId.value = openStageId.value === id ? null : id
}
</script>

<template>
  <section id="stages" class="bg-gradient-to-b from-[#FFF2F7] via-[#FCE4EE] to-blush py-14 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
          Путь игры
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[44px]">
          Один вечер. <span class="font-serif-italic font-semibold text-berry">Пять глав.</span>
        </h2>
        <p class="mt-3 text-sm text-plum-secondary sm:mt-4 sm:text-base">
          Начинаете легко и сами чувствуете момент, когда пора перейти на следующий уровень.
        </p>
      </div>

      <!-- Horizontal compact cards on mobile (< sm), vertical porcelain grid on sm+ -->
      <div class="mt-8 grid gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
        <article
          v-for="stage in STAGES"
          :key="stage.id"
          class="flex flex-col justify-between rounded-[24px] border border-blush-border bg-white p-4 shadow-berry-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-berry/40 hover:shadow-berry sm:rounded-[28px] sm:p-5"
        >
          <div>
            <!-- Desktop header badge -->
            <div class="hidden items-center justify-between gap-2 sm:flex">
              <span class="font-mono text-sm font-bold text-berry">
                {{ stage.code }}
              </span>
              <span
                v-if="stage.isFree"
                class="rounded-full bg-berry-soft px-2.5 py-0.5 text-[10px] font-bold text-berry"
              >
                Бесплатно
              </span>
              <span v-else class="font-mono text-[10px] text-plum-muted">
                7 карт
              </span>
            </div>

            <!-- Horizontal on mobile / stacked on sm+ -->
            <div class="flex items-center gap-4 sm:block">
              <div class="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-blush to-[#FFEAF2] p-2 sm:my-4 sm:h-32 sm:w-full">
                <img
                  :src="`${base}renders/token-${stage.id}.webp`"
                  :alt="stage.title"
                  decoding="async"
                  class="h-20 w-20 object-contain drop-shadow-[0_10px_18px_rgba(216,27,96,0.22)] transition-transform duration-300 hover:scale-110 sm:h-28 sm:w-28"
                />
              </div>

              <div class="min-w-0 flex-1">
                <!-- Mobile header badge -->
                <div class="flex items-center justify-between gap-2 sm:hidden">
                  <span class="font-mono text-xs font-bold text-berry">
                    {{ stage.code }}
                  </span>
                  <span
                    v-if="stage.isFree"
                    class="rounded-full bg-berry-soft px-2.5 py-0.5 text-[10px] font-bold text-berry"
                  >
                    Бесплатно
                  </span>
                  <span v-else class="font-mono text-[10px] text-plum-muted">
                    7 карт
                  </span>
                </div>

                <h3 class="mt-1 text-base font-extrabold text-plum-ink sm:mt-0 sm:text-lg">
                  {{ stage.title }}
                </h3>
                <p class="mt-0.5 text-xs font-semibold text-berry/85">
                  {{ stage.archetype }}
                </p>
                <p class="mt-1.5 text-xs leading-relaxed text-plum-secondary sm:mt-3">
                  {{ stage.subtitle }}
                </p>
              </div>
            </div>
          </div>

          <!-- Expandable sample card preview -->
          <div class="mt-3.5 border-t border-blush-border pt-2.5 sm:mt-4 sm:pt-3">
            <button
              type="button"
              class="flex w-full items-center justify-between text-[11px] font-bold text-berry transition-colors hover:text-berry-deep"
              @click="toggleExample(stage.id)"
            >
              <span>{{ openStageId === stage.id ? 'Скрыть пример' : 'Пример карты' }}</span>
              <ChevronDown
                class="h-3.5 w-3.5 transition-transform duration-200"
                :class="{ 'rotate-180': openStageId === stage.id }"
              />
            </button>
            <p
              v-if="openStageId === stage.id"
              class="mt-2 rounded-xl bg-blush p-2.5 text-[11px] leading-relaxed text-plum-ink"
            >
              «{{ getCardById(stage.sampleCardId).prompt }}»
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
