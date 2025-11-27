import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Code2,
  Lock,
  Palette,
  Target,
  Zap,
  BarChart3,
  Shield,
  MousePointerClick,
  Eye,
  Sparkles,
  TrendingUp,
  Users,
  Globe,
  Star,
  X,
  Check,
  ChevronDown,
  Clock,
  Cpu,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Mail,
  MessageSquare,
  Layers,
  Rocket,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FEATURE_BENEFITS } from '@/data/marketingContent'
import { MarketingNav } from '@/components/MarketingNav'
import { PricingTable } from '@/components/marketing/PricingTable'

const stats = [
  { value: '2.5M+', label: 'Feedbacks Captured' },
  { value: '15,000+', label: 'Active Websites' },
  { value: '35%', label: 'Avg. Conversion Boost' },
  { value: '0ms', label: 'Display Delay' },
]

const comparison = {
  categories: [
    { feature: 'Setup Time', feedbackFlow: '60 seconds', surveys: '2-3 hours', analytics: 'N/A' },
    { feature: 'Exit-Intent Detection', feedbackFlow: true, surveys: false, analytics: false },
    { feature: 'Why Visitors Leave', feedbackFlow: true, surveys: 'Partial', analytics: false },
    { feature: 'Customizable Design', feedbackFlow: 'Full white-label', surveys: 'Limited', analytics: 'N/A' },
    { feature: 'Response Rate', feedbackFlow: '8-12%', surveys: '2-3%', analytics: 'N/A' },
    { feature: 'Display Delay', feedbackFlow: '0ms', surveys: '500-2000ms', analytics: 'N/A' },
    { feature: 'Real-Time Analytics', feedbackFlow: true, surveys: true, analytics: true },
    { feature: 'Starting Price', feedbackFlow: 'Free', surveys: '$29/mo', analytics: 'Free' },
  ],
}

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Head of Growth, TechStart',
    image: '👩‍💼',
    content: 'We recovered 127 customers in the first month by understanding why they were leaving our checkout. The ROI was instant.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Founder, DesignHub',
    image: '👨‍💻',
    content: 'Finally, real insights instead of just bounce rates. The white-label customization is incredible - clients think we built it ourselves.',
    rating: 5,
  },
  {
    name: 'Maria Rodriguez',
    role: 'E-commerce Manager',
    image: '👩‍💼',
    content: 'Installation took literally 60 seconds. The exit-intent detection is spot-on. We\'re seeing 3x more feedback than our old surveys.',
    rating: 5,
  },
  {
    name: 'David Park',
    role: 'Growth Lead, FunnelFox',
    image: '🧑‍🚀',
    content: 'Leavewords surfaces the exact blockers in our funnel. We ship improvements weekly with conviction now.',
    rating: 5,
  },
  {
    name: 'Elena Rossi',
    role: 'CX Director, NovaRetail',
    image: '👩‍💼',
    content: 'The new insights dashboard is gold. Our support team knows the top friction points before tickets even arrive.',
    rating: 5,
  },
  {
    name: 'Noah Williams',
    role: 'Founder, LaunchLab',
    image: '🧑‍💼',
    content: 'Clients can\'t believe this is an off-the-shelf tool. The white-label options make it feel like a bespoke build.',
    rating: 5,
  },
]

const chunkTestimonials = (items, chunkSize) => {
  const chunks = []
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize))
  }
  return chunks
}

const testimonialRows = chunkTestimonials(testimonials, 3).slice(0, 2)

const marketingNavLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
]

const faqs = [
  {
    question: 'How does exit-intent detection work?',
    answer: 'Our technology tracks mouse movement patterns and detects when a visitor is about to leave (moving cursor toward browser tab/close button). The popup appears at that exact moment - not too early to annoy, not too late to miss them.',
  },
  {
    question: 'Will this slow down my website?',
    answer: 'Absolutely not. The popup is preloaded in a hidden iframe with 0ms display delay. The embed script is async-loaded and weighs only 12KB gzipped. Your site speed won\'t be affected.',
  },
  {
    question: 'Can I customize everything?',
    answer: 'Yes! Upload your logo, choose your colors, select from 1400+ Google Fonts, customize question text, and even add custom CSS for complete control. It can look 100% like your brand.',
  },
  {
    question: 'What happens if I exceed my plan limit?',
    answer: 'Your popup continues working — we never interrupt your visitors. On the Free plan, you can collect up to 70 responses per month. After that, you\'ll need to upgrade to continue collecting responses.',
  },
  {
    question: 'Do I need coding skills?',
    answer: 'Not at all. Just copy one line of code and paste it into your website. The entire customization is done through our visual dashboard with live preview.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes, cancel anytime with one click. No contracts, no commitments. If you cancel, you keep access until the end of your billing period.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Very secure. We use domain whitelisting, unique site keys, encrypted data transmission, and host on Vercel + Supabase with enterprise-grade security. We\'re GDPR compliant.',
  },
  {
    question: 'Can I use this with WordPress, Shopify, or Webflow?',
    answer: 'Yes! It works with any platform that lets you add custom HTML/JavaScript. WordPress, Shopify, Webflow, Squarespace, Wix - all supported.',
  },
]

