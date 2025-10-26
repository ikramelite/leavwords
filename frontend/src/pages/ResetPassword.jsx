import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { supabase } from '@/lib/supabase'

const schema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, 'Must include uppercase, lowercase, number, special character'),
  confirm: z.string(),
}).refine((data) => data.password === data.confirm, {
  message: 'Passwords do not match',
  path: ['confirm'],
})

export function ResetPassword() {
  const { toast } = useToast()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [hasSession, setHasSession] = useState(false)
  // shared supabase client

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    // Detect recovery session from URL hash and verify user is present
    const check = async () => {
      const { data: { user }, error } = await supabase.auth.getUser()
      setHasSession(!!user && !error)
      setReady(true)
    }
    check()
    // No subscription required here
  }, [])

  const onSubmit = async ({ password }) => {
    setIsLoading(true)
    try {
      if (!hasSession) throw new Error('Invalid or expired reset link')
      const { error } = await supabase.auth.updateUser({ password })
      if (error) throw new Error(error.message)
      toast({ title: 'Password updated', description: 'You can now log in with your new password.' })
      await supabase.auth.signOut()
      navigate('/login')
    } catch (e) {
      toast({ title: 'Reset failed', description: e.message || 'Try the link again', variant: 'destructive' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Reset Password</CardTitle>
            <CardDescription>Choose a new password for your account</CardDescription>
          </CardHeader>
          <CardContent>
            {!ready ? (
              <div className="text-sm text-muted-foreground">Validating reset link...</div>
            ) : !hasSession ? (
              <div className="text-sm text-destructive">Invalid or expired reset link. Request a new one.</div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">New password</Label>
                  <Input id="password" type="password" placeholder="••••••••" {...register('password')} disabled={isLoading} />
                  {errors.password && (<p className="text-sm text-destructive">{errors.password.message}</p>)}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">Confirm password</Label>
                  <Input id="confirm" type="password" placeholder="••••••••" {...register('confirm')} disabled={isLoading} />
                  {errors.confirm && (<p className="text-sm text-destructive">{errors.confirm.message}</p>)}
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Updating...' : 'Update password'}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}


