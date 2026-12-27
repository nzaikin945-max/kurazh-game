<script setup lang="ts">
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { ArrowRight, X } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { LEGAL_DOCS } from '@/data/landing'
import type { LegalDocContent } from '@/types/game'

const qrDataUrl = ref('')
const activeDoc = ref<LegalDocContent | null>(null)

onMounted(async () => {
  try {
    qrDataUrl.value = await QRCode.toDataURL(BRAND.botUrl, {
      width: 288,
      margin: 2,
      color: {
        dark: '#1B1018',
        light: '#FFFFFF',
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
  <footer class="bg-gradient-to-b from-[#FFE6F0] to-[#FDD6E5] pb-12 pt-20 sm:pt-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Juicy Finale CTA Card -->
      <div class="flex flex-col items-center justify-between gap-8 rounded-[32px] bg-white p-7 shadow-berry sm:flex-row sm:p-10 lg:gap-10 lg:p-12">
        <div class="min-w-0 max-w-lg flex-1 text-center sm:text-left">
          <p class="font-mono text-xs font-medium uppercase tracking-[0.14em] text-berry">
            Можно начать прямо сейчас
          </p>
          <h2 class="mt-3 text-3xl font-extrabold leading-tight text-plum-ink sm:text-[40px]">
            Одной партии <span class="font-serif-italic font-semibold text-berry">мало</span>
          </h2>
          <p class="mt-3 text-base text-plum-secondary">
            Откройте первую главу заранее, чтобы в нужный момент просто положить телефон на стол.
          </p>
          <a
            :href="BRAND.botUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-berry mt-7 inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
          >
            <span>Начать вечер в Telegram</span>
            <ArrowRight class="h-4 w-4" />
          </a>
        </div>

        <div v-if="qrDataUrl" class="flex shrink-0 flex-col items-center gap-2">
          <div class="flex aspect-square shrink-0 items-center justify-center rounded-3xl border border-blush-border bg-white p-3 shadow-sm">
            <img
              :src="qrDataUrl"
              :alt="`QR-код бота @${BRAND.botUsername}`"
              width="144"
              height="144"
              class="block h-[144px] w-[144px] max-w-none shrink-0 aspect-square rounded-xl object-contain"
            />
          </div>
          <span class="text-[11px] font-semibold text-plum-secondary">
            Открой @{{ BRAND.botUsername }} с телефона
          </span>
        </div>
      </div>

      <!-- Clean bottom bar -->
      <div class="mt-10 flex flex-col items-start justify-between gap-4 border-t border-berry/15 pt-7 text-xs text-plum-ink/75 sm:flex-row sm:items-center">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span class="font-serif-italic text-base font-semibold text-plum-ink">
            {{ BRAND.name }} · {{ BRAND.age }}
          </span>
          <button type="button" class="hover:text-berry" @click="openDoc('rules')">
            Правила и границы
          </button>
          <button type="button" class="hover:text-berry" @click="openDoc('privacy')">
            Конфиденциальность
          </button>
        </div>

        <span class="text-[11px] text-plum-secondary">
          {{ BRAND.channelNote }}
        </span>
      </div>
    </div>

    <!-- Legal Modal -->
    <Teleport to="body">
      <div
        v-if="activeDoc"
        class="fixed inset-0 z-50 flex items-center justify-center bg-plum-night/55 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        @click.self="activeDoc = null"
      >
        <div class="w-full max-w-md rounded-[28px] border border-blush-border bg-white p-7 shadow-berry">
          <div class="flex items-start justify-between gap-4">
            <h3 class="text-lg font-extrabold text-plum-ink">{{ activeDoc.title }}</h3>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blush-border text-plum-secondary hover:text-plum-ink"
              aria-label="Закрыть"
              @click="activeDoc = null"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <ul class="mt-5 space-y-2.5 text-sm leading-relaxed text-plum-secondary">
            <li v-for="(line, i) in activeDoc.paragraphs" :key="i" class="flex items-start gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-berry"></span>
              <span>{{ line }}</span>
            </li>
          </ul>
          <button
            type="button"
            class="btn-berry mt-7 inline-flex min-h-[46px] w-full items-center justify-center rounded-full text-sm font-bold"
            @click="activeDoc = null"
          >
            Понятно
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>
