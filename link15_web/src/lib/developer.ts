import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const sharedTestEnabled = import.meta.env.VITE_SHARED_TEST === 'true'
export const developerLoginEnabled = import.meta.env.DEV || sharedTestEnabled

export const useDeveloper = create<{
  recipient: boolean
  switchRole: () => void
  active: boolean
  login: () => void
  logout: () => void
}>()(persist((set) => ({
  active: false,
  recipient: false,
  switchRole: () => set((state) => ({ recipient: !state.recipient })),
  login: () => set({ active: developerLoginEnabled }),
  logout: () => set({ active: false, recipient: false }),
}), {
  name: 'link15-developer-session',
  storage: createJSONStorage(() => sessionStorage),
}))
