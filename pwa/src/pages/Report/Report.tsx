import { useQuery } from '@tanstack/react-query'
import { fetchWeeklyReport } from '@/api/report.api'
import { useAuthStore } from '@/store/auth.store'
import { Link } from '@tanstack/react-router'

function MoodChart({ data }: { data: { date: string; mood: number }[] }) {
  const W = 300, H = 120, PAD = 16
  const innerW = W - PAD * 2
  const innerH = H - PAD * 2
  const days = 7
  const step = innerW / (days - 1)

  const filledData = Array.from({ length: days }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const dateStr = d.toISOString().split('T')[0]
    const found = data.find(p => p.date === dateStr)
    return { date: dateStr, mood: found?.mood ?? null }
  })

  const points = filledData
    .map((d, i) => d.mood != null
      ? `${PAD + i * step},${PAD + innerH - ((d.mood - 1) / 4) * innerH}`
      : null)
    .filter(Boolean) as string[]

  const pathD = points.length > 1
    ? 'M ' + points.map((p, i) => {
        if (i === 0) return p
        const [px, py] = points[i - 1].split(',').map(Number)
        const [cx, cy] = p.split(',').map(Number)
        return `C ${px + step / 2},${py} ${cx - step / 2},${cy} ${cx},${cy}`
      }).join(' ')
    : ''

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {pathD && (
        <>
          <defs>
            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C6AC4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#7C6AC4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={pathD + ` L ${points[points.length-1].split(',')[0]},${H} L ${PAD},${H} Z`}
            fill="url(#chartFill)" />
          <path d={pathD} fill="none" stroke="#7C6AC4" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {filledData.map((d, i) => d.mood != null && (
        <circle key={i}
          cx={PAD + i * step}
          cy={PAD + innerH - ((d.mood - 1) / 4) * innerH}
          r="5" fill="#7C6AC4" />
      ))}
      {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map((label, i) => (
        <text key={i} x={PAD + i * step} y={H - 2}
          textAnchor="middle" fontSize="10" fill="#9A9BB4">{label}</text>
      ))}
    </svg>
  )
}

export default function Report() {
  const { isGuest } = useAuthStore()
  const weekStart = (() => {
    const d = new Date()
    d.setDate(d.getDate() - 6)
    return d.toISOString().split('T')[0]
  })()

  const { data } = useQuery({
    queryKey: ['weekly-report', weekStart],
    queryFn: () => fetchWeeklyReport(weekStart),
    enabled: !isGuest,
  })

  if (isGuest) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-4 text-center">
        <span className="text-5xl">📊</span>
        <p className="text-text-secondary">Войди для просмотра отчёта</p>
        <Link to="/onboarding" className="px-6 py-3 rounded-xl bg-primary text-white font-semibold">
          Войти
        </Link>
      </div>
    )
  }

  const topTechniques = Object.entries(data?.techniqueCounts ?? {})
    .sort((a, b) => b[1] - a[1]).slice(0, 3)

  return (
    <div className="flex flex-col px-6 pt-8 pb-24 gap-6">
      <h1 className="text-2xl font-bold text-text-primary">Отчёт за неделю</h1>

      <div className="bg-surface border border-border rounded-2xl p-4">
        <p className="text-text-secondary text-sm mb-3">Настроение по дням</p>
        <MoodChart data={data?.moodChart ?? []} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'SOS-сессий', value: data?.sosCount ?? 0, emoji: '🆘' },
          { label: 'Дней с check-in', value: data?.moodChart.length ?? 0, emoji: '😊' },
          { label: 'Записей дневника', value: data?.diaryCount ?? 0, emoji: '📝' },
        ].map(({ label, value, emoji }) => (
          <div key={label} className="bg-surface border border-border rounded-xl p-3 text-center">
            <div className="text-2xl mb-1">{emoji}</div>
            <div className="text-xl font-bold text-text-primary">{value}</div>
            <div className="text-xs text-text-secondary leading-tight">{label}</div>
          </div>
        ))}
      </div>

      {topTechniques.length > 0 && (
        <div className="bg-surface border border-border rounded-2xl p-4">
          <p className="text-text-secondary text-sm mb-3">Топ техник</p>
          <div className="flex flex-col gap-2">
            {topTechniques.map(([name, count]) => (
              <div key={name} className="flex items-center justify-between">
                <span className="text-text-primary text-sm">{name}</span>
                <span className="text-primary font-semibold text-sm">{count}×</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
