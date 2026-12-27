# 04. UI/UX-спецификация — «КУРАЖ» (`/` и `/app/`)

> **Статус документа:** v1.0 (Source of Truth для фронтенд-разработки, вёрстки и QA)  
> **Владелец роли:** `ui-ux-designer` (слот #7, отряд «Frontend, UI/UX & Design»)  
> **Входные документы:** [01-strategy.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/01-strategy.md) · [02-brand-tokens.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/02-brand-tokens.md) · [03-landing-copy.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/03-landing-copy.md)  
> **Эстетический код:** Low-key Nocturnal Editorial — глубокий обсидиан (`#09090B`), жгучий кармин (`#E11D48`), тёплый янтарь (`#F59E0B`), холодный титан (`#E4E4E7`), тёмное вино (`#2A0A14`). **Без** маскотов, котиков, кислотного неона, градиентного текста и мультяшности.

---

## 1. Архитектура продуктов и навигационные потоки

«КУРАЖ» разделён на два изолированных по UX продукта с единой дизайн-системой:

1. **Веб-лендинг `/` (`Landing + Interactive Demo`)** — конверсионная editorial-страница: продаёт идею, передаёт температуру вечера через `--heat-progress`, даёт потрогать механику (Hero 3D-флип, интерактивный мини-таймер в Bento, Live Demo 3 карт) и переводит в Telegram Mini App `/app/`.
2. **Telegram Mini App `/app/` (`One-Hand Play Shell + Browser Fallback`)** — чистая мобильная колода без маркетингового шума, рассчитанная на **управление одним большим пальцем** и на работу как внутри `Telegram.WebApp`, так и в обычном браузере.

```mermaid
flowchart LR
    L["Landing /<br/>(Hero 3D + Demo 3 карт)"] -->|"Запустить в Telegram"| TG["Telegram Deep Link<br/>→ Mini App /app/"]
    L -->|"Открыть в браузере"| BF["/app/ Browser Fallback<br/>(рамка 480px на десктопе)"]
    TG --> START["TmaStartScreen<br/>(01 open, 02–05 lock + Demo unlock)"]
    BF --> START
    START -->|"Начать стадию"| GAME["TmaGameScreen<br/>(Свайп/Тап 3D + Он/Она)"]
    GAME <-->|"Удержать / тап"| SHEET["HiddenMissionSheet<br/>(приватный просмотр)"]
    GAME <-->|"30 / 45 / 60 сек"| TIMER["SilenceTimerOverlay<br/>(круговой SVG + Haptic)"]
    GAME -->|"Итог вечера"| SUM["TmaSummaryScreen<br/>(Статистика + Ранг + Share)"]
    SUM -->|"Сыграть ещё"| START
```

### Инварианты качества (обязательны для `/` и `/app/`)
- **Сетка отступов:** строго кратна **`4px / 8px`** (микро — `4/12px`, база — `8/16/24/32/48/64/80/96/120px`). Случайные значения (`13px`, `17px`, `22px`, `30px`, `38px`) запрещены.
- **Дисциплина скруглений:**
  - **Пилюля (`9999px`)** — **исключительно** для интерактивных действий, фильтров и микро-индикаторов: Primary/Secondary CTA, переключатели, чипы фильтра, табы, статус-бейджи, прогресс-бары.
  - **Геометрические радиусы контейнеров:** строго **`12px` / `16px` / `20px` / `24px`** (вложенный радиус рассчитывается по правилу `inner = outer − padding`, удерживая шаги сетки). *Примечание: базовый `radius-sm: 10px` из черновика `02-brand-tokens.md` унифицирован до `12px` для полной кратности 4px.*
- **Контрастность WCAG 2.1 AA:** обычный текст `< 18px` строго **`≥ 4.5:1`**, крупный текст `≥ 18px` / графика / обводки UI строго **`≥ 3.0:1`**.
- **Нулевой горизонтальный скролл:** на `375px`, `768px` и `1440px` соблюдается `document.documentElement.scrollWidth <= window.innerWidth`.
- **Запрет `overflow: hidden` на 3D-обёртках:** для сохранения `transform-style: preserve-3d` и корректного `backface-visibility: hidden` ни сам флип-контейнер, ни его непосредственные предки до плоскости перспективы не должны иметь `overflow: hidden | clip`, `filter`, `backdrop-filter` или `opacity < 1`.
- **Вместо `overflow-x: hidden` на `body` / `main`:** использовать **`overflow-x: clip`**, чтобы не ломать `position: sticky` у хедера и 3D-контекст карточек.

---

## 2. Трёхуровневая архитектура CSS-токенов

Принцип: **компоненты никогда не содержат raw hex, px-отступов мимо шкалы или произвольных радиусов.** Каждый компонент ссылается только на слой `Component` (или `Semantic` в утилитах).

```
Layer 1: Primitive   (сырые значения цвета, 4/8px шага, шрифты, радиусы)
          ↓
Layer 2: Semantic    (смысловые роли, поверхности, WCAG-пары, состояния, --heat-progress)
          ↓
Layer 3: Component   (токены хедера, кнопок, карт, bento, таймера, bottom sheet, TMA)
```

### 2.1. Полный эталонный файл `tokens.css`

```css
/* ============================================================================
   КУРАЖ — Design Tokens (Three-Layer Architecture)
   Layer 1: Primitive -> Layer 2: Semantic -> Layer 3: Component
   Spacing: strict 4/8px grid | Radii: 12/16/20/24px containers, 9999px actions
   ============================================================================ */

/* ----------------------------------------------------------------------------
   LAYER 1: PRIMITIVE TOKENS (raw immutable values)
   ---------------------------------------------------------------------------- */
:root {
  /* Palette — Neutral Obsidian / Titanium */
  --p-neutral-950: #09090B;
  --p-neutral-900: #141418;
  --p-neutral-850: #18181D;
  --p-neutral-800: #1D1D23;
  --p-neutral-500: #71717A;
  --p-neutral-450: #8A8A94;
  --p-neutral-400: #A1A1AA;
  --p-neutral-200: #E4E4E7;
  --p-neutral-50:  #FAFAFA;
  --p-white:       #FFFFFF;

  /* Palette — Crimson & Wine */
  --p-crimson-700: #9F1239;
  --p-crimson-600: #BE123C;
  --p-crimson-500: #E11D48;
  --p-crimson-400: #F43F5E;
  --p-garnet-300:  #FB7185;
  --p-garnet-100:  #FFE4E6;
  --p-wine-900:    #350D1A;
  --p-wine-950:    #2A0A14;

  /* Palette — Amber (Kurazh Heat & Timers) */
  --p-amber-950:   #2A1A05;
  --p-amber-600:   #D97706;
  --p-amber-500:   #F59E0B;
  --p-amber-400:   #FBBF24;

  /* Palette — Stage Warmth Bases (Stage 1 -> Stage 5) */
  --p-stage-1-bg:  #09090B;
  --p-stage-2-bg:  #0B090B;
  --p-stage-3-bg:  #0D090B;
  --p-stage-4-bg:  #10080B;
  --p-stage-5-bg:  #13080B;

  /* Spacing Scale (strict 4/8px grid) */
  --space-0:  0px;
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-30: 120px;

  /* Border Radii (containers: 12/16/20/24px | actions only: 9999px) */
  --radius-12:   12px;
  --radius-16:   16px;
  --radius-20:   20px;
  --radius-24:   24px;
  --radius-pill: 9999px;

  /* Typography Families */
  --font-display: 'Unbounded', system-ui, -apple-system, sans-serif;
  --font-body:    'Manrope', system-ui, -apple-system, sans-serif;
  --font-mono:    'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;

  /* Typography Scale (fluid clamp) */
  --fs-display:    clamp(2.25rem, 6vw, 4.5rem);     /* 36–72px */
  --fs-h2:         clamp(1.75rem, 3.8vw, 2.75rem);  /* 28–44px */
  --fs-h3:         clamp(1.25rem, 2.2vw, 1.625rem); /* 20–26px */
  --fs-task:       clamp(1.125rem, 1.8vw, 1.375rem);/* 18–22px */
  --fs-lead:       clamp(1.0625rem, 1.4vw, 1.25rem);/* 17–20px */
  --fs-body:       1rem;                            /* 16px */
  --fs-ui:         0.9375rem;                       /* 15px */
  --fs-sm:         0.875rem;                        /* 14px */
  --fs-xs:         0.75rem;                         /* 12px */
  --fs-mono-timer: clamp(1.5rem, 4vw, 2.25rem);     /* 24–36px */

  /* Line Heights & Tracking */
  --lh-display: 1.04;
  --lh-h2:      1.12;
  --lh-h3:      1.22;
  --lh-task:    1.42;
  --lh-lead:    1.55;
  --lh-body:    1.58;
  --lh-ui:      1.20;
  --lh-sm:      1.45;
  --lh-mono:    1.00;

  --ls-display: -0.03em;
  --ls-h2:      -0.025em;
  --ls-h3:      -0.015em;
  --ls-task:    -0.005em;
  --ls-ui:      0.01em;
  --ls-mono:    0.12em;

  /* Motion */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring:    cubic-bezier(0.34, 1.32, 0.64, 1);
  --dur-fast:  180ms;
  --dur-card:  320ms;
  --dur-flip:  560ms;
  --dur-sheet: 360ms;
  --dur-stage: 900ms;

  /* Z-index Scale */
  --z-ambient: 0;
  --z-base:    1;
  --z-sticky:  20;
  --z-bar:     30;
  --z-grain:   40;
  --z-overlay: 50;
  --z-sheet:   60;
  --z-modal:   70;
  --z-toast:   80;

  /* Scroll Heat Driver (0.00 at Stage 1 -> 1.00 at Stage 5) */
  --heat-progress: 0;

  /* Media Filters */
  --photo-grade-raw: brightness(0.76) contrast(1.08) saturate(0.86) sepia(0.08);
}

/* ----------------------------------------------------------------------------
   LAYER 2: SEMANTIC TOKENS (purpose & WCAG-verified contrast roles)
   ---------------------------------------------------------------------------- */
:root {
  /* Surfaces */
  --bg-canvas:            var(--p-neutral-950);
  --bg-surface:           var(--p-neutral-900);
  --bg-surface-elevated:  var(--p-neutral-850);
  --bg-surface-glass:     rgba(20, 20, 24, 0.72);
  --bg-surface-glass-hi:  rgba(20, 20, 24, 0.88);
  --bg-scrim:             rgba(9, 9, 11, 0.78);

  /* Borders */
  --border-subtle:        rgba(255, 255, 255, 0.08);
  --border-strong:        rgba(255, 255, 255, 0.14);
  --border-highlight:     rgba(255, 255, 255, 0.06);
  --border-focus:         var(--p-amber-400);

  /* Foreground Text (WCAG 2.1 AA verified) */
  --text-primary:         var(--p-neutral-50);   /* 19.06:1 on obsidian, 17.60:1 on surface */
  --text-on-cta:          var(--p-white);        /* 4.70:1 on #E11D48 (MANDATORY) */
  --text-secondary:       var(--p-neutral-400);  /* 7.76:1 on obsidian, 7.17:1 on surface */
  --text-muted-aa:        var(--p-neutral-450);  /* 5.82:1 on obsidian, 5.38:1 on surface (<18px safe) */
  --text-muted-large:     var(--p-neutral-500);  /* 4.12:1 / 3.80:1 -> ONLY >=18px or decorative */
  --text-accent-crimson:  var(--p-crimson-400);  /* 5.42:1 on obsidian, 5.00:1 on surface (<18px safe) */
  --text-accent-garnet:   var(--p-garnet-300);   /* 7.39:1 on obsidian, 6.77:1 on wine */
  --text-accent-amber:    var(--p-amber-500);    /* 9.26:1 on obsidian, 8.55:1 on surface */
  --text-on-amber:        var(--p-neutral-950);  /* 9.26:1 on #F59E0B */

  /* Brand Actions */
  --action-primary:        var(--p-crimson-500);
  --action-primary-hover:  var(--p-crimson-600);
  --action-primary-active: var(--p-crimson-700);
  --action-primary-soft:   rgba(225, 29, 72, 0.16);
  --action-amber:          var(--p-amber-500);
  --action-amber-soft:     var(--p-amber-400);
  --action-amber-surface:  var(--p-amber-950);

  /* Role Semantics (Him / Her) */
  --role-him-surface:      var(--p-neutral-850);
  --role-him-gradient:     linear-gradient(160deg, var(--p-neutral-800) 0%, var(--p-neutral-850) 100%);
  --role-him-border:       rgba(228, 228, 231, 0.22);
  --role-him-ink:          var(--p-neutral-200); /* 13.94:1 on #18181D */
  --role-him-meta:         var(--p-neutral-400); /* 6.90:1 on #18181D */

  --role-her-surface:      var(--p-wine-950);
  --role-her-gradient:     linear-gradient(160deg, var(--p-wine-900) 0%, var(--p-wine-950) 100%);
  --role-her-border:       rgba(251, 113, 133, 0.26);
  --role-her-ink:          var(--p-garnet-100);  /* 15.18:1 on #2A0A14 */
  --role-her-accent:       var(--p-garnet-300);  /* 6.77:1 on #2A0A14 */
  --role-her-meta:         var(--p-neutral-400); /* 7.11:1 on #2A0A14 */

  /* Interactive Heat Interpolation (driven by --heat-progress: 0 -> 1) */
  --heat-bg-tint: color-mix(
    in srgb,
    var(--p-stage-5-bg) calc(var(--heat-progress) * 100%),
    var(--p-stage-1-bg)
  );
  --heat-orb-crimson-color: color-mix(
    in srgb,
    var(--p-crimson-500) calc(var(--heat-progress) * 100%),
    var(--p-crimson-700)
  );
  --heat-orb-crimson-opacity: calc(0.15 + var(--heat-progress) * 0.07); /* 0.15 -> 0.22 */
  --heat-orb-amber-color: color-mix(
    in srgb,
    var(--p-amber-400) calc(var(--heat-progress) * 100%),
    var(--p-amber-600)
  );
  --heat-orb-amber-opacity: calc(0.10 + var(--heat-progress) * 0.10);   /* 0.10 -> 0.20 */
  --ambient-blur-desktop: 120px;
  --ambient-blur-mobile:  88px;
  --grain-opacity:        0.035;

  /* Effects & Elevation */
  --glass-blur-md: blur(16px);
  --glass-blur-lg: blur(24px);
  --shadow-card: 0 24px 60px -24px rgba(0, 0, 0, 0.78), inset 0 1px 0 var(--border-highlight);
  --shadow-cta:  0 10px 30px -10px rgba(225, 29, 72, 0.45);
  --photo-grade-filter: var(--photo-grade-raw);
  --photo-overlay-scrim:
    radial-gradient(ellipse 80% 70% at 50% 45%, rgba(9, 9, 11, 0.18) 0%, rgba(9, 9, 11, 0.72) 72%, rgba(9, 9, 11, 0.94) 100%),
    linear-gradient(180deg, rgba(9, 9, 11, 0.42) 0%, rgba(42, 10, 20, 0.18) 55%, rgba(9, 9, 11, 0.92) 100%);
  --photo-overlay-hero:
    linear-gradient(90deg, rgba(9, 9, 11, 0.94) 0%, rgba(9, 9, 11, 0.64) 50%, rgba(9, 9, 11, 0.30) 100%),
    linear-gradient(180deg, rgba(9, 9, 11, 0.48) 0%, transparent 35%, rgba(9, 9, 11, 0.96) 100%);

  /* Layout Rhythm (4/8px) */
  --container-max:      1280px;
  --container-px-desk:  var(--space-10); /* 40px */
  --container-px-tab:   var(--space-6);  /* 24px */
  --container-px-mob:   var(--space-4);  /* 16px */
  --section-py-desk:    var(--space-24); /* 96px */
  --section-py-tab:     var(--space-16); /* 64px */
  --section-py-mob:     var(--space-12); /* 48px */
  --touch-target-min:   44px;
}

/* Explicit Stage Attr Sync (also used inside /app/ without scroll) */
[data-stage="1"] { --heat-progress: 0; }
[data-stage="2"] { --heat-progress: 0.25; }
[data-stage="3"] { --heat-progress: 0.5; }
[data-stage="4"] { --heat-progress: 0.75; }
[data-stage="5"] { --heat-progress: 1; }

/* ----------------------------------------------------------------------------
   LAYER 3: COMPONENT TOKENS (bound strictly to semantic layer)
   ---------------------------------------------------------------------------- */
:root {
  /* Header */
  --header-height:       64px;
  --header-bg:           var(--bg-surface-glass-hi);
  --header-border:       var(--border-subtle);
  --header-blur:         var(--glass-blur-md);

  /* Buttons (actions -> pill radius 9999px) */
  --btn-radius:          var(--radius-pill);
  --btn-height-lg:       52px;
  --btn-height-md:       44px;
  --btn-px-lg:           var(--space-6);
  --btn-px-md:           var(--space-5);
  --btn-primary-bg:      var(--action-primary);
  --btn-primary-fg:      var(--text-on-cta);
  --btn-primary-hover:   var(--action-primary-hover);
  --btn-primary-active:  var(--action-primary-active);
  --btn-secondary-bg:    rgba(255, 255, 255, 0.04);
  --btn-secondary-fg:    var(--text-primary);
  --btn-secondary-bd:    var(--border-strong);

  /* Chips, Tabs & Badges (interactive/status pills -> 9999px) */
  --chip-radius:         var(--radius-pill);
  --chip-min-h:          var(--touch-target-min);
  --chip-px:             var(--space-4);
  --chip-bg:             var(--bg-surface);
  --chip-bd:             var(--border-subtle);
  --chip-fg:             var(--text-secondary);
  --chip-active-bg:      var(--action-primary-soft);
  --chip-active-bd:      var(--text-accent-crimson);
  --chip-active-fg:      var(--text-primary);

  --badge-radius:        var(--radius-pill);
  --badge-amber-bg:      var(--action-amber-surface);
  --badge-amber-fg:      var(--text-accent-amber);
  --badge-amber-bd:      rgba(245, 158, 11, 0.32);

  /* Cards & Containers (geometric radii 12/16/20/24px ONLY) */
  --card-radius-sm:      var(--radius-12);
  --card-radius-md:      var(--radius-16);
  --card-radius-lg:      var(--radius-20);
  --card-radius-xl:      var(--radius-24);
  --card-bg:             var(--bg-surface-glass);
  --card-bd:             var(--border-subtle);
  --card-bd-hover:       var(--border-strong);
  --card-padding:        var(--space-6);
  --card-shadow:         var(--shadow-card);

  /* Bento Spotlight */
  --bento-gap:           var(--space-4);
  --bento-radius:        var(--radius-20);
  --bento-spotlight-rgb: 245, 158, 11; /* subtle amber edge highlight */
  --bento-spotlight-rad: 360px;

  /* 3D Play Card */
  --playcard-perspective: 1200px;
  --playcard-radius:      var(--radius-24);
  --playcard-pad-desk:    var(--space-8);
  --playcard-pad-mob:     var(--space-6);

  /* Telegram Message Bubble (Reviews) */
  --tg-bubble-bg:        var(--bg-surface-elevated);
  --tg-bubble-bd:        var(--border-subtle);
  --tg-bubble-radius:    var(--radius-20);
  --tg-reaction-radius:  var(--radius-pill);

  /* Pricing Matrix */
  --pricing-radius:      var(--radius-24);
  --pricing-feat-bg:     linear-gradient(180deg, rgba(42, 10, 20, 0.65) 0%, var(--bg-surface) 100%);
  --pricing-feat-bd:     rgba(244, 63, 94, 0.44);

  /* FAQ Accordion */
  --faq-radius:          var(--radius-16);
  --faq-bg:              var(--bg-surface);
  --faq-bd:              var(--border-subtle);
  --faq-bd-open:         var(--border-strong);

  /* Legal Modal */
  --modal-radius:        var(--radius-24);
  --modal-bg:            var(--bg-surface-elevated);
  --modal-bd:            var(--border-strong);
  --modal-max-w:         560px;

  /* TMA Shell (/app/) */
  --tma-frame-max-w:     480px;
  --tma-frame-radius:    var(--radius-24);
  --tma-header-h:        64px;
  --tma-safe-top:        max(var(--space-3), env(safe-area-inset-top));
  --tma-safe-bottom:     max(var(--space-4), env(safe-area-inset-bottom));
  --tma-safe-left:       max(var(--space-4), env(safe-area-inset-left));
  --tma-safe-right:      max(var(--space-4), env(safe-area-inset-right));
  --tma-dock-h:          72px;

  /* Bottom Sheet (Hidden Mission) */
  --sheet-radius:        var(--radius-24); /* top-left & top-right only */
  --sheet-bg:            var(--bg-surface-elevated);
  --sheet-bd:            var(--border-strong);
  --sheet-handle-w:      40px;
  --sheet-handle-h:      4px;

  /* Silence Timer Ring */
  --timer-track:         rgba(255, 255, 255, 0.10);
  --timer-stroke:        var(--action-amber);
  --timer-stroke-end:    var(--action-primary);
}
```

### 2.2. Сводка скруглений (контроль соблюдения правила)

| Элемент | Радиус | Тип | Обоснование |
|---|---|---|---|
| Primary / Secondary CTA, icon-кнопки | `9999px` | Action | Пилюли только для интерактивных действий |
| Чипы фильтра, табы стадий, переключатель `Он / Она`, реакции `🔥 / 😈` | `9999px` | Action | Компактный интерактивный контрол |
| Статус-бейджи (`18+`, `ВЫБОР КУРАЖА`, `КЛЮЧЕВАЯ МЕХАНИКА`) | `9999px` | Badge | Микро-метка, высота `24–28px` |
| Внутренние мини-блоки, кнопки-пресеты в списке, инпуты, QR-подложка | `12px` | Container | Базовый геометрический радиус (`radius-12`) |
| FAQ-аккордеон, карточки преимуществ, компактные карточки сценариев | `16px` | Container | Средний контейнер (`radius-16`) |
| Bento-ячейки, пузыри Telegram-отзывов, обёртка фото, мобильный превью-блок | `20px` | Container | Крупный контентный блок (`radius-20`) |
| Игровые 3D-карты, карточки тарифов, модалки, Bottom Sheet (верх), рамка TMA | `24px` | Container | Главный фокусный контейнер (`radius-24`) |

---

## 3. Матрица контрастности WCAG 2.1 (перенесена и проверена по `02-brand-tokens.md`)

| Передний план | Фон | Контраст | AA Normal (`≥4.5:1`) | AA Large / UI (`≥3.0:1`) | Правило применения |
|---|---|---:|:---:|:---:|---|
| `#FAFAFA` (`--text-primary`) | `#09090B` (`--bg-canvas`) | **19.06:1** | ✅ | ✅ | Заголовки и основной текст на фоне |
| `#FAFAFA` (`--text-primary`) | `#141418` (`--bg-surface`) | **17.60:1** | ✅ | ✅ | Основной текст внутри карточек |
| `#FFFFFF` (`--text-on-cta`) | `#E11D48` (`--action-primary`) | **4.70:1** | ✅ | ✅ | **Единственно допустимый цвет текста на карминовой кнопке** |
| `#FFFFFF` (`--text-on-cta`) | `#BE123C` (`--action-primary-hover`) | **6.29:1** | ✅ | ✅ | Hover Primary CTA |
| `#FAFAFA` (`--text-primary`) | `#9F1239` (`--action-primary-active`) | **7.68:1** | ✅ | ✅ | Active / pressed Primary CTA |
| `#09090B` (`--bg-canvas`) | `#E11D48` (`--action-primary`) | **4.24:1** | ❌ | ✅ | **Запрещено** ставить тёмный текст на кармин |
| `#F43F5E` (`--text-accent-crimson`) | `#09090B` (`--bg-canvas`) | **5.42:1** | ✅ | ✅ | Мелкий кармин `< 18px` (eyebrow, ссылки, активные теги) |
| `#F43F5E` (`--text-accent-crimson`) | `#141418` (`--bg-surface`) | **5.00:1** | ✅ | ✅ | Мелкий кармин `< 18px` внутри карточек |
| `#E11D48` (`--action-primary`) | `#141418` (`--bg-surface`) | **3.91:1** | ❌ | ✅ | **Только** заливка, иконки, рамки, индикаторы ≥ 3:1 |
| `#A1A1AA` (`--text-secondary`) | `#09090B` (`--bg-canvas`) | **7.76:1** | ✅ | ✅ | Лиды, описания, неактивные табы |
| `#A1A1AA` (`--text-secondary`) | `#141418` (`--bg-surface`) | **7.17:1** | ✅ | ✅ | Описания внутри карточек |
| `#8A8A94` (`--text-muted-aa`) | `#09090B` (`--bg-canvas`) | **5.82:1** | ✅ | ✅ | Мелкий muted `< 18px` (дисклеймеры, футер, мета-данные) |
| `#8A8A94` (`--text-muted-aa`) | `#141418` (`--bg-surface`) | **5.38:1** | ✅ | ✅ | Мелкий muted `< 18px` внутри карточек |
| `#71717A` (`--text-muted-large`) | `#141418` (`--bg-surface`) | **3.80:1** | ❌ | ✅ | **Только** текст `≥ 18px`, иконки, декоративные линии |
| `#E4E4E7` (`--role-him-ink`) | `#18181D` (`--role-him-surface`) | **13.94:1** | ✅ | ✅ | Текст карты «Для него» (холодный титан) |
| `#A1A1AA` (`--role-him-meta`) | `#18181D` (`--role-him-surface`) | **6.90:1** | ✅ | ✅ | Мета-строка карты «Для него» |
| `#FFE4E6` (`--role-her-ink`) | `#2A0A14` (`--role-her-surface`) | **15.18:1** | ✅ | ✅ | Основной текст карты «Для неё» (тёмное вино) |
| `#FB7185` (`--role-her-accent`) | `#2A0A14` (`--role-her-surface`) | **6.77:1** | ✅ | ✅ | Ролевой акцент / бейдж «ОНА» внутри винной карты |
| `#FB7185` (`--text-accent-garnet`) | `#09090B` (`--bg-canvas`) | **7.39:1** | ✅ | ✅ | Гранатовый акцент на обсидиане |
| `#F59E0B` (`--text-accent-amber`) | `#09090B` (`--bg-canvas`) | **9.26:1** | ✅ | ✅ | Цифры таймера и «Уровень Куража» |
| `#F59E0B` (`--text-accent-amber`) | `#2A1A05` (`--action-amber-surface`) | **7.83:1** | ✅ | ✅ | Текст внутри янтарного бейджа |
| `#09090B` (`--text-on-amber`) | `#F59E0B` (`--action-amber`) | **9.26:1** | ✅ | ✅ | Тёмный текст на заливке янтаря |

> **Правило проверки:** для всех фонов в `Stage 5` (`#13080B`) светлота растёт лишь на `+1%` от `#09090B`, поэтому запас контраста сохраняется (напр. `#8A8A94` на `#13080B` остаётся > `5.5:1`).

---

## 4. Единая адаптивная сетка и медиа-активы

### 4.1. Брейкпоинты (Mobile-First)

| Название | Ширина | Колонки (Landing) | Контейнер `max-width` | Горизонт. поля | Секц. отступ `py` | Особенности |
|---|---:|---:|---:|---:|---:|---|
| **Mobile** | `375px` (320–767px) | `1` (стек) | `100%` | `16px` (`--space-4`) | `48px` (`--space-12`) | Фиксированный нижний CTA-бар, QR скрыт, тикер статичен |
| **Tablet** | `768px` (768–1023px) | `2` / `4` (bento 2×2 + 2×2) | `100%` | `24px` (`--space-6`) | `64px` (`--space-16`) | Навигация в хедере видима, Hero переходит в компактный сплит или стек |
| **Desktop** | `1440px` (≥1024px) | `12` (`bento`: 4 кол.) | `1280px` | `40px` (`--space-10`) | `96px` (`--space-24`) | Асимметрия Hero 60/40, QR-блок активен, hover spotlight активен |

### 4.2. Проверка готовых медиа-файлов (`/public/images/`)

Все пути привязаны к фактически существующим файлам в репозитории:

| Путь в коде | Использование | Пропорции / `aspect-ratio` | Грейдинг и оверлей | Стратегия загрузки |
|---|---|---|---|---|
| `/images/hero-atmosphere.jpg` | Фон правой / общей части Hero `/` | `16:9` desktop, `4:5` / `cover` mobile | `--photo-grade-filter` + `--photo-overlay-hero` | `fetchpriority="high"`, `loading="eager"`, `decoding="async"` |
| `/images/stage-tension.jpg` | Секция «5 стадий сближения» `#stages` | `16:10` desktop, `4:3` mobile | `--photo-grade-filter` + `--photo-overlay-scrim` | `loading="lazy"`, `decoding="async"`, фиксированный контейнер (`CLS = 0`) |
| `/images/roles-duet.jpg` | Секция «Две роли — один ритм» | `16:9` | `--photo-grade-filter` + мягкая виньетка (сохраняем контраст титан/вино) | `loading="lazy"`, `decoding="async"` |
| `/images/og-cover.png` | `og:image` / `twitter:image` (`1200×630`) | `1.91:1` | Не грейдится CSS (превью мессенджеров) | Абсолютный URL в `<head>` |

### 4.3. Скролл-драйвер теплоты `--heat-progress` (`0 → 1`)

Атмосфера страницы «нагревается» от прохладного обсидиана (`Стадия 1`) до тёплого вина и янтаря (`Стадия 5`):

- **Два фиксированных `ambient-orb` слоя** (`z-index: var(--z-ambient)`, `pointer-events: none`):
  - `.ambient-orb--crimson`: справа сверху/центра, сдвигается вниз на `translate3d(0, calc(var(--heat-progress) * 18vh), 0)`, цвет `--heat-orb-crimson-color`, прозрачность `--heat-orb-crimson-opacity` (`0.15 → 0.22`), `filter: blur(var(--ambient-blur-desktop))` (`88px` на мобильных `< 768px`).
  - `.ambient-orb--amber`: слева снизу, сдвигается к центру `translate3d(calc(var(--heat-progress) * 12vw), calc(var(--heat-progress) * -10vh), 0)`, цвет `--heat-orb-amber-color`, прозрачность `--heat-orb-amber-opacity` (`0.10 → 0.20`).
- **Обновление значения при скролле (JS, throttled через `requestAnimationFrame`):**
  ```ts
  // p = clamp(scrollY / (scrollHeight - innerHeight), 0, 1)
  document.documentElement.style.setProperty('--heat-progress', p.toFixed(3));
  ```
- **Static Film-Grain оверлей:** `.grain-overlay` с `opacity: var(--grain-opacity)` (`0.035`), `mix-blend-mode: overlay`, **без анимации** (чтобы не грузить мобильный WebView). При `prefers-reduced-transparency: reduce` — `opacity: 0.015`.
- **Fallback при `prefers-reduced-motion: reduce`:** орбы не смещаются по `transform`; меняется только мягкая статика цвета (или фиксируется `0.35`).
- **Важно:** корневой фоновый слой использует `background-color: var(--heat-bg-tint)` (`#09090B → #13080B`), а `overflow-x: clip` сохраняет плавную работу `sticky` и 3D.

---

## 5. Спецификация Landing `/` (по секциям сверху вниз)

### 5.1. Липкий минималистичный хедер (`<header>`)

- **Поведение:** `position: sticky; top: 0; z-index: var(--z-sticky); height: 64px`.
- **Фон:** `--header-bg` (`rgba(20, 20, 24, 0.88)`) + `backdrop-filter: blur(16px)` + нижняя граница `1px solid var(--header-border)`. При `scrollY === 0` фон чуть прозрачнее (`rgba(9, 9, 11, 0.56)`), чтобы Hero-кадр дышал.
- **Состав (Desktop `1440px`):**
  - Слева: вордмарк **`КУРАЖ`** (`Unbounded 800`, `18px`, `-0.03em`, `#FAFAFA` + точка-искра `6px` цветом `#E11D48`).
  - Центр: 4 якоря (`Manrope 500`, `14px`, `gap: 32px`, `min-height: 44px` для клика): `Суть` (`#anti-interview`) · `Стадии` (`#stages`) · `Демо` (`#demo`) · `Доступ` (`#pricing`). Активный якорь подсвечивается `color: var(--text-primary)` и точкой/подчёркиванием `--text-accent-crimson`.
  - Справа: пилюля `Открыть в Telegram` (`min-height: 44px`, `padding: 0 20px`, `border-radius: 9999px`, `#E11D48` / `#FFFFFF`).
- **Tablet (`768px`):** `КУРАЖ` + 4 якоря (`gap: 20px`) + компактный CTA `Telegram` (если ширина ≤ `780px`, якоря `gap: 16px`, проверка без переноса в 2 строки).
- **Mobile (`375px`):** только `КУРАЖ` слева + компактная пилюля `Telegram` (`min-height: 40px`, расширенная hit-area `44px` через `padding-block`, `padding-inline: 16px`, `font-size: 14px`) справа. Якоря скрыты, чтобы не было бургер-мусора и переполнения.
- **Mobile Sticky Bottom Bar (`< 768px`):**
  - `position: fixed; bottom: 0; inset-inline: 0; z-index: var(--z-bar);`
  - Высота: `68px + env(safe-area-inset-bottom)`. Фон: `var(--bg-surface-glass-hi)` + `backdrop-filter: blur(16px)` + `border-top: 1px solid var(--border-subtle)`.
  - Содержимое: Primary CTA `Запустить в Telegram` (`height: 48px`, `border-radius: 9999px`, `flex: 1`) + компактная подпись рядом/снизу `18+ · 1-я стадия 0 ₽` (`--text-muted-aa`, `12px`).
  - **Отступ под бар:** у `<footer>` добавляется `padding-bottom: calc(84px + env(safe-area-inset-bottom))`, чтобы ссылки и копирайт не перекрывались.

---

### 5.2. Hero-секция (асимметричный сплит 60/40)

- **Фоновый медиа-слой:** `/images/hero-atmosphere.jpg` с `object-fit: cover; object-position: 65% 35%`, обёрнут в `.editorial-media` с `--photo-grade-filter` и `--photo-overlay-hero`. На мобильных `< 768px` — `object-position: center 25%` и усиленный вертикальный затемняющий градиент сверху вниз, чтобы H1 читался с контрастом `> 12:1`.
- **Сетка (Desktop `1440px`):** `display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 48px; align-items: center; min-height: calc(100svh - 64px); max-height: 920px; padding-block: 64px;`
- **Левая колонка (60% — оффер и конверсия):**
  1. Бейдж-пилюля (`border-radius: 9999px`, `bg: var(--action-amber-surface)`, `color: var(--text-accent-amber)`, `font-family: var(--font-mono)`, `12px`): `18+ · БЕЗ ИНТЕРВЬЮ И НЕЛОВКИХ ПАУЗ · WEB + TELEGRAM`.
  2. `<h1>` (`--fs-display`, `Unbounded 700`, `lh: 1.04`, `max-width: 14ch`, `text-wrap: balance`): `Хватит допрашивать друг друга на свидании.`
  3. Лид (`--fs-lead`, `Manrope 400`, `--text-secondary`, `max-width: 48ch`): `Игра, которая меняет вопросы про работу на фрейм, тишину и азарт. Пять стадий. Один телефон на столе.`
  4. Группа кнопок (`display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px`):
     - Primary CTA (`52px`, `pill`, `#E11D48` / `#FFFFFF`, `shadow: var(--shadow-cta)`): `Запустить в Telegram`.
     - Secondary CTA (`52px`, `pill`, `bg: rgba(255,255,255,0.04)`, `border: 1px solid var(--border-strong)`, `#FAFAFA`): `Попробовать карту` (скролл к `#demo`).
  5. Микротекст снятия трения (`14px`, `--text-muted-aa`, `margin-top: 12px`): `1-я стадия бесплатно · запуск за 3 сек · без регистрации`.
  6. Строка фактов (`12px`, `--text-muted-aa`, `margin-top: 24px`): `5 стадий сближения · с одного смартфона · любую карту можно пропустить`.
- **Правая колонка (40% — живой мокап телефона с 3D-флип картой):**
  - Внешняя рамка смартфона: `max-width: 340px; margin-inline: auto; padding: 12px; border-radius: 24px; background: var(--bg-surface); border: 1px solid var(--border-strong); box-shadow: var(--shadow-card);` (на `375px` `width: 100%; max-width: 320px`).
  - **Внимание (критическое правило 3D):** у обёртки экрана телефона и у `.flip-stage` / `.flip-card` **НИКОГДА не ставить `overflow: hidden`!**
  - Внутренняя структура 3D-флипа:
    ```css
    /* SAFE 3D FLIP — ZERO overflow: hidden on perspective or preserve-3d ancestors */
    .flip-stage {
      perspective: 1200px;
      position: relative;
      /* overflow: visible (default) — NEVER hidden! */
    }

    .flip-card {
      position: relative;
      width: 100%;
      min-height: 360px;
      transform-style: preserve-3d;
      transition: transform var(--dur-flip) var(--ease-editorial);
      cursor: pointer;
    }

    .flip-card.is-flipped {
      transform: rotateY(180deg);
    }

    .flip-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: var(--playcard-radius); /* 24px */
      padding: var(--space-6);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid var(--role-her-border);
      background: var(--role-her-gradient);
    }

    .flip-face--back {
      transform: rotateY(180deg);
      background: linear-gradient(160deg, var(--p-neutral-800) 0%, var(--p-neutral-900) 100%);
      border-color: var(--border-strong);
    }
    ```
    *При `prefers-reduced-motion: reduce`:* вместо `rotateY(180deg)` выполняется мгновенный/мягкий `opacity` crossfade (`150ms`).
    *Доступность:* `.flip-card` — семантическая `<button>` (или обёрнута доступным контролом с `aria-pressed="true|false"` и клавиатурным триггером `Enter / Space`). На скрытой стороне ставится `aria-hidden="true"` и `inert` при неактивности.
  - Контент превью-карты (из `03-landing-copy.md`):
    - Верхняя мета-строка мокапа: `СТАДИЯ 03 · ТИШИНА И ФРЕЙМ` / `ГРАДУС 3/5`.
    - Лицо: тег `ОБЩАЯ · ПРОВОКАЦИЯ`, текст карты `Пять секунд молча. Смотрите прямо в глаза...`, подсказка `Нажмите, чтобы открыть подачу`.
    - Оборот: заголовок `КАК ПОДАТЬ`, текст подсказки, **живая кнопка мини-таймера** `Запустить 5 сек тишины` → `Держи взгляд · 05… 00` → `Хорош. Почувствовали сдвиг`.
  - Под картой (внутри мокапа): текстовая пилюля `Открыть другую карту` (`min-height: 44px`, циклическое переключение 3 превью-карт).
  - Под мокапом: `Интерактивное превью · тапни по карте` (`12px`, `--text-muted-aa`, `text-align: center`).
- **Адаптив (`768px`):** 2 колонки `1.2fr / 1fr`, `gap: 24px`, `max-width` мокапа `296px`.
- **Адаптив (`375px`):** 1 колонка (`gap: 32px`), текст сверху, мокап снизу, Primary/Secondary CTA на всю ширину (`width: 100%`).

---

### 5.3. Бегущая строка (Ticker)

- Тонкая полоса (`height: 48px`, `border-block: 1px solid var(--border-subtle)`, `background: rgba(20, 20, 24, 0.50)`, `overflow-x: clip`).
- Текст (`JetBrains Mono 500`, `12px`, `letter-spacing: 0.14em`, `--text-muted-aa`): `МИКРОШАГИ · ТИШИНА · ФРЕЙМ · АЗАРТ · ПРИКОСНОВЕНИЕ · КУРАЖ`.
- Desktop: медленный плавный цикл (`36s linear infinite`, пауза на hover).
- Mobile (`< 768px`) и `prefers-reduced-motion: reduce`: статичный центрированный `flex-wrap` ряд без анимации (исключает мерцание и горизонтальный скролл).

---

### 5.4. Секция «Анти-допрос» (`#anti-interview`)

- **Композиция:** 2 контрастные колонки (`grid-template-columns: repeat(2, minmax(0, 1fr))`, `gap: 16px` mobile / `24px` desktop).
- **Eyebrow:** `СУТЬ ИГРЫ` (`JetBrains Mono`, `12px`, `--text-accent-crimson`).
- **H2:** `Не вечер знакомств. А смена ритма.` + лид.
- **Левая колонка («Обычное свидание» — До):** `border-radius: 20px`, `padding: 24px/32px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, текст `--text-secondary`, иконки-маркеры `16px` SVG (приглушённый `×` / `—` цветом `--text-muted-large`).
- **Правая колонка («Игра „КУРАЖ“» — После):** `border-radius: 20px`, `padding: 24px/32px`, `background: var(--role-her-gradient)`, `border: 1px solid var(--role-her-border)`, текст `--role-her-ink`, маркеры `16px` SVG цветом `--text-accent-amber`.
- **5 строк попарно** строго по тексту [03-landing-copy.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/03-landing-copy.md).
- **Mobile (`375px`):** стек (сначала «Обычное свидание», затем «Игра „КУРАЖ“»).
- **Низ секции:** текстовая ссылка-пилюля `Посмотреть, как растёт градус` (`min-height: 44px`) → якорь `#stages`.

---

### 5.5. Секция «5 стадий сближения» (`#stages`) — Interactive Tabs

- **Верх:** Eyebrow `ПРОГРЕССИЯ`, H2 `От лёгкого флирта до момента на грани.`, лид.
- **Индикатор-лента (Tabs):** `role="tablist"`, 5 кнопок-пилюль (`border-radius: 9999px`, `min-height: 44px`, `gap: 8px`):
  - `01 · Лёгкость` · `02 · Включённость` · `03 · Тишина и Фрейм` · `04 · Допустимость` · `05 · На грани`.
  - На `375px`: аккуратный горизонтальный свайп-контейнер внутри себя (`overflow-x: auto; scrollbar-width: none; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; max-width: 100%;`), чтобы **страница целиком** не скроллилась по горизонтали.
  - Активный таб (`aria-selected="true"`): заливка `--action-primary-soft`, бордер `--text-accent-crimson`, текст `--text-primary` + **показывает прогресс-бар градуса** (`1/5 → 5/5` градиент `#E11D48 → #F59E0B → #FBBF24`).
  - Клавиатура: `ArrowLeft` / `ArrowRight` / `Home` / `End` переключают вкладки.
- **Панель активной стадии (`role="tabpanel"`):** `border-radius: 24px`, `border: 1px solid var(--border-subtle)`, `bg: var(--bg-surface-glass)`, `padding: 24px/32px`.
  - **2-колоночный макет (Desktop):** слева — визуал **`/images/stage-tension.jpg`** (`aspect-ratio: 16/10`, `border-radius: 16px`, `.editorial-media`, лёгкий сдвиг теплоты CSS-фильтра/оверлея от выбранной стадии `1..5`); справа — `ГРАДУС N/5`, бейдж доступа (`Бесплатно в старте` в янтаре для `01`, `Полная колода` для `02–05`), заголовок стадии (`Unbounded H3`), описание, карточка-пример (`border-radius: 16px`, `bg: var(--bg-surface-elevated)`, `border-left: 2px solid var(--action-amber)`).
  - Переключение таба временно подсвечивает теплоту самой секции (`data-stage="1..5"` на секции, без скачков глобального скролла).
- **Mobile (`375px`):** вертикальный стек (табы → карточка-описание → фото 4:3 → пример карты).

---

### 5.6. 4-колоночная Bento-сетка механик (2×2 + 4×1×1)

> **Математика сетки:** На десктопе — `grid-template-columns: repeat(4, minmax(0, 1fr))`, ровно **2 ряда** (`4 × 2 = 8` слотов). Ячейка №1 занимает `2×2` (4 слота слева сверху), ячейки №2–5 занимают по `1×1` (4 слота справа). **Ноль пустых дыр, ноль `grid-auto-flow: dense`, строгий DOM-порядок = приоритет.**

```
Desktop (1440px, 4 cols × 2 rows):
┌───────────────────────────┬─────────────┬─────────────┐
│                           │  2. Скрытые │  3. Прово-  │
│  1. ТАЙМЕР ТИШИНЫ         │  миссии     │  кации      │
│  [2×2 HERO + LIVE TIMER]  │  [1×1]      │  [1×1]      │
│                           ├─────────────┼─────────────┤
│  5 с · 10 с · 30 с        │  4. Микро-  │  5. Смена   │
│  SVG ring + Проверить     │  шаги       │  градуса    │
│                           │  [1×1]      │  [1×1]      │
└───────────────────────────┴─────────────┴─────────────┘

Tablet (768px, 2 cols):
[ 1. Таймер тишины (span 2) ]
[ 2. Скрытые миссии ] [ 3. Провокации ]
[ 4. Микрошаги      ] [ 5. Смена градуса ]

Mobile (375px, 1 col):
[ 1 ] -> [ 2 ] -> [ 3 ] -> [ 4 ] -> [ 5 ]
```

- **Spotlight-бордер на hover (только `@media (hover: hover) and (pointer: fine)`):**
  - При `pointermove` на контейнере `.bento-grid` обновляются `--mx` и `--my` каждой карточки относительно её `getBoundingClientRect()`.
  - Псевдоэлемент `::before` с `padding: 1px` и CSS-маской (`mask-composite: exclude`) рисует радиальное пятно `radial-gradient(360px circle at var(--mx) var(--my), rgba(245, 158, 11, 0.45), rgba(225, 29, 72, 0.25) 35%, transparent 65%)`. Это даёт ювелирную подсветку **именно грани** без неона и без перерисовки layout.
- **Ячейка 1 [HERO 2×2] — «Таймер тишины» (ЖИВОЙ ИНТЕРАКТИВНЫЙ МИНИ-ТАЙМЕР):**
  - Бейдж `КЛЮЧЕВАЯ МЕХАНИКА` (янтарная пилюля), заголовок `Таймер тишины`, описание.
  - Интерактивное SVG-кольцо (`168×168px` desktop, `144×144px` mobile, `stroke-width: 6px`, трек `--timer-track`, активная дуга `--action-amber` → `--action-primary` на последних 3 сек).
  - В центре кольца: `00:10` (`JetBrains Mono 600`, `tabular-nums`, `--fs-mono-timer`, `#F59E0B`).
  - Переключатель длительности (3 пилюли `min-height: 44px`): **`5 с` · `10 с` · `30 с`**.
  - Главная кнопка (пилюля `min-height: 44px`): `Проверить паузу` → в ходе отсчёта `Стоп · держите взгляд` → по окончании `Пауза выдержана` + мягкий haptic (`navigator.vibrate?.([30, 40, 30])` fallback).
  - Состояние хранится локально; есть `aria-live="polite"` на статусе (объявляется только старт и финал, не каждую секунду).
- **Ячейка 2 [1×1] — «Скрытые миссии»:** заголовок, короткий тезис, визуальная миниатюра заблокированной карточки (`Только для тебя` с SVG-иконкой замка/глаза, `border-radius: 12px`).
- **Ячейка 3 [1×1] — «Провокации»:** заголовок, тезис, пилюля `Ставка · без штрафов`.
- **Ячейка 4 [1×1] — «Микрошаги»:** заголовок, тезис, 5-точечный прогресс `● ● ● ○ ○` (CSS-круги, не текстовые глифы для надёжности выравнивания).
- **Ячейка 5 [1×1] — «Смена градуса»:** заголовок, тезис, компактный интерактивный степпер `−` · `3/5` · `+` (кнопки `36×36px` с hit-area `44×44px` или `44×44px` пилюли).

---

### 5.7. Блок Live Demo 3 карт (`#demo`)

- **Верх:** Eyebrow `ЖИВОЕ ДЕМО`, H2 `Почувствуй тон прямо сейчас.`, лид.
- **Переключатель `Он / Она` + фильтры:**
  - Сегментированный бар-пилюля (`border-radius: 9999px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `padding: 4px`):
    - **`Он`** (активен: фон титан `#E4E4E7`, текст `#09090B` — **15.68:1**) | **`Она`** (активен: фон вино `#2A0A14`, бордер `#FB7185`, текст `#FFE4E6` — **15.18:1**) + чипы **`Все`** / **`Общая`** (`role="radiogroup"` или `role="tablist"`).
  - **Поведение:** при переключении `Он / Она` активная сторона колоды плавно подсвечивает соответствующую карту (на десктопе — 3 карты в ряд `grid-template-columns: repeat(3, minmax(0, 1fr))`, несовпадающие приглушаются `opacity: 0.48` либо сортируются/выделяются рамкой без скрытия возможности перевернуть любую; при фильтре `Все` — все 3 карты на `opacity: 1`). На `375px` — стек из 3 карт с `gap: 16px`, либо выбранная карта сверху.
- **Каждая из 3 демо-карт (строго с 3D-флипом без `overflow: hidden`!):**
  - `perspective: 1200px` на `.demo-card-slot`, `transform-style: preserve-3d` на `.demo-card-inner`, `backface-visibility: hidden` на лице и обороте.
  - Карта 01 (`ДЛЯ НЕГО · СТАДИЯ 02 · ГРАДУС 2/5`): титановый градиент `--role-him-gradient`, рамка `--role-him-border`.
  - Карта 02 (`ДЛЯ НЕЁ · СТАДИЯ 03 · ГРАДУС 3/5`): винный градиент `--role-her-gradient`, рамка `--role-her-border`.
  - Карта 03 (`ОБЩАЯ · ПРОВОКАЦИЯ · СТАДИЯ 04 · ГРАДУС 4/5`): гибридная обсидианово-янтарная поверхность (`linear-gradient(160deg, #2A1A05 0%, #141418 100%)`, бордер `rgba(245, 158, 11, 0.30)`).
  - Лицо: метка сверху, текст задания (`--fs-task`), внизу пилюля `Открыть подачу` (`min-height: 44px`).
  - Оборот: заголовок `ПОДСКАЗКА ПОДАЧИ`, текст подачи, микроподпись `Пропустить — это правило` (`--text-muted-aa`), пилюля `Вернуться к карте`.
  - Минимальная высота: `min-height: 320px` (растягивается, чтобы на 375px текст никогда не обрезался).
- **Плашка выхода под картами:** `border-radius: 20px`, `padding: 24px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, текст `Почувствовали сдвиг? В полной игре таких ходов — на весь вечер.` + Primary CTA пилюля `Поднять градус` + микротекст `Открывает Telegram · 1-я стадия бесплатно`.

---

### 5.8. Секция «Две роли — один ритм» (Roles + `/images/roles-duet.jpg`)

- **Заголовок:** Eyebrow `ДИНАМИКА`, H2 `Две роли — один ритм.`, лид.
- **Композиция (Desktop):**
  - Сверху (или фоном на широком контейнере): единый кадр **`/images/roles-duet.jpg`** (`aspect-ratio: 16/9` на мобильных, `max-height: 420px; width: 100%` на десктопе, `border-radius: 24px`, `.editorial-media`, `border: 1px solid var(--border-subtle)`). Подчёркивает дуальный свет — холодный титан слева и тёплый гранат справа. **Никаких маскотов или векторных человечков.**
  - Под фото (или с лёгким перекрытием `margin-top: -32px` только на desktop ≥1024px): 2 контрастные карточки (`grid-template-columns: repeat(2, minmax(0, 1fr))`, `gap: 24px`, `border-radius: 24px`, `padding: 32px`):
    - **Карточка А («Он ведёт фрейм»):** `--role-him-gradient`, `--role-him-border`, маркер `01 / ВЕКТОР` (`JetBrains Mono`, `#A1A1AA`), 3 буллета, нижняя строка `Задача — создать пространство...`.
    - **Карточка Б («Она задаёт глубину»):** `--role-her-gradient`, `--role-her-border`, маркер `02 / ОТКЛИК` (`JetBrains Mono`, `#FB7185`), 3 буллета, нижняя строка `Задача — поймать искру...`.
- **Общая подпись под карточками:** по центру, `max-width: 60ch`, `--text-secondary`.
- **Mobile (`375px`):** фото `16:9` → Карточка А → Карточка Б (без отрицательного margin).

---

### 5.9. Сплит-блок «Зачем Telegram Mini App» (Why TMA)

- **Сетка (Desktop):** `grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 64px; align-items: center`.
- **Слева:** статичный/декоративный стилизованный фрейм смартфона (`max-width: 320px`, `border-radius: 24px`, `border: 1px solid var(--border-strong)`, `bg: var(--bg-canvas)`), показывающий превью мини-интерфейса `/app/` (верхний бар + шкала Куража + 1 мини-карта).
- **Справа:** Eyebrow `ФОРМАТ`, H2 `Открывается быстрее, чем приносят меню.`, лид, сетка 2×2 из 4 преимуществ (`border-radius: 16px`, `padding: 20px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, векторная SVG-иконка `20px` в оттенке `--text-accent-amber`), примечание про browser fallback, Primary CTA `Запустить в Telegram` + микротекст.
- **Mobile (`375px`):** текст → 4 карточки преимуществ в 1 колонку → превью смартфона (или компактный фрейм `max-width: 280px`).

---

### 5.10. Секция «Сценарии»

- **Заголовок:** Eyebrow `СЦЕНАРИИ`, H2 `Под любой градус вечера.`, лид.
- **Сетка:** Desktop — 3 равные колонки (`gap: 24px`); Tablet — 2+1 (или 3 узкие? лучше `repeat(2, minmax(0,1fr))`, третья `grid-column: span 2` для ровного края); Mobile — 1 колонка (`gap: 16px`).
- **Карточка сценария (`border-radius: 20px`, `padding: 24px`, `bg: var(--bg-surface-glass)`, `border: 1px solid var(--border-subtle)`):**
  - Точка входа (пилюля `JetBrains Mono`, `12px`, `border: 1px solid var(--border-subtle)`): `Старт: стадия 01 · 15–30 мин` и т. д.
  - Заголовок (`Unbounded H3`), описание (`--text-secondary`), блок `Что включит игра:` (`--text-muted-aa` лейбл + `--text-primary` суть).
  - Внизу (прижато через `margin-top: auto`): Secondary CTA пилюля `Попробовать карту` (`min-height: 44px`, прокручивает к `#demo` или запускает `/app/?stage=N`).

---

### 5.11. Секция отзывов (стиль Telegram-сообщений)

- **Заголовок:** Eyebrow `ОБРАТНАЯ СВЯЗЬ`, H2 `«В какой-то момент мы просто перестали листать.»`, лид.
- **Сетка:** Desktop — `2×2` (`gap: 20px`); Tablet — `2×2` (`gap: 16px`); Mobile — 1 колонка (`gap: 16px`).
- **Стиль пузыря (`.tg-bubble`):** `background: var(--bg-surface-elevated)`, `border: 1px solid var(--border-subtle)`, `border-radius: 20px 20px 20px 8px`? *Строгое соблюдение правила геометрических радиусов контейнера:* **`border-radius: 20px`** со сдержанным тонким хвостом-акцентом (либо ровный `20px` + верхняя шапка с аватаром-инициалом, именем и временем `JetBrains Mono 12px` `--text-muted-aa`).
- **Акценты внутри текста:** выделенная главная фраза — `font-weight: 600; color: var(--text-primary)`.
- **Реакции (пилюли `9999px`):** `height: 32px` (визуал, клик-абсолют не обязателен, либо интерактивный toggle с `min-height: 36px` / `44px` hit-area), `padding: 0 12px`, `bg: rgba(255,255,255,0.05)`, `border: 1px solid var(--border-subtle)`. Используем **исключительно** заложенные в бренд-бриф реакции **`🔥`** и **`😈`** + `tabular-nums` счётчик (например: `🔥 14` · `😈 6`). *Нажатие локально инкрементирует реакцию в демо-режиме (визуальная живость).*
- **Заметка для запуска (внутренний коммент для разработчика, НЕ рендерится в UI):** имена/тексты/числа реакций помечены в `03-landing-copy.md` §16 как черновики — перед боевым трафиком заменить на согласованные отзывы.

---

### 5.12. Секция «Тарифы» (`#pricing` — 3 колонки, честная матрица)

- **Заголовок:** Eyebrow `ДОСТУП`, H2 `Начни бесплатно. Плати, если поймал искру.`, лид.
- **Сетка (Desktop):** `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; align-items: stretch;`
- **Карточки (`border-radius: 24px`, `padding: 32px`, `display: flex; flex-direction: column`):**
  1. **Лёгкий старт (`0 ₽`):** `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, кнопка Secondary pill `Открыть бесплатно`.
  2. **Полная колода (`490 ₽`, ЦЕНТР, ВЫДЕЛЕННАЯ):**
     - `background: var(--pricing-feat-bg)`, `border: 1px solid var(--pricing-feat-bd)`, на десктопе лёгкий подъём `transform: translateY(-8px)` + мягкая тень `0 24px 64px -20px rgba(225, 29, 72, 0.25)`.
     - Сверху пилюля-бейдж: **`ВЫБОР КУРАЖА`** (`bg: var(--action-amber-surface)`, `color: var(--text-accent-amber)`, `border: 1px solid var(--badge-amber-bd)`).
     - Доминирующая кнопка Primary pill `#E11D48` / `#FFFFFF`: `Открыть полную колоду`.
  3. **Вечер без границ (`990 ₽`):** `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, кнопка Secondary pill `Выбрать клубный доступ`.
- **Единые строки сравнения (4 строки, одинаковая структура во всех 3 карточках):** `Стадии`, `Механики`, `Режим`, `Обновления и клуб`. Разделитель: `1px solid var(--border-subtle)`, отступ `padding-block: 12px`.
- **Цена:** `Unbounded 700`, `40px`, `tabular-nums`, неразрывный пробел `0 ₽` / `490 ₽` / `990 ₽`. **Без** зачёркнутых «старых цен», скидочных процентов и таймеров дефицита.
- **Tablet (`768px`):** 1 или 3 узких? На `768px` 3 колонки по ~220px сожмут текст; лучше **`grid-template-columns: 1fr` (или 2+1, где `ВЫБОР КУРАЖА` стоит первым или full-width)**. На `Mobile (375px)`: вертикальный стек — **`order: -1`** выносит `ВЫБОР КУРАЖА` первым либо сохраняет честную лестницу `0 ₽ → 490 ₽ → 990 ₽` (рекомендована лестница `0 → 490 → 990`, без искусственных манипуляций).
- **Строка снятия риска под тарифами:** по центру, `--text-muted-aa`, `14px`.

---

### 5.13. Секция FAQ Accordion (6 вопросов)

- **Ширина:** `max-width: 760px; margin-inline: auto;` (удерживает комфортную длину строки `≤ 62ch`).
- **Строка-элемент (`.faq-item`):** `border-radius: 16px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `gap: 12px` между пунктами. Открытый пункт: `border-color: var(--border-strong)`.
- **Кнопка-вопрос (`<button aria-expanded aria-controls>`):** `width: 100%; min-height: 56px; padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; gap: 16px; text-align: left;`. Иконка `+` (SVG `20×20px`, поворачивается на `45deg` при открытии, `var(--dur-card)`).
- **Раскрытие без рывка layout (CSS Grid trick):**
  ```css
  .faq-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--dur-card) var(--ease-editorial);
  }
  .faq-panel[data-open="true"] {
    grid-template-rows: 1fr;
  }
  .faq-panel__inner {
    overflow: hidden;
  }
  ```
- Все **6 вопросов** из [03-landing-copy.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/03-landing-copy.md) §13. Первые вопросы можно оставить закрытыми (чистый ритм), допускается одновременное или одиночное раскрытие.

---

### 5.14. Финальный CTA-экран + QR-код

- **Контейнер:** `border-radius: 24px`, `border: 1px solid var(--border-strong)`, `padding: 64px 48px` (desktop) / `32px 20px` (mobile), фон — `radial-gradient(ellipse 80% 100% at 10% 10%, rgba(225, 29, 72, 0.16), transparent 60%), var(--bg-surface)`.
- **Сетка (Desktop):** `grid-template-columns: minmax(0, 1.4fr) auto; gap: 48px; align-items: center`.
- **Слева:** Eyebrow `СЛЕДУЮЩИЙ ХОД`, H2 `Обычных свиданий и так хватает.`, подзаголовок, кнопки (`Запустить в Telegram` Primary pill + `Открыть карту в браузере` Secondary pill), микротекст снятия трения.
- **Справа (Desktop / Tablet ≥ 768px):** QR-блок:
  - Чистая высококонтрастная подложка `#FAFAFA` (`padding: 16px`, `border-radius: 16px`, `width: 192px; height: 192px`, inline SVG QR-код `#09090B`, обязательная **quiet zone** `≥ 12px` вокруг матрицы для мгновенного распознавания камерой iOS/Android).
  - Подпись снизу (`12px`, `--text-muted-aa`, `text-align: center`, `max-width: 192px`): `Наведи камеру — откроется в Telegram за пару секунд`.
- **Mobile (`< 768px`):** QR-блок скрыт (`display: none`), так как пользователь уже на телефоне и тапает прямую кнопку.

---

### 5.15. Footer `18+` и юридические модалки

- **Футер:** `border-top: 1px solid var(--border-subtle)`, `padding-block: 48px 32px` (на mobile снизу дополнительный `padding-bottom: calc(88px + env(safe-area-inset-bottom))`).
  - Сетка (Desktop): 4 колонки (`1.6fr 1fr 1fr 1fr`, `gap: 32px`). Tablet: `2×2`. Mobile: `1` колонка (`gap: 24px`).
  - Колонка 1: вордмарк `КУРАЖ` + пилюля `18+` (`bg: var(--action-amber-surface)`, `color: var(--text-accent-amber)`) + строка `Игра про внимание, паузу и честный флирт. Не заменяет согласие двух взрослых людей.` (`--text-muted-aa`, `14px`).
  - Колонка 2 (Продукт): `Суть`, `Стадии`, `Демо`, `Доступ`.
  - Колонка 3 (Связь): `Telegram-бот`, `Канал «КУРАЖ»`, `Поддержка`.
  - Колонка 4 (Документы — открывают модалки): `Правила игры`, `Согласие и границы`, `Конфиденциальность`.
  - Нижняя строка: `© 2026 КУРАЖ · 18+` (`--text-muted-aa`, `12px`).
  - Все ссылки имеют `min-height: 44px` на мобильных (через `display: inline-flex; align-items: center`).
- **Модальные окна (`Правила игры`, `Согласие и границы`, `Конфиденциальность`):**
  - Реализация через нативный `<dialog>` (или focus-trapped `role="dialog" aria-modal="true"`).
  - Стили: `max-width: 560px; width: calc(100% - 32px); border-radius: 24px; background: var(--modal-bg); border: 1px solid var(--modal-bd); padding: 24px/32px; color: var(--text-primary);` + `::backdrop { background: var(--bg-scrim); backdrop-filter: blur(8px); }`.
  - Закрытие: кнопка-крестик (`44×44px`, `aria-label="Закрыть"`), клик по backdrop, клавиша `Escape`. При закрытии фокус возвращается на открывшую ссылку.
  - Тексты — дословно из [03-landing-copy.md](file:///c:/Users/geral/Desktop/antigravity/kurazh-game/docs/03-landing-copy.md) §15.

---

## 6. Спецификация Telegram Mini App `/app/`

### 6.1. Общая оболочка и Desktop Obsidian Frame

- **Mobile (`≤ 480px`):** приложение занимает `100%` ширины и `height: var(--tg-viewport-stable-height, 100dvh)`. Никакой лишней прокрутки страницы; всё управление в нижней зоне досягаемости большого пальца.
- **Desktop / Tablet (`> 480px`):** приложение центрируется в **стильной обсидиановой рамке**:
  ```css
  .tma-viewport {
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: var(--space-6);
    background: var(--bg-canvas);
  }
  .tma-shell {
    width: 100%;
    max-width: var(--tma-frame-max-w); /* 480px */
    min-height: min(860px, calc(100dvh - var(--space-12)));
    max-height: calc(100dvh - var(--space-12));
    border-radius: var(--tma-frame-radius); /* 24px */
    border: 1px solid var(--border-strong);
    background: var(--heat-bg-tint);
    box-shadow: 0 32px 96px -24px rgba(0, 0, 0, 0.90), inset 0 1px 0 var(--border-highlight);
    display: flex;
    flex-direction: column;
    position: relative;
    /* NOTE: overflow-x: clip only — NEVER overflow: hidden if a 3D card extends out */
    overflow-x: clip;
  }
  ```
- На desktop сбоку от рамки допустимы только тихий ambient-свет текущего `data-stage="1..5"` и минимальная подпись `Открыть на смартфоне` / ссылка назад на `/` (без баннеров).

### 6.2. Интеграция `Telegram.WebApp` SDK + Browser Fallback

| Метод / Свойство SDK | Назначение в `/app/` | Поведение в Browser Fallback |
|---|---|---|
| `tg.ready()` | Сообщает клиенту, что UI готов | No-op |
| `tg.expand()` | Разворачивает Mini App на полную высоту | Используется `100dvh` |
| `tg.disableVerticalSwipes()` | Защищает игровые свайпы от случайного закрытия шторки TMA | `touch-action: pan-y` / `none` только на самой карте |
| `tg.setHeaderColor('#09090B')` / `setBackgroundColor('#09090B')` | Синхронизация обсидиановой темы с chrome Telegram | `<meta name="theme-color" content="#09090B">` |
| `tg.BackButton.show() / hide() / onClick()` | Нативная кнопка «Назад» в шапке Telegram | Отображается собственная SVG-кнопка «Назад» (`44×44px`) в `TmaHeader` |
| `tg.HapticFeedback.impactOccurred('light' \| 'medium')` | Отклик на переворот карты, свайп, выбор роли, переключение стадии | `navigator.vibrate?.(15)` на поддерживаемых Android + мягкий CSS scale pulse |
| `tg.HapticFeedback.notificationOccurred('success')` | Финал «Таймера тишины», завершение стадии | Визуальный янтарный импульс кольца + `aria-live` |
| `tg.HapticFeedback.selectionChanged()` | Переключение `Он / Она`, пресетов `30 / 45 / 60 сек` | Визуальный highlight |
| `tg.viewportStableHeight` | Фиксация реальной высоты при появлении/скрытии chrome Telegram | `100dvh` |
| `env(safe-area-inset-*)` | Защита от выреза камеры (Dynamic Island / notch) и Home Indicator | Автоматический fallback к `--space-3` / `--space-4` |

### 6.3. Компонент `TmaHeader`

Фиксированная верхняя строка внутри `.tma-shell`:
- **Отступы:** `padding: var(--tma-safe-top) var(--tma-safe-right) var(--space-3) var(--tma-safe-left)`.
- **Высота рабочей зоны:** `56–64px`, `border-bottom: 1px solid var(--border-subtle)`, `background: rgba(9, 9, 11, 0.72)`, `backdrop-filter: blur(16px)`.
- **Структура (3 зоны):**
  1. **Слева (`44×44px`):** кнопка «Назад» (`BackButton fallback` — отображается, если нет нативной `tg.BackButton` или пользователь внутри `TmaGameScreen` / `TmaSummaryScreen` и хочет вернуться к выбору стадии / на `/`). На `TmaStartScreen` в браузере может вести на `/` (`← Лендинг`).
  2. **Центр (гибкий):**
     - Строка 1: компактный индикатор **5 стадий** (`5` сегментов/точек, текущий сегмент — `#F59E0B` вытянут в пилюлю `20×4px`, пройденные — `#E11D48`, будущие — `rgba(255,255,255,0.16)`) + текстовый лейбл `03 / 05` (`JetBrains Mono 12px`, `tabular-nums`, `--text-secondary`).
     - Строка 2: **Шкала «Уровень Куража»** (`height: 6px`, `border-radius: 9999px`, трек `rgba(255,255,255,0.08)`, заполнение `linear-gradient(90deg, #E11D48 0%, #F59E0B 75%, #FBBF24 100%)` — `transition: width 480ms var(--ease-editorial)`). Рядом справа подпись в `%` или ступени (`#F59E0B`, `JetBrains Mono 12px`, `tabular-nums`).
  3. **Справа (`44×44px`):** иконка-кнопка быстрого вызова кругового **«Таймера тишины»** (SVG `Clock` / `Timer`, `aria-label="Открыть таймер тишины"`).
- **Валидация:** контраст иконок `≥ 7:1` (`#FAFAFA`), активный индикатор `#F59E0B` (`9.26:1`).

### 6.4. Компонент `TmaStartScreen` (Выбор стадии и правило согласия)

```
┌─────────────────────────────────┐
│ ←   [••━••] 01/05   ██████ 20%  ⏱│  TmaHeader
├─────────────────────────────────┤
│                                 │
│  КУРАЖ●                 [18+]   │
│  Выберите градус вечера         │
│                                 │
│  ┌───────────────────────────┐  │
│  │ 01  Лёгкость       ОТКРЫТО│  │  active / free (border amber)
│  │ Снятие зажима и азарт     │  │
│  └───────────────────────────┘  │
│  ┌───────────────────────────┐  │
│  │ 02  Включённость      🔒  │  │  locked (muted, tappable->demo)
│  └───────────────────────────┘  │
│  ┌───────────────────────────┐  │
│  │ 03  Тишина и Фрейм    🔒  │  │
│  └───────────────────────────┘  │
│  ┌───────────────────────────┐  │
│  │ 04  Допустимость      🔒  │  │
│  └───────────────────────────┘  │
│  ┌───────────────────────────┐  │
│  │ 05  На грани          🔒  │  │
│  └───────────────────────────┘  │
│                                 │
│  ┌───────────────────────────┐  │
│  │ [i] Любую карту можно     │  │  Consent banner (always visible)
│  │ пропустить в один тап —   │  │
│  │ без объяснений и обид.    │  │
│  └───────────────────────────┘  │
│                                 │
│  [ Открыть демо всех 5 стадий ] │  1-tap Stakeholder Demo Unlock
│  ( Начать стадию 01. Лёгкость ) │  Primary CTA (#E11D48 / #FFFFFF)
└─────────────────────────────────┘
```

- **Карточки стадий (`5` строк, `border-radius: 16px`, `min-height: 64px`, `padding: 16px`, `gap: 12px`):**
  - `01. Лёгкость`: открыта бесплатно; пилюля-бейдж `БЕСПЛАТНО` (`--action-amber-surface` / `#F59E0B`), левый акцентный маркер, чёткая читаемость.
  - `02–05`: аккуратный SVG-замок `Lock` (`18×18px`, `--text-muted-aa`) справа, без агрессивных красных плашек и попапов оплаты. Тап по заблокированной стадии мягко подсвечивает кнопку демо-режима (или открывает компактную подсказку: `Стадия входит в полную колоду — или включите демо`).
- **1-tap кнопка для заказчика / ревью:** **`Открыть демо всех 5 стадий`** (`min-height: 44px`, `border-radius: 9999px`, `border: 1px dashed rgba(245, 158, 11, 0.45)`, `color: var(--text-accent-amber)`, `background: rgba(42, 26, 5, 0.55)`).
  - При нажатии: мгновенно снимает замки на стадиях `02–05` (локальный флаг `demoAllUnlocked = true` в `localStorage`/state), меняет текст кнопки на `Демо-доступ активен · сбросить замки`, запускает `HapticFeedback.notificationOccurred('success')`.
- **Блок правила границ и согласия:** `border-radius: 16px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`, `padding: 12px 16px`, текст `14px`, `--text-secondary`: *«Любую карту можно пропустить в один тап — без объяснений, вопросов и обид.»*
- **Нижний CTA-док (Thumb Zone):** закреплён снизу с `padding-bottom: var(--tma-safe-bottom)`. Основная кнопка **`Начать стадию 01`** (`height: 52px`, `pill`, `#E11D48` / `#FFFFFF`).

### 6.5. Компонент `TmaGameScreen` (1-пальцевый игровой цикл)

Проектируется строго под **хват одной рукой** (все частые действия в нижних `60%` экрана):

```
┌─────────────────────────────────┐
│ ←   [••━••] 03/05   ██████ 60%  ⏱│  TmaHeader
├─────────────────────────────────┤
│     ( ОН )   |   ( ОНА )        │  Role Switcher (pill, min-h 44px)
│         Карта 4 из 12           │  tabular-nums, --text-muted-aa
│                                 │
│  ┌───────────────────────────┐  │
│  │  СТАДИЯ 03 · ДЛЯ НЕЁ      │  │  3D Flip Card (Pointer Events)
│  │                           │  │  ← Swipe Left:  Пропустить
│  │  Пять секунд без звука.   │  │  → Swipe Right: Выполнено
│  │  Подвинь стул на полшага  │  │  Tap:           3D Flip
│  │  ближе и не объясняй      │  │
│  │  зачем.                   │  │
│  │                           │  │
│  │  [ Запустить таймер 30с ] │  │  Contextual (silence cards)
│  │   Тап — подсказка подачи  │  │
│  └───────────────────────────┘  │
│                                 │
│  [ Пропустить ]   [ Выполнено ] │  WCAG 2.2 AA buttons (min-h 48px)
│  [ Скрытая миссия ] [ Итог ]    │  Secondary row (min-h 44px)
└─────────────────────────────────┘
```

#### Жесты (Pointer Events) + Обязательная доступная альтернатива (WCAG 2.2 AA)
- **Определение жеста (без конфликта tap vs drag):**
  - `pointerdown`: сохраняем `startX`, `startY`, `pointerId`; `setPointerCapture(pointerId)`.
  - `pointermove`: вычисляем `dx = clientX - startX`, `dy = clientY - startY`.
    - Если `Math.abs(dx) > 8px` и `Math.abs(dx) > Math.abs(dy)`: активируется режим свайпа. Карта следует за пальцем: `transform: translate3d(${dx}px, ${Math.min(Math.abs(dx) * 0.08, 12)}px, 0) rotate(${dx * 0.04}deg)`.
    - **Визуальные штампы-индикаторы на краях карты (плавно появляются с `opacity = clamp(|dx| / 100, 0, 1)`):**
      - Свайп влево (`dx < -24`): тихая титановая метка `ПРОПУСТИТЬ` (`border: 1px solid var(--border-strong)`, `--text-primary` — **без** красного штрафа!).
      - Свайп вправо (`dx > 24`): янтарная/карминовая метка `ВЫПОЛНЕНО` (`border: 1px solid var(--action-amber)`, `#F59E0B`).
  - `pointerup`:
    - Если `dx <= -90px` (или скорость выброса `vx < -0.5px/ms`): карточка плавно улетает влево (`-120%`, `260ms`), **нейтрально** логируется `skipped += 1`, без штрафов/замечаний приходит следующая карта (`HapticFeedback.impactOccurred('light')`).
    - Если `dx >= 90px` (или `vx > 0.5px/ms`): карточка улетает вправо (`+120%`, `260ms`), логируется `completed += 1`, растёт «Уровень Куража» (`HapticFeedback.impactOccurred('medium')`).
    - Если `|dx| < 8px && |dy| < 8px`: трактуется как **Тап → 3D-переворот** (`rotateY(180deg)`, `560ms`, `HapticFeedback.impactOccurred('light')`).
    - Иначе: пружинный возврат в `0` (`320ms var(--ease-spring)`).
  - **Критическое правило 3D:** свайп-обёртка `.card-drag-layer` (`translate3d` + `rotate`) и 3D-флип-обёртка `.flip-card` (`rotateY` + `preserve-3d`) **разделены на два вложенных слоя** и ни один из них **НЕ** имеет `overflow: hidden`!
- **Обязательные кнопочные и клавиатурные альтернативы (WCAG 2.2 AA Dragging Movements):**
  - Кнопка `Пропустить` (`min-height: 48px`, пилюля, нейтральная обводка) — `ArrowLeft`.
  - Кнопка `Выполнено` (`min-height: 48px`, пилюля, Primary `#E11D48` / `#FFFFFF`) — `ArrowRight`.
  - Переворот карты по клику / `Space` / `Enter`.
- **Переключатель `Он / Она`:** сверху под `TmaHeader`, пилюля `min-height: 44px`, мгновенно меняет тему активной карты (`role-him-gradient` ↔ `role-her-gradient`) и подбирает карты для выбранного игрока (`HapticFeedback.selectionChanged()`).
- **Контекстный вызов кругового «Таймера тишины» (30 / 45 / 60 сек):**
  - На картах тишины прямо внутри лицевой/оборотной стороны появляется янтарная пилюля `Таймер тишины · 30/45/60 с` (`min-height: 44px`).
  - Также доступен из `TmaHeader` на любом ходу.
  - **Оверлей таймера (`SilenceTimerOverlay`):**
    - Полупрозрачный scrim `var(--bg-scrim)` + `backdrop-filter: blur(12px)`, центр — карточка `border-radius: 24px`, `padding: 32px 24px`.
    - Крупное SVG-кольцо (`200×200px`, `stroke-width: 8px`, `stroke-linecap: round`, `stroke-dashoffset` плавно убывает `requestAnimationFrame` с точностью по `performance.now()`).
    - Внутри: `00:30` / `00:45` / `01:00` (`JetBrains Mono 600`, `40px`, `tabular-nums`, `#F59E0B`).
    - Выбор пресета (3 пилюли `min-height: 44px`): **`30 с` · `45 с` · `60 с`**.
    - Контролы: **`Старт / Пауза`** (Primary pill `52px`), **`Сброс`** и **`Закрыть`** (`min-height: 44px`).
    - Финал `00:00`: мягкая пульсация кольца `#F59E0B → #E11D48`, `HapticFeedback.notificationOccurred('success')`, текст `Пауза выдержана. Возвращайтесь к карте`.
- **Нижний вспомогательный ряд (Thumb Zone, `padding-bottom: var(--tma-safe-bottom)`):**
  - **`Скрытая миссия`** (пилюля `min-height: 44px`, SVG `EyeOff`, открывает `HiddenMissionSheet`).
  - **`Итог вечера`** (пилюля `min-height: 44px`, SVG `Sparkles` / `Flag`, открывает `TmaSummaryScreen`).
- **Охлаждение градуса:** в углу карточки или через быстрое меню стадии в `TmaHeader` доступно тихое снижение на 1 стадию назад (`← Стадия ниже`, без уведомлений и упрёков).

### 6.6. Компонент `HiddenMissionSheet` (Приватный Bottom Sheet)

Решает главную задачу приватности при игре с **одного телефона**: партнёр не должен случайно прочесть секретную миссию на экране.

- **Геометрия:** Bottom Sheet, прижат к низу `.tma-shell`, `border-radius: 24px 24px 0 0`, `background: var(--sheet-bg)`, `border-top: 1px solid var(--sheet-bd)`, `padding: 12px 24px var(--tma-safe-bottom)`.
- **Grab handle:** `40×4px`, `border-radius: 9999px`, `rgba(255,255,255,0.22)`, по центру. Свайп вниз > `80px` закрывает шторку.
- **Сценарий защиты от подглядывания:**
  - По умолчанию текст миссии **размыт** (`filter: blur(12px); user-select: none; opacity: 0.45`) и накрыт карточкой с замком `Только для тебя · ОН` (или `ОНА`).
  - **Основной жест — Удержание (`pointerdown` → удерживать):** при нажатии и удержании кнопки-пилюли **`Удерживай, чтобы прочесть`** (`height: 52px`, `pill`, `touch-action: none`) текст плавно проясняется (`180ms`), а вокруг кнопки бежит тонкое кольцо/прогресс. Как только палец отпущен (`pointerup` / `pointercancel` / `pointerleave`) — текст **мгновенно** снова уходит в blur (`90ms`), `HapticFeedback.impactOccurred('light')`.
  - **Доступная альтернатива (WCAG / клавиатура):** рядом или в подзаголовке — переключатель **`Показать / Скрыть`**, позволяющий открыть миссию одним нажатием (для пользователей клавиатуры, скринридеров или одной руки на столе).
  - Под миссией: микроподпись `Никому не рассказывай — второй игрок почувствует эффект, но не узнает правило.` (`--text-muted-aa`, `12px`).
- **Закрытие:** кнопка `Спрятать` (`height: 48px`, `pill`, Secondary) или клик по backdrop / `Escape`.

### 6.7. Компонент `TmaSummaryScreen` («Итог вечера»)

Лучший финал игры по стратегии (`01-strategy.md`) — вовремя отпустить пару в живой момент.

- **Верх:** `TmaHeader` (с кнопкой возврата на экран игры/старта).
- **Герой-блок («Ранг Куража»):**
  - `border-radius: 24px`, `background: linear-gradient(160deg, var(--p-wine-900) 0%, var(--bg-surface) 100%)`, `border: 1px solid var(--role-her-border)`, `padding: 32px 24px`, `text-align: center`.
  - Янтарная пилюля-бейдж: `ИТОГ ВЕЧЕРА`.
  - Заголовок (`Unbounded 700`, `24px`, `#FAFAFA`) — вычисляемый **Ранг Куража** (пример лестницы по max-стадии / выполненным картам):
    - `Искра` (старт на `01`, 1–4 выполненных)
    - `Игрок` (достигнута `02` или 5+ выполненных)
    - `Держит фрейм` (достигнута `03` или выдержан таймер тишины)
    - `На высокой частоте` (достигнута `04`)
    - `Кураж на грани` (достигнута `05`)
  - Подпись (`14px`, `--text-secondary`): *«А теперь — лучший ход: отложите телефоны.»*
- **Статистика сессии (сетка 2×2, `gap: 12px`, `border-radius: 16px`, `padding: 16px`, `bg: var(--bg-surface)`, `border: 1px solid var(--border-subtle)`):**
  - `Выполнено` (`JetBrains Mono`, `28px`, `#F59E0B`, `tabular-nums`)
  - `Пропущено` (`JetBrains Mono`, `28px`, `#A1A1AA` — **строго нейтральный цвет и тон, без стыда и красных иконок!**)
  - `Пройдено стадий` (`JetBrains Mono`, `28px`, `#FAFAFA`, формат `3 / 5`)
  - `Паузы тишины` (`JetBrains Mono`, `28px`, `#FB7185`, формат `02:15` или число выдержанных таймеров)
- **Нижний блок действий (Thumb Zone, `gap: 12px`, `padding-bottom: var(--tma-safe-bottom)`):**
  - Primary CTA (пилюля `52px`, `#E11D48` / `#FFFFFF`): **`Сыграть ещё`** (сброс текущей сессии и переход на `TmaStartScreen`).
  - Secondary CTA (пилюля `48px`, обводка `--border-strong`, `#FAFAFA`): **`Поделиться`** (вызов `navigator.share` / `tg.shareMessage` при наличии, иначе копирование короткого текста с рангом в буфер обмена + toast `Скопировано — отправьте в Telegram`).

---

## 7. Матрица состояний ключевых компонентов

| Компонент | Default | Hover (pointer: fine) | Active / Pressed | Focus-Visible | Disabled |
|---|---|---|---|---|---|
| **Primary CTA (`#E11D48`)** | Bg `#E11D48`, Fg `#FFFFFF`, shadow CTA | Bg `#BE123C` | Bg `#9F1239`, `scale(0.985)` | `outline: 2px solid #FBBF24; offset: 3px` | Opacity `0.45`, `cursor: not-allowed`, no shadow |
| **Secondary CTA** | Bg `rgba(255,255,255,0.04)`, Bd `white/14%`, Fg `#FAFAFA` | Bg `rgba(255,255,255,0.08)`, Bd `white/24%` | Bg `rgba(255,255,255,0.12)`, `scale(0.985)` | `outline: 2px solid #FBBF24; offset: 3px` | Opacity `0.45` |
| **Stage Tab / Filter Chip** | Bg `#141418`, Bd `white/8%`, Fg `#A1A1AA` | Bg `#18181D`, Fg `#FAFAFA` | `scale(0.98)` | `outline: 2px solid #FBBF24; offset: 2px` | Opacity `0.4` |
| **Stage Tab (Selected)** | Bg `crimson/16%`, Bd `#F43F5E`, Fg `#FAFAFA` | Bg `crimson/22%` | `scale(0.98)` | `outline: 2px solid #FBBF24; offset: 2px` | — |
| **Bento Card** | Bg `glass`, Bd `white/8%` | Spotlight border (`amber/45%` → `crimson/25%`) | — | `border-color: #FBBF24` (если кликабельно) | — |
| **Role Switcher «Он»** | Active: Bg `#E4E4E7`, Fg `#09090B` | Inactive: Fg `#FAFAFA` | `scale(0.98)` | `outline: 2px solid #FBBF24; offset: 2px` | — |
| **Role Switcher «Она»** | Active: Bg `#2A0A14`, Bd `#FB7185`, Fg `#FFE4E6` | Inactive: Fg `#FAFAFA` | `scale(0.98)` | `outline: 2px solid #FBBF24; offset: 2px` | — |
| **TMA Locked Stage (`02–05`)** | Opacity `0.78`, lock `#8A8A94`, Bd `white/8%` | Bd `amber/30%` | `scale(0.99)` (мягкий фокус на Demo button) | `outline: 2px solid #FBBF24; offset: 2px` | — |

---

## 8. Чек-лист UI/UX и Accessibility перед сдачей разработки

### 375px & Responsive
- [ ] `document.documentElement.scrollWidth <= window.innerWidth` на `375px`, `768px`, `1440px` (ни одной выпирающей кнопки, карточки, SVG или QR).
- [ ] `overflow-x: clip` (НЕ `hidden`) на обёртках страниц — `position: sticky` у хедера работает.
- [ ] На 3D-флип картах (Hero, Live Demo, `TmaGameScreen`) и всех их непосредственных родителях **отсутствует `overflow: hidden`**.
- [ ] На `375px` мобильный нижний бар не перекрывает последние строки футера (`padding-bottom` с `env(safe-area-inset-bottom)`).
- [ ] Горизонтальный скролл табов стадий замкнут внутри `role="tablist"` и не двигает страницу.

### Контраст, типографика и токены
- [ ] В компонентах нет raw hex — только CSS variables слоя `Component`/`Semantic`.
- [ ] Все отступы кратны `4px / 8px`; все пилюли (`9999px`) используются только для действий, чипов, табов и бейджей; контейнеры строго `12/16/20/24px`.
- [ ] На `#E11D48` стоит `#FFFFFF` (`4.70:1`); мелкий кармин `<18px` — `#F43F5E`; мелкий muted `<18px` — `#8A8A94`.
- [ ] Подгружены `Unbounded`, `Manrope`, `JetBrains Mono` (кириллица); все таймеры и счётчики имеют `font-variant-numeric: tabular-nums`.
- [ ] Нет неонового циана/мадженты, градиентного текста, котиков/маскотов и чужой палитры `совпали.рф`.

### Интерактивность, TMA и WCAG
- [ ] Все тач-таргеты в `/` (mobile) и `/app/` имеют размер **`≥ 44×44px`**.
- [ ] Свайпы `TmaGameScreen` (влево = Пропустить, вправо = Выполнено) продублированы кнопками и клавишами (`ArrowLeft`, `ArrowRight`, `Space`).
- [ ] `HiddenMissionSheet` поддерживает и удержание (`pointerdown`/`pointerup`), и доступный `tap`-переключатель для клавиатуры/скринридеров.
- [ ] В `TmaStartScreen` стадия `01` открыта, `02–05` с замком, работает 1-tap кнопка `Открыть демо всех 5 стадий`.
- [ ] Таймер тишины работает и в Bento (`5/10/30 с`), и в круговом оверлее `/app/` (`30/45/60 с`).
- [ ] `Telegram.WebApp` SDK безопасно вызывается через optional chaining (`window.Telegram?.WebApp`), browser fallback запускается без ошибок в консоли.
- [ ] `@media (prefers-reduced-motion: reduce)` отключает 3D-вращение (замена на crossfade), сдвиг ambient-орбов и анимацию тикера.
- [ ] Все 4 изображения используют точные пути: `/images/hero-atmosphere.jpg`, `/images/stage-tension.jpg`, `/images/roles-duet.jpg`, `/images/og-cover.png`.
