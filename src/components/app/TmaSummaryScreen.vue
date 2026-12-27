<script setup lang="ts">
const emit = defineEmits<{
  replay: []
  chooseStage: []
  share: []
}>()

const berryUrl = `${import.meta.env.BASE_URL}renders/berry-studio.webp`
</script>

<template>
  <section class="flex flex-1 flex-col justify-between gap-10 bg-gradient-to-b from-blush via-[#FFF0F6] to-blush px-6 pb-8 pt-16 text-center">
    <div class="my-auto">
      <div class="mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] bg-white shadow-berry">
        <img :src="berryUrl" alt="Малинка" class="h-20 w-20 object-contain" />
      </div>
      <p class="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-berry">
        Все пять глав пройдены
      </p>
      <h1 class="mt-3 text-3xl font-extrabold text-plum-ink">
        Вечер <span class="font-serif-italic font-semibold text-berry">только начинается</span>
      </h1>
      <p class="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-plum-secondary">
        Теперь телефон можно спокойно отложить — или вернуться к любой главе.
      </p>
    </div>

    <div class="space-y-3">
      <button
        type="button"
        class="btn-berry flex min-h-[52px] w-full items-center justify-center rounded-full text-sm font-bold"
        @click="emit('chooseStage')"
      >
        Выбрать другую главу
      </button>
      <button
        type="button"
        class="btn-outline-blush flex min-h-[48px] w-full items-center justify-center rounded-full text-sm font-bold"
        @click="emit('replay')"
      >
        Начать заново
      </button>
      <button
        type="button"
        class="flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-bold text-berry transition-colors hover:bg-berry-soft/60"
        @click="emit('share')"
      >
        Поделиться в Telegram
      </button>
    </div>
  </section>
</template>
