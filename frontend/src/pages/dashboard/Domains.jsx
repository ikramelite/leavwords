import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Globe, Plus, Shield, Trash2, AlertTriangle, Save } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { domains, usage as usageApi } from '@/lib/api'
import { useQuery as useRQ } from '@tanstack/react-query'

export function Domains() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [newDomain, setNewDomain] = useState('')
  const [domainList, setDomainList] = useState([])
  const [hasChanges, setHasChanges] = useState(false)

  const { data: usageData } = useRQ({ queryKey: ['usage'], queryFn: usageApi.get })

  const { data: domainsData, isLoading } = useQuery({
    queryKey: ['domains'],
    queryFn: domains.get,
  })

  // Initialize domain list when data is loaded
  useEffect(() => {
    if (domainsData) {
      setDomainList(domainsData.domains || [])
      setHasChanges(false)
    }
  }, [domainsData])

  const updateMutation = useMutation({
    mutationFn: domains.update,
    onSuccess: () => {
      queryClient.invalidateQueries(['domains'])
      setHasChanges(false)
      toast({ title: 'Domains saved successfully' })
    },
    onError: (error) => {
      toast({ title: 'Failed to save domains', description: error.message, variant: 'destructive' })
    },
  })

  const handleAddDomain = () => {
    if (usageData && usageData.domains && usageData.domains.limit !== null && domainList.length >= usageData.domains.limit) {
      toast({ title: 'Limit reached', description: `Your plan allows up to ${usageData.domains.limit} domains. Upgrade to add more.`, variant: 'destructive' })
      return
    }
    const domain = newDomain.trim().toLowerCase()
    
    if (!domain) {
      toast({ title: 'Please enter a domain', variant: 'destructive' })
      return
    }

    // Remove protocol if present
    const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/$/, '')

    if (domainList.includes(cleanDomain)) {
      toast({ title: 'Domain already exists', variant: 'destructive' })
      return
    }

    const updatedDomains = [...domainList, cleanDomain]
    setDomainList(updatedDomains)
    setHasChanges(true)
    setNewDomain('')
    toast({ title: 'Domain added', description: 'Click Save Changes to apply' })
  }

  const handleRemoveDomain = (domain) => {
    const updatedDomains = domainList.filter((d) => d !== domain)
    setDomainList(updatedDomains)
    setHasChanges(true)
  }

  const handleSave = () => {
    updateMutation.mutate({ domains: domainList })
  }

  const handleDiscard = () => {
    setDomainList(domainsData?.domains || [])
    setHasChanges(false)
    toast({ title: 'Changes discarded' })
  }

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Allowed Domains</h1>
          <p className="text-muted-foreground mt-2">
            Control which domains can use your embed script
          </p>
        </div>
        {usageData && usageData.domains && usageData.domains.limit !== null && (
          <div className="text-sm text-muted-foreground">
            {domainList.length}/{usageData.domains.limit} used
          </div>
        )}
        {hasChanges && (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleDiscard}>
              Discard
            </Button>
            <Button onClick={handleSave} disabled={updateMutation.isPending}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Warning if no domains */}
      {domainList.length === 0 && (
        <Card className="border-yellow-200 dark:border-yellow-900 bg-yellow-50 dark:bg-yellow-950/30">
          <CardContent className="flex items-start gap-3 pt-6">
            <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-yellow-900 dark:text-yellow-100">
                No domains whitelisted
              </p>
              <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                In production, an empty whitelist means no domains are allowed to load your embed script. Add domains below to explicitly allow where your popup can run.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Domain */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Domain</CardTitle>
          <CardDescription>
            Enter domain without protocol (e.g., example.com or localhost:3000)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="example.com"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddDomain()}
              />
            </div>
            <Button onClick={handleAddDomain}>
              <Plus className="h-4 w-4 mr-2" />
              Add Domain
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Domain List */}
      <Card className={hasChanges ? 'ring-2 ring-orange-200 dark:ring-orange-900' : ''}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Whitelisted Domains</CardTitle>
              <CardDescription>
                {domainList.length} {domainList.length === 1 ? 'domain' : 'domains'} allowed
              </CardDescription>
            </div>
            {hasChanges && (
              <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-medium">Unsaved changes</span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {domainList.length === 0 ? (
            <div className="text-center py-12">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                No domains added yet. Add your first domain above.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {domainList.map((domain, index) => (
                <motion.div
                  key={domain}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg border bg-card hover:shadow-sm transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-mono text-sm">{domain}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (confirm(`Remove ${domain} from whitelist?`)) {
                        handleRemoveDomain(domain)
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>How Domain Whitelisting Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            <strong>Security:</strong> Only whitelisted domains can load your embed script and submit feedback.
          </p>
          <p>
            <strong>Exact matching:</strong> Subdomains must be added separately (e.g., both example.com and www.example.com).
          </p>
          <p>
            <strong>Localhost:</strong> You can add localhost:3000 or localhost:8080 for local development.
          </p>
          <p>
            <strong>Production:</strong> In production mode, domain validation is strictly enforced.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

