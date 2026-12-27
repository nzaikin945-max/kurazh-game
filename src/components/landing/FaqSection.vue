<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { FAQ_ITEMS } from '@/data/landing'

const openId = ref<string | null>(FAQ_ITEMS[0].id)

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <section id="faq" class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item text-center">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
          Вопросы
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Ответы до запуска
        </h2>
      </div>

      <div class="reveal-item mt-10 space-y-3">
        <div
          v-for="item in FAQ_ITEMS"
          :key="item.id"
          class="overflow-hidden rounded-2xl border transition-colors"
          :class="
            openId === item.id
              ? 'border-crimson/40 bg-surface'
              : 'border-white/[0.08] bg-surface/65 hover:border-white/15'
          "
        >
          <button
            type="button"
            class="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink-primary sm:px-6 sm:text-base"
            :aria-expanded="openId === item.id"
            @click="toggle(item.id)"
          >
            <span>{{ item.question }}</span>
            <ChevronDown
              class="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300"
              :class="{ 'rotate-180 text-crimson-text': openId === item.id }"
            />
          </button>

          <div v-if="openId === item.id" class="border-t border-white/[0.06] px-5 pb-5 pt-3 sm:px-6">
            <p class="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
