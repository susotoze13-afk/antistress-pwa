import { create } from 'zustand'

export interface AuthUser {
  id: string
  timezone: string
  reminderEnabled: boolean
  reminderTime: string | null
  onboardingCompleted: boolean
}

interface AuthState {
  user: AuthUser | null
  isGuest: boolean
  isLoading: boolean
  setUser: (user: AuthUser) => void
  setGuest: () => void
  logout: () => void
}

const MOCK_USER: AuthUser = {
  id: '00000000-0000-0000-0000-000000000001',
  timezone: 'Europe/Moscow',
  reminderEnabled: false,
  reminderTime: null,
  onboardingCompleted: true,
}

export const useAuthStore = create<AuthState>((set) => ({
  user: import.meta.env.VITE_AUTH_MOCK === 'true' ? MOCK_USER : null,
  isGuest: import.meta.env.VITE_AUTH_MOCK !== 'true',
  isLoading: false,
  setUser: (user) => set({ user, isGuest: false }),
  setGuest: () => set({ user: null, isGuest: true }),
  logout: () => set({ user: null, isGuest: true }),
}))
