import { Context, MiddlewareFn } from 'telegraf'
import { detectCrisis } from '../services/crisis.service'

const CRISIS_RESPONSE =
  '🆘 Я слышу тебя. Если тебе очень плохо прямо сейчас, ' +
  'позвони на бесплатную горячую линию:\n\n' +
  '📞 *8-800-2000-122*\n' +
  'Бесплатно · Анонимно · 24/7\n\n' +
  'Ты не один. Этот момент пройдёт.'

export const crisisMiddleware: MiddlewareFn<Context> = async (ctx, next) => {
  const text = ctx.message && 'text' in ctx.message ? ctx.message.text : ''
  if (text && detectCrisis(text)) {
    await ctx.replyWithMarkdown(CRISIS_RESPONSE)
    return // crisis takes priority — do NOT call next
  }
  return next()
}
