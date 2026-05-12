import { Link } from '@tanstack/react-router'

const NAV = [
  { to: '/', icon: '🏠', label: 'Главная' },
  { to: '/sos', icon: '🆘', label: 'SOS' },
  { to: '/sleep', icon: '🌙', label: 'Сон' },
  { to: '/tracker', icon: '😊', label: 'Трекер' },
  { to: '/report', icon: '📊', label: 'Отчёт' },
] as const

export default function BottomNavBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[520px] mx-auto h-16
                    bg-surface border-t border-border flex items-center justify-around z-50">
      {NAV.map(({ to, icon, label }) => (
        <Link key={to} to={to}
          className="flex flex-col items-center gap-0.5 opacity-50 text-text-secondary
                     [&.active]:opacity-100 [&.active]:text-primary"
          activeOptions={{ exact: to === '/' }}>
          <span className="text-xl">{icon}</span>
          <span className="text-[11px] font-medium">{label}</span>
        </Link>
      ))}
    </nav>
  )
}
