import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { FaFacebookF, FaGoogle, FaMicrosoft } from 'react-icons/fa6'

export function SocialAuthButtons({ disabled = false }) {
  const { toast } = useToast()

  const providers = [
    { key: 'facebook', label: 'Facebook', Icon: FaFacebookF, hover: 'group-hover:text-[#1877F2]' },
    { key: 'google', label: 'Google', Icon: FaGoogle, hover: 'group-hover:text-[#DB4437]' },
    { key: 'azure', label: 'Microsoft', Icon: FaMicrosoft, hover: 'group-hover:text-[#00A4EF]' },
  ]

  async function handleOAuth(provider) {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: window.location.origin + '/dashboard' },
      })
      if (error) throw new Error(error.message)
    } catch (e) {
      toast({ title: `${provider.charAt(0).toUpperCase() + provider.slice(1)} sign-in failed`, description: e.message, variant: 'destructive' })
    }
  }

  return (
    <div className="flex items-center justify-center gap-4">
      {providers.map(({ key, label, Icon, hover }) => (
        <Button
          key={key}
          type="button"
          variant="outline"
          className="group h-12 w-12 rounded-full p-0 transition-transform duration-200 hover:scale-105 hover:bg-transparent"
          disabled={disabled}
          aria-label={`Continue with ${label}`}
          onClick={() => handleOAuth(key)}
        >
          <Icon className={`h-5 w-5 text-muted-foreground transition-colors transition-transform duration-200 transform group-hover:-translate-y-0.5 ${hover}`} />
        </Button>
      ))}
    </div>
  )
}


