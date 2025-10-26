import { useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'
import { settings as settingsApi } from '@/lib/api'

const settingsSchema = z.object({
  close_button_enabled: z.boolean(),
  close_button_behavior: z.enum(['simple', 'delayed']),
  close_button_delay: z.number().min(1).max(30),
  show_on_every_page_load: z.boolean(),
})

export function PopupBehavior() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: settingsApi.get,
  })

  const { register, handleSubmit, watch, formState: { errors }, control, reset } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      close_button_enabled: false,
      close_button_behavior: 'simple',
      close_button_delay: 5,
      show_on_every_page_load: true,
    },
  })

  // When settings load, sync them into the form
  useEffect(() => {
    if (settingsData) {
      reset({
        close_button_enabled: !!settingsData.close_button_enabled,
        close_button_behavior: settingsData.close_button_behavior || 'simple',
        close_button_delay: settingsData.close_button_delay ?? 5,
        show_on_every_page_load: settingsData.show_on_every_page_load !== false,
      })
    }
  }, [settingsData, reset])

  const updateSettingsMutation = useMutation({
    mutationFn: settingsApi.update,
    onSuccess: () => {
      queryClient.invalidateQueries(['settings'])
      toast({ title: 'Popup behavior settings saved successfully' })
    },
    onError: (error) => {
      toast({ title: 'Failed to save settings', description: error.message, variant: 'destructive' })
    },
  })

  const onSubmit = (data) => {
    updateSettingsMutation.mutate(data)
  }

  const closeButtonEnabled = watch('close_button_enabled')
  const closeButtonBehavior = watch('close_button_behavior')

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted animate-pulse rounded"></div>
        <Card>
          <CardContent className="p-6">
            <div className="h-64 bg-muted animate-pulse rounded"></div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Popup Behavior</h1>
        <p className="text-muted-foreground mt-2">
          Configure how the exit-intent popup behaves on your website
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Popup Settings</CardTitle>
            <CardDescription>
              Customize the behavior of your exit-intent popup
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Close Button</Label>
                <p className="text-sm text-muted-foreground">
                  Allow users to close the popup without submitting
                </p>
              </div>
              <Controller
                control={control}
                name="close_button_enabled"
                render={({ field }) => (
                  <Switch checked={!!field.value} onCheckedChange={field.onChange} />
                )}
              />
            </div>

            {closeButtonEnabled && (
              <>
                <div className="space-y-2">
                  <Label>Close Button Behavior</Label>
                  <select
                    {...register('close_button_behavior')}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  >
                    <option value="simple">Simple (instant close)</option>
                    <option value="delayed">Delayed (with countdown)</option>
                  </select>
                </div>

                {closeButtonBehavior === 'delayed' && (
                  <div className="space-y-2">
                    <Label>Close Button Delay (seconds)</Label>
                    <Input
                      type="number"
                      min="1"
                      max="30"
                      {...register('close_button_delay', { valueAsNumber: true })}
                    />
                    {errors.close_button_delay && (
                      <p className="text-sm text-destructive">
                        {errors.close_button_delay.message}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show on Every Page Load</Label>
                <p className="text-sm text-muted-foreground">
                  If disabled, popup shows only once per browser session
                </p>
              </div>
              <Controller
                control={control}
                name="show_on_every_page_load"
                render={({ field }) => (
                  <Switch checked={!!field.value} onCheckedChange={field.onChange} />
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={updateSettingsMutation.isPending}>
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  )
}

