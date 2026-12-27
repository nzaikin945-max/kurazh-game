<script setup lang="ts">
const emit = defineEmits<{
  replay: []
  chooseStage: []
}>()
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-10 px-6 pb-8 pt-16">
    <div class="my-auto text-center">
      <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
        Колода пройдена
      </p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight text-ink-primary">
        Дальше телефон уже не нужен
      </h1>
      <p class="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-secondary">
        Можно отложить экран или вернуться к любой стадии.
      </p>
    </div>

    <div class="space-y-3">
      <button
        type="button"
        class="btn-wine flex min-h-[52px] w-full items-center justify-center rounded-full text-sm font-semibold"
        @click="emit('chooseStage')"
      >
        Выбрать другую стадию
      </button>

      <button
        type="button"
        class="flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/15 text-sm font-medium text-ink-primary transition-colors hover:border-white/30"
        @click="emit('replay')"
      >
        Начать заново
      </button>
    </div>
  </section>
</template>
