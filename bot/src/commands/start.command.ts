import { Context } from 'telegraf'

const PWA_URL = process.env.PWA_URL ?? 'https://antistress.app'

export async function startCommand(ctx: Context) {
  await ctx.replyWithMarkdown(
    '👋 Привет! Я Antistress-бот.\n\n' +
    'Я помогаю справляться с тревогой и бессонницей с помощью доказательных техник.\n\n' +
    `🔗 [Открыть приложение](${PWA_URL})\n\n` +
    'Команды:\n' +
    '/sos — Экстренная помощь прямо здесь\n' +
    '/help — Справка'
  )
}
