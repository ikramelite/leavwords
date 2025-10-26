import { useState } from 'react'
import { Copy, Check, Code2, ExternalLink } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { useAuthStore } from '@/store/auth-store'
import { copyToClipboard } from '@/lib/utils'

export function EmbedSetup() {
  const { toast } = useToast()
  const { user } = useAuthStore()
  const [copied, setCopied] = useState(false)

  // Use backend origin for the embed script (never the frontend origin)
  const BACKEND_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
  const embedCode = `<script src="${BACKEND_URL}/embed/${user?.site_key}.js"></script>`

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

      {/* Testing Instructions */}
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

      {/* Documentation Link */}
      <Card>
        <CardHeader>
          <CardTitle>Need Help?</CardTitle>
          <CardDescription>Check our documentation for detailed guides</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/your-repo/feedback-flow#documentation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View Documentation
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

