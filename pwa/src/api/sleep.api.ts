import { supabase } from './supabase'

export interface SleepProtocol {
  id: string
  name: string
  duration_minutes: number
  description: string
  technique_ids: string[]
}

export async function fetchSleepProtocols(): Promise<SleepProtocol[]> {
  const { data, error } = await supabase.from('sleep_protocols').select('*')
  if (error) throw error
  return data ?? []
}

export async function fetchShufflingWords(): Promise<string[]> {
  const { data, error } = await supabase.from('shuffling_words').select('word')
  if (error) throw error
  return (data ?? []).map(r => r.word)
}
