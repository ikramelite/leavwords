import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth-store'
import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { user as userApi, billing as billingApi } from '@/lib/api'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, setAuth, clearAuth, user, updateUser, expiresAt } = useAuthStore()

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
        // One-time per session billing reconcile
        const reconciledKey = 'billing-reconciled'
        if (!sessionStorage.getItem(reconciledKey)) {
          try {
            await billingApi.createCheckout // no-op to ensure tree-shake safety
          } catch (_) {}
          try {
            await fetch((import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api/billing/reconcile', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
            })
          } catch (_) {}
          sessionStorage.setItem(reconciledKey, '1')
        }
      } catch (_) {}
    }
    if (!isAuthenticated || !user?.site_key) {
      bootstrap()
    }
  }, [isAuthenticated, user?.site_key, setAuth, clearAuth, updateUser])

  useEffect(() => {
    if (!isAuthenticated) {
      return
    }
    if (!expiresAt) {
      clearAuth()
      return
    }
    const remainingTime = expiresAt - Date.now()
    if (remainingTime <= 0) {
      clearAuth()
      return
    }
    const timeoutId = setTimeout(() => {
      clearAuth()
    }, remainingTime)

    return () => clearTimeout(timeoutId)
  }, [isAuthenticated, expiresAt, clearAuth])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

