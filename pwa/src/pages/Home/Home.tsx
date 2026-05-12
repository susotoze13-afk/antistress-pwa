import { useNavigate, Link } from '@tanstack/react-router'
import SOSButton from '@/components/SOSButton'
import { useAuthStore } from '@/store/auth.store'

export default function Home() {
  const navigate = useNavigate()
  const { isGuest } = useAuthStore()

  const hour = new Date().getHours()
  const greeting =
    hour < 6 ? 'Доброй ночи' :
    hour < 12 ? 'Доброе утро' :
    hour < 18 ? 'Добрый день' : 'Добрый вечер'

  return (
    <div className="flex flex-col items-center min-h-screen px-6 pt-12">
      {/* Header */}
      <div className="w-full flex justify-between items-center mb-8">
        <div>
          <p className="text-text-secondary text-sm">{greeting}</p>
          <h1 className="text-xl font-bold text-text-primary">Antistress</h1>
        </div>
        <Link to="/settings" aria-label="Настройки" className="text-2xl opacity-60 hover:opacity-100">
          ⚙️
        </Link>
      </div>

      {/* SOS Button */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <SOSButton onClick={() => navigate({ to: '/sos' })} />
        <p className="text-text-secondary text-sm text-center max-w-[240px]">
          Помощь без авторизации — прямо сейчас
        </p>
      </div>

      {/* Quick actions */}
      <div className="w-full grid grid-cols-2 gap-3 mb-8">
        <Link to="/sleep"
          className="bg-surface border border-border rounded-2xl p-4 flex items-center gap-3 hover:border-primary transition-colors">
          <span className="text-2xl">🌙</span>
          <div>
            <div className="text-sm font-semibold text-text-primary">Помощь со сном</div>
            <div className="text-xs text-text-secondary">3 протокола</div>
          </div>
        </Link>
        <Link to="/diary"
          className="bg-surface border border-border rounded-2xl p-4 flex items-center gap-3 hover:border-primary transition-colors">
          <span className="text-2xl">📝</span>
          <div>
            <div className="text-sm font-semibold text-text-primary">Дневник мыслей</div>
            <div className="text-xs text-text-secondary">КПТ-метод ABC</div>
          </div>
        </Link>
      </div>

      {/* Auth prompt for guests */}
      {isGuest && (
        <div className="w-full mb-4 p-4 bg-surface border border-border rounded-2xl text-center">
          <p className="text-text-secondary text-sm mb-2">
            Войди через Telegram для сохранения данных
          </p>
          <Link to="/onboarding"
            className="text-primary text-sm font-semibold hover:underline">
            Войти →
          </Link>
        </div>
      )}
    </div>
  )
}
