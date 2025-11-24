import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Copy, Check, Code2, Crown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { useAuthStore } from '@/store/auth-store'
import { copyToClipboard } from '@/lib/utils'
import { settings as settingsApi, usage as usageApi } from '@/lib/api'

export function EmbedSetup() {
  const { toast } = useToast()
  const { user } = useAuthStore()
  const [copied, setCopied] = useState(false)
  const [loadingSettings, setLoadingSettings] = useState(true)
  const [saving, setSaving] = useState(false)
  const { data: usageData } = useQuery({ queryKey: ['usage'], queryFn: usageApi.get })

  // Appearance state
  const [primaryColor, setPrimaryColor] = useState('#4F46E5')
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')
  const [textColor, setTextColor] = useState('#111827')
  const [buttonColor, setButtonColor] = useState('#4F46E5')
  const [fontFamily, setFontFamily] = useState('Inter')
  const [popupRadius, setPopupRadius] = useState(4)
  const [customCss, setCustomCss] = useState('')

  // Popular font families for the dropdown. These are Google Fonts or system-safe choices.
  const POPULAR_FONT_FAMILIES = useMemo(() => [
    'Inter',
    'System UI',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins',
    'Source Sans 3',
    'Noto Sans',
    'Nunito',
    'Ubuntu',
    'Work Sans',
    'Rubik',
    'PT Sans',
    'Raleway',
    'Oswald',
    'Nunito Sans',
    'Heebo',
    'Titillium Web',
    'Karla',
    'IBM Plex Sans',
    'Hind',
    'Fira Sans',
    'Cabin',
    'Barlow',
    'Quicksand',
    'DM Sans',
    'Plus Jakarta Sans',
    'Sora',
    'Manrope',
    'Mulish',
    'Epilogue',
    'Space Grotesk',
    'Urbanist',
    'Jost',
    'Public Sans',
    'Red Hat Text',
    'Libre Franklin',
    'Exo 2',
    'Asap',
    'Catamaran',
    'Overpass',
    'Be Vietnam Pro',
    'Assistant',
    'Varela Round',
    'Prompt',
    'Kanit',
    'Tajawal',
    'Cairo',
    'Source Serif 4',
    'Merriweather',
    'Lora',
    'Playfair Display',
    'PT Serif',
    'IBM Plex Serif',
    'Spectral',
    'Crimson Text',
    'EB Garamond',
    'Noto Serif',
    'Arimo'
  ], [])

  // Use backend origin for the embed script (never the frontend origin)
  const BACKEND_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
  const embedCode = `<script src="${BACKEND_URL}/embed/${user?.site_key}.js"></script>`

  // Load existing settings
  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const s = await settingsApi.get()
        if (!mounted) return
        setPrimaryColor(s.primary_color || '#4F46E5')
        setBackgroundColor(s.background_color || '#ffffff')
        setTextColor(s.text_color || '#111827')
        setButtonColor(s.button_color || '#4F46E5')
        setFontFamily(s.font_family || 'Inter')
        setPopupRadius(typeof s.popup_border_radius === 'number' ? s.popup_border_radius : 4)
        setCustomCss(s.custom_css || '')
      } catch (e) {
        // ignore, will use defaults
      } finally {
        if (mounted) setLoadingSettings(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const previewUrl = useMemo(() => {
    if (!user?.site_key) return ''
    const params = new URLSearchParams()
    params.set('key', user.site_key)
    params.set('primary_color', primaryColor)
    params.set('background_color', backgroundColor)
    params.set('text_color', textColor)
    params.set('button_color', buttonColor)
    params.set('font_family', fontFamily)
    if (customCss) params.set('custom_css', customCss)
    // parent param is optional for preview; backend handles missing
    return `${BACKEND_URL}/embed-frame?${params.toString()}`
  }, [BACKEND_URL, user?.site_key, primaryColor, backgroundColor, textColor, buttonColor, fontFamily, customCss])

  const handleSaveAppearance = async () => {
    if (usageData && usageData.features && usageData.features.designCustomization === false) {
      toast({ title: 'Upgrade required', description: 'Design customization is available on paid plans. Please upgrade to edit appearance.', variant: 'destructive' })
      return
    }
    try {
      setSaving(true)
      await settingsApi.update({
        primary_color: primaryColor,
        background_color: backgroundColor,
        text_color: textColor,
        button_color: buttonColor,
        font_family: fontFamily,
        popup_border_radius: popupRadius,
        custom_css: customCss,
      })
      toast({ title: 'Appearance saved' })
    } catch (e) {
      toast({ title: 'Failed to save', description: e.message, variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const handleCopy = async () => {
    try {
      await copyToClipboard(embedCode)
      setCopied(true)
      toast({ title: 'Copied to clipboard!' })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({ title: 'Failed to copy', variant: 'destructive' })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Embed Setup</h1>
        <p className="text-muted-foreground mt-2">
          Add Feedback-Flow to your website in one simple step
        </p>
      </div>

      {/* Two-column: Left (Embed + Site Key), Right (How to Test) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Embed Code */}
          <Card>
            <CardHeader>
              <CardTitle>Embed Code</CardTitle>
              <CardDescription>
                Add this script tag to your website's HTML, ideally before the closing {`</body>`} tag
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm font-mono">{embedCode}</code>
                </pre>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                <Code2 className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    Installation Tips
                  </p>
                  <ul className="mt-2 text-sm text-blue-700 dark:text-blue-300 space-y-1">
                    <li>• Place the script before the closing {`</body>`} tag</li>
                    <li>• Make sure your domain is whitelisted in the Domains section</li>
                    <li>• Add at least one active question before testing</li>
                    <li>• The popup will trigger on exit-intent (mouse leaving top of page)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Site Key moved to right column */}
        </div>

        {/* Right column: Site Key then How to Test */}
        <div className="space-y-6">
          {/* Site Key */}
          <Card>
            <CardHeader>
              <CardTitle>Your Site Key</CardTitle>
              <CardDescription>Use this unique key to embed the feedback popup</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <code className="flex-1 px-4 py-2 bg-muted rounded-lg font-mono text-sm">
                  {user?.site_key}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={async () => {
                    await copyToClipboard(user?.site_key || '')
                    toast({ title: 'Site key copied!' })
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Test</CardTitle>
              <CardDescription>Verify your installation is working correctly</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    1
                  </span>
                  <span>Add the embed code to your website</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    2
                  </span>
                  <span>Create at least one active question</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    3
                  </span>
                  <span>Whitelist your domain in the Domains section</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    4
                  </span>
                  <span>Visit your website and move your mouse to the top of the page</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    5
                  </span>
                  <span>The feedback popup should appear instantly</span>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Appearance Editor */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <CardTitle>Appearance</CardTitle>
            {usageData && usageData.features && usageData.features.designCustomization === false && (
              <Button
                size="sm"
                className="h-8 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                onClick={() => window.location.assign('/dashboard/pricing')}
              >
                <Crown className="h-4 w-4 mr-1" />
                Upgrade
              </Button>
            )}
          </div>
          <CardDescription>Customize popup style. Save to persist for your site only.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Controls */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primaryColor">Primary color</Label>
                  <div className="flex items-center gap-2">
                    <Input id="primaryColor" type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="h-10 p-1 w-16" disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                    <Input value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="buttonColor">Button color</Label>
                  <div className="flex items-center gap-2">
                    <Input id="buttonColor" type="color" value={buttonColor} onChange={(e) => setButtonColor(e.target.value)} className="h-10 p-1 w-16" disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                    <Input value={buttonColor} onChange={(e) => setButtonColor(e.target.value)} disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="backgroundColor">Background</Label>
                  <div className="flex items-center gap-2">
                    <Input id="backgroundColor" type="color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} className="h-10 p-1 w-16" disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                    <Input value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="textColor">Text color</Label>
                  <div className="flex items-center gap-2">
                    <Input id="textColor" type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="h-10 p-1 w-16" disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                    <Input value={textColor} onChange={(e) => setTextColor(e.target.value)} disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fontFamily">Font family</Label>
                  <select
                    id="fontFamily"
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    disabled={usageData && usageData.features && usageData.features.designCustomization === false}
                  >
                    {POPULAR_FONT_FAMILIES.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="popupRadius">Popup radius (px)</Label>
                  <Input
                    id="popupRadius"
                    type="number"
                    min={0}
                    max={48}
                    value={popupRadius}
                    onChange={(e) => setPopupRadius(Math.max(0, Math.min(48, parseInt(e.target.value || '0', 10))))}
                    disabled={usageData && usageData.features && usageData.features.designCustomization === false}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customCss">Custom CSS (advanced)</Label>
                <Textarea id="customCss" value={customCss} onChange={(e) => setCustomCss(e.target.value)} placeholder={".branding{display:none;}"} className="min-h-[100px] font-mono" disabled={usageData && usageData.features && usageData.features.designCustomization === false} />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleSaveAppearance} disabled={saving || loadingSettings}>
                  {saving ? 'Saving…' : 'Save appearance'}
                </Button>
              </div>
            </div>

            {/* Preview */}
            <div className="space-y-2 flex flex-col h-full">
              <div className="text-sm text-muted-foreground">Live preview</div>
              <div className="flex-1 w-full flex items-center justify-center bg-muted/40 rounded-lg p-4">
                {user?.site_key ? (
                  <iframe
                    key={previewUrl}
                    src={previewUrl}
                    title="Preview"
                    style={{
                      width: '100%',
                      maxWidth: 500,
                      height: '100%',
                      minHeight: 400,
                      border: 'none',
                      borderRadius: `${popupRadius}px`,
                      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
                    }}
                  />
                ) : (
                  <div className="text-sm">No site key found.</div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

