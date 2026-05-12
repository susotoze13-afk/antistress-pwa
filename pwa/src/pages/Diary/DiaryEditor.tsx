import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createDiaryEntry } from '@/api/diary.api'
import { containsCrisisKeyword } from '@/utils/crisis-keywords'

type Step = 'A' | 'B' | 'C' | 'challenge' | 'D'

const EMOTIONS = ['Тревога', 'Злость', 'Грусть', 'Страх', 'Обида', 'Стыд', 'Вина']

const CHALLENGE_QUESTIONS = [
  'Какие доказательства подтверждают эту мысль?',
  'Какие доказательства опровергают эту мысль?',
  'Что бы ты сказал другу с такой мыслью?',
  'Как эта ситуация будет выглядеть через год?',
]

export default function DiaryEditor() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [step, setStep] = useState<Step>('A')
  const [situation, setSituation] = useState('')
  const [thought, setThought] = useState('')
  const [emotion, setEmotion] = useState('')
  const [intensity, setIntensity] = useState(5)
  const [challengeAnswers, setChallengeAnswers] = useState<string[]>(['', '', '', ''])
  const [balancedThought, setBalancedThought] = useState('')
  const [crisisDetected, setCrisisDetected] = useState(false)

  const mutation = useMutation({
    mutationFn: createDiaryEntry,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['diary'] })
      navigate({ to: '/diary' })
    },
  })

  const handleTextChange = (val: string, setter: (v: string) => void) => {
    setter(val)
    if (containsCrisisKeyword(val)) setCrisisDetected(true)
  }

  const handleSave = (isDraft: boolean) => {
    mutation.mutate({
      situation, automatic_thought: thought, emotion, emotion_intensity: intensity,
      balanced_thought: balancedThought || undefined, is_draft: isDraft,
    })
  }

  const STEPS: Step[] = ['A', 'B', 'C', 'challenge', 'D']
  const stepIdx = STEPS.indexOf(step)

  return (
    <div className="flex flex-col min-h-screen px-6 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate({ to: '/diary' })}
          className="text-text-secondary">Отмена</button>
        <div className="flex gap-1">
          {STEPS.map((s, i) => (
            <div key={s}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                i <= stepIdx ? 'bg-primary' : 'bg-border'}`} />
          ))}
        </div>
        <button onClick={() => handleSave(true)}
          disabled={!situation}
          className="text-text-secondary text-sm disabled:opacity-40">
          Черновик
        </button>
      </div>

      {/* Crisis banner */}
      {crisisDetected && (
        <div className="bg-error/10 border border-error rounded-xl p-4 mb-4 flex items-center justify-between">
          <p className="text-error text-sm">Если тебе тяжело — помощь рядом</p>
          <a href="tel:88002000122" className="text-error font-bold text-sm">Позвонить</a>
        </div>
      )}

      {/* Step A */}
      {step === 'A' && (
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-xl font-semibold text-text-primary">A — Ситуация</h2>
          <p className="text-text-secondary text-sm">Опиши что произошло — факты без оценок</p>
          <textarea value={situation}
            onChange={e => handleTextChange(e.target.value, setSituation)}
            placeholder="Например: Получил критику от руководителя на собрании..."
            className="flex-1 min-h-[160px] bg-surface border border-border rounded-xl p-4
                       text-text-primary placeholder-text-secondary resize-none
                       focus:outline-none focus:border-primary" />
        </div>
      )}

      {/* Step B */}
      {step === 'B' && (
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-xl font-semibold text-text-primary">B — Автоматическая мысль</h2>
          <p className="text-text-secondary text-sm">Какая мысль первой пришла в голову?</p>
          <textarea value={thought}
            onChange={e => handleTextChange(e.target.value, setThought)}
            placeholder="Например: Я некомпетентен, меня скоро уволят..."
            className="flex-1 min-h-[160px] bg-surface border border-border rounded-xl p-4
                       text-text-primary placeholder-text-secondary resize-none
                       focus:outline-none focus:border-primary" />
        </div>
      )}

      {/* Step C */}
      {step === 'C' && (
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-xl font-semibold text-text-primary">C — Эмоция</h2>
          <div className="flex flex-wrap gap-2">
            {EMOTIONS.map(e => (
              <button key={e} onClick={() => setEmotion(e)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                  emotion === e
                    ? 'border-primary bg-primary/20 text-primary'
                    : 'border-border text-text-secondary'}`}>
                {e}
              </button>
            ))}
          </div>
          <div>
            <p className="text-text-secondary text-sm mb-3">Интенсивность: {intensity}/10</p>
            <input type="range" min={1} max={10} value={intensity}
              onChange={e => setIntensity(Number(e.target.value))}
              className="w-full accent-primary" />
            <div className="flex justify-between text-xs text-text-secondary mt-1">
              <span>слабо</span><span>невыносимо</span>
            </div>
          </div>
        </div>
      )}

      {/* Challenge questions */}
      {step === 'challenge' && (
        <div className="flex flex-col gap-4 flex-1 overflow-y-auto">
          <h2 className="text-xl font-semibold text-text-primary">Оспорим мысль</h2>
          {CHALLENGE_QUESTIONS.map((q, i) => (
            <div key={i} className="flex flex-col gap-2">
              <label className="text-text-secondary text-sm">{q}</label>
              <textarea value={challengeAnswers[i]}
                onChange={e => {
                  const val = e.target.value
                  const arr = [...challengeAnswers]
                  arr[i] = val
                  setChallengeAnswers(arr)
                  if (containsCrisisKeyword(val)) setCrisisDetected(true)
                }}
                className="min-h-[72px] bg-surface border border-border rounded-xl p-3
                           text-text-primary placeholder-text-secondary resize-none
                           focus:outline-none focus:border-primary text-sm"
                placeholder="Твой ответ..." />
            </div>
          ))}
        </div>
      )}

      {/* Step D */}
      {step === 'D' && (
        <div className="flex flex-col gap-4 flex-1">
          <h2 className="text-xl font-semibold text-text-primary">D — Альтернативная мысль</h2>
          <p className="text-text-secondary text-sm">
            На основе разбора — сформулируй более сбалансированную мысль
          </p>
          <textarea value={balancedThought}
            onChange={e => handleTextChange(e.target.value, setBalancedThought)}
            placeholder="Например: Критика — не приговор. Я могу учиться и улучшаться..."
            className="flex-1 min-h-[160px] bg-surface border border-border rounded-xl p-4
                       text-text-primary placeholder-text-secondary resize-none
                       focus:outline-none focus:border-primary" />
        </div>
      )}

      {/* Mutation error */}
      {mutation.isError && (
        <p className="text-error text-sm text-center pb-2">
          Не удалось сохранить запись. Попробуй ещё раз.
        </p>
      )}

      {/* Navigation */}
      <div className="flex gap-3 py-4">
        {stepIdx > 0 && (
          <button onClick={() => setStep(STEPS[stepIdx - 1])}
            className="flex-1 h-12 rounded-xl border border-border text-text-secondary">
            Назад
          </button>
        )}
        {step !== 'D' ? (
          <button
            onClick={() => setStep(STEPS[stepIdx + 1])}
            disabled={
              (step === 'A' && !situation.trim()) ||
              (step === 'B' && !thought.trim()) ||
              (step === 'C' && !emotion)
            }
            className="flex-1 h-12 rounded-xl bg-primary text-white font-semibold disabled:opacity-40">
            Далее
          </button>
        ) : (
          <button onClick={() => handleSave(false)}
            disabled={!balancedThought.trim() || mutation.isPending}
            className="flex-1 h-12 rounded-xl bg-success text-white font-semibold disabled:opacity-40">
            {mutation.isPending ? 'Сохранение...' : 'Сохранить запись'}
          </button>
        )}
      </div>
    </div>
  )
}
