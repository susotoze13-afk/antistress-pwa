import { describe, it, expect } from 'vitest'
import { detectCrisis } from './crisis.service'

describe('detectCrisis', () => {
  it('returns false for normal text', () => {
    expect(detectCrisis('привет, как дела?')).toBe(false)
  })

  it('returns false for empty string', () => {
    expect(detectCrisis('')).toBe(false)
  })

  it('detects хочу умереть', () => {
    expect(detectCrisis('я хочу умереть')).toBe(true)
  })

  it('detects суицид', () => {
    expect(detectCrisis('думаю о суициде')).toBe(true)
  })

  it('detects не хочу жить', () => {
    expect(detectCrisis('не хочу жить')).toBe(true)
  })

  it('is case-insensitive', () => {
    expect(detectCrisis('УБИТЬ СЕБЯ')).toBe(true)
  })

  it('detects покончить с собой', () => {
    expect(detectCrisis('хочу покончить с собой')).toBe(true)
  })
})
