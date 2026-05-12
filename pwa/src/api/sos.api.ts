import { supabase } from './supabase'

export interface Technique {
  id: string
  name: string
  type: string
  duration_minutes: number
  steps: { order: number; text: string }[]
}

export async function fetchTechniques(): Promise<Technique[]> {
  const { data, error } = await supabase.from('techniques').select('*')
  if (error) throw error
  return data ?? []
}

export type SosStateType = 'anxiety' | 'panic' | 'anger' | 'sadness' | 'insomnia'

export function recommendTechnique(
  state: SosStateType,
  intensity: number,
  techniques: Technique[]
): Technique | undefined {
  const byName = (name: string) => techniques.find(t => t.name === name)

  if (state === 'panic') return byName('Физиологический вздох')
  if (state === 'anxiety' && intensity <= 3) return byName('Коробочное дыхание')
  if (state === 'anxiety' && intensity <= 6) return byName('Техника 5-4-3-2-1')
  if (state === 'anxiety') return byName('Физиологический вздох')
  if (state === 'anger' && intensity <= 4) return byName('Коробочное дыхание')
  if (state === 'anger') return byName('Прогрессивная мышечная релаксация')
  if (state === 'sadness') return byName('Техника 5-4-3-2-1')
  if (state === 'insomnia') return byName('Когнитивное тасование')
  return techniques[0]
}
