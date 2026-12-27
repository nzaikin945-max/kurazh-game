// Minimal zero-dependency Telegram bot responder for @malinka_18_bot
// Requires Node.js 20+ and BOT_TOKEN environment variable (never hardcode tokens!).
// Run: BOT_TOKEN=your_token node bot/bot.mjs

const TOKEN = process.env.BOT_TOKEN
const APP_URL = process.env.APP_URL || 'https://nzaikin945-max.github.io/kurazh-game/app/'
const SITE_URL = process.env.SITE_URL || 'https://nzaikin945-max.github.io/kurazh-game/'

if (!TOKEN) {
  console.error('Missing BOT_TOKEN env var. Example: BOT_TOKEN="123:ABC" node bot/bot.mjs')
  process.exit(1)
}

const API = `https://api.telegram.org/bot${TOKEN}`

async function tg(method, body) {
  const res = await fetch(`${API}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!data.ok) {
    console.error(`Telegram API ${method} failed:`, data)
  }
  return data
}

function appKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '🍓 Открыть «Малинку»', web_app: { url: APP_URL } }],
      [
        { text: '🎲 Угадай выбор', web_app: { url: `${APP_URL}?mode=guess` } },
        { text: '🌐 Сайт с демо', url: SITE_URL },
      ],
    ],
  }
}

async function handleMessage(msg) {
  const chatId = msg.chat?.id
  const text = (msg.text || '').trim()
  if (!chatId) return

  if (text.startsWith('/start') || text.startsWith('/play')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: [
        '🍓 <b>Малинка (18+)</b> — игра для свидания вдвоём на одном телефоне.',
        '',
        '• 5 глав · 35 карт от лёгкого старта до «На грани»',
        '• Раунды «Угадай выбор», задания в два шага и таймер пауз',
        '• Советы Александра Рудника внутри каждой карты',
        '• Первая глава — бесплатно',
        '',
        'Нажми кнопку ниже, чтобы открыть игру прямо в Telegram:',
      ].join('\n'),
      parse_mode: 'HTML',
      reply_markup: appKeyboard(),
    })
    return
  }

  if (text.startsWith('/rules')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: [
        '<b>Правила и границы (18+)</b>',
        '',
        '• Игра создана для двух совершеннолетних участников.',
        '• Любую карту можно пропустить сразу и без объяснений.',
        '• Без мата, давления и пошлости — только лёгкость, флирт и взаимное согласие.',
      ].join('\n'),
      parse_mode: 'HTML',
      reply_markup: appKeyboard(),
    })
    return
  }

  if (text.startsWith('/site')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: `Сайт игры с 3D-превью и живым демо: ${SITE_URL}`,
      reply_markup: {
        inline_keyboard: [[{ text: '🌐 Открыть сайт', url: SITE_URL }]],
      },
    })
  }
}

async function run() {
  let offset = 0
  console.log('Bot responder started for APP_URL:', APP_URL)

  while (true) {
    try {
      const res = await fetch(`${API}/getUpdates?timeout=25&offset=${offset}`)
      const data = await res.json()
      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          offset = update.update_id + 1
          if (update.message) {
            await handleMessage(update.message)
          }
        }
      }
    } catch (err) {
      console.error('Polling error:', err)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
}

run()
