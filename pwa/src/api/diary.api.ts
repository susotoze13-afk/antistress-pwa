import { supabase } from './supabase'

export interface DiaryEntry {
  id: string
  situation: string
  automatic_thought: string
  emotion: string
  emotion_intensity: number
  balanced_thought: string | null
  is_draft: boolean
  created_at: string
  updated_at: string
}

export interface CreateDiaryEntry {
  situation: string
  automatic_thought: string
  emotion: string
  emotion_intensity: number
  balanced_thought?: string
  is_draft: boolean
}

export async function fetchDiaryEntries(page = 1, q = ''): Promise<{ data: DiaryEntry[]; total: number }> {
  const limit = 20
  const from = (page - 1) * limit

  let query = supabase
    .from('diary_entries')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, from + limit - 1)

  if (q.trim()) {
    query = query.or(
      `situation.ilike.%${q}%,automatic_thought.ilike.%${q}%,emotion.ilike.%${q}%`
    )
  }

  const { data, error, count } = await query
  if (error) throw error
  return { data: data ?? [], total: count ?? 0 }
}

export async function createDiaryEntry(entry: CreateDiaryEntry): Promise<DiaryEntry> {
  const { data, error } = await supabase
    .from('diary_entries').insert(entry).select().single()
  if (error) throw error
  return data
}

export async function updateDiaryEntry(
  id: string, updates: Partial<CreateDiaryEntry>
): Promise<void> {
  const { error } = await supabase.from('diary_entries').update(updates).eq('id', id)
  if (error) throw error
}

export async function deleteDiaryEntry(id: string): Promise<void> {
  const { error } = await supabase.from('diary_entries').delete().eq('id', id)
  if (error) throw error
}
