const CRISIS_KEYWORDS = [
  'убить себя', 'убить себе', 'покончить с собой', 'покончить с жизнью',
  'не хочу жить', 'хочу умереть', 'суицид', 'суицидальн',
  'покончить с этим', 'лучше бы меня не было',
]

export function detectCrisis(text: string): boolean {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(kw => lower.includes(kw))
}
