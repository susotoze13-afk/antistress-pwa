import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { createCheckin, fetchTodayCheckin } from '@/api/checkin.api'
import { useAuthStore } from '@/store/auth.store'
import { Link } from '@tanstack/react-router'

const MOODS = [
  { value: 1, emoji: '😞', label: 'Плохо' },
  { value: 2, emoji: '😕', label: 'Не очень' },
  { value: 3, emoji: '😐', label: 'Нейтрально' },
  { value: 4, emoji: '🙂', label: 'Хорошо' },
  { value: 5, emoji: '😊', label: 'Отлично' },
]

export default function Tracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const { isGuest } = useAuthStore()
  const qc = useQueryClient()

  const { data: todayCheckin } = useQuery({
    queryKey: ['checkin-today'],
    queryFn: fetchTodayCheckin,
    enabled: !isGuest,
  })

  const mutation = useMutation({
    mutationFn: () => createCheckin(selectedMood!, note || undefined),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['checkin-today'] }),
  })

  const today = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  if (isGuest) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-4 text-center">
        <span className="text-5xl">😊</span>
        <p className="text-text-secondary">Войди через Telegram для check-in</p>
        <Link to="/onboarding"
          className="px-6 py-3 rounded-xl bg-primary text-white font-semibold">Войти</Link>
      </div>
    )
  }

  if (todayCheckin) {
    const done = MOODS.find(m => m.value === todayCheckin.mood)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-6 text-center">
        <span className="text-6xl">{done?.emoji}</span>
        <h2 className="text-xl font-bold text-text-primary">Check-in сделан!</h2>
        <p className="text-text-secondary">Сегодня ты отметил: {done?.label}</p>
        <Link to="/report"
          className="px-6 py-3 rounded-xl bg-surface border border-border text-text-primary">
          Посмотреть отчёт
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col px-6 pt-8 gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Как ты сегодня?</h1>
        <p className="text-text-secondary capitalize mt-1">{today}</p>
      </div>

      <div className="flex justify-between">
        {MOODS.map(({ value, emoji, label }) => (
          <motion.button key={value}
            type="button"
            onClick={() => setSelectedMood(value)}
            animate={{ scale: selectedMood === value ? 1.15 : 1, opacity: selectedMood && selectedMood !== value ? 0.4 : 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="flex flex-col items-center gap-1">
            <span className="text-[56px] leading-none">{emoji}</span>
            <span className="text-xs text-text-secondary">{label}</span>
          </motion.button>
        ))}
      </div>

      <textarea value={note} onChange={e => setNote(e.target.value)}
        placeholder="Заметка (необязательно)..."
        className="bg-surface border border-border rounded-xl p-4 text-text-primary
                   placeholder-text-secondary resize-none min-h-[100px]
                   focus:outline-none focus:border-primary" />

      <button
        type="button"
        onClick={() => mutation.mutate()}
        disabled={!selectedMood || mutation.isPending}
        className="w-full h-14 rounded-xl bg-primary text-white font-semibold text-lg
                   disabled:opacity-40 transition-opacity">
        {mutation.isPending ? 'Сохранение...' : 'Сохранить check-in'}
      </button>

      {mutation.isError && (
        <p className="text-error text-sm text-center">Не удалось сохранить. Попробуй ещё раз.</p>
      )}
    </div>
  )
}
