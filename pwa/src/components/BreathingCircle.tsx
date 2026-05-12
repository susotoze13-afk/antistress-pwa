import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface Phase { label: string; duration: number; scale: number }

interface Props {
  phases: Phase[]
  isPlaying: boolean
  onCycleComplete?: () => void
}

export default function BreathingCircle({ phases, isPlaying, onCycleComplete }: Props) {
  const [phaseIdx, setPhaseIdx] = useState(0)
  const current = phases[phaseIdx]

  useEffect(() => {
    if (!isPlaying) return
    const timer = setTimeout(() => {
      const next = (phaseIdx + 1) % phases.length
      setPhaseIdx(next)
      if (next === 0) onCycleComplete?.()
    }, current.duration * 1000)
    return () => clearTimeout(timer)
  }, [phaseIdx, isPlaying, current.duration, phases.length, onCycleComplete])

  useEffect(() => {
    if (!isPlaying) setPhaseIdx(0)
  }, [isPlaying])

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        className="w-40 h-40 rounded-full bg-primary/60 flex items-center justify-center"
        animate={{ scale: isPlaying ? current.scale : 1, opacity: isPlaying ? [0.6, 1, 0.6] : 0.5 }}
        transition={{ duration: current.duration, ease: 'easeInOut' }}
      />
      <AnimatePresence mode="wait">
        <motion.p
          key={phaseIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="text-text-primary text-lg font-medium"
        >
          {isPlaying ? current.label : 'Нажми «Начать»'}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
