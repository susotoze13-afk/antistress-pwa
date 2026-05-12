import { Telegraf } from 'telegraf'

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
if (!BOT_TOKEN) throw new Error('TELEGRAM_BOT_TOKEN is required')

const bot = new Telegraf(BOT_TOKEN)

bot.start((ctx) => ctx.reply('Привет! Я Antistress-бот. Набери /sos для экстренной помощи.'))
bot.help((ctx) => ctx.reply('/sos — Экстренная помощь\n/start — Начало работы'))

process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))

bot.launch().then(() => console.log('Bot started (polling)'))