const useCases = [
  {
    icon: '🛒',
    title: 'E-commerce',
    problem: 'Cart Abandonment',
    solution: 'Discover why shoppers abandon carts and reduce abandonment by 40%',
  },
  {
    icon: '💼',
    title: 'SaaS',
    problem: 'Signup Dropoff',
    solution: 'Learn why users don\'t complete signup and optimize your funnel',
  },
  {
    icon: '📝',
    title: 'Blogs & Content',
    problem: 'High Bounce Rate',
    solution: 'Understand what content visitors want and increase engagement',
  },
  {
    icon: '🎯',
    title: 'Agencies',
    problem: 'Client Results',
    solution: 'Deliver white-labeled feedback tools and impress clients with data',
  },
]

// Pricing Table Component
export function Landing() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      <MarketingNav links={marketingNavLinks} />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Premium graph paper background with soft fade */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          {/* Light mode grid */}
          <div
            className="absolute inset-0 opacity-60 dark:hidden"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
            }}
          />
          {/* Dark mode grid */}
          <div
            className="absolute inset-0 hidden dark:block opacity-35"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.10) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)',
            }}
          />

          {/* Soft gradient blobs for premium vibe */}
          <div
            className="absolute -top-40 -right-32 w-[780px] h-[780px] rounded-full blur-3xl opacity-60"
            style={{
              background:
                'radial-gradient(closest-side, rgba(99,102,241,0.55), rgba(99,102,241,0.15), transparent)',
              filter: 'saturate(120%)',
            }}
          />
          <div
            className="absolute -bottom-40 -left-40 w-[820px] h-[820px] rounded-full blur-3xl opacity-60"
            style={{
              background:
                'radial-gradient(closest-side, rgba(59,130,246,0.5), rgba(59,130,246,0.12), transparent)',
              filter: 'saturate(120%)',
            }}
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-8">
              <Star className="h-4 w-4 fill-current" />
              <span>Trusted by 15,000+ websites worldwide</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              <span className="block">Stop Losing Visitors</span>
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Without Knowing Why
              </span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Capture feedback at the exact moment visitors are about to leave. Beautiful exit-intent popups 
              with full white-label customization. Understand the "why" behind your bounce rate.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>Setup in 60 seconds</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>7-day money-back guarantee</span>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 px-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem-Agitate-Solution */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-medium mb-6">
                The Problem
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Your Visitors Are Leaving. Silently.
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Every day, <strong className="text-foreground">70% of your visitors</strong> bounce without taking action. 
                  You see them in Google Analytics as numbers. But you have no idea why they left.
                </p>
                <p>
                  Was it the pricing? Confusing navigation? Missing feature? Wrong messaging? 
                  <strong className="text-foreground"> You're flying blind.</strong>
                </p>
                <p className="text-red-600 dark:text-red-400 font-semibold">
                  While you guess, your competitors are asking - and converting those visitors into customers.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium mb-6">
                The Solution
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Catch Them Before They Go
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Leavewords detects the exact moment a visitor is about to leave and displays 
                  a beautiful, non-intrusive popup asking why.
                </p>
                <p>
                  <strong className="text-foreground">Real feedback. Real reasons. Real insights.</strong>
                </p>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span>Know exactly why visitors leave (not just that they did)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span>Fix friction points and recover 30-40% more conversions</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span>Setup in 60 seconds with one line of code</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="features" className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-4">
                POWERFUL FEATURES
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                Why Leavewords?
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                Everything you need to capture, analyze, and act on visitor feedback
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURE_BENEFITS.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 hover:-translate-y-2 group">
                  <CardHeader className="space-y-4">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <benefit.icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {benefit.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-background to-slate-50 dark:to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-semibold mb-4">
                USE CASES
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Perfect For Every Business
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                No matter your industry, understand why visitors leave
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border-2 hover:border-purple-200 dark:hover:border-purple-800">
                  <CardHeader className="pb-8">
                    <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{useCase.icon}</div>
                    <CardTitle className="text-xl mb-4">{useCase.title}</CardTitle>
                    <div className="pt-2 space-y-3">
                      <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                        <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                          Problem: {useCase.problem}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {useCase.solution}
                      </p>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-sm font-semibold mb-4">
                COMPARISON
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                How We Compare
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                See why Leavewords beats traditional surveys and analytics
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-6 py-4 text-left font-semibold">Feature</th>
                      <th className="px-6 py-4 text-center font-semibold">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                            <Target className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-primary">Leavewords</span>
                        </div>
                      </th>
                      <th className="px-6 py-4 text-center font-semibold text-muted-foreground">
                        Traditional Surveys
                      </th>
                      <th className="px-6 py-4 text-center font-semibold text-muted-foreground">
                        Google Analytics
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.categories.map((row, index) => (
                      <tr key={index} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 font-medium">{row.feature}</td>
                        <td className="px-6 py-4 text-center">
                          {typeof row.feedbackFlow === 'boolean' ? (
                            row.feedbackFlow ? (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30">
                                <Check className="h-5 w-5 text-green-600" />
                              </div>
                            ) : (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30">
                                <X className="h-5 w-5 text-red-600" />
                              </div>
                            )
                          ) : (
                            <span className="font-semibold text-primary">{row.feedbackFlow}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center text-muted-foreground">
                          {typeof row.surveys === 'boolean' ? (
                            row.surveys ? (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30">
                                <Check className="h-5 w-5 text-green-600" />
                              </div>
                            ) : (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30">
                                <X className="h-5 w-5 text-red-600" />
                              </div>
                            )
                          ) : (
                            <span>{row.surveys}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center text-muted-foreground">
                          {typeof row.analytics === 'boolean' ? (
                            row.analytics ? (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30">
                                <Check className="h-5 w-5 text-green-600" />
                              </div>
                            ) : (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30">
                                <X className="h-5 w-5 text-red-600" />
                              </div>
                            )
                          ) : (
                            <span>{row.analytics}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="mt-12 text-center">
              <p className="text-lg text-muted-foreground mb-6">
                Get the insights of enterprise tools with the simplicity of a one-line install
              </p>
              <Link to="/signup">
                <Button size="lg" className="text-lg px-8">
                  Try Leavewords Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-semibold mb-4">
                TESTIMONIALS
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Loved by Thousands of Businesses
              </h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Here's what our customers have to say
            </p>
            </motion.div>
          </div>

          <div className="space-y-10">
            {testimonialRows.map((row, rowIndex) => {
              const duplicatedRow = [...row, ...row]
              const directionClass = rowIndex % 2 === 1 ? 'testimonial-track--reverse' : ''

              return (
                <div key={`testimonial-row-${rowIndex}`} className="relative overflow-hidden">
                  <div className={`flex gap-6 testimonial-track ${directionClass}`}>
                    {duplicatedRow.map((testimonial, cardIndex) => {
                      const isDuplicate = cardIndex >= row.length
                      return (
                        <Card
                          key={`${testimonial.name}-${rowIndex}-${cardIndex}`}
                          className="w-full md:w-1/3 min-w-[260px] md:min-w-[320px] lg:min-w-[360px] max-w-md flex-shrink-0 bg-white dark:bg-slate-800 hover:-translate-y-1 transition-transform duration-300 border-2"
                          aria-hidden={isDuplicate}
                        >
                          <CardHeader className="pb-6">
                            <div className="flex items-center space-x-1 mb-4">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <CardDescription className="text-base leading-relaxed text-foreground font-medium">
                              "{testimonial.content}"
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center space-x-4 pt-4 border-t">
                              <div className="text-4xl">{testimonial.image}</div>
                              <div>
                                <div className="font-bold text-foreground">{testimonial.name}</div>
                                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
        <PricingTable />
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-sm font-semibold mb-4">
                FAQ
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to know about Leavewords
              </p>
            </motion.div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card 
                  className={`cursor-pointer hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 transition-all border-2 ${
                    openFaqIndex === index ? 'border-blue-500 dark:border-blue-600 shadow-lg' : ''
                  }`}
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between gap-4">
                      <CardTitle className="text-lg font-bold text-left">
                        {faq.question}
                      </CardTitle>
                      <ChevronDown 
                        className={`h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform flex-shrink-0 ${
                          openFaqIndex === index ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                    {openFaqIndex === index && (
                      <CardDescription className="text-base leading-relaxed pt-4 text-muted-foreground">
                        {faq.answer}
                      </CardDescription>
                    )}
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.08]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Rocket className="h-16 w-16 mx-auto mb-6 text-white/90" />
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Ready to Understand Your Visitors?
            </h2>
            <p className="text-xl text-blue-50 mb-3">
              Join 15,000+ websites using Leavewords to capture valuable insights
            </p>
            <p className="text-lg text-blue-100 mb-10">
              Start your free trial today. No credit card required. Setup in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="default"
                  className="w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 h-12 sm:h-14 bg-white text-blue-700 hover:bg-white/90 hover:text-blue-800 border border-white/30 shadow-xl hover:shadow-2xl transition duration-300"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Setup in 60 seconds</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>7-day money-back guarantee</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Left Side - Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <Link to="/privacy-policy" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap">
                Privacy & Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap">
                Terms & Conditions
              </Link>
              <Link to="/refund-policy" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap">
                Refund Policy
              </Link>
            </div>

            {/* Center - Copyright */}
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 order-last md:order-none text-center">
              © 2025, Leavewords, All Rights Reserved.
            </div>

            {/* Right Side - Social Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all"
                aria-label="Twitter"
              >
                <Twitter className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-600 dark:text-slate-400" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-600 dark:text-slate-400" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-600 dark:text-slate-400" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-600 dark:text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </footer>
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-primary text-white shadow-xl border border-primary/20"
        >
          <ArrowUp className="h-5 w-5 mx-auto" />
        </button>
      )}
    </div>
  )
}

