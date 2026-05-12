import { supabase } from './supabase'

export interface Checkin {
  id: string
  mood: number
  note: string | null
  checked_at: string
}

export async function createCheckin(mood: number, note?: string): Promise<Checkin> {
  const { data, error } = await supabase
    .from('checkins').insert({ mood, note }).select().single()
  if (error) throw error
  return data
}

export async function fetchCheckins(from: string, to: string): Promise<Checkin[]> {
  const { data, error } = await supabase
    .from('checkins')
    .select('*')
    .gte('checked_at', from)
    .lte('checked_at', to)
    .order('checked_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function fetchTodayCheckin(): Promise<Checkin | null> {
  const today = new Date().toISOString().split('T')[0]
  const { data } = await supabase
    .from('checkins').select('*').eq('checked_at', today).maybeSingle()
  return data
}
