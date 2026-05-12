import { Telegraf } from 'telegraf'
import { crisisMiddleware } from './middleware/crisis.middleware'
import { startCommand } from './commands/start.command'
import { sosCommand } from './commands/sos.command'

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
if (!BOT_TOKEN) throw new Error('TELEGRAM_BOT_TOKEN is required')

const bot = new Telegraf(BOT_TOKEN)

// Crisis middleware runs FIRST on every message
bot.use(crisisMiddleware)

bot.start(startCommand)
bot.command('sos', sosCommand)
bot.help(ctx => ctx.reply('/sos — Экстренная помощь\n/start — Перезапустить'))

process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))

bot.launch().then(() => console.log('✅ Bot started (polling)'))
