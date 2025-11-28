import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ShieldCheck, Quote, Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MarketingNav } from '@/components/MarketingNav'
import { MarketingFooter } from '@/components/MarketingFooter'
import { PricingTable } from '@/components/marketing/PricingTable'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
]

const proofPills = [
  { label: 'Average ROI payback', value: '14 days' },
  { label: 'Live response lift', value: '+35%' },
  { label: 'Support reply time', value: '2 min avg' },
]

const testimonials = [
  {
    quote:
      'We recovered 127 buyers in month one. The pricing more than paid for itself before our free trial ended.',
    name: 'Sarah Mitchell',
    role: 'Head of Growth, TechStart',
  },
  {
    quote: 'The Standard plan is a no-brainer. The insights deck basically writes our weekly roadmap.',
    name: 'David Park',
    role: 'Growth Lead, FunnelFox',
  },
]

const pricingFaqs = [
  {
    question: 'Can I switch plans later?',
    answer:
      'Absolutely. Upgrade or downgrade in seconds. We prorate billing so you only pay for what you actually use.',
  },
  {
    question: 'Do I need a credit card for the free plan?',
    answer: 'No card required. Start capturing feedback instantly and upgrade only when you need more volume.',
  },
  {
    question: 'What happens if I hit my response limit?',
    answer:
      'Your popups keep running. We simply pause new responses from displaying in the dashboard until you upgrade.',
  },
  {
    question: 'Is there a contract or setup fee?',
    answer: 'No contracts, no hidden fees. Month-to-month with optional discounts for annual commitments.',
  },
]

export function Pricing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MarketingNav links={navLinks} />
      <main>
        <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-200">
              <ShieldCheck className="h-4 w-4" />
              Pricing that defends conversions
            </p>
            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">
              Choose clarity over guesswork. Pay only when feedback pays you back.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              One line of code, instant insights, and psychological triggers that rescue abandoning visitors. Every plan
              includes exit-intent detection, unlimited questions, and white-label controls.
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Start free
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {proofPills.map((pill) => (
                <div key={pill.label} className="rounded-2xl border border-border/70 p-4 text-center sm:text-left">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{pill.label}</p>
                  <p className="mt-1 text-xl font-semibold">{pill.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/50">
          <PricingTable />
        </section>

        <section className="border-t border-border/60 bg-background py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-300">
                Pricing FAQ
              </p>
              <h2 className="mt-2 text-3xl font-bold">Quick answers before you commit.</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {pricingFaqs.map((faq) => (
                <Card key={faq.question} className="border border-border/70">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 py-16 sm:py-20 text-center text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Keep visitors engaged, even when they already decided to leave.
            </h2>
            <p className="mt-6 text-lg text-white/85">
              Launch the Features suite today, watch the first rescued conversion within the hour, and ship your next UX
              improvement with confidence.
            </p>
            <div className="mt-10 flex justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-white/90">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <MarketingFooter />
      </main>
    </div>
  )
}


