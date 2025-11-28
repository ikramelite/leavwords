import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { ThemeProvider } from '@/contexts/ThemeContext'
import { Toaster } from '@/components/ui/toaster'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardLayout } from '@/components/DashboardLayout'
import { GlobalLoader } from '@/components/GlobalLoader'

// Pages
import { Landing } from '@/pages/Landing'
import { Login } from '@/pages/Login'
import { Signup } from '@/pages/Signup'
import { ForgotPassword } from '@/pages/ForgotPassword'
import { ResetPassword } from '@/pages/ResetPassword'
import { VerifyEmail } from '@/pages/VerifyEmail'
import { Pricing } from '@/pages/Pricing'
import { Features } from '@/pages/Features'
import { PrivacyPolicy } from '@/pages/PrivacyPolicy'
import { TermsAndConditions } from '@/pages/TermsAndConditions'
import { RefundPolicy } from '@/pages/RefundPolicy'
import { FAQ } from '@/pages/FAQ'
import { About } from '@/pages/About'
import { Analytics } from '@/pages/dashboard/Analytics'
import { Feedback } from '@/pages/dashboard/Feedback'
import { Questions } from '@/pages/dashboard/Questions'
import { EmbedSetup } from '@/pages/dashboard/EmbedSetup'
import { Domains } from '@/pages/dashboard/Domains'
import { PopupBehavior } from '@/pages/dashboard/PopupBehavior'
import { Settings } from '@/pages/dashboard/Settings'
import { Pricing as DashboardPricing } from '@/pages/dashboard/Pricing'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30000,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <GlobalLoader />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/features" element={<Features />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/about" element={<About />} />

            {/* Protected dashboard routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Analytics />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="questions" element={<Questions />} />
              <Route path="embed" element={<EmbedSetup />} />
              <Route path="domains" element={<Domains />} />
              <Route path="popup-behavior" element={<PopupBehavior />} />
              <Route path="settings" element={<Settings />} />
              <Route path="pricing" element={<DashboardPricing />} />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App

