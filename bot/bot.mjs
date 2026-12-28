// Minimal zero-dependency Telegram bot responder for @malinka_18_bot («Симпатия»)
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
  if (!data.ok) console.error(`Telegram API ${method} failed:`, data)
  return data
}

function appKeyboard() {
  return {
    inline_keyboard: [
      [{ text: 'Открыть «Симпатию»', web_app: { url: APP_URL } }],
      [{ text: 'Сайт с демо', url: SITE_URL }],
    ],
  }
}

async function syncBotMetadata() {
  await tg('setChatMenuButton', {
    menu_button: {
      type: 'web_app',
      text: 'Играть',
      web_app: { url: APP_URL },
    },
  })
  await tg('setMyCommands', {
    commands: [
      { command: 'start', description: 'Открыть игру «Симпатия»' },
      { command: 'play', description: 'Запустить колоду сразу' },
      { command: 'rules', description: 'Правила и границы (18+)' },
      { command: 'site', description: 'Открыть сайт с демо' },
    ],
  })
}

async function handleMessage(msg) {
  const chatId = msg.chat?.id
  const text = (msg.text || '').trim()
  if (!chatId) return

  if (text.startsWith('/start') || text.startsWith('/play')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: [
        '<b>Симпатия</b> — игра для свидания на одном телефоне.',
        '',
        '• 5 стадий от знакомства до притяжения',
        '• 35 живых действий, угадайки и таймер пауз',
        '• Подсказки от Макса и Лии в один тап',
        '• Первая стадия — бесплатно',
      ].join('\n'),
      parse_mode: 'HTML',
      reply_markup: appKeyboard(),
    })
    return
  }

  if (text.startsWith('/rules')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: 'Любую карту можно пропустить без штрафов. Тактильные задания выполняются только по взаимному согласию.',
      reply_markup: appKeyboard(),
    })
    return
  }

  if (text.startsWith('/site')) {
    await tg('sendMessage', {
      chat_id: chatId,
      text: `Сайт игры: ${SITE_URL}`,
      reply_markup: { inline_keyboard: [[{ text: 'Открыть сайт', url: SITE_URL }]] },
    })
  }
}

async function run() {
  await syncBotMetadata()
  let offset = 0
  console.log('Bot responder started for APP_URL:', APP_URL)
  while (true) {
    try {
      const res = await fetch(`${API}/getUpdates?timeout=25&offset=${offset}`)
      const data = await res.json()
      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          offset = update.update_id + 1
          if (update.message) await handleMessage(update.message)
        }
      }
    } catch (err) {
      console.error('Polling error:', err)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }
}

run()
