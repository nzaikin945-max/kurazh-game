<script setup lang="ts">
import { BookmarkCheck, Send, Smartphone, Vibrate, Zap } from 'lucide-vue-next'

const appUrl = `${import.meta.env.BASE_URL}app/`

const features = [
  {
    icon: Zap,
    title: 'Вход в один тап',
    text: 'Нажал ссылку и играешь. Не нужно качать 200 МБ и вспоминать пароль.',
  },
  {
    icon: Vibrate,
    title: 'Виброотклик в руке',
    text: 'Телефон мягко отстучит конец паузы и смену стадии. Глаза остаются на собеседнике.',
  },
  {
    icon: Smartphone,
    title: 'Один телефон на двоих',
    text: 'Положите смартфон между собой. Партнёру ничего ставить не нужно.',
  },
  {
    icon: BookmarkCheck,
    title: 'Прогресс сохраняется',
    text: 'Закрыли на второй стадии, завтра продолжите с неё. Сыгранные карты не повторяются.',
  },
] as const
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Left phone UI preview -->
        <div class="flex justify-center lg:col-span-5">
          <div class="w-full max-w-[330px] rounded-[36px] border border-white/[0.12] bg-[#0e0e12] p-4 shadow-floating">
            <!-- Fake Telegram bar -->
            <div class="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rotate-45 bg-crimson"></span>
                <span class="font-display text-xs font-bold tracking-wider">КУРАЖ</span>
              </div>
              <span class="rounded-full border border-amber-kurazh/35 bg-amber-kurazh/15 px-2.5 py-0.5 font-mono text-[10px] text-amber-bright">
                Mini App
              </span>
            </div>

            <!-- Kurazh meter -->
            <div class="mt-4">
              <div class="mb-1.5 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                <span>Уровень куража</span>
                <span class="text-amber-bright">64%</span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div class="h-full w-[64%] rounded-full bg-gradient-to-r from-amber-kurazh to-crimson"></div>
              </div>
            </div>

            <!-- Role switch -->
            <div class="mt-4 grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-surface p-1 text-xs font-semibold">
              <span class="rounded-full bg-him-ink/15 py-1.5 text-center text-him-ink">Он</span>
              <span class="rounded-full py-1.5 text-center text-ink-muted">Она</span>
            </div>

            <!-- Card preview -->
            <div class="role-card-her mt-4 rounded-2xl p-5">
              <span class="font-mono text-[10px] uppercase tracking-wider text-her-accent">
                03 · Тишина · 45 сек
              </span>
              <p class="mt-3 text-sm font-medium leading-relaxed text-her-ink">
                Сорок пять секунд полной тишины. Кто первым захочет заполнить паузу словом, тот просит сменить тему на более острую.
              </p>
              <div class="mt-4 flex items-center justify-between border-t border-her-accent/20 pt-3 font-mono text-[10px] text-her-ink/80">
                <span>Свайп ← пропуск</span>
                <span>→ выполнено</span>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between gap-2">
              <span class="flex-1 rounded-full border border-white/10 bg-white/[0.04] py-2 text-center text-[11px] font-medium text-ink-secondary">
                Скрытая миссия
              </span>
              <span class="flex-1 rounded-full bg-crimson py-2 text-center text-[11px] font-semibold text-white">
                Таймер 45 с
              </span>
            </div>
          </div>
        </div>

        <!-- Right 4 bullets -->
        <div class="lg:col-span-7">
          <p class="font-mono text-xs uppercase tracking-[0.16em] text-amber-bright">
            Формат
          </p>
          <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
            Открывается быстрее, чем приносят меню
          </h2>
          <p class="mt-4 text-base text-ink-secondary">
            Без магазинов приложений, паролей и почты. Работает внутри Telegram и в обычном браузере.
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in features"
              :key="item.title"
              class="spotlight-card rounded-2xl p-5"
            >
              <span class="flex h-10 w-10 items-center justify-center rounded-xl border border-crimson/30 bg-crimson/10 text-crimson-text">
                <component :is="item.icon" class="h-5 w-5" />
              </span>
              <h3 class="mt-4 font-display text-sm font-bold text-ink-primary">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {{ item.text }}
              </p>
            </div>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a
              :href="appUrl"
              class="btn-crimson inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold"
            >
              <Send class="h-4 w-4" />
              <span>Запустить в Telegram</span>
            </a>
            <span class="font-mono text-xs text-ink-muted">
              Демо и старт работают и в браузере
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
