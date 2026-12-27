<script setup lang="ts">
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { X } from 'lucide-vue-next'
import { BRAND } from '@/config/brand'
import { LEGAL_DOCS } from '@/data/landing'
import type { LegalDocContent } from '@/types/game'

const appUrl = `${import.meta.env.BASE_URL}app/`
const qrDataUrl = ref('')
const activeDoc = ref<LegalDocContent | null>(null)

onMounted(async () => {
  try {
    qrDataUrl.value = await QRCode.toDataURL(BRAND.appUrl, {
      width: 180,
      margin: 2,
      color: {
        dark: '#0C0C0E',
        light: '#F5F5F7',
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
  <footer class="border-t border-white/[0.08] pb-14 pt-20 sm:pt-24">
    <div class="mx-auto max-w-5xl px-5 sm:px-8">
      <!-- Calm final CTA + QR row -->
      <div class="flex flex-col items-start justify-between gap-10 pb-20 sm:flex-row sm:items-center">
        <div class="max-w-md">
          <h2 class="text-2xl font-semibold leading-tight text-ink-primary sm:text-[34px]">
            Откройте первую стадию до начала вечера
          </h2>
          <p class="mt-3 text-sm text-ink-secondary">
            Работает в Telegram и в браузере. Без регистрации.
          </p>
          <a
            :href="appUrl"
            class="btn-wine mt-7 inline-flex min-h-[50px] items-center justify-center rounded-full px-7 text-sm font-semibold"
          >
            Открыть игру в Telegram
          </a>
        </div>

        <div v-if="qrDataUrl" class="hidden flex-col items-center gap-2.5 sm:flex">
          <div class="rounded-2xl bg-[#F5F5F7] p-2.5">
            <img
              :src="qrDataUrl"
              :alt="`QR-код для запуска игры ${BRAND.name}`"
              class="h-[136px] w-[136px] rounded-lg"
            />
          </div>
          <span class="text-[11px] text-ink-secondary">
            Открыть на телефоне
          </span>
        </div>
      </div>

      <!-- Minimal bottom line -->
      <div class="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-ink-secondary sm:flex-row sm:items-center">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span class="font-medium text-ink-primary">{{ BRAND.name }} · {{ BRAND.age }}</span>
          <button type="button" class="transition-colors hover:text-ink-primary" @click="openDoc('rules')">
            Правила и границы
          </button>
          <button type="button" class="transition-colors hover:text-ink-primary" @click="openDoc('privacy')">
            Конфиденциальность
          </button>
        </div>

        <span class="text-[11px] text-ink-subtle">
          {{ BRAND.authorCredit }}
        </span>
      </div>
    </div>

    <!-- Legal Modal -->
    <Teleport to="body">
      <div
        v-if="activeDoc"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`legal-${activeDoc.id}`"
        @click.self="activeDoc = null"
      >
        <div class="w-full max-w-md rounded-panel border border-white/10 bg-surface p-7">
          <div class="flex items-start justify-between gap-4">
            <h3 :id="`legal-${activeDoc.id}`" class="text-lg font-semibold text-ink-primary">
              {{ activeDoc.title }}
            </h3>
            <button
              type="button"
              class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-secondary hover:text-ink-primary"
              aria-label="Закрыть"
              @click="activeDoc = null"
            >
              <X class="h-4 w-4" />
            </button>
          </div>
          <ul class="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary">
            <li v-for="(line, idx) in activeDoc.paragraphs" :key="idx">
              {{ line }}
            </li>
          </ul>
          <button
            type="button"
            class="btn-wine mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-sm font-semibold"
            @click="activeDoc = null"
          >
            Закрыть
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>
