import { supabase } from './supabase'
import { fetchCheckins } from './checkin.api'

export interface WeeklyReport {
  moodChart: { date: string; mood: number }[]
  sosCount: number
  techniqueCounts: Record<string, number>
  diaryCount: number
}

export async function fetchWeeklyReport(weekStart: string): Promise<WeeklyReport> {
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)
  const to = weekEnd.toISOString().split('T')[0]

  const [checkins, sessionStats, diaryRes] = await Promise.all([
    fetchCheckins(weekStart, to),
    supabase.from('session_stats')
      .select('session_type, technique, completed')
      .gte('created_at', weekStart)
      .lte('created_at', to + 'T23:59:59'),
    supabase.from('diary_entries')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', weekStart)
      .lte('created_at', to + 'T23:59:59'),
  ])

  const moodChart = checkins.map(c => ({ date: c.checked_at, mood: c.mood }))
  const sessions = sessionStats.data ?? []
  const sosCount = sessions.filter(s => s.session_type === 'sos' && s.completed).length
  const techniqueCounts: Record<string, number> = {}
  sessions.forEach(s => {
    if (s.technique) techniqueCounts[s.technique] = (techniqueCounts[s.technique] ?? 0) + 1
  })

  return {
    moodChart,
    sosCount,
    techniqueCounts,
    diaryCount: diaryRes.count ?? 0,
  }
}
