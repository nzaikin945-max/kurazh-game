<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import QRCode from 'qrcode'
import { ArrowRight, X } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME, BRAND } from '@/config/brand'
import { LEGAL_DOCS } from '@/data/landing'
import type { LegalDocContent } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const qrDataUrl = ref('')
const activeDoc = ref<LegalDocContent | null>(null)

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activeDoc.value) activeDoc.value = null
}

onMounted(async () => {
  window.addEventListener('keydown', onKeyDown)
  try {
    qrDataUrl.value = await QRCode.toDataURL(BRAND.botUrl, {
      width: 288,
      margin: 2,
      color: {
        dark: '#0F1F17',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
  } catch {
    qrDataUrl.value = ''
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})

function openDoc(key: 'rules' | 'privacy') {
  activeDoc.value = LEGAL_DOCS[key]
}
</script>

<template>
  <footer class="border-t border-sims-line bg-sims-canvas pb-12 pt-16 sm:pt-20">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-8 rounded-[20px] border border-sims-line bg-sims-white p-7 sm:flex-row sm:p-10 lg:p-12">
        <div class="min-w-0 max-w-lg flex-1 text-center sm:text-left">
          <div class="inline-flex items-center gap-2 text-sm font-semibold text-sims-green-ink">
            <PlumbobDiamond :stage="1" size="sm" />
            <span>{{ APP_NAME }}</span>
          </div>
          <h2 class="mt-3 text-2xl font-semibold leading-tight tracking-tight text-sims-ink sm:text-[34px]">
            Положите телефон на стол — первые 7 карт открыты сразу
          </h2>
          <p class="mt-3 text-sm font-normal text-sims-muted sm:text-base">
            Запуск в Telegram за один тап или в браузере без регистрации.
          </p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="BRAND.botUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-sims-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-7 text-sm"
            >
              <span>Открыть в Telegram</span>
              <ArrowRight class="h-4 w-4" />
            </a>
            <a
              :href="appUrl"
              class="btn-sims-secondary inline-flex min-h-[48px] items-center justify-center rounded-[10px] px-6 text-sm"
            >
              Открыть в браузере
            </a>
          </div>
        </div>

        <div v-if="qrDataUrl" class="flex shrink-0 flex-col items-center gap-2">
          <div class="flex aspect-square shrink-0 items-center justify-center rounded-[14px] border border-sims-line bg-sims-white p-2.5">
            <img
              :src="qrDataUrl"
              :alt="`QR-код бота @${BRAND.botUsername}`"
              width="144"
              height="144"
              class="block h-[144px] w-[144px] max-w-none shrink-0 aspect-square rounded-[8px] object-contain"
            />
          </div>
          <span class="font-mono text-xs text-sims-muted">
            @{{ BRAND.botUsername }}
          </span>
        </div>
      </div>

      <div class="mt-8 flex flex-col items-start justify-between gap-2 border-t border-sims-line pt-5 text-xs text-sims-muted sm:flex-row sm:items-center">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span class="font-semibold text-sims-ink">
            {{ APP_NAME }}
          </span>
          <button
            type="button"
            class="inline-flex min-h-[44px] cursor-pointer items-center transition-colors duration-150 hover:text-sims-green-ink"
            @click="openDoc('rules')"
          >
            Правила и границы
          </button>
          <button
            type="button"
            class="inline-flex min-h-[44px] cursor-pointer items-center transition-colors duration-150 hover:text-sims-green-ink"
            @click="openDoc('privacy')"
          >
            Конфиденциальность
          </button>
        </div>
        <span class="font-mono text-xs text-sims-dim">
          @{{ BRAND.botUsername }}
        </span>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="activeDoc"
        class="fixed inset-0 z-50 flex items-center justify-center bg-sims-ink/40 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        @click.self="activeDoc = null"
      >
        <div class="w-full max-w-md rounded-[16px] border border-sims-line bg-sims-white p-6">
          <div class="flex items-start justify-between gap-4">
            <h3 class="text-lg font-semibold text-sims-ink">{{ activeDoc.title }}</h3>
            <button
              type="button"
              class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-sims-line text-sims-muted transition-[color,border-color] duration-150 hover:border-sims-line-strong hover:text-sims-ink"
              aria-label="Закрыть"
              @click="activeDoc = null"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <ul class="mt-4 space-y-2.5 text-sm font-normal leading-relaxed text-sims-muted">
            <li v-for="(line, i) in activeDoc.paragraphs" :key="i" class="flex items-start gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sims-green"></span>
              <span>{{ line }}</span>
            </li>
          </ul>
          <button
            type="button"
            class="btn-sims-primary mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] text-sm"
            @click="activeDoc = null"
          >
            Понятно
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>
