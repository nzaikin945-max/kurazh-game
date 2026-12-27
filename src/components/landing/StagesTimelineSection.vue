<script setup lang="ts">
import { ref, computed } from 'vue'
import { Flame, Lock, Unlock } from 'lucide-vue-next'
import { STAGES } from '@/data/stages'

const stageImg = `${import.meta.env.BASE_URL}images/stage-tension.jpg`
const activeId = ref<number>(1)

const activeStage = computed(() => STAGES.find((s) => s.id === activeId.value) ?? STAGES[0])
</script>

<template>
  <section id="stages" class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
          Прогрессия
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          От лёгкого флирта до момента на грани
        </h2>
        <p class="mt-4 text-base text-ink-secondary sm:text-lg">
          Старт с простого. Градус растёт по ступеням, строго в вашем темпе.
        </p>
      </div>

      <!-- Interactive Stage Tabs -->
      <div class="reveal-item mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Стадии сближения">
        <button
          v-for="stage in STAGES"
          :key="stage.id"
          type="button"
          role="tab"
          :aria-selected="activeId === stage.id"
          class="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-all sm:px-5 sm:text-sm"
          :class="
            activeId === stage.id
              ? 'border-crimson bg-crimson/20 text-ink-primary'
              : 'border-white/[0.08] bg-surface text-ink-secondary hover:border-white/20 hover:text-ink-primary'
          "
          @click="activeId = stage.id"
        >
          <span class="font-mono text-xs" :style="{ color: activeId === stage.id ? '#FBBF24' : '#8A8A94' }">
            {{ stage.code }}
          </span>
          <span>{{ stage.shortTitle }}</span>
        </button>
      </div>

      <!-- Stage Detail Panel -->
      <div
        class="reveal-item mt-6 grid overflow-hidden rounded-panel border border-white/[0.08] bg-surface lg:grid-cols-12"
      >
        <div class="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span
                class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
                :class="
                  activeStage.isFree
                    ? 'border-amber-kurazh/40 bg-amber-kurazh/15 text-amber-bright'
                    : 'border-white/15 bg-white/[0.04] text-ink-secondary'
                "
              >
                <Unlock v-if="activeStage.isFree" class="h-3 w-3" />
                <Lock v-else class="h-3 w-3" />
                {{ activeStage.isFree ? 'Бесплатно' : 'Полная колода' }}
              </span>
              <span class="font-mono text-xs text-ink-muted">
                {{ activeStage.heatLabel }}
              </span>
            </div>

            <h3 class="mt-5 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
              {{ activeStage.title }}
            </h3>
            <p class="mt-3 text-base leading-relaxed text-ink-secondary">
              {{ activeStage.subtitle }}
            </p>

            <!-- Heat meter -->
            <div class="mt-6">
              <div class="mb-2 flex items-center justify-between font-mono text-[11px]">
                <span class="text-ink-muted">Градус напряжения</span>
                <span class="inline-flex items-center gap-1 text-amber-bright">
                  <Flame class="h-3.5 w-3.5 text-crimson-text" />
                  {{ activeStage.heatPercent }}%
                </span>
              </div>
              <div class="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-amber-kurazh via-crimson-text to-crimson transition-all duration-500"
                  :style="{ width: `${activeStage.heatPercent}%` }"
                ></div>
              </div>
            </div>
          </div>

          <div class="mt-8 rounded-2xl border border-white/[0.08] bg-black/35 p-5">
            <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-bright">
              Пример карты стадии {{ activeStage.code }}
            </p>
            <p class="mt-2 text-sm leading-relaxed text-ink-primary sm:text-[15px]">
              {{ activeStage.examplePrompt }}
            </p>
          </div>
        </div>

        <div class="relative min-h-[240px] lg:col-span-5">
          <img
            :src="stageImg"
            alt="Ночная атмосфера сближения — рука касается края винного бокала"
            class="editorial-media h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent lg:bg-gradient-to-r lg:from-surface lg:via-transparent"
          ></div>
          <div class="absolute bottom-5 left-5 right-5 flex items-center justify-between">
            <span class="font-mono text-[11px] uppercase tracking-widest text-ink-secondary">
              Стадия {{ activeStage.code }} / 05
            </span>
            <span
              class="h-2.5 w-2.5 rounded-full"
              :style="{ backgroundColor: activeStage.accentColor }"
            ></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
