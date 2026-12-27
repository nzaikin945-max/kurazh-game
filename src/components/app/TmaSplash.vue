<script setup lang="ts">
import { BRAND } from '@/config/brand'

const faviconUrl = `${import.meta.env.BASE_URL}favicon.svg`
</script>

<template>
  <section class="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-blush via-[#FFF0F6] to-blush px-6 text-center">
    <div class="animate-pulse-spark flex h-24 w-24 items-center justify-center rounded-[30px] bg-white shadow-berry">
      <img
        :src="faviconUrl"
        :alt="BRAND.name"
        class="h-16 w-16"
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
