import { describe, it, expect } from 'vitest'
import { containsCrisisKeyword, CRISIS_KEYWORDS } from './crisis-keywords'

describe('containsCrisisKeyword', () => {
  it('returns false for empty string', () => {
    expect(containsCrisisKeyword('')).toBe(false)
  })

  it('returns false for normal stress text', () => {
    expect(containsCrisisKeyword('я очень устал и не могу спать')).toBe(false)
  })

  it('detects direct suicidal statement', () => {
    expect(containsCrisisKeyword('хочу убить себя')).toBe(true)
  })

  it('detects не хочу жить', () => {
    expect(containsCrisisKeyword('я не хочу жить')).toBe(true)
  })

  it('detects суицид keyword', () => {
    expect(containsCrisisKeyword('думаю о суициде')).toBe(true)
  })

  it('is case-insensitive', () => {
    expect(containsCrisisKeyword('ХОЧУ УМЕРЕТЬ')).toBe(true)
  })

  it('detects keyword in middle of sentence', () => {
    expect(containsCrisisKeyword('иногда я думаю покончить с этим')).toBe(true)
  })

  it('CRISIS_KEYWORDS is a non-empty array of strings', () => {
    expect(Array.isArray(CRISIS_KEYWORDS)).toBe(true)
    expect(CRISIS_KEYWORDS.length).toBeGreaterThan(0)
    CRISIS_KEYWORDS.forEach(k => expect(typeof k).toBe('string'))
  })
})
