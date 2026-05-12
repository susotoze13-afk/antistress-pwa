import { useState } from 'react'
import { motion } from 'framer-motion'
import type { SosStateType } from '@/api/sos.api'

const STATES: { value: SosStateType; label: string; emoji: string }[] = [
  { value: 'anxiety', label: 'Тревога / беспокойство', emoji: '😰' },
  { value: 'panic', label: 'Паника / ужас', emoji: '😱' },
  { value: 'anger', label: 'Злость / раздражение', emoji: '😠' },
  { value: 'sadness', label: 'Грусть / подавленность', emoji: '😔' },
  { value: 'insomnia', label: 'Не могу заснуть', emoji: '🌙' },
]

interface Props {
  onComplete: (state: SosStateType, intensity: number) => void
}

export default function SosDiagnostic({ onComplete }: Props) {
  const [step, setStep] = useState<'state' | 'intensity'>('state')
  const [selectedState, setSelectedState] = useState<SosStateType | null>(null)

  const handleStateSelect = (value: SosStateType) => {
    setSelectedState(value)
    setStep('intensity')
  }

  const handleIntensity = (n: number) => {
    if (selectedState) onComplete(selectedState, n)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col gap-4 px-6 pt-8"
    >
      {step === 'state' && (
        <>
          <h2 className="text-xl font-semibold text-text-primary">Что сейчас происходит?</h2>
          <div className="flex flex-col gap-3">
            {STATES.map(({ value, label, emoji }) => (
              <button type="button" key={value} onClick={() => handleStateSelect(value)}
                className="w-full h-14 flex items-center gap-4 px-5
                           bg-surface border border-border rounded-xl
                           hover:border-primary transition-colors text-left text-text-primary">
                <span className="text-2xl">{emoji}</span>
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 'intensity' && (
        <>
          <h2 className="text-xl font-semibold text-text-primary">Насколько сильно?</h2>
          <p className="text-text-secondary text-sm">От 1 (слабо) до 10 (невыносимо)</p>
          <div className="grid grid-cols-5 gap-2">
            {[1,2,3,4,5,6,7,8,9,10].map(n => (
              <button type="button" key={n} onClick={() => handleIntensity(n)}
                className="h-14 rounded-xl bg-surface border border-border
                           hover:border-primary hover:bg-primary/10 transition-colors
                           text-lg font-bold text-text-primary">
                {n}
              </button>
            ))}
          </div>
        </>
      )}
    </motion.div>
  )
}
