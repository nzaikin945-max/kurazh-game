<script setup lang="ts">
import { BRAND } from '@/config/brand'

const berryUrl = `${import.meta.env.BASE_URL}renders/berry-studio.webp`
</script>

<template>
  <section class="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-blush via-[#FFF0F6] to-blush px-6 text-center">
    <div class="animate-pulse-spark flex h-28 w-28 items-center justify-center rounded-[34px] bg-white shadow-berry">
      <img
        :src="berryUrl"
        :alt="BRAND.name"
        class="h-24 w-24 object-contain drop-shadow-[0_10px_18px_rgba(216,27,96,0.28)]"
      />
    </div>
    <h1 class="mt-7 text-2xl font-extrabold text-plum-ink">
      Сейчас случится <span class="font-serif-italic font-semibold text-berry">искра.</span>
    </h1>
    <p class="mt-2 text-sm text-plum-secondary">
      Готовим ваш вечер...
    </p>
    <span class="mt-5 h-2 w-2 animate-ping rounded-full bg-berry"></span>
  </section>
</template>
