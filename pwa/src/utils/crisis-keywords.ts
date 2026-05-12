export const CRISIS_KEYWORDS: string[] = [
  'убить себя', 'убить себе', 'покончить с собой', 'покончить с жизнью',
  'не хочу жить', 'хочу умереть', 'суицид', 'суицидальн',
  'покончить с этим', 'прыгнуть', 'повеситься', 'порезать вены',
  'нет смысла жить', 'лучше бы меня не было', 'не могу больше',
]

export function containsCrisisKeyword(text: string): boolean {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(kw => lower.includes(kw))
}
