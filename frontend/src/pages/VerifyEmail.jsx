import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { supabase } from '@/lib/supabase'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'

const schema = z.object({
  email: z.string().email('Invalid email address'),
  code: z.string().min(6, 'Code must be 6 characters').max(6, 'Code must be 6 characters'),
})

export function VerifyEmail() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  const params = new URLSearchParams(location.search)
  const initialEmail = params.get('email') || ''

  // use shared supabase client

  const { register, handleSubmit, setValue, formState: { errors }, getValues } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: initialEmail, code: '' }
  })

  useEffect(() => {
    if (initialEmail) setValue('email', initialEmail)
  }, [initialEmail, setValue])

  useEffect(() => {
    let t
    if (cooldown > 0) t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => { if (t) clearTimeout(t) }
  }, [cooldown])

  const onSubmit = async ({ email, code }) => {
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.verifyOtp({ email, token: code, type: 'signup' })
      if (error) throw new Error(error.message)
      toast({ title: 'Email verified', description: 'You can now log in.' })
      navigate('/login')
    } catch (e) {
      toast({ title: 'Verification failed', description: e.message || 'Invalid or expired code', variant: 'destructive' })
    } finally {
      setIsLoading(false)
    }
  }

  const resend = async () => {
    // Read the latest email value from the form instead of querying the DOM directly.
    const email = getValues('email')
    if (cooldown > 0) return
    setCooldown(30)
    try {
      const { error } = await supabase.auth.resend({ type: 'signup', email })
      if (error) throw new Error(error.message)
      toast({ title: 'Code sent', description: 'Check your inbox for a new code.' })
    } catch (e) {
      setCooldown(0)
      toast({ title: 'Resend failed', description: e.message || 'Try again later', variant: 'destructive' })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Verify your email</CardTitle>
            <CardDescription>Enter the 6-digit code sent to your email address</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" {...register('email')} disabled={isLoading} />
                {errors.email && (<p className="text-sm text-destructive">{errors.email.message}</p>)}
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Verification code</Label>
                <Input id="code" inputMode="numeric" maxLength={6} placeholder="123456" {...register('code')} disabled={isLoading} />
                {errors.code && (<p className="text-sm text-destructive">{errors.code.message}</p>)}
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? 'Verifying...' : 'Verify email'}</Button>
            </form>

            <div className="mt-4 text-center text-sm">
              <Button type="button" variant="link" onClick={resend} disabled={cooldown > 0}>
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}


