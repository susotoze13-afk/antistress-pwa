import { useNavigate } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { useAuthStore } from '@/store/auth.store'
import { supabase } from '@/api/supabase'
import { usePdfExport } from '@/hooks/usePdfExport'

export default function Settings() {
  const navigate = useNavigate()
  const { user, isGuest, logout } = useAuthStore()
  const { exportDiary } = usePdfExport()

  const erasureMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('users')
        .update({ erasure_requested_at: new Date().toISOString() })
        .eq('id', user!.id)
      if (error) throw error
    },
    onSuccess: () => {
      logout()
      navigate({ to: '/onboarding' })
    },
  })

  const handleLogout = async () => {
    await supabase.auth.signOut()
    logout()
    navigate({ to: '/onboarding' })
  }

  const handleErasure = () => {
    if (window.confirm('Удалить все данные? Это действие необратимо.')) {
      erasureMutation.mutate()
    }
  }

  return (
    <div className="flex flex-col px-6 pt-8 pb-24 gap-6">
      <h1 className="text-2xl font-bold text-text-primary">Настройки</h1>

      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Профиль</p>
        </div>
        {isGuest ? (
          <div className="px-5 py-4 flex items-center justify-between">
            <p className="text-text-secondary text-sm">Гостевой режим</p>
            <button type="button" onClick={() => navigate({ to: '/onboarding' })}
              className="text-primary text-sm font-semibold">Войти</button>
          </div>
        ) : (
          <div className="px-5 py-4 flex items-center justify-between">
            <p className="text-text-primary text-sm">Авторизован через Telegram</p>
            <button type="button" onClick={handleLogout} className="text-error text-sm">Выйти</button>
          </div>
        )}
      </section>

      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Напоминания</p>
        </div>
        <div className="px-5 py-4">
          <p className="text-text-secondary text-sm">
            Напоминания приходят через Telegram-бот. Настрой их командой /remind в боте.
          </p>
        </div>
      </section>

      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Данные</p>
        </div>
        <div className="flex flex-col divide-y divide-border">
          <button type="button" onClick={exportDiary}
            className="px-5 py-4 text-left text-text-primary text-sm hover:bg-border/20">
            Экспорт дневника в PDF
          </button>
          {!isGuest && (
            <button type="button" onClick={handleErasure}
              className="px-5 py-4 text-left text-error text-sm hover:bg-error/5">
              Удалить все данные
            </button>
          )}
        </div>
      </section>

      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs text-text-secondary uppercase tracking-widest font-semibold">О приложении</p>
        </div>
        <div className="flex flex-col divide-y divide-border">
          <div className="px-5 py-4 flex items-center justify-between">
            <span className="text-text-secondary text-sm">Версия</span>
            <span className="text-text-primary text-sm">1.0.0</span>
          </div>
          <div className="px-5 py-4 flex items-center justify-between">
            <span className="text-text-secondary text-sm">Лицензия</span>
            <span className="text-text-primary text-sm">MIT</span>
          </div>
          <a href="https://github.com/your-org/antistress-pwa" target="_blank" rel="noreferrer"
            className="px-5 py-4 flex items-center justify-between hover:bg-border/20">
            <span className="text-text-secondary text-sm">GitHub</span>
            <span className="text-primary text-sm">→</span>
          </a>
        </div>
      </section>
    </div>
  )
}
