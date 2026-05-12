import { useState, useDeferredValue } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { fetchDiaryEntries, deleteDiaryEntry, type DiaryEntry } from '@/api/diary.api'
import { useAuthStore } from '@/store/auth.store'

const MOOD_COLORS: Record<string, string> = {
  тревога: 'text-warning', злость: 'text-error', грусть: 'text-secondary',
  радость: 'text-success', страх: 'text-error',
}

function EntryCard({ entry, onDelete }: { entry: DiaryEntry; onDelete: () => void }) {
  const date = new Date(entry.created_at).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'short',
  })
  return (
    <div className="bg-surface border border-border rounded-2xl p-4 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs text-text-secondary">{date}</span>
        <div className="flex items-center gap-2">
          {!entry.is_draft && (
            <span className="text-xs text-success bg-success/10 px-2 py-0.5 rounded-full">оспорено</span>
          )}
          <span className={`text-xs font-medium ${MOOD_COLORS[entry.emotion.toLowerCase()] ?? 'text-text-secondary'}`}>
            {entry.emotion}
          </span>
        </div>
      </div>
      <p className="text-text-primary text-sm leading-relaxed line-clamp-2">{entry.situation}</p>
      <p className="text-text-secondary text-xs mt-2 line-clamp-1">{entry.automatic_thought}</p>
      <div className="flex justify-between items-center mt-3">
        <div className="flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i}
              className={`w-2 h-2 rounded-full ${i < entry.emotion_intensity ? 'bg-primary' : 'bg-border'}`} />
          ))}
        </div>
        <button type="button" onClick={onDelete} className="text-error/60 hover:text-error text-xs">удалить</button>
      </div>
    </div>
  )
}

export default function DiaryList() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDeferredValue(search)
  const { isGuest } = useAuthStore()
  const qc = useQueryClient()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['diary', debouncedSearch],
    queryFn: () => fetchDiaryEntries(1, debouncedSearch),
    enabled: !isGuest,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteDiaryEntry,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['diary'] }),
  })

  return (
    <div className="flex flex-col px-6 pt-8 pb-24 gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Дневник мыслей</h1>
      </div>

      <div className="relative">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск..."
          className="w-full bg-surface border border-border rounded-xl px-4 py-3 pr-10
                     text-text-primary placeholder-text-secondary focus:outline-none
                     focus:border-primary transition-colors"
        />
        {search && (
          <button type="button" onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">×</button>
        )}
      </div>

      {isLoading && (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {isError && (
        <p className="text-error text-center py-8 text-sm">Не удалось загрузить записи</p>
      )}
      {!isLoading && !isError && (
        isGuest ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-5xl">📝</span>
            <p className="text-text-secondary">Войди через Telegram для доступа к дневнику</p>
            <Link to="/onboarding"
              className="px-6 py-3 rounded-xl bg-primary text-white font-semibold">
              Войти
            </Link>
          </div>
        ) : data?.data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <span className="text-5xl">📝</span>
            <p className="text-text-primary font-semibold">Пока нет записей</p>
            <p className="text-text-secondary text-sm">Запиши ситуацию, которая тебя беспокоит</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {data?.data.map(entry => (
              <EntryCard key={entry.id} entry={entry}
                onDelete={() => {
                  if (window.confirm('Удалить запись?')) {
                    deleteMutation.mutate(entry.id)
                  }
                }} />
            ))}
          </div>
        )
      )}

      {!isGuest && (
        <Link to="/diary/new"
          className="fixed bottom-20 right-6 w-14 h-14 rounded-full bg-primary
                     flex items-center justify-center text-white text-2xl shadow-lg
                     hover:bg-primary-dark transition-colors">
          +
        </Link>
      )}
    </div>
  )
}
