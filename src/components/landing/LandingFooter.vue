<script setup lang="ts">
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { ArrowRight, X } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME, BRAND } from '@/config/brand'
import { LEGAL_DOCS } from '@/data/landing'
import type { LegalDocContent } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const qrDataUrl = ref('')
const activeDoc = ref<LegalDocContent | null>(null)

onMounted(async () => {
  try {
    qrDataUrl.value = await QRCode.toDataURL(BRAND.botUrl, {
      width: 288,
      margin: 2,
      color: {
        dark: '#0F141A',
        light: '#F3F6FA',
      },
      errorCorrectionLevel: 'M',
    })
  } catch {
    qrDataUrl.value = ''
  }
})

function openDoc(key: 'rules' | 'privacy') {
  activeDoc.value = LEGAL_DOCS[key]
}
</script>

<template>
  <footer class="border-t border-white/[0.06] bg-sims-surface pb-12 pt-16 sm:pt-20">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-8 rounded-[28px] border border-white/[0.09] bg-sims-bg p-7 sm:flex-row sm:p-10 lg:p-12">
        <div class="min-w-0 max-w-lg flex-1 text-center sm:text-left">
          <div class="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sims-emerald">
            <PlumbobDiamond :stage="1" size="sm" />
            <span>Готово к запуску</span>
          </div>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-sims-ink sm:text-[38px]">
            Положите телефон на стол — вечер начнётся сам
          </h2>
          <p class="mt-3 text-sm text-sims-muted sm:text-base">
            Открывается в Telegram за один тап или прямо в браузере без установки.
          </p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              :href="BRAND.botUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-sims-primary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 text-sm"
            >
              <span>Запустить игру</span>
              <ArrowRight class="h-4 w-4" />
            </a>
            <a
              :href="appUrl"
              class="btn-sims-secondary inline-flex min-h-[52px] items-center justify-center rounded-full px-6 text-sm"
            >
              Браузерное демо
            </a>
          </div>
        </div>

        <div v-if="qrDataUrl" class="flex shrink-0 flex-col items-center gap-2">
          <div class="flex aspect-square shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#F3F6FA] p-2.5">
            <img
              :src="qrDataUrl"
              :alt="`QR-код бота @${BRAND.botUsername}`"
              width="144"
              height="144"
              class="block h-[144px] w-[144px] max-w-none shrink-0 aspect-square rounded-lg object-contain"
            />
          </div>
          <span class="font-mono text-[11px] font-medium text-sims-muted">
            @{{ BRAND.botUsername }}
          </span>
        </div>
      </div>

      <div class="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-sims-muted sm:flex-row sm:items-center">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span class="font-extrabold text-sims-ink">
            {{ APP_NAME }} · {{ BRAND.age }}
          </span>
          <button type="button" class="hover:text-sims-emerald" @click="openDoc('rules')">
            Правила и границы
          </button>
          <button type="button" class="hover:text-sims-emerald" @click="openDoc('privacy')">
            Конфиденциальность
          </button>
        </div>
        <span class="font-mono text-[11px] text-sims-dim">
          Демо: /app/ · Telegram: @{{ BRAND.botUsername }}
        </span>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="activeDoc"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        @click.self="activeDoc = null"
      >
        <div class="w-full max-w-md rounded-2xl border border-white/[0.12] bg-sims-surface p-6 shadow-sims">
          <div class="flex items-start justify-between gap-4">
            <h3 class="text-lg font-extrabold text-sims-ink">{{ activeDoc.title }}</h3>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sims-muted hover:text-sims-ink"
              aria-label="Закрыть"
              @click="activeDoc = null"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-sims-muted">
            <li v-for="(line, i) in activeDoc.paragraphs" :key="i" class="flex items-start gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sims-emerald"></span>
              <span>{{ line }}</span>
            </li>
          </ul>
          <button
            type="button"
            class="btn-sims-primary mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-sm"
            @click="activeDoc = null"
          >
            Понятно
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>
