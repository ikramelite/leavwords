import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth-store'
import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { user as userApi } from '@/lib/api'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, setAuth, clearAuth, user, updateUser } = useAuthStore()

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem('sb-access-token')
      if (!token) return
      const { data, error } = await supabase.auth.getUser(token)
      if (error || !data?.user || !data.user.email_confirmed_at) {
        clearAuth()
        return
      }
      setAuth({ id: data.user.id, email: data.user.email }, token)
      try {
        const profile = await userApi.getProfile()
        if (profile) updateUser(profile)
      } catch (_) {}
    }
    if (!isAuthenticated || !user?.site_key) {
      bootstrap()
    }
  }, [isAuthenticated, user?.site_key, setAuth, clearAuth, updateUser])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

