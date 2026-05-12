export type SeverityLevel = 'minimal' | 'mild' | 'moderate' | 'moderately-severe' | 'severe'

export interface ScoringResult {
  score: number
  severity: SeverityLevel
  suicidalRisk?: boolean
}

export function scorePhq9(answers: number[]): ScoringResult {
  if (answers.length !== 9) throw new Error('PHQ-9 requires exactly 9 answers')
  const score = answers.reduce((sum, a) => sum + a, 0)
  const suicidalRisk = answers[8] > 0
  let severity: SeverityLevel
  if (score <= 4) severity = 'minimal'
  else if (score <= 9) severity = 'mild'
  else if (score <= 14) severity = 'moderate'
  else if (score <= 19) severity = 'moderately-severe'
  else severity = 'severe'
  return { score, severity, suicidalRisk }
}

export function scoreGad7(answers: number[]): ScoringResult {
  if (answers.length !== 7) throw new Error('GAD-7 requires exactly 7 answers')
  const score = answers.reduce((sum, a) => sum + a, 0)
  let severity: SeverityLevel
  if (score <= 4) severity = 'minimal'
  else if (score <= 9) severity = 'mild'
  else if (score <= 14) severity = 'moderate'
  else severity = 'severe'
  return { score, severity }
}
