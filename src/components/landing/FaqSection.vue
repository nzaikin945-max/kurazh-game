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
  <section id="faq" class="bg-white py-20 sm:py-28">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
          Вопросы
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[38px]">
          Возможно, вы хотели спросить
        </h2>
      </div>

      <div class="mt-10 space-y-3">
        <div
          v-for="item in FAQ_ITEMS"
          :key="item.id"
          class="overflow-hidden rounded-[22px] border transition-colors"
          :class="
            openId === item.id
              ? 'border-berry/35 bg-blush'
              : 'border-blush-border bg-white hover:border-berry/25'
          "
        >
          <button
            type="button"
            class="flex min-h-[62px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-plum-ink sm:text-[15px]"
            :aria-expanded="openId === item.id"
            @click="toggle(item.id)"
          >
            <span>{{ item.question }}</span>
            <ChevronDown
              class="h-4 w-4 shrink-0 text-berry transition-transform duration-200"
              :class="{ 'rotate-180': openId === item.id }"
            />
          </button>

          <div v-if="openId === item.id" class="px-6 pb-5">
            <p class="text-sm leading-relaxed text-plum-secondary">
              {{ item.answer }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
