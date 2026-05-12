import { describe, it, expect } from 'vitest'
import { scorePhq9, scoreGad7, type SeverityLevel } from './screening-scoring'

describe('scorePhq9', () => {
  it('scores minimal: sum 0-4', () => {
    const result = scorePhq9([0, 1, 0, 1, 0, 1, 0, 0, 0])
    expect(result.score).toBe(3)
    expect(result.severity).toBe('minimal')
  })

  it('scores mild: sum 5-9', () => {
    const result = scorePhq9([1, 1, 1, 1, 1, 0, 0, 0, 0])
    expect(result.score).toBe(5)
    expect(result.severity).toBe('mild')
  })

  it('scores moderate: sum 10-14', () => {
    const result = scorePhq9([2, 2, 2, 2, 2, 0, 0, 0, 0])
    expect(result.score).toBe(10)
    expect(result.severity).toBe('moderate')
  })

  it('scores severe: sum 20+', () => {
    const result = scorePhq9([3, 3, 3, 3, 3, 3, 2, 1, 0])
    expect(result.score).toBe(21)
    expect(result.severity).toBe('severe')
  })

  it('throws if not 9 answers', () => {
    expect(() => scorePhq9([1, 2])).toThrow()
  })

  it('question 9 > 0 sets suicidalRisk true', () => {
    const result = scorePhq9([0, 0, 0, 0, 0, 0, 0, 0, 1])
    expect(result.suicidalRisk).toBe(true)
  })
})

describe('scoreGad7', () => {
  it('scores minimal: sum 0-4', () => {
    expect(scoreGad7([0, 1, 0, 1, 0, 1, 0]).severity).toBe('minimal')
  })

  it('scores severe: sum 15+', () => {
    expect(scoreGad7([3, 3, 3, 3, 3, 0, 0]).severity).toBe('severe')
  })

  it('throws if not 7 answers', () => {
    expect(() => scoreGad7([1])).toThrow()
  })
})
