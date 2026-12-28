<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import PlumbobDiamond from '@/components/shared/PlumbobDiamond.vue'
import { APP_NAME, BRAND } from '@/config/brand'

const menuOpen = ref(false)
const links = [
  { href: '#stages', label: 'Стадии' },
  { href: '#demo', label: 'Как играть' },
  { href: '#author', label: 'Об авторе' },
  { href: '#faq', label: 'Вопросы' },
]

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

onMounted(() => window.addEventListener('keydown', closeOnEscape))
onUnmounted(() => window.removeEventListener('keydown', closeOnEscape))
</script>

<template>
  <header class="sims-header-glass sticky top-0 z-50 border-b border-sims-line">
    <div class="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="inline-flex min-h-[44px] shrink-0 items-center gap-2.5" @click="menuOpen = false">
        <PlumbobDiamond :stage="1" size="sm" />
        <span class="font-serif-italic text-[23px] font-semibold leading-none tracking-tight text-sims-ink">
          {{ APP_NAME }}
        </span>
      </a>
      <nav class="hidden items-center gap-7 md:flex" aria-label="Навигация">
        <a v-for="link in links" :key="link.href" :href="link.href" class="header-link">{{ link.label }}</a>
      </nav>
      <div class="flex items-center gap-2">
        <a :href="BRAND.botUrl" target="_blank" rel="noopener noreferrer" class="btn-sims-primary header-cta">
          <span class="header-cta-full">Открыть игру</span>
          <span class="header-cta-short">Играть</span>
        </a>
        <button
          type="button"
          class="header-menu-toggle md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
    <nav v-if="menuOpen" id="mobile-navigation" class="mobile-navigation md:hidden" aria-label="Мобильная навигация">
      <a v-for="link in links" :key="link.href" :href="link.href" class="header-link" @click="menuOpen = false">
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>
