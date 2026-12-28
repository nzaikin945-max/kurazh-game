# Telegram-бот для «БЛИЖЕ» (`@malinka_18_bot`)

Мини-приложение работает на GitHub Pages: `https://nzaikin945-max.github.io/kurazh-game/app/`.

## Запуск автоответчика на `/start`, `/play`, `/rules`, `/site`

Токен **никогда** не хранится в коде:

```powershell
$env:BOT_TOKEN = "ВСТАВЬТЕ_ТОКЕН_ИЗ_BOTFATHER"
node bot/bot.mjs
```

## Кнопка «Открыть приложение» в профиле бота

1. Откройте `@BotFather` → `/mybots` → `@malinka_18_bot`.
2. **Bot Settings → Configure Mini App → Enable Mini App**.
3. Вставьте URL: `https://nzaikin945-max.github.io/kurazh-game/app/`.
