<script setup lang="ts">
import { STAGES } from '@/data/stages'
</script>

<template>
  <section id="stages" class="border-t border-white/[0.08] py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="max-w-xl">
        <p class="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
          Как проходит вечер
        </p>
        <h2 class="mt-3 text-2xl font-semibold leading-tight text-ink-primary sm:text-[36px]">
          Пять стадий от разговора к близости
        </h2>
      </div>

      <ol class="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        <li
          v-for="stage in STAGES"
          :key="stage.id"
          class="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
        >
          <div class="flex items-baseline gap-4 sm:col-span-4">
            <span class="font-mono text-xs text-ink-secondary">
              {{ stage.code }}
            </span>
            <h3 class="text-lg font-semibold text-ink-primary">
              {{ stage.title }}
            </h3>
            <span
              v-if="stage.isFree"
              class="font-mono text-[11px] text-wine-muted"
            >
              Бесплатно
            </span>
          </div>

          <p class="text-sm leading-relaxed text-ink-secondary sm:col-span-8 sm:text-[15px]">
            {{ stage.subtitle }}
          </p>
        </li>
      </ol>

      <p class="mt-6 text-xs text-ink-secondary">
        Идти до пятой стадии не обязательно. Любую карту можно пропустить одним нажатием.
      </p>
    </div>
  </section>
</template>
