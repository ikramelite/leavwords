import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { BarChart3, MessageSquare, TrendingUp, Users } from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { feedback } from '@/lib/api'
import { formatDate } from '@/lib/utils'

const COLORS = ['#2563EB', '#6366F1', '#8B5CF6', '#A855F7', '#C026D3']

export function Analytics() {
  const { data: feedbackData = [], isLoading } = useQuery({
    queryKey: ['feedback'],
    queryFn: feedback.list,
  })

  // Defensive helper so a single malformed page_url can't crash the whole page.
  // If URL parsing fails, we fall back to the raw string or a generic label.
  const getSafePathname = (urlString) => {
    try {
      const u = new URL(urlString)
      return u.pathname || urlString || 'Unknown'
    } catch {
      return urlString || 'Unknown'
    }
  }

  // Calculate stats
  const totalResponses = feedbackData.length
  const last7Days = feedbackData.filter(
    (item) => new Date(item.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  ).length
  const growthRate = totalResponses > 0 ? ((last7Days / totalResponses) * 100).toFixed(1) : 0

  // Group by date
  const responsesByDate = feedbackData.reduce((acc, item) => {
    const date = formatDate(item.created_at)
    acc[date] = (acc[date] || 0) + 1
    return acc
  }, {})

  const chartData = Object.entries(responsesByDate)
    .map(([date, count]) => ({ date, responses: count }))
    .slice(-14)

  // Group by page URL
  const responsesByPage = feedbackData.reduce((acc, item) => {
    const url = getSafePathname(item.page_url)
    acc[url] = (acc[url] || 0) + 1
    return acc
  }, {})

  const topPages = Object.entries(responsesByPage)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([page, count]) => ({ page, count }))

  // Count selected questions
  const questionCounts = feedbackData
    .flatMap((item) => item.selected_questions || [])
    .reduce((acc, question) => {
      acc[question] = (acc[question] || 0) + 1
      return acc
    }, {})

  const topQuestions = Object.entries(questionCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([question, count]) => ({ question, count }))

  const stats = [
    {
      name: 'Total Responses',
      value: totalResponses,
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-950',
    },
    {
      name: 'Last 7 Days',
      value: last7Days,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-950',
    },
    {
      name: 'Growth Rate',
      value: `${growthRate}%`,
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-950',
    },
    {
      name: 'Unique Pages',
      value: Object.keys(responsesByPage).length,
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-950',
    },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-2">
          Track your feedback performance and insights
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`h-12 w-12 rounded-2xl ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Responses Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>Responses Over Time</CardTitle>
            <CardDescription>Last 14 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorResponses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="responses"
                  stroke="#2563EB"
                  fillOpacity={1}
                  fill="url(#colorResponses)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
            <CardDescription>Most feedback received</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={topPages} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="page" type="category" width={100} className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#6366F1" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Questions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Most Selected Feedback Options</CardTitle>
            <CardDescription>Top reasons visitors leave</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {topQuestions.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium mb-2">{item.question}</p>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{
                          width: `${(item.count / totalResponses) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col items-end flex-shrink-0">
                    <div className="text-2xl font-bold">{item.count}</div>
                    <div className="text-sm text-muted-foreground">
                      {((item.count / totalResponses) * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              ))}
              {topQuestions.length === 0 && (
                <p className="text-center text-muted-foreground py-8">
                  No feedback data available yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

