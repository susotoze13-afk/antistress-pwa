import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '@/store/auth.store'

type OStep = 'disclaimer' | 'phq9' | 'auth'

const PHQ9_Q9 = 'Мысли о том, что лучше бы ты умер, или о том, чтобы причинить себе вред'
const ANSWERS = ['Не беспокоило', 'Несколько дней', 'Больше половины дней', 'Почти каждый день']
const STEPS: OStep[] = ['disclaimer', 'phq9', 'auth']

export default function Onboarding() {
  const navigate = useNavigate()
  const { setGuest } = useAuthStore()
  const [step, setStep] = useState<OStep>('disclaimer')
  const [showCrisis, setShowCrisis] = useState(false)

  const handleQ9 = (answerIdx: number) => {
    if (answerIdx > 0) {
      setShowCrisis(true)
    } else {
      setStep('auth')
    }
  }

  const handleGuest = () => {
    setGuest()
    navigate({ to: '/' })
  }

  const handleTelegramLogin = () => {
    if (import.meta.env.VITE_SKIP_TELEGRAM === 'true') {
      navigate({ to: '/' })
      return
    }
    // Real Telegram Login Widget — injected via script in index.html
  }

  const stepIdx = STEPS.indexOf(step)

  return (
    <div className="flex flex-col min-h-screen px-6 pt-12">
      {/* Progress */}
      <div className="flex gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s}
            className={`flex-1 h-1 rounded-full ${stepIdx >= i ? 'bg-primary' : 'bg-border'}`} />
        ))}
      </div>

      {step === 'disclaimer' && (
        <div className="flex flex-col gap-6 flex-1">
          <span className="text-5xl">🛡️</span>
          <h1 className="text-2xl font-bold text-text-primary">Важно прочитать</h1>
          <div className="bg-surface border border-border rounded-2xl p-5 text-text-secondary text-sm leading-relaxed space-y-3">
            <p>Это приложение <strong className="text-text-primary">не является медицинским изделием</strong> и не заменяет профессиональную психологическую помощь.</p>
            <p>Техники основаны на КПТ (когнитивно-поведенческой терапии) и методах релаксации с доказательной базой. Они помогают справляться со стрессом, но не лечат клинические расстройства.</p>
            <p>При серьёзных симптомах обратись к специалисту. В кризисных ситуациях — звони на горячую линию <strong className="text-text-primary">8-800-2000-122</strong> (бесплатно, 24/7).</p>
            <p className="text-xs text-text-secondary">Данные хранятся только на твоём устройстве до авторизации через Telegram.</p>
          </div>
          <div className="flex flex-col gap-3 mt-auto pb-6">
            <button type="button" onClick={() => setStep('phq9')}
              className="w-full h-14 rounded-xl bg-primary text-white font-semibold">
              Принять и продолжить
            </button>
            <button type="button" onClick={() => navigate({ to: '/' })}
              className="w-full h-12 text-text-secondary text-sm">
              Покинуть
            </button>
          </div>
        </div>
      )}

      {step === 'phq9' && !showCrisis && (
        <div className="flex flex-col gap-6 flex-1">
          <h2 className="text-xl font-semibold text-text-primary">Один вопрос</h2>
          <p className="text-text-secondary text-sm">За последние 2 недели, как часто тебя беспокоило следующее?</p>
          <div className="bg-surface border border-border rounded-2xl p-5">
            <p className="text-text-primary font-medium leading-relaxed">{PHQ9_Q9}</p>
          </div>
          <div className="flex flex-col gap-3">
            {ANSWERS.map((a, i) => (
              <button type="button" key={i} onClick={() => handleQ9(i)}
                className="w-full h-14 px-5 rounded-xl border border-border bg-surface
                           hover:border-primary transition-colors text-left text-text-primary">
                {a}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setStep('auth')}
            className="text-text-secondary text-sm text-center py-2">
            Пропустить
          </button>
        </div>
      )}

      {showCrisis && (
        <div className="flex flex-col gap-6 flex-1 items-center justify-center text-center">
          <span className="text-5xl">🫂</span>
          <h2 className="text-xl font-bold text-text-primary">Ты не один</h2>
          <p className="text-text-secondary leading-relaxed">
            Если у тебя есть мысли о причинении вреда себе, пожалуйста, позвони на горячую линию — это бесплатно и анонимно.
          </p>
          <a href="tel:88002000122"
            className="w-full max-w-xs h-14 rounded-xl bg-error text-white font-bold text-lg
                       flex items-center justify-center">
            8-800-2000-122
          </a>
          <button type="button" onClick={() => setStep('auth')}
            className="text-text-secondary text-sm">
            Продолжить в приложение
          </button>
        </div>
      )}

      {step === 'auth' && (
        <div className="flex flex-col gap-6 flex-1 items-center justify-center">
          <span className="text-6xl">✈️</span>
          <h2 className="text-xl font-bold text-text-primary text-center">
            Войди через Telegram
          </h2>
          <p className="text-text-secondary text-sm text-center leading-relaxed">
            Данные синхронизируются с защищённым сервером. Мы не храним имена и телефоны — только анонимный ID.
          </p>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <button type="button" onClick={handleTelegramLogin}
              className="w-full h-14 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-3">
              <span>Войти через Telegram</span>
            </button>
            <button type="button" onClick={handleGuest}
              className="w-full h-12 rounded-xl border border-border text-text-secondary">
              Продолжить без входа
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
