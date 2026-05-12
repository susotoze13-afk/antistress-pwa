import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from '@tanstack/react-router'
import BreathingCircle from '@/components/BreathingCircle'
import type { Technique } from '@/api/sos.api'

const BREATHING_TECHNIQUES = ['Коробочное дыхание', 'Физиологический вздох', 'Дыхание 4-7-8']
const BOX_PHASES = [
  { label: 'Вдох', duration: 4, scale: 1.3 },
  { label: 'Задержка', duration: 4, scale: 1.3 },
  { label: 'Выдох', duration: 4, scale: 0.8 },
  { label: 'Задержка', duration: 4, scale: 0.8 },
]
const SIGH_PHASES = [
  { label: 'Двойной вдох', duration: 2, scale: 1.4 },
  { label: 'Долгий выдох', duration: 6, scale: 0.7 },
]
const PHASES_478 = [
  { label: 'Вдох', duration: 4, scale: 1.3 },
  { label: 'Задержка', duration: 7, scale: 1.3 },
  { label: 'Выдох', duration: 8, scale: 0.7 },
]

function getPhases(name: string) {
  if (name === 'Коробочное дыхание') return BOX_PHASES
  if (name === 'Физиологический вздох') return SIGH_PHASES
  if (name === 'Дыхание 4-7-8') return PHASES_478
  return BOX_PHASES
}

interface Props { technique: Technique; onComplete: () => void }

export default function SosTechnique({ technique, onComplete }: Props) {
  const [stepIdx, setStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const isBreathing = BREATHING_TECHNIQUES.includes(technique.name)
  const currentStep = technique.steps[stepIdx]

  return (
    <div className="flex flex-col px-6 pt-6 gap-6 min-h-screen">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-text-primary">{technique.name}</h2>
        <span className="text-xs text-text-secondary bg-surface px-2 py-1 rounded-full">
          {technique.duration_minutes} мин
        </span>
      </div>

      {isBreathing ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <BreathingCircle phases={getPhases(technique.name)} isPlaying={isPlaying} />
          <button onClick={() => setIsPlaying(p => !p)}
            className="px-8 py-3 rounded-full bg-primary text-white font-semibold">
            {isPlaying ? 'Пауза' : 'Начать'}
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-4">
          <motion.div key={stepIdx}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-border rounded-2xl p-6">
            <p className="text-sm text-text-secondary mb-2">
              Шаг {stepIdx + 1} из {technique.steps.length}
            </p>
            <p className="text-text-primary text-lg leading-relaxed">{currentStep?.text}</p>
          </motion.div>
          <div className="flex gap-3 mt-auto">
            {stepIdx > 0 && (
              <button onClick={() => setStepIdx(i => i - 1)}
                className="flex-1 h-12 rounded-xl border border-border text-text-secondary">
                Назад
              </button>
            )}
            {stepIdx < technique.steps.length - 1 ? (
              <button onClick={() => setStepIdx(i => i + 1)}
                className="flex-1 h-12 rounded-xl bg-primary text-white font-semibold">
                Далее
              </button>
            ) : (
              <button onClick={onComplete}
                className="flex-1 h-12 rounded-xl bg-success text-white font-semibold">
                Завершить ✓
              </button>
            )}
          </div>
        </div>
      )}

      <Link to="/crisis"
        className="text-center text-error text-sm py-2 opacity-70 hover:opacity-100">
        Кризис: позвонить 8-800-2000-122
      </Link>
    </div>
  )
}
