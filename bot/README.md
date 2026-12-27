# Telegram-бот для «Малинки» (`@malinka_18_bot`)

Мини-приложение уже работает на GitHub Pages: `https://nzaikin945-max.github.io/kurazh-game/app/`.

## 1. Запуск автоответчика на команды `/start`, `/play`, `/rules`, `/site`

Скрипт не требует `npm install` (нужен только Node.js 20+). Токен **никогда** не хранится в коде:

### PowerShell (Windows)
```powershell
$env:BOT_TOKEN = "ВСТАВЬТЕ_ТОКЕН_ИЗ_BOTFATHER"
node bot/bot.mjs
```

### Linux / macOS
```bash
BOT_TOKEN="ВСТАВЬТЕ_ТОКЕН_ИЗ_BOTFATHER" node bot/bot.mjs
```

## 2. Кнопка «Открыть приложение» в профиле бота (опционально)

Чтобы в профиле `@malinka_18_bot` появилась большая кнопка запуска без команд:
1. Откройте `@BotFather` → `/mybots` → `@malinka_18_bot`.
2. **Bot Settings → Configure Mini App → Enable Mini App**.
3. Вставьте URL: `https://nzaikin945-max.github.io/kurazh-game/app/`.
