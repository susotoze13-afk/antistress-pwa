import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { fetchSleepProtocols, fetchShufflingWords } from '@/api/sleep.api'
import { fetchTechniques, type Technique } from '@/api/sos.api'
import BreathingCircle from '@/components/BreathingCircle'

const PROTOCOL_ICONS = ['⚡', '🌙', '🌊']
const BREATHING_478 = [
  { label: 'Вдох', duration: 4, scale: 1.3 },
  { label: 'Задержка', duration: 7, scale: 1.3 },
  { label: 'Выдох', duration: 8, scale: 0.7 },
]

export default function Sleep() {
  const [selectedProtocolId, setSelectedProtocolId] = useState<string | null>(null)
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [currentTechniqueIdx, setCurrentTechniqueIdx] = useState(0)

  const { data: protocols = [] } = useQuery({
    queryKey: ['sleep-protocols'],
    queryFn: fetchSleepProtocols,
  })

  const { data: techniques = [] } = useQuery({
    queryKey: ['techniques'],
    queryFn: fetchTechniques,
    staleTime: Infinity,
  })

  const { data: words = [] } = useQuery({
    queryKey: ['shuffling-words'],
    queryFn: fetchShufflingWords,
    staleTime: Infinity,
  })

  const selected = protocols.find(p => p.id === selectedProtocolId)

  const protocolTechniques: Technique[] = selected
    ? selected.technique_ids
        .map(id => techniques.find(t => t.id === id))
        .filter((t): t is Technique => t !== undefined)
    : []

  const currentTechnique = protocolTechniques[currentTechniqueIdx]
  const isBreathing = currentTechnique?.name.includes('дыхание') ||
                      currentTechnique?.name.includes('Дыхание') ||
                      currentTechnique?.name.includes('вздох')

  const randomWord = words.length > 0
    ? words[Math.floor(Math.random() * words.length)]
    : 'облако'

  if (selected && currentTechnique) {
    return (
      <div className="flex flex-col min-h-screen px-6 pt-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => { setSelectedProtocolId(null); setCurrentTechniqueIdx(0) }}
            className="text-text-secondary">← Назад</button>
          <span className="text-text-secondary text-sm">
            {currentTechniqueIdx + 1}/{protocolTechniques.length}
          </span>
        </div>

        <h2 className="text-xl font-bold text-text-primary mb-1">{currentTechnique.name}</h2>
        <p className="text-text-secondary text-sm mb-6">{selected.name} протокол</p>

        {isBreathing ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <BreathingCircle phases={BREATHING_478} isPlaying={isPlaying} />
            <div className="flex gap-3">
              <button onClick={() => setIsPlaying(p => !p)}
                className="px-8 py-3 rounded-full bg-primary text-white font-semibold">
                {isPlaying ? 'Пауза' : 'Начать'}
              </button>
              <button onClick={() => setSoundOn(s => !s)}
                className={`px-4 py-3 rounded-full border transition-colors ${
                  soundOn ? 'border-primary text-primary' : 'border-border text-text-secondary'}`}>
                {soundOn ? '🔊' : '🔇'}
              </button>
            </div>
          </div>
        ) : currentTechnique.name === 'Когнитивное тасование' ? (
          <div className="flex-1 flex flex-col gap-4">
            <div className="bg-surface border border-border rounded-2xl p-6 text-center">
              <p className="text-text-secondary text-sm mb-3">Твоё слово</p>
              <p className="text-4xl font-bold text-primary">{randomWord}</p>
            </div>
            {currentTechnique.steps.map((step, i) => (
              <div key={i} className="bg-surface border border-border rounded-xl px-5 py-4">
                <p className="text-text-primary leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div key={activeStepIdx}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-surface border border-border rounded-2xl p-6">
                <p className="text-text-secondary text-sm mb-2">
                  Шаг {activeStepIdx + 1} из {currentTechnique.steps.length}
                </p>
                <p className="text-text-primary text-lg leading-relaxed">
                  {currentTechnique.steps[activeStepIdx]?.text}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-3 mt-auto">
              {activeStepIdx < currentTechnique.steps.length - 1 ? (
                <button onClick={() => setActiveStepIdx(i => i + 1)}
                  className="flex-1 h-12 rounded-xl bg-primary text-white font-semibold">
                  Далее
                </button>
              ) : currentTechniqueIdx < protocolTechniques.length - 1 ? (
                <button onClick={() => { setCurrentTechniqueIdx(i => i + 1); setActiveStepIdx(0) }}
                  className="flex-1 h-12 rounded-xl bg-primary text-white font-semibold">
                  Следующая техника
                </button>
              ) : (
                <div className="flex-1 text-center py-3 rounded-xl bg-success/20 text-success font-semibold">
                  Хорошей ночи 🌙
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col px-6 pt-8 gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Помощь со сном</h1>
        <p className="text-text-secondary mt-1">Выбери протокол</p>
      </div>

      <div className="flex flex-col gap-3">
        {protocols.map((p, i) => (
          <button key={p.id} onClick={() => setSelectedProtocolId(p.id)}
            className="w-full bg-surface border border-border rounded-2xl p-5
                       hover:border-primary transition-colors text-left">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{PROTOCOL_ICONS[i] ?? '🌙'}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-text-primary">{p.name}</span>
                  <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    {p.duration_minutes} мин
                  </span>
                </div>
                <p className="text-text-secondary text-sm mt-1">{p.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
