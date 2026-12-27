<script setup lang="ts">
import { ref } from 'vue'
import { Check, Flame, RotateCcw, Share2 } from 'lucide-vue-next'

interface Props {
  completedCards: number
  skippedCards: number
  completedMissions: number
  timerSessions: number
  kurazhScore: number
  kurazhRank: string
}

defineProps<Props>()

const emit = defineEmits<{
  replay: []
  share: []
}>()

const shareCopied = ref(false)

function handleShare() {
  emit('share')
  shareCopied.value = true
  window.setTimeout(() => {
    shareCopied.value = false
  }, 2400)
}
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-6 px-4 pb-6 pt-6">
    <div class="text-center">
      <div
        class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-crimson/40 bg-crimson/15"
      >
        <Flame class="h-8 w-8 text-amber-kurazh" />
      </div>

      <p class="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-bright">
        Итог вечера
      </p>
      <h1 class="mt-2 font-display text-2xl font-extrabold text-ink-primary">
        {{ kurazhRank }}
      </h1>
      <p class="mt-2 text-sm text-ink-secondary">
        Дальше игра не нужна. Оставьте вечер только вам двоим.
      </p>

      <!-- Score hero -->
      <div class="mt-6 rounded-panel border border-crimson/35 bg-gradient-to-br from-[#230b14] via-surface to-surface p-6">
        <p class="font-mono text-xs uppercase tracking-wider text-ink-muted">
          Уровень куража
        </p>
        <p class="mt-1 font-display text-4xl font-extrabold text-amber-bright">
          {{ kurazhScore }}
        </p>
        <p class="mt-1 font-mono text-[11px] text-ink-secondary">
          очков напряжения за сессию
        </p>
      </div>

      <!-- Session stats grid -->
      <div class="mt-4 grid grid-cols-2 gap-3 text-left">
        <div class="rounded-2xl border border-white/[0.08] bg-surface p-4">
          <p class="font-mono text-2xl font-bold text-ink-primary">{{ completedCards }}</p>
          <p class="mt-1 text-xs text-ink-secondary">Пройдено карт</p>
        </div>
        <div class="rounded-2xl border border-white/[0.08] bg-surface p-4">
          <p class="font-mono text-2xl font-bold text-amber-bright">{{ completedMissions }}</p>
          <p class="mt-1 text-xs text-ink-secondary">Скрытых миссий</p>
        </div>
        <div class="rounded-2xl border border-white/[0.08] bg-surface p-4">
          <p class="font-mono text-2xl font-bold text-crimson-text">{{ timerSessions }}</p>
          <p class="mt-1 text-xs text-ink-secondary">Пауз тишины</p>
        </div>
        <div class="rounded-2xl border border-white/[0.08] bg-surface p-4">
          <p class="font-mono text-2xl font-bold text-ink-secondary">{{ skippedCards }}</p>
          <p class="mt-1 text-xs text-ink-secondary">Пропущено без штрафа</p>
        </div>
      </div>
    </div>

    <div class="space-y-3">
      <button
        type="button"
        class="btn-crimson flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full text-sm font-semibold"
        @click="emit('replay')"
      >
        <RotateCcw class="h-4 w-4" />
        <span>Сыграть ещё</span>
      </button>

      <button
        type="button"
        class="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] text-sm font-semibold text-ink-primary transition-colors hover:border-white/30"
        @click="handleShare"
      >
        <Check v-if="shareCopied" class="h-4 w-4 text-amber-bright" />
        <Share2 v-else class="h-4 w-4" />
        <span>{{ shareCopied ? 'Ссылка скопирована' : 'Поделиться' }}</span>
      </button>
    </div>
  </section>
</template>
