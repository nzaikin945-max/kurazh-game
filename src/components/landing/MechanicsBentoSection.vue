<script setup lang="ts">
import { EyeOff, Flame, Footprints, SlidersHorizontal, Timer } from 'lucide-vue-next'
import SilenceTimerRing from '@/components/shared/SilenceTimerRing.vue'
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
          Механики
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Пять рычагов на один вечер
        </h2>
        <p class="mt-4 text-base text-ink-secondary">
          Встроенная динамика под живой ритм стола. Попробуй таймер прямо здесь.
        </p>
      </div>

      <!-- 4-column asymmetric Bento grid (2x2 hero cell top-left) -->
      <div class="reveal-item mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <!-- Hero cell 2x2: Silence Timer -->
        <div
          class="spotlight-card flex flex-col justify-between gap-6 rounded-panel p-6 sm:p-8 md:col-span-2 lg:col-span-2 lg:row-span-2"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-crimson/35 bg-crimson/15 px-3 py-1 font-mono text-[11px] font-medium text-crimson-text"
              >
                <Timer class="h-3.5 w-3.5" />
                Главный инструмент
              </span>
              <span class="font-mono text-xs text-ink-muted">01 / Пауза</span>
            </div>
            <h3 class="mt-4 font-display text-xl font-bold text-ink-primary sm:text-2xl">
              Таймер тишины
            </h3>
            <p class="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Отсчитывает 30, 45 или 60 секунд паузы с мягкой вибрацией. Глаза остаются в контакте,
              смотреть в экран не нужно.
            </p>
          </div>

          <div class="flex items-center justify-center rounded-2xl border border-white/[0.06] bg-black/35 py-6">
            <SilenceTimerRing :initial-seconds="30" compact />
          </div>
        </div>

        <!-- Cell 2 (2x1): Hidden Missions -->
        <div class="spotlight-card flex flex-col justify-between gap-5 rounded-panel p-6 md:col-span-2 lg:col-span-2">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-kurazh/30 bg-amber-kurazh/10 text-amber-bright">
                <EyeOff class="h-5 w-5" />
              </span>
              <span class="font-mono text-xs text-ink-muted">02 / Секрет</span>
            </div>
            <h3 class="mt-4 font-display text-lg font-bold text-ink-primary">
              Скрытые миссии
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              Личное задание, которое видит только один игрок. Второй почувствует эффект, но не
              узнает правила.
            </p>
          </div>
          <div class="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3 font-mono text-xs text-ink-secondary">
            <span>Только для тебя</span>
            <span class="text-amber-bright">удержать 3 сек</span>
          </div>
        </div>

        <!-- Cell 3 (1x1): Provocations -->
        <div class="spotlight-card flex flex-col justify-between gap-4 rounded-panel p-6">
          <div>
            <span class="flex h-10 w-10 items-center justify-center rounded-xl border border-crimson/30 bg-crimson/10 text-crimson-text">
              <Flame class="h-5 w-5" />
            </span>
            <h3 class="mt-4 font-display text-base font-bold text-ink-primary">
              Провокации
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              Короткие ставки на реакцию, взгляд и выбор. Азарт без давления.
            </p>
          </div>
          <span class="inline-flex w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-ink-muted">
            Ставка без штрафов
          </span>
        </div>

        <!-- Cell 4 (1x1): Microsteps -->
        <div class="spotlight-card flex flex-col justify-between gap-4 rounded-panel p-6">
          <div>
            <span class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-ink-primary">
              <Footprints class="h-5 w-5" />
            </span>
            <h3 class="mt-4 font-display text-base font-bold text-ink-primary">
              Микрошаги
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
              Дистанция меняется по сантиметру. Без резких скачков и зажима.
            </p>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-crimson"></span>
            <span class="h-2 w-2 rounded-full bg-crimson"></span>
            <span class="h-2 w-2 rounded-full bg-amber-kurazh"></span>
            <span class="h-2 w-2 rounded-full bg-white/15"></span>
            <span class="h-2 w-2 rounded-full bg-white/15"></span>
          </div>
        </div>

        <!-- Cell 5 (full row bottom on desktop for symmetry, 4 cols) -->
        <div
          class="spotlight-card flex flex-col justify-between gap-4 rounded-panel p-6 sm:flex-row sm:items-center md:col-span-2 lg:col-span-4 lg:px-8"
        >
          <div class="flex items-start gap-4">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-amber-bright">
              <SlidersHorizontal class="h-5 w-5" />
            </span>
            <div>
              <h3 class="font-display text-lg font-bold text-ink-primary">
                Смена градуса в любой момент
              </h3>
              <p class="mt-1 text-sm text-ink-secondary">
                Стало слишком ровно или резко. Один тап переводит колоду на шаг выше или ниже.
              </p>
            </div>
          </div>
          <div class="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 font-mono text-xs">
            <span class="text-ink-muted">−1 шаг</span>
            <span class="text-amber-bright">Градус 3/5</span>
            <span class="text-crimson-text">+1 шаг</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
