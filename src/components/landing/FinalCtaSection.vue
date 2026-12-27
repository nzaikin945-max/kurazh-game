<script setup lang="ts">
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { ExternalLink, Send } from 'lucide-vue-next'
import { PUBLIC_APP_URL } from '@/data/landing'

const appUrl = `${import.meta.env.BASE_URL}app/`
const qrDataUrl = ref<string>('')

onMounted(async () => {
  try {
    qrDataUrl.value = await QRCode.toDataURL(PUBLIC_APP_URL, {
      width: 220,
      margin: 2,
      color: {
        dark: '#09090B',
        light: '#FAFAFA',
      },
      errorCorrectionLevel: 'M',
    })
  } catch {
    qrDataUrl.value = ''
  }
})
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="reveal-item relative overflow-hidden rounded-[28px] border border-crimson/35 bg-gradient-to-br from-[#230913] via-surface to-[#16100a] p-8 sm:p-12 lg:p-14"
      >
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
              Следующий ход
            </p>
            <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl lg:text-[42px]">
              Хватит свиданий по анкете
            </h2>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Открой первую стадию сейчас. На следующем вечере не придётся искать тему в меню.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                :href="appUrl"
                class="btn-crimson inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold sm:text-[15px]"
              >
                <Send class="h-4 w-4" />
                <span>Запустить в Telegram</span>
              </a>

              <a
                :href="appUrl"
                class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-ink-primary transition-colors hover:border-white/30"
              >
                <span>Открыть в браузере</span>
                <ExternalLink class="h-4 w-4" />
              </a>
            </div>

            <p class="mt-3 font-mono text-xs text-ink-muted">
              1-я стадия бесплатно · запуск за 3 сек · любую карту можно пропустить
            </p>
          </div>

          <!-- QR Code (Logic 25) -->
          <div class="flex flex-col items-center lg:col-span-5 lg:items-end">
            <div class="rounded-3xl border border-white/15 bg-[#FAFAFA] p-4 shadow-floating">
              <img
                v-if="qrDataUrl"
                :src="qrDataUrl"
                alt="QR-код для запуска Telegram Mini App КУРАЖ"
                class="h-[180px] w-[180px] rounded-xl sm:h-[200px] sm:w-[200px]"
              />
              <div
                v-else
                class="flex h-[180px] w-[180px] items-center justify-center rounded-xl bg-obsidian/10 font-mono text-xs text-obsidian"
              >
                QR загружается
              </div>
            </div>
            <p class="mt-3 text-center font-mono text-xs text-ink-secondary lg:text-right">
              Наведи камеру. Игра откроется сразу на телефоне
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
