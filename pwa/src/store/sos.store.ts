import { create } from 'zustand'

export type SosState = 'anxiety' | 'panic' | 'anger' | 'sadness' | 'insomnia' | null
export type SosStep = 'idle' | 'diagnostic' | 'technique' | 'complete'

interface SosStoreState {
  step: SosStep
  selectedState: SosState
  intensity: number | null
  techniqueId: string | null
  techniqueName: string | null
  sessionStart: number | null
  setDiagnostic: (state: SosState, intensity: number) => void
  setTechnique: (id: string, name: string) => void
  startSession: () => void
  completeSession: () => void
  reset: () => void
}

export const useSosStore = create<SosStoreState>((set) => ({
  step: 'idle',
  selectedState: null,
  intensity: null,
  techniqueId: null,
  techniqueName: null,
  sessionStart: null,
  setDiagnostic: (selectedState, intensity) =>
    set({ selectedState, intensity, step: 'diagnostic' }),
  setTechnique: (techniqueId, techniqueName) =>
    set({ techniqueId, techniqueName, step: 'technique' }),
  startSession: () => set({ sessionStart: Date.now() }),
  completeSession: () => set({ step: 'complete' }),
  reset: () => set({
    step: 'idle', selectedState: null, intensity: null,
    techniqueId: null, techniqueName: null, sessionStart: null,
  }),
}))
