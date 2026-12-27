# 02. Визуальное ДНК и бренд-токены — «КУРАЖ» (18+)

> **Версия:** 1.0 (Source of Truth для сайта `/` и Telegram Mini App `/app/`)
> **Владелец роли:** `brand-creative` (слот #9)
> **Эстетический код:** Low-key Nocturnal Editorial — глубокий обсидиан, жгучий кармин, тёплый янтарь, холодный титан и тёмно-винный гранат. Zero cyberpunk neon. Zero mascots/cats.

---

## 1. Позиционирование визуальной системы

**«КУРАЖ»** — взрослая (18+) интерактивная игра для пар на быстрое сближение. Визуальный язык должен ощущаться как **дорогой ночной бар / кинокадр с мягким контровым светом свечи и тяжёлым стеклом**, а не как молодёжное дейтинг-приложение, квест-комната или неоновая аркада.

### Визуальные столпы (First Principles)
1. **Темнота как роскошь (98% обсидиановой тишины):** базовый холст `#09090B` поглощает визуальный шум. Цвет работает только как сигнал температуры, роли или действия.
2. **Эмоциональная прогрессия:** от прохладного сдержанного обсидиана (Стадия 1) к плотному винно-карминовому и янтарному теплу (Стадия 5).
3. **Тактильность без китча:** тонкая граница `rgba(255, 255, 255, 0.08)`, сдержанный glassmorphism, едва уловимое плёночное зерно (`opacity: 0.035`), выверенная кириллическая типографика.
4. **Чёткое разделение ролей без стереотипов:** «Для него» — матовый холодный титан (`#E4E4E7` / `#A1A1AA`); «Для неё» — тёплый гранат (`#FB7185`) на глубоком тёмно-винном (`#2A0A14`).

### Пропорция цвета (правило 60–30–10 для тёмной темы)
- **70–80%** — Обсидиан и нейтральные поверхности (`#09090B`, `#141418`, `#18181D`, белёсый текст `#FAFAFA` / `#A1A1AA`).
- **15–20%** — Ролевые тона и тёплое ambient-свечение (титан, тёмно-винный `#2A0A14`, размытый кармин/янтарь на 15–22% opacity).
- **5–10%** — Активные триггеры действия и метрики (жгучий кармин `#E11D48` для CTA, янтарь `#F59E0B` для шкалы Куража и таймеров).

---

## 2. Строгие запреты (Anti-Patterns & Differentiation)

Чтобы гарантированно отстроиться от кислотных развлекательных сервисов и сине-розовой палитры конкурента **`совпали.рф`**, в любых экранах, карточках, баннерах и иллюстрациях **запрещены**:

| Запрещённый приём | Причина | Замена в «КУРАЖ» |
|---|---|---|
| Неоново-розовый / фуксия / magenta (`#FF00FF`, `#EC4899`, `#FF2D95`, `#D946EF`) | Ассоциация с `совпали.рф`, дёшево-клубный вайб | Жгучий кармин `#E11D48`, тёплый гранат `#FB7185`, вино `#2A0A14` |
| Киберпанк-синий / циан / электрик (`#00F0FF`, `#3B82F6`, `#2563EB`, `#6366F1`, `#8B5CF6`) | Прямой визуальный конфликт с конкурентом, «AI-slop» | Холодный титан `#E4E4E7` / `#A1A1AA`, глубокий обсидиан `#09090B` |
| Светящиеся неоновые трубки, резкий `box-shadow` с радиусом 0–20px высокой яркости | Визуальный шум, усталость глаз в темноте | Мягкие ambient glow пятна `blur(120px)`, opacity `0.15–0.22` |
| Градиентный текст (`bg-clip-text`) на заголовках и кнопках | Типичный шаблонный «нейро-лендинг» | Чистый `#FAFAFA` или одиночный акцент `#FB7185` / `#F59E0B` |
| Котики, маскоты, мультяшные персонажи, векторные сердечки-стикеры, эмодзи-суп | Инфантилизация 18+ бренда | Ночная editorial-фотография, минималистичная геометрия, типографика |
| Чистый чёрный `#000000` как фон или чистый белый `#FFFFFF` как фон экрана | Жёсткая контрастная «дыра» и выжигание OLED/глаз | `#09090B` (фон), `#141418` (карточка), `#FAFAFA` (основной текст) |
| Изображения с вшитым текстом внутри PNG/JPEG | Ломается вёрстка, недоступно, нельзя локализовать | Весь текст только в HTML/CSS поверх грейдированного кадра |

---

## 3. Цветовая палитра (Color System)

### 3.1. Базовые поверхности и границы

| Токен | Hex / RGBA | RGB | HSL | Назначение |
|---|---|---|---|---|
| `--bg-obsidian` | `#09090B` | `rgb(9, 9, 11)` | `hsl(240, 10%, 4%)` | Главный фон сайта `/` и TMA `/app/` |
| `--bg-surface` | `#141418` | `rgb(20, 20, 24)` | `hsl(240, 9%, 9%)` | Поверхность карточек, модалок, нижних шитов |
| `--bg-surface-elevated` | `#18181D` | `rgb(24, 24, 29)` | `hsl(240, 9%, 10%)` | Активная/приподнятая карточка, база для «Для него» |
| `--bg-surface-glass` | `rgba(20, 20, 24, 0.72)` | — | — | Glassmorphism-карточка поверх ambient glow |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | — | — | Базовая обводка всех карточек и разделителей |
| `--border-strong` | `rgba(255, 255, 255, 0.14)` | — | — | Hover/active обводка интерактивных карточек |
| `--border-highlight` | `rgba(255, 255, 255, 0.06)` | — | — | Внутренний верхний блик (`inset 0 1px 0`) на стекле |

### 3.2. Акценты и интерактивные состояния

| Токен | Hex | RGB | HSL | Назначение |
|---|---|---|---|---|
| `--accent-crimson` | `#E11D48` | `rgb(225, 29, 72)` | `hsl(347, 77%, 50%)` | Главный акцент, фон Primary CTA, активные триггеры |
| `--accent-crimson-hover` | `#BE123C` | `rgb(190, 18, 60)` | `hsl(345, 83%, 41%)` | Hover-состояние Primary CTA (углублённый кармин) |
| `--accent-crimson-active` | `#9F1239` | `rgb(159, 18, 57)` | `hsl(343, 80%, 35%)` | Active/pressed-состояние Primary CTA |
| `--accent-crimson-text` | `#F43F5E` | `rgb(244, 63, 94)` | `hsl(350, 89%, 60%)` | Доступный кармин для мелкого текста/ссылок на тёмном (`≥ 5.0:1`) |
| `--accent-amber` | `#F59E0B` | `rgb(245, 158, 11)` | `hsl(38, 92%, 50%)` | Вторичный акцент, шкала Куража, бейджи, пиковый градус |
| `--accent-amber-soft` | `#FBBF24` | `rgb(251, 191, 36)` | `hsl(43, 96%, 56%)` | Подсветка пикового деления шкалы Куража и фокуса |
| `--accent-amber-bg` | `#2A1A05` | `rgb(42, 26, 5)` | `hsl(34, 79%, 9%)` | Подложка янтарных пиллов, предупреждений и таймеров |

### 3.3. Ролевые карты («Для него» / «Для неё»)

| Роль | Токен | Hex / RGBA | RGB | HSL | Назначение |
|---|---|---|---|---|---|
| **Для него** | `--role-him-ink` | `#E4E4E7` | `rgb(228, 228, 231)` | `hsl(240, 6%, 90%)` | Холодный титан: заголовок, бейдж, активный текст карты |
| **Для него** | `--role-him-accent` | `#A1A1AA` | `rgb(161, 161, 170)` | `hsl(240, 5%, 65%)` | Вторичный титан: подпись, иконка, мета-строка |
| **Для него** | `--role-him-surface` | `#18181D` | `rgb(24, 24, 29)` | `hsl(240, 9%, 10%)` | Тёмная матовая поверхность карты «Для него» |
| **Для него** | `--role-him-border` | `rgba(228, 228, 231, 0.22)` | — | — | Холодная титановая грань карты |
| **Для неё** | `--role-her-ink` | `#FB7185` | `rgb(251, 113, 133)` | `hsl(351, 95%, 71%)` | Тёплый гранат: акцент, тег, заголовок роли |
| **Для неё** | `--role-her-surface` | `#2A0A14` | `rgb(42, 10, 20)` | `hsl(341, 62%, 10%)` | Тёмно-винная поверхность карты «Для неё» |
| **Для неё** | `--role-her-border` | `rgba(251, 113, 133, 0.26)` | — | — | Гранатовая тонкая обводка карты |
| **Для неё** | `--role-her-body` | `#FFE4E6` | `rgb(255, 228, 230)` | `hsl(356, 100%, 95%)` | Тёплый светлый текст задания внутри винной карты |

### 3.4. Типографическая нейтральная шкала

| Токен | Hex | RGB | HSL | Назначение |
|---|---|---|---|---|
| `--text-primary` | `#FAFAFA` | `rgb(250, 250, 250)` | `hsl(0, 0%, 98%)` | Заголовки, основной текст карточек и заданий |
| `--text-on-cta` | `#FFFFFF` | `rgb(255, 255, 255)` | `hsl(0, 0%, 100%)` | Текст на заливке `#E11D48` (чистый WCAG AA `4.70:1`) |
| `--text-secondary` | `#A1A1AA` | `rgb(161, 161, 170)` | `hsl(240, 5%, 65%)` | Описания, подзаголовки, пояснения, неактивные табы |
| `--text-muted` | `#71717A` | `rgb(113, 113, 122)` | `hsl(240, 4%, 46%)` | **Только крупный текст `≥ 18px`, иконки, рамки, декоративные подписи** |
| `--text-muted-accessible` | `#8A8A94` | `rgb(138, 138, 148)` | `hsl(240, 4%, 56%)` | Мелкие подписи, футер, дисклеймеры `12–16px` (`≥ 5.38:1` WCAG AA) |

---

## 4. Аудит контрастности WCAG 2.1 (расчёт по формуле sRGB Luminance)

Все пары проверены математически (целевой порог для обычного текста `< 18px` — **≥ 4.5:1**, для крупного текста `≥ 18px / 14px bold` и UI-графики — **≥ 3.0:1**).

| Текст / передний план | Фон | Контраст | AA Normal (`≥4.5:1`) | AA Large / UI (`≥3.0:1`) | AAA (`≥7.0:1`) | Решение / комментарий |
|---|---|---:|:---:|:---:|:---:|---|
| `#FAFAFA` (`--text-primary`) | `#09090B` (`--bg-obsidian`) | **19.06:1** | ✅ | ✅ | ✅ | Основной текст страницы |
| `#FAFAFA` (`--text-primary`) | `#141418` (`--bg-surface`) | **17.60:1** | ✅ | ✅ | ✅ | Основной текст карточек |
| `#E4E4E7` (`--role-him-ink`) | `#18181D` (`--role-him-surface`) | **13.94:1** | ✅ | ✅ | ✅ | Заголовок карты «Для него» |
| `#09090B` (`--bg-obsidian`) | `#E4E4E7` (`--role-him-ink`) | **15.68:1** | ✅ | ✅ | ✅ | Инверсный титановый чип/бейдж «ОН» |
| `#E4E4E7` (`--role-him-ink`) | `#09090B` (`--bg-obsidian`) | **15.68:1** | ✅ | ✅ | ✅ | Ролевая подпись «Для него» на фоне |
| `#FFE4E6` (`--role-her-body`) | `#2A0A14` (`--role-her-surface`) | **15.18:1** | ✅ | ✅ | ✅ | Основной текст задания «Для неё» |
| `#FAFAFA` (`--text-primary`) | `#2A0A14` (`--role-her-surface`) | **17.47:1** | ✅ | ✅ | ✅ | Крупный текст на тёмно-винной карте |
| `#FB7185` (`--role-her-ink`) | `#2A0A14` (`--role-her-surface`) | **6.77:1** | ✅ | ✅ | — | Акцент/бейдж «ОНА» внутри винной карты |
| `#FB7185` (`--role-her-ink`) | `#09090B` (`--bg-obsidian`) | **7.39:1** | ✅ | ✅ | ✅ | Гранатовый текст на главном фоне |
| `#FB7185` (`--role-her-ink`) | `#141418` (`--bg-surface`) | **6.83:1** | ✅ | ✅ | — | Гранатовый текст на базовой карточке |
| `#A1A1AA` (`--text-secondary`) | `#09090B` (`--bg-obsidian`) | **7.76:1** | ✅ | ✅ | ✅ | Вторичный текст на главном фоне |
| `#A1A1AA` (`--text-secondary`) | `#141418` (`--bg-surface`) | **7.17:1** | ✅ | ✅ | ✅ | Вторичный текст на карточке |
| `#A1A1AA` (`--role-him-accent`) | `#18181D` (`--role-him-surface`) | **6.90:1** | ✅ | ✅ | — | Мета-строка внутри карты «Для него» |
| `#A1A1AA` (`--text-secondary`) | `#2A0A14` (`--role-her-surface`) | **7.11:1** | ✅ | ✅ | ✅ | Мета-строка внутри карты «Для неё» |
| `#F59E0B` (`--accent-amber`) | `#09090B` (`--bg-obsidian`) | **9.26:1** | ✅ | ✅ | ✅ | Цифры таймера и шкалы Куража |
| `#F59E0B` (`--accent-amber`) | `#141418` (`--bg-surface`) | **8.55:1** | ✅ | ✅ | ✅ | Подписи/иконки шкалы на карточке |
| `#09090B` (`--bg-obsidian`) | `#F59E0B` (`--accent-amber`) | **9.26:1** | ✅ | ✅ | ✅ | Тёмный текст на янтарном бейдже |
| `#F59E0B` (`--accent-amber`) | `#2A1A05` (`--accent-amber-bg`) | **7.83:1** | ✅ | ✅ | ✅ | Текст внутри янтарного пилла |
| `#FBBF24` (`--accent-amber-soft`) | `#141418` (`--bg-surface`) | **11.01:1** | ✅ | ✅ | ✅ | Пиковый индикатор на карточке |
| `#FFFFFF` (`--text-on-cta`) | `#E11D48` (`--accent-crimson`) | **4.70:1** | ✅ | ✅ | — | **Обязательный цвет текста Primary CTA** |
| `#FFFFFF` (`--text-on-cta`) | `#BE123C` (`--accent-crimson-hover`) | **6.29:1** | ✅ | ✅ | — | Hover-состояние Primary CTA |
| `#FAFAFA` (`--text-primary`) | `#9F1239` (`--accent-crimson-active`) | **7.68:1** | ✅ | ✅ | ✅ | Active/pressed-состояние CTA |
| `#FAFAFA` (`--text-primary`) | `#E11D48` (`--accent-crimson`) | **4.50:1** | ⚠️ Граница | ✅ | — | Ровно `4.50:1`; на кнопках использовать `#FFFFFF` (`4.70:1`) |
| `#09090B` (`--bg-obsidian`) | `#E11D48` (`--accent-crimson`) | **4.24:1** | ❌ | ✅ | — | **Запрещено:** тёмный текст на кармине |
| `#E11D48` (`--accent-crimson`) | `#09090B` (`--bg-obsidian`) | **4.24:1** | ❌ | ✅ | — | Только иконки/границы/крупные `≥18px` акценты |
| `#E11D48` (`--accent-crimson`) | `#141418` (`--bg-surface`) | **3.91:1** | ❌ | ✅ | — | Только иконки/индикаторы; для текста — `#F43F5E` |
| `#F43F5E` (`--accent-crimson-text`) | `#09090B` (`--bg-obsidian`) | **5.42:1** | ✅ | ✅ | — | Мелкие карминовые ссылки и eyebrow-лейблы |
| `#F43F5E` (`--accent-crimson-text`) | `#141418` (`--bg-surface`) | **5.00:1** | ✅ | ✅ | — | Мелкий карминовый текст на карточке |
| `#71717A` (`--text-muted`) | `#09090B` (`--bg-obsidian`) | **4.12:1** | ❌ | ✅ | — | **Ограничение:** только `≥18px` или декоративные метки |
| `#71717A` (`--text-muted`) | `#141418` (`--bg-surface`) | **3.80:1** | ❌ | ✅ | — | **Ограничение:** на карточках для `<18px` использовать `#8A8A94` |
| `#8A8A94` (`--text-muted-accessible`) | `#09090B` (`--bg-obsidian`) | **5.82:1** | ✅ | ✅ | — | Доступный muted для мелких подписей (12–16px) |
| `#8A8A94` (`--text-muted-accessible`) | `#141418` (`--bg-surface`) | **5.38:1** | ✅ | ✅ | — | Доступный muted внутри карточек (12–16px) |

> **Ключевое правило реализации:** на кнопке `#E11D48` всегда ставить `#FFFFFF` (`4.70:1`, не `#09090B`). Для мелких карминовых ссылок брать `#F43F5E` (`5.42:1`) или `#FB7185` (`7.39:1`). Для обязательного мелкого текста (юридические дисклеймеры `18+`, подписи полей, подсказки `< 18px`) вместо `#71717A` использовать `--text-muted-accessible: #8A8A94` (`≥ 5.38:1`).

---

## 5. Типографика (Cyrillic-first)

### 5.1. Шрифтовая пара
Три гарнитуры с полной нативной поддержкой кириллицы (`Ё`, `Й`, `№`, `«»`, `—`, табличные цифры):

| Роль | Шрифт | Начертания | Использование |
|---|---|---|---|
| **Display / Заголовки** | `Unbounded` | `600`, `700`, `800` | Лого-вордмарк `КУРАЖ`, H1/H2, названия стадий, крупные CTA-цифры |
| **Body / UI** | `Manrope` | `400`, `500`, `600`, `700` | Тексты карточек заданий, описания, кнопки, навигация, квиз и формы |
| **Mono / Метрики** | `JetBrains Mono` | `500`, `600` | Таймеры раундов, `01 / 05` номера стадий, градусы/очки Куража, счётчики (`tabular-nums`) |

### 5.2. Подключение (Google Fonts)

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Manrope:wght@400;500;600;700&family=Unbounded:wght@600;700;800&display=swap"
  rel="stylesheet"
/>
```

> В продакшне для Telegram Mini App `/app/` рекомендуется self-host `.woff2` (подмножества `cyrillic` + `latin`) с `font-display: swap`, чтобы исключить задержки на мобильной сети.

### 5.3. Типографическая лестница (адаптивная, `clamp()`)

| Уровень | Токен | Размер (`clamp`) | Line Height | Tracking | Font | Weight |
|---|---|---|---|---|---|---|
| Display / Hero H1 | `--text-display` | `clamp(2.25rem, 6vw, 4.5rem)` | `1.04` | `-0.03em` | `Unbounded` | `700` |
| Section H2 | `--text-h2` | `clamp(1.75rem, 3.8vw, 2.75rem)` | `1.12` | `-0.025em` | `Unbounded` | `700` |
| Card Title / H3 | `--text-h3` | `clamp(1.25rem, 2.2vw, 1.625rem)` | `1.22` | `-0.015em` | `Unbounded` | `600` |
| Task Card Body (TMA) | `--text-task` | `clamp(1.125rem, 1.8vw, 1.375rem)` | `1.42` | `-0.005em` | `Manrope` | `600` |
| Body Lead | `--text-lead` | `clamp(1.0625rem, 1.4vw, 1.25rem)` | `1.55` | `0` | `Manrope` | `400` |
| Body Default | `--text-body` | `1rem` (`16px`) | `1.58` | `0` | `Manrope` | `400` |
| UI / Button | `--text-ui` | `0.9375rem` (`15px`) | `1.2` | `0.01em` | `Manrope` | `600` |
| Small / Meta | `--text-sm` | `0.875rem` (`14px`) | `1.45` | `0.005em` | `Manrope` | `500` |
| Mono Label / Stage | `--text-mono-label` | `0.75rem` (`12px`) | `1.2` | `0.12em` | `JetBrains Mono` | `500` |
| Timer / Metric | `--text-mono-timer` | `clamp(1.5rem, 4vw, 2.25rem)` | `1.0` | `-0.02em` | `JetBrains Mono` | `600` |

**Правила вёрстки:**
- Длина строки для описательного текста — не более `62ch`.
- Для таймеров, счётчиков карт и процентов прогресса обязательно `font-variant-numeric: tabular-nums;`, чтобы цифры не «прыгали».
- `Unbounded` — широкий шрифт: **не использовать** длинные абзацы, списки и мелкий текст (`< 16px`) в `Unbounded`; только короткие ударные заголовки (1–6 слов).
- Избегать `ALL CAPS` на длинных фразах; допускается только в `JetBrains Mono` для коротких тегов (`СТАДИЯ 01`, `18+`, `ДЛЯ НЕЁ`).

---

## 6. Ambient Glow, прогрессия 5 стадий и SVG Film-Grain

### 6.1. Ambient Glow (мягкие световые пятна)
Световые пятна создают ощущение тёплого ночного света без неоновой жёсткости:
- **Размытие:** `filter: blur(120px);` (на мобильных допускается `blur(88px)` для 60 FPS GPU).
- **Непрозрачность:** строго в диапазоне **`0.15–0.22`**.
- **Свойства безопасности:** `position: fixed` (или внутри изолированного `overflow: hidden` слоя), `pointer-events: none`, `will-change: opacity, transform`, `z-index: 0`.
- **Цветовые якоря:** кармин `#E11D48` / тёмное вино `#881337` и тёплый янтарь `#F59E0B` / медь `#B45309`.

### 6.2. Прогрессия теплоты при скролле (Стадии 1 → 5)
По мере скролла лендинга (или перехода по стадиям внутри Telegram Mini App) обновляется атрибут `data-stage="1..5"` на `<body>` или корневом контейнере, плавно (`transition: 900ms cubic-bezier(0.22, 1, 0.36, 1)`) сдвигая глубину, положение и температуру ambient-света:

| Стадия | Характер | `--ambient-primary` (кармин/вино) | `--ambient-primary-opacity` | `--ambient-secondary` (янтарь) | `--ambient-secondary-opacity` | `--ambient-vignette` (теплота фона) |
|---|---|---|---:|---|---:|---|
| **1. Разговор / Искра** | Прохладный обсидиан, лёгкий намёк | `rgba(159, 18, 57, 1)` (`#9F1239`) | `0.15` | `rgba(217, 119, 6, 1)` (`#D97706`) | `0.10` | `#09090B` |
| **2. Флирт / Взгляд** | Первый прилив тепла | `rgba(190, 18, 60, 1)` (`#BE123C`) | `0.17` | `rgba(245, 158, 11, 1)` (`#F59E0B`) | `0.12` | `#0B090B` |
| **3. Напряжение / Дистанция** | Плотный рубин + тёплый край | `rgba(225, 29, 72, 1)` (`#E11D48`) | `0.19` | `rgba(245, 158, 11, 1)` (`#F59E0B`) | `0.15` | `#0D090B` |
| **4. Близость / Кураж** | Глубокое вино и живой янтарь | `rgba(225, 29, 72, 1)` (`#E11D48`) | `0.21` | `rgba(245, 158, 11, 1)` (`#F59E0B`) | `0.18` | `#10080B` |
| **5. Пик / Без тормозов** | Максимальный бархатный жар (без неона) | `rgba(225, 29, 72, 1)` (`#E11D48`) | `0.22` | `rgba(251, 191, 36, 1)` (`#FBBF24`) | `0.20` | `#13080B` |

> **Инвариант безопасности:** даже на Стадии 5 базовый фон остаётся тёмно-обсидиановым (`#13080B` — светлота `5%` против `4%` у `#09090B`), поэтому контраст текста `#FAFAFA` и `#A1A1AA` не проседает ниже AAA/AA.

### 6.3. Лёгкий SVG Film-Grain оверлей (`opacity: 0.03–0.04`)
Убирает цифровой «бандед» градиентов и даёт текстуру 35мм ночной киноплёнки:

```css
.grain-overlay {
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
  opacity: 0.035; /* строго в диапазоне 0.03–0.04 */
  mix-blend-mode: overlay;
  background-repeat: repeat;
  background-size: 180px 180px;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
}
```

> При `@media (prefers-reduced-transparency: reduce)` можно снизить `opacity` до `0.02`. Не анимировать `background-position` на слабых мобильных WebView в Telegram — зерно статично.

---

## 7. Единый CSS-грейдинг и арт-дирекшн изображений

Все четыре ключевых ночных editorial-изображения проходят через **один визуальный фильтр и виньеточный оверлей**, чтобы кадры ощущались снятыми в одну ночь на одну камеру:

| Файл | Назначение | Пропорции / размер | Композиция и safe-zone |
|---|---|---|---|
| `hero-atmosphere.png` | Первый экран `/` | `16:9` (`1920×1080`) + мобильный кроп `4:5` | Низкий ключ, тёплый контровой свет свечи/янтаря, мягкие тени, центр/левая треть под типографику |
| `stage-tension.png` | Блок стадий / эскалация | `4:3` или `16:10` (`1600×1000`) | Крупный план фактур (бокал, бархат, пальцы в полутени, янтарный отблеск), без откровенного 18+ контента |
| `roles-duet.png` | Блок «Для него / Для неё» | `16:9` (`1600×900`) | Дуальная световая схема: холодный титановый/лунный блик слева vs тёплый винно-гранатовый свет справа |
| `og-cover.png` | Обложка для Telegram / соцсетей | `1200×630` (`~1.91:1`) | Центральная safe-zone `75%` (`900×472 px`) без обрезки на превью Telegram, текст накладывается чисто (либо отдельная экспорт-версия) |

### 7.1. Общие правила арт-дирекшна
- **Освещение:** low-key chiaroscuro, мягкий боковой/контровой свет (candlelight amber + deep wine bounce), глубокие обсидиановые тени `#09090B`.
- **Фактуры:** матовое стекло, дымчатый хрусталь, тёмный шёлк/бархат, брашированный титан, тёплая кожа в полутени.
- **Категорически без:** кислотных вывесок, неона, розово-синих градиентов, стоковых улыбок в камеру, котиков/маскотов, откровенной наготы (модерация Telegram / рекламных площадок).

### 7.2. Единый CSS-грейдинг и тёмный оверлей

```css
.editorial-media {
  position: relative;
  overflow: hidden;
  background-color: var(--bg-obsidian);
}

.editorial-media > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: var(--photo-grade-filter);
  transform: scale(1.01); /* защита от белых пикселей по краям при blur/crop */
}

/* Тёмный оверлей + виньетка для гарантированного контраста текста >= 7:1 */
.editorial-media::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: var(--photo-overlay-scrim);
}
```

Для `hero-atmosphere.png` дополнительно накладывается горизонтальный защитный градиент слева направо (`--photo-overlay-hero`), чтобы заголовок `Unbounded` и кнопка `#E11D48` никогда не терялись в светлых участках кадра.

---

## 8. Логотип и геометрия знака (Minimalist Mark)

- **Основной логотип (wordmark):** слово **«КУРАЖ»** набранное в `Unbounded ExtraBold (800)`, трекинг `-0.03em`, цвет `#FAFAFA`, с минимальной точкой-искрой (`●`) цветом `#E11D48` справа сверху (или подчёркнутым штрихом янтаря `#F59E0B` на прогресс-версиях).
- **Иконка / favicon / аватар Telegram-бота (`1:1`):** обсидиановый квадрат/круг `#09090B` с тонкой границей `rgba(255,255,255,0.08)`, монограмма **«К»** в `Unbounded 800` `#FAFAFA` + диагональный микро-отблеск кармина `#E11D48` (6–8% площади). Никаких животных, губ, языков, рожек или сердечек.
- **Охранное поле:** не менее `1×` высоты прописной буквы «К» со всех сторон.
- **Минимальный размер:** `72px` по ширине для вордмарка, `16px` для монограммы-фавиконки.

---

## 9. Open Graph и метаданные для Telegram

При отправке ссылки в Telegram превью читает теги `og:*` и `twitter:*`, а размер обложки `1200×630` даёт крупную карточку в чате (`summary_large_image`).

```html
<!-- Theme & Telegram Mini App Surface Sync -->
<meta name="theme-color" content="#09090B" />
<meta name="color-scheme" content="dark" />

<!-- Primary SEO -->
<title>КУРАЖ — 18+ игра для пар на быстрое сближение</title>
<meta
  name="description"
  content="Пять стадий от лёгкого разговора до пикового напряжения. Карты «Для него» и «Для неё», шкала Куража и быстрый запуск прямо в Telegram."
/>

<!-- Open Graph (Telegram, VK, Discord) -->
<meta property="og:type" content="website" />
<meta property="og:locale" content="ru_RU" />
<meta property="og:site_name" content="КУРАЖ" />
<meta property="og:url" content="https://nzaikin945-max.github.io/kurazh-game/" />
<meta property="og:title" content="КУРАЖ — 18+ игра на быстрое сближение" />
<meta
  property="og:description"
  content="5 стадий, 2 роли и шкала Куража. Превратите обычный вечер в историю без пауз и неловкости — прямо в Telegram."
/>
<meta
  property="og:image"
  content="https://nzaikin945-max.github.io/kurazh-game/images/og-cover.png"
/>
<meta property="og:image:type" content="image/png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="КУРАЖ — ночная 18+ карточная игра для пар на обсидиановом фоне с карминовым и янтарным светом" />

<!-- Twitter / Large Preview Card (используется и в Telegram) -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="КУРАЖ — 18+ игра на быстрое сближение" />
<meta
  name="twitter:description"
  content="5 стадий, карты «Для него» и «Для неё», шкала Куража. Запуск в Telegram за 5 секунд."
/>
<meta
  name="twitter:image"
  content="https://nzaikin945-max.github.io/kurazh-game/images/og-cover.png"
/>
```

### Синхронизация Telegram Mini App (`/app/`)
При инициализации `window.Telegram?.WebApp`:
```js
tg.setHeaderColor('#09090B');
tg.setBackgroundColor('#09090B');
```

### Композиция `og-cover.png` (`1200×630 px`)
- **Фон:** `#09090B` + единый тёмный грейдинг + мягкое пятно кармина `#E11D48` (`blur(120px)`, opacity `0.20`) справа и тёплый янтарь `#F59E0B` (`opacity: 0.14`) снизу слева.
- **Safe zone:** весь значимый контент (вордмарк `КУРАЖ`, короткий подзаголовок «18+ игра на быстрое сближение», визуальный тизер пары карт титан/вино) строго внутри центральных **`900×472 px`**.
- **Ограничения баннера:** максимум 2 шрифта (`Unbounded` + `Manrope`), без длинных списков и мелкого текста (< 24px на `1200×630` плохо читается в мобильном чате).
- **Проверка кэша Telegram:** при обновлении картинки обновлять превью через `@WebpageBot` или добавлять query-версию `?v=2`.

---

## 10. Эталонные CSS Custom Properties (`tokens.css`)

Единый блок `:root` для прямого подключения на сайте `/` и в Telegram Mini App `/app/`. Все значения проверены на согласованность с разделами 3–7.

```css
:root {
  /* === 1. Surfaces & Borders === */
  --bg-obsidian: #09090B;
  --bg-surface: #141418;
  --bg-surface-elevated: #18181D;
  --bg-surface-glass: rgba(20, 20, 24, 0.72);
  --bg-surface-glass-strong: rgba(20, 20, 24, 0.86);

  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.14);
  --border-highlight: rgba(255, 255, 255, 0.06);

  /* === 2. Brand Accents === */
  --accent-crimson: #E11D48;
  --accent-crimson-hover: #BE123C;
  --accent-crimson-active: #9F1239;
  --accent-crimson-text: #F43F5E;
  --accent-crimson-soft: rgba(225, 29, 72, 0.16);

  --accent-amber: #F59E0B;
  --accent-amber-soft: #FBBF24;
  --accent-amber-bg: #2A1A05;
  --accent-amber-tint: rgba(245, 158, 11, 0.16);

  /* === 3. Role Cards === */
  --role-him-ink: #E4E4E7;
  --role-him-accent: #A1A1AA;
  --role-him-surface: #18181D;
  --role-him-border: rgba(228, 228, 231, 0.22);

  --role-her-ink: #FB7185;
  --role-her-body: #FFE4E6;
  --role-her-surface: #2A0A14;
  --role-her-border: rgba(251, 113, 133, 0.26);

  /* === 4. Typography Colors === */
  --text-primary: #FAFAFA;
  --text-on-cta: #FFFFFF;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;              /* Large >=18px, borders, decorative only */
  --text-muted-accessible: #8A8A94;   /* Small copy <18px (WCAG AA >= 5.38:1) */

  /* === 5. Typography Families & Scale === */
  --font-display: 'Unbounded', system-ui, -apple-system, sans-serif;
  --font-body: 'Manrope', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;

  --text-display: clamp(2.25rem, 6vw, 4.5rem);
  --text-h2: clamp(1.75rem, 3.8vw, 2.75rem);
  --text-h3: clamp(1.25rem, 2.2vw, 1.625rem);
  --text-task: clamp(1.125rem, 1.8vw, 1.375rem);
  --text-lead: clamp(1.0625rem, 1.4vw, 1.25rem);
  --text-body: 1rem;
  --text-ui: 0.9375rem;
  --text-sm: 0.875rem;
  --text-mono-label: 0.75rem;
  --text-mono-timer: clamp(1.5rem, 4vw, 2.25rem);

  /* === 6. Glassmorphism, Radii & Elevation === */
  --glass-blur: blur(16px);
  --glass-blur-heavy: blur(24px);
  --card-shadow:
    0 24px 60px -24px rgba(0, 0, 0, 0.78),
    inset 0 1px 0 var(--border-highlight);
  --cta-shadow: 0 10px 30px -10px rgba(225, 29, 72, 0.45);
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 9999px;

  /* === 7. Ambient Glow & Grain === */
  --ambient-blur: blur(120px);
  --ambient-primary-color: 159, 18, 57;
  --ambient-primary-opacity: 0.15;
  --ambient-secondary-color: 217, 119, 6;
  --ambient-secondary-opacity: 0.10;
  --stage-bg-tint: #09090B;
  --grain-opacity: 0.035;

  /* === 8. Unified Editorial Photo Grading === */
  --photo-grade-filter: brightness(0.76) contrast(1.08) saturate(0.86) sepia(0.08);
  --photo-overlay-scrim:
    radial-gradient(ellipse 80% 70% at 50% 45%, rgba(9, 9, 11, 0.18) 0%, rgba(9, 9, 11, 0.72) 72%, rgba(9, 9, 11, 0.94) 100%),
    linear-gradient(180deg, rgba(9, 9, 11, 0.42) 0%, rgba(42, 10, 20, 0.18) 55%, rgba(9, 9, 11, 0.92) 100%);
  --photo-overlay-hero:
    linear-gradient(90deg, rgba(9, 9, 11, 0.92) 0%, rgba(9, 9, 11, 0.62) 48%, rgba(9, 9, 11, 0.28) 100%),
    linear-gradient(180deg, rgba(9, 9, 11, 0.45) 0%, transparent 35%, rgba(9, 9, 11, 0.96) 100%);

  /* === 9. Motion === */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 180ms;
  --duration-card: 320ms;
  --duration-stage: 900ms;
}

/* === Scroll / Game Stage Warmth Progression (Stages 1 -> 5) === */
[data-stage="1"] {
  --ambient-primary-color: 159, 18, 57;   /* #9F1239 */
  --ambient-primary-opacity: 0.15;
  --ambient-secondary-color: 217, 119, 6; /* #D97706 */
  --ambient-secondary-opacity: 0.10;
  --stage-bg-tint: #09090B;
}

[data-stage="2"] {
  --ambient-primary-color: 190, 18, 60;   /* #BE123C */
  --ambient-primary-opacity: 0.17;
  --ambient-secondary-color: 245, 158, 11;/* #F59E0B */
  --ambient-secondary-opacity: 0.12;
  --stage-bg-tint: #0B090B;
}

[data-stage="3"] {
  --ambient-primary-color: 225, 29, 72;   /* #E11D48 */
  --ambient-primary-opacity: 0.19;
  --ambient-secondary-color: 245, 158, 11;/* #F59E0B */
  --ambient-secondary-opacity: 0.15;
  --stage-bg-tint: #0D090B;
}

[data-stage="4"] {
  --ambient-primary-color: 225, 29, 72;   /* #E11D48 */
  --ambient-primary-opacity: 0.21;
  --ambient-secondary-color: 245, 158, 11;/* #F59E0B */
  --ambient-secondary-opacity: 0.18;
  --stage-bg-tint: #10080B;
}

[data-stage="5"] {
  --ambient-primary-color: 225, 29, 72;   /* #E11D48 */
  --ambient-primary-opacity: 0.22;
  --ambient-secondary-color: 251, 191, 36;/* #FBBF24 */
  --ambient-secondary-opacity: 0.20;
  --stage-bg-tint: #13080B;
}

/* === Reusable Utility Surfaces === */
.surface-glass {
  background: var(--bg-surface-glass);
  border: 1px solid var(--border-subtle);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  box-shadow: var(--card-shadow);
  border-radius: var(--radius-lg);
}

.role-card-him {
  background: linear-gradient(160deg, #1D1D23 0%, var(--role-him-surface) 100%);
  border: 1px solid var(--role-him-border);
  color: var(--role-him-ink);
}

.role-card-her {
  background: linear-gradient(160deg, #350D1A 0%, var(--role-her-surface) 100%);
  border: 1px solid var(--role-her-border);
  color: var(--role-her-body);
}

.ambient-orb {
  position: fixed;
  border-radius: 50%;
  filter: var(--ambient-blur);
  pointer-events: none;
  z-index: 0;
  transition:
    background-color var(--duration-stage) var(--ease-editorial),
    opacity var(--duration-stage) var(--ease-editorial),
    transform var(--duration-stage) var(--ease-editorial);
}

.ambient-orb--crimson {
  background-color: rgba(var(--ambient-primary-color), 1);
  opacity: var(--ambient-primary-opacity);
}

.ambient-orb--amber {
  background-color: rgba(var(--ambient-secondary-color), 1);
  opacity: var(--ambient-secondary-opacity);
}

.cta-primary {
  background-color: var(--accent-crimson);
  color: var(--text-on-cta);
  font-family: var(--font-body);
  font-weight: 700;
  font-size: var(--text-ui);
  border-radius: var(--radius-pill);
  box-shadow: var(--cta-shadow);
  transition:
    background-color var(--duration-fast) var(--ease-editorial),
    transform var(--duration-fast) var(--ease-editorial);
}

.cta-primary:hover {
  background-color: var(--accent-crimson-hover);
}

.cta-primary:active {
  background-color: var(--accent-crimson-active);
  transform: scale(0.985);
}

.cta-primary:focus-visible {
  outline: 2px solid var(--accent-amber-soft);
  outline-offset: 3px;
}

.kurazh-meter {
  height: 6px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.kurazh-meter__fill {
  height: 100%;
  border-radius: var(--radius-pill);
  background: linear-gradient(90deg, var(--accent-crimson) 0%, var(--accent-amber) 75%, var(--accent-amber-soft) 100%);
  transition: width 480ms var(--ease-editorial);
}
```

### Совместимость с Tailwind CSS v4 (`@theme`, опционально)

```css
@theme {
  --color-obsidian: #09090B;
  --color-surface: #141418;
  --color-surface-elevated: #18181D;
  --color-crimson: #E11D48;
  --color-crimson-hover: #BE123C;
  --color-crimson-active: #9F1239;
  --color-crimson-text: #F43F5E;
  --color-amber: #F59E0B;
  --color-amber-soft: #FBBF24;
  --color-amber-bg: #2A1A05;
  --color-titanium: #E4E4E7;
  --color-titanium-muted: #A1A1AA;
  --color-garnet: #FB7185;
  --color-wine: #2A0A14;
  --color-her-body: #FFE4E6;
  --color-ink: #FAFAFA;
  --color-ink-secondary: #A1A1AA;
  --color-ink-muted: #71717A;
  --color-ink-muted-aa: #8A8A94;

  --font-display: 'Unbounded', system-ui, sans-serif;
  --font-body: 'Manrope', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}
```

---

## 11. Чек-лист бренд-комплаенса перед релизом

- [ ] Фон экрана `#09090B`, карточки `#141418` с `1px solid rgba(255, 255, 255, 0.08)` и `backdrop-filter: blur(16px)`.
- [ ] На Primary CTA `#E11D48` используется `#FFFFFF` (`4.70:1`), никогда `#09090B` (`4.24:1`).
- [ ] Мелкий обязательный текст `< 18px` использует `#A1A1AA` (`≥ 7.17:1`) или `#8A8A94` (`≥ 5.38:1`), а `#71717A` оставлен только для крупных/декоративных подписей.
- [ ] Мелкие карминовые ссылки используют `#F43F5E` (`5.42:1`) или `#FB7185` (`7.39:1`), а `#E11D48` — заливка/иконки/крупный текст.
- [ ] В коде, иллюстрациях и баннерах нет неонового циана/мадженты, палитры `совпали.рф`, котиков и маскотов.
- [ ] Все 3 шрифта (`Unbounded`, `Manrope`, `JetBrains Mono`) корректно грузятся с кириллицей, таймеры используют `tabular-nums`.
- [ ] Ambient glow ограничен `blur(120px)` и `opacity: 0.15–0.22`; скролл-стадии `1→5` плавно подогревают фон до `#13080B`.
- [ ] SVG film-grain оверлей зафиксирован с `opacity: 0.035` и `pointer-events: none`.
- [ ] Все 4 изображения (`hero-atmosphere.png`, `stage-tension.png`, `roles-duet.png`, `og-cover.png`) используют `.editorial-media` с единым `--photo-grade-filter` и виньеткой.
- [ ] В `<head>` прописаны `og:title`, `og:description`, `og:image` (`https://nzaikin945-max.github.io/kurazh-game/images/og-cover.png`), `twitter:card="summary_large_image"` и `theme-color="#09090B"`.
