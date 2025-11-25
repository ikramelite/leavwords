import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const SESSION_DURATION_MS = 60 * 60 * 1000

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      expiresAt: null,

      setAuth: (user, token, duration = SESSION_DURATION_MS) => {
        if (token) {
          localStorage.setItem('sb-access-token', token)
        }
        const expirationTimestamp = Date.now() + duration
        set({
          user,
          token: token || null,
          isAuthenticated: true,
          expiresAt: expirationTimestamp,
        })
      },

      clearAuth: () => {
        localStorage.removeItem('sb-access-token')
        localStorage.removeItem('token')
        set({ user: null, token: null, isAuthenticated: false, expiresAt: null })
      },

      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData }
        }))
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        expiresAt: state.expiresAt,
      }),
    }
  )
)

