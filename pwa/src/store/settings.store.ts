import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
  theme: 'dark'
  lastScreen: string
  setLastScreen: (screen: string) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      lastScreen: '/',
      setLastScreen: (lastScreen) => set({ lastScreen }),
    }),
    { name: 'antistress-settings' }
  )
)
