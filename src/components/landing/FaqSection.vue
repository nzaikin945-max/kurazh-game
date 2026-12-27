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
  <section id="faq" class="border-t border-white/[0.08] py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
            Вопросы
          </p>
          <h2 class="mt-3 text-2xl font-semibold leading-tight text-ink-primary sm:text-[32px]">
            Коротко о главном
          </h2>
        </div>

        <div class="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
          <div v-for="item in FAQ_ITEMS" :key="item.id">
            <button
              type="button"
              class="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-ink-primary sm:text-[15px]"
              :aria-expanded="openId === item.id"
              @click="toggle(item.id)"
            >
              <span>{{ item.question }}</span>
              <ChevronDown
                class="h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200"
                :class="{ 'rotate-180 text-ink-primary': openId === item.id }"
              />
            </button>

            <div v-if="openId === item.id" class="pb-5 pr-8">
              <p class="text-sm leading-relaxed text-ink-secondary">
                {{ item.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
