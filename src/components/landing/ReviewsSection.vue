<script setup lang="ts">
import { TELEGRAM_REVIEWS } from '@/data/landing'
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
          Обратная связь
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          «В какой-то момент мы просто перестали листать»
        </h2>
        <p class="mt-4 text-base text-ink-secondary">
          Короткие сообщения в стиле тёмного Telegram после первых партий.
        </p>
      </div>

      <div class="reveal-item mt-10 grid gap-5 md:grid-cols-2">
        <article
          v-for="review in TELEGRAM_REVIEWS"
          :key="review.id"
          class="flex flex-col justify-between rounded-[22px] rounded-tl-[6px] border border-white/[0.09] bg-[#161920] p-6"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span
                  class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-crimson/20 font-display text-xs font-bold text-ink-primary"
                >
                  {{ review.author.slice(0, 1) }}
                </span>
                <div>
                  <p class="text-sm font-semibold text-crimson-text">
                    {{ review.author }}
                  </p>
                  <p class="font-mono text-[10px] text-ink-muted">
                    Telegram · проверенная партия*
                  </p>
                </div>
              </div>
              <span class="font-mono text-[11px] text-ink-muted">{{ review.time }}</span>
            </div>

            <p class="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {{ review.lead }}<strong class="font-semibold text-ink-primary">{{ review.highlight }}</strong>{{ review.tail }}
            </p>
          </div>

          <!-- Logic 22: Telegram reactions 😈 and 🔥 -->
          <div class="mt-5 flex items-center gap-2">
            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-amber-kurazh/30 bg-amber-kurazh/10 px-3 py-1 font-mono text-xs font-medium text-amber-bright"
            >
              <span aria-hidden="true">🔥</span>
              <span>{{ review.fireCount }}</span>
            </span>
            <span
              class="inline-flex items-center gap-1.5 rounded-full border border-crimson/35 bg-crimson/15 px-3 py-1 font-mono text-xs font-medium text-ink-primary"
            >
              <span aria-hidden="true">😈</span>
              <span>{{ review.devilCount }}</span>
            </span>
          </div>
        </article>
      </div>

      <p class="reveal-item mt-4 font-mono text-[11px] text-ink-muted">
        *Примеры формулировок для прототипа — будут заменены на живые сообщения игроков после запуска.
      </p>
    </div>
  </section>
</template>
