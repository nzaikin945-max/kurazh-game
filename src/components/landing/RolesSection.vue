<script setup lang="ts">
const rolesImg = `${import.meta.env.BASE_URL}images/roles-duet.jpg`
</script>

<template>
  <section class="relative z-10 py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="reveal-item max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text">
          Динамика
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-tight text-ink-primary sm:text-4xl">
          Две роли — один ритм
        </h2>
        <p class="mt-4 text-base text-ink-secondary">
          Никаких мультяшных котиков. Два контрастных фрейма, в которых напряжению есть куда расти.
        </p>
      </div>

      <div class="reveal-item mt-10 grid items-stretch gap-5 lg:grid-cols-12">
        <!-- Him card -->
        <div class="role-card-him flex flex-col justify-between rounded-panel p-6 sm:p-8 lg:col-span-4">
          <div>
            <span class="font-mono text-xs uppercase tracking-[0.14em] text-him-accent">
              01 / Вектор
            </span>
            <h3 class="mt-3 font-display text-xl font-bold text-him-ink">
              Он ведёт фрейм
            </h3>
            <ul class="mt-6 space-y-3 text-sm leading-relaxed text-ink-secondary">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-him-ink"></span>
                <span>Держит темп и момент смены стадий.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-him-ink"></span>
                <span>Получает карты на спокойную опору и паузу.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-him-ink"></span>
                <span>Проверяет границы без напора и лишних слов.</span>
              </li>
            </ul>
          </div>
          <p class="mt-8 border-t border-white/10 pt-4 text-xs font-medium text-him-ink">
            Создаёт пространство, где легко рискнуть.
          </p>
        </div>

        <!-- Center Editorial Silhouette Photo -->
        <div class="relative min-h-[320px] overflow-hidden rounded-panel border border-white/[0.08] lg:col-span-4">
          <img
            :src="rolesImg"
            alt="Силуэты мужчины и женщины в тёмном коридоре — контраст холодного титана и винного граната"
            class="editorial-media h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/30"></div>
          <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-ink-secondary">
            <span>Титан</span>
            <span class="text-amber-bright">· один ритм ·</span>
            <span class="text-her-accent">Гранат</span>
          </div>
        </div>

        <!-- Her card -->
        <div class="role-card-her flex flex-col justify-between rounded-panel p-6 sm:p-8 lg:col-span-4">
          <div>
            <span class="font-mono text-xs uppercase tracking-[0.14em] text-her-accent">
              02 / Отклик
            </span>
            <h3 class="mt-3 font-display text-xl font-bold text-her-ink">
              Она задаёт глубину
            </h3>
            <ul class="mt-6 space-y-3 text-sm leading-relaxed text-her-ink/80">
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-her-accent"></span>
                <span>Решает, насколько близко подпустить в этот ход.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-her-accent"></span>
                <span>Получает карты на прямоту и тонкий вызов.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-her-accent"></span>
                <span>Управляет градусом через ответ и взгляд.</span>
              </li>
            </ul>
          </div>
          <p class="mt-8 border-t border-her-accent/25 pt-4 text-xs font-medium text-her-ink">
            Не даёт вечеру стать предсказуемым.
          </p>
        </div>
      </div>

      <p class="reveal-item mt-5 text-center text-xs text-ink-muted">
        Оба держат общий азарт. Роли переключаются в один тап.
      </p>
    </div>
  </section>
</template>
