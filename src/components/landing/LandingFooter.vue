<script setup lang="ts">
import { ref } from 'vue'
import { X } from 'lucide-vue-next'
import { LEGAL_DOCS } from '@/data/landing'
import type { LegalDocContent } from '@/types/game'

const activeDoc = ref<LegalDocContent | null>(null)
const appUrl = `${import.meta.env.BASE_URL}app/`

function openDoc(key: 'rules' | 'consent' | 'privacy') {
  activeDoc.value = LEGAL_DOCS[key]
}
</script>

<template>
  <footer class="relative z-10 border-t border-white/[0.08] bg-obsidian pb-24 pt-12 md:pb-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-12">
        <div class="md:col-span-5">
          <div class="flex items-center gap-2.5">
            <span class="font-display text-lg font-bold tracking-[0.06em] text-ink-primary">
              КУРАЖ
            </span>
            <span
              class="rounded-full border border-crimson/40 bg-crimson/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-crimson-text"
            >
              18+
            </span>
          </div>
          <p class="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
            Игра про внимание, паузу и честный флирт. Не заменяет согласие двух взрослых людей.
          </p>
        </div>

        <div class="md:col-span-2">
          <p class="font-mono text-xs uppercase tracking-wider text-ink-secondary">
            Продукт
          </p>
          <ul class="mt-3 space-y-2.5 text-sm text-ink-muted">
            <li><a href="#anti-interview" class="hover:text-ink-primary">Суть</a></li>
            <li><a href="#stages" class="hover:text-ink-primary">Стадии</a></li>
            <li><a href="#demo" class="hover:text-ink-primary">Демо</a></li>
            <li><a href="#pricing" class="hover:text-ink-primary">Доступ</a></li>
          </ul>
        </div>

        <div class="md:col-span-2">
          <p class="font-mono text-xs uppercase tracking-wider text-ink-secondary">
            Запуск
          </p>
          <ul class="mt-3 space-y-2.5 text-sm text-ink-muted">
            <li><a :href="appUrl" class="hover:text-ink-primary">Mini App (/app)</a></li>
            <li><a href="#faq" class="hover:text-ink-primary">FAQ</a></li>
          </ul>
        </div>

        <div class="md:col-span-3">
          <p class="font-mono text-xs uppercase tracking-wider text-ink-secondary">
            Документы
          </p>
          <ul class="mt-3 space-y-2.5 text-sm text-ink-muted">
            <li>
              <button type="button" class="hover:text-ink-primary" @click="openDoc('rules')">
                Правила игры
              </button>
            </li>
            <li>
              <button type="button" class="hover:text-ink-primary" @click="openDoc('consent')">
                Согласие и границы
              </button>
            </li>
            <li>
              <button type="button" class="hover:text-ink-primary" @click="openDoc('privacy')">
                Конфиденциальность
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
        <span>© 2026 КУРАЖ · 18+ · Только для совершеннолетних</span>
        <span class="font-mono text-[11px]">Web + Telegram Mini App</span>
      </div>
    </div>

    <!-- Accessible Legal Modal -->
    <Teleport to="body">
      <div
        v-if="activeDoc"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`legal-title-${activeDoc.id}`"
        @click.self="activeDoc = null"
      >
        <div class="w-full max-w-lg rounded-panel border border-white/15 bg-surface p-6 shadow-floating sm:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="font-mono text-[11px] uppercase tracking-wider text-amber-bright">
                {{ activeDoc.badge }}
              </span>
              <h3 :id="`legal-title-${activeDoc.id}`" class="mt-1.5 font-display text-xl font-bold text-ink-primary">
                {{ activeDoc.title }}
              </h3>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink-secondary hover:text-ink-primary"
              aria-label="Закрыть окно"
              @click="activeDoc = null"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <ul class="mt-6 space-y-3 text-sm leading-relaxed text-ink-secondary">
            <li v-for="(line, idx) in activeDoc.paragraphs" :key="idx" class="flex items-start gap-2.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson"></span>
              <span>{{ line }}</span>
            </li>
          </ul>

          <button
            type="button"
            class="btn-crimson mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-sm font-semibold"
            @click="activeDoc = null"
          >
            Понятно
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>
