<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { FAQ_ITEMS } from '@/data/landing'

const openId = ref<string | null>(FAQ_ITEMS[0].id)
const measureWrapRef = ref<HTMLElement | null>(null)
const headerRefs = ref<(HTMLElement | null)[]>([])
const answerRefs = ref<(HTMLElement | null)[]>([])
const lockedHeight = ref<number | null>(null)

let resizeObserver: ResizeObserver | null = null
let lastWidth = 0

function setHeaderRef(el: Element | ComponentPublicInstance | null, idx: number) {
  headerRefs.value[idx] = el instanceof HTMLElement ? el : null
}

function setAnswerRef(el: Element | ComponentPublicInstance | null, idx: number) {
  answerRefs.value[idx] = el instanceof HTMLElement ? el : null
}

function recalcLockedHeight() {
  const headersSum = headerRefs.value.reduce((acc, el) => acc + (el?.offsetHeight ?? 62) + 2, 0)
  const gaps = Math.max(0, FAQ_ITEMS.length - 1) * 12
  const maxAnswer = answerRefs.value.reduce((max, el) => Math.max(max, el?.scrollHeight ?? 0), 0)
  lockedHeight.value = headersSum + gaps + maxAnswer + 4
}

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}

onMounted(async () => {
  await nextTick()
  recalcLockedHeight()
  if (measureWrapRef.value) {
    lastWidth = Math.round(measureWrapRef.value.getBoundingClientRect().width)
    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const width = Math.round(entry.contentRect.width)
      if (width !== lastWidth) {
        lastWidth = width
        recalcLockedHeight()
      }
    })
    resizeObserver.observe(measureWrapRef.value)
  }
  document.fonts?.ready.then(() => {
    recalcLockedHeight()
  })
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <section id="faq" class="bg-white py-20 sm:py-28">
    <div ref="measureWrapRef" class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
          Вопросы
        </p>
        <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[38px]">
          Возможно, вы хотели спросить
        </h2>
      </div>

      <div
        class="mt-10 flex flex-col justify-start gap-3"
        :style="lockedHeight ? { height: `${lockedHeight}px` } : { minHeight: '520px' }"
      >
        <div
          v-for="(item, idx) in FAQ_ITEMS"
          :key="item.id"
          class="overflow-hidden rounded-[22px] border transition-colors"
          :class="
            openId === item.id
              ? 'border-berry/35 bg-blush'
              : 'border-blush-border bg-white hover:border-berry/25'
          "
        >
          <button
            :ref="(el) => setHeaderRef(el, idx)"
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

          <div
            class="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
            :class="openId === item.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
          >
            <div :ref="(el) => setAnswerRef(el, idx)" class="overflow-hidden">
              <p class="px-6 pb-5 text-sm leading-relaxed text-plum-secondary">
                {{ item.answer }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
