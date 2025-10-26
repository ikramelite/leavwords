import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Calendar, Download, ExternalLink, Filter, Search, CheckCircle2, MessageSquare } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { feedback } from '@/lib/api'
import { formatDateTime } from '@/lib/utils'

export function Feedback() {
  const { data: feedbackData = [], isLoading } = useQuery({
    queryKey: ['feedback'],
    queryFn: feedback.list,
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('desc')

  const getSelectedOptions = (item) => {
    if (Array.isArray(item.selected_questions) && item.selected_questions.length > 0) {
      return item.selected_questions
    }
    if (typeof item.content === 'string') {
      const m = item.content.match(/^Selected:\s*(.+?)(?:\n|$)/s)
      if (m && m[1]) {
        return m[1]
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      }
    }
    return []
  }

  // Filter and sort
  const filteredFeedback = feedbackData
    .filter((item) => {
      const searchLower = searchQuery.toLowerCase()
      const selected = getSelectedOptions(item)
      return (
        item.content.toLowerCase().includes(searchLower) ||
        item.page_url.toLowerCase().includes(searchLower) ||
        selected.some((q) => q.toLowerCase().includes(searchLower))
      )
    })
    .sort((a, b) => {
      const dateA = new Date(a.created_at)
      const dateB = new Date(b.created_at)
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB
    })

  const exportToCSV = () => {
    const headers = ['Date', 'Page URL', 'Selected Options', 'Comments']
    const rows = filteredFeedback.map((item) => [
      formatDateTime(item.created_at),
      item.page_url,
      getSelectedOptions(item).join('; ') || '',
      (item.content.replace(/^Selected:.*\n\n?Comments:\s*/s, '') || '').trim(),
    ])

    const csv = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `feedback-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted animate-pulse rounded"></div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-24 bg-muted animate-pulse rounded"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Feedback</h1>
          <p className="text-muted-foreground mt-2">
            {filteredFeedback.length} {filteredFeedback.length === 1 ? 'response' : 'responses'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportToCSV} disabled={filteredFeedback.length === 0}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search feedback..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            >
              <Calendar className="h-4 w-4 mr-2" />
              {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Feedback List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredFeedback.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium mb-2">No feedback found</p>
              <p className="text-muted-foreground text-center max-w-md">
                {searchQuery
                  ? 'Try adjusting your search query'
                  : 'Feedback will appear here once visitors submit through your exit-intent popup'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredFeedback.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:shadow-lg transition-all border-border/70">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDateTime(item.created_at)}</span>
                      </div>
                      <a
                        href={item.page_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span className="font-medium">{item.page_url}</span>
                      </a>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {getSelectedOptions(item).length > 0 && (
                    <div>
                      <p className="text-base font-semibold mb-2">Selected Options</p>
                      <div className="flex flex-wrap gap-2.5">
                        {getSelectedOptions(item).map((question, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[0.95rem] font-medium bg-primary/10 text-primary border border-primary/20"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {question}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.content && (
                    <div>
                      <p className="text-sm font-medium mb-2">Additional Comments</p>
                      <div className="flex items-start gap-2 text-muted-foreground whitespace-pre-wrap">
                        <MessageSquare className="h-4 w-4 mt-0.5" />
                        <p>
                          {item.content.replace(/^Selected:.*\n\n?Comments:\s*/s, '') || 'None'}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

