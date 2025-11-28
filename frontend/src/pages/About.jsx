import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Target,
  Sparkles,
  BarChart3,
  Rocket,
  Lightbulb,
  Users,
  Heart,
  CheckCircle2,
  ShoppingCart,
  PenTool,
  Building2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MarketingNav } from '@/components/MarketingNav'
import { MarketingFooter } from '@/components/MarketingFooter'

// Import team image from assets
import teamMeetingImg from '@/assets/team-meeting.jpg'

// Navigation links - consistent with other marketing pages
const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
]

// What We Do - 3 core features with icons
const whatWeDo = [
  {
    icon: Target,
    title: 'Exit Intent Detection',
    description: 'Our smart technology detects when visitors are about to leave and triggers at the perfect moment.',
  },
  {
    icon: Sparkles,
    title: 'Smart Feedback Popup',
    description: 'Beautiful, customizable popups that feel native to your brand and encourage honest responses.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Powerful insights and real-time analytics to understand why visitors leave and how to improve.',
  },
]

// Use Cases - Perfect for every business (with Lucide icons matching Powerful Features style)
const useCases = [
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    problem: 'Cart Abandonment',
    solution: 'Discover why shoppers abandon carts and reduce abandonment by 40%',
  },
  {
    icon: Rocket,
    title: 'SaaS',
    problem: 'Signup Dropoff',
    solution: 'Learn why users don\'t complete signup and optimize your funnel',
  },
  {
    icon: PenTool,
    title: 'Blogs & Content',
    problem: 'High Bounce Rate',
    solution: 'Understand what content visitors want and increase engagement',
  },
  {
    icon: Building2,
    title: 'Agencies',
    problem: 'Client Results',
    solution: 'Deliver white-labeled feedback tools and impress clients with data',
  },
]

// Our story timeline/milestones
const storyMilestones = [
  {
    title: 'The Problem',
    description: 'We noticed businesses losing visitors without knowing why. Analytics showed the "what" but never the "why".',
  },
  {
    title: 'The Insight',
    description: 'Visitors have reasons for leaving. If we ask at the right moment, they\'ll share valuable feedback.',
  },
  {
    title: 'The Solution',
    description: 'We built Leavewords — exit-intent feedback that captures insights before visitors disappear forever.',
  },
]

export function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <MarketingNav links={navLinks} />

      <main>
        {/* ============================================
            SECTION 1: HERO SECTION
            Purpose: First impression, introduce mission
        ============================================ */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-900/40 dark:to-slate-900">
          {/* Decorative background blobs */}
          <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
            <div
              className="absolute -top-40 -right-32 w-[600px] h-[600px] rounded-full blur-3xl opacity-40"
              style={{
                background: 'radial-gradient(closest-side, rgba(99,102,241,0.4), transparent)',
              }}
            />
            <div
              className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
              style={{
                background: 'radial-gradient(closest-side, rgba(59,130,246,0.35), transparent)',
              }}
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left side - Text content */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Badge pill */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                  <Users className="h-4 w-4" />
                  About Leavewords
                </div>

                {/* Main headline */}
                <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl mb-6">
                  We help websites collect feedback{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    before visitors leave
                  </span>
                </h1>

                {/* Subtext */}
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
                  Every visitor who leaves your site has a reason. We built Leavewords to help you understand those reasons 
                  and turn lost opportunities into lasting improvements.
                </p>

                {/* CTA Button */}
                <Link to="/signup">
                  <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                  </Button>
                </Link>
              </motion.div>

              {/* Right side - Team image */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/40">
                  <img
                    src={teamMeetingImg}
                    alt="Leavewords team collaborating together"
                    className="w-full h-auto object-cover"
                  />
                  {/* Gradient overlay for aesthetic */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                {/* Decorative floating badge */}
                <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white dark:bg-slate-800 rounded-xl shadow-xl p-4 border border-border/60">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <Heart className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">15,000+</p>
                      <p className="text-xs text-muted-foreground">Happy Customers</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================
            SECTION 2: OUR MISSION
            Purpose: Clear explanation of goal
        ============================================ */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Section badge */}
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                OUR MISSION
              </div>

              {/* Mission title */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                No feedback should be lost when a user leaves
              </h2>

              {/* Mission description */}
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                We believe every departing visitor holds valuable insights. Our mission is to give businesses the tools 
                to capture that feedback at the perfect moment — transforming silent exits into powerful opportunities 
                for growth and improvement.
              </p>

              {/* Mission values */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-muted/30 border border-border/60">
                  <Lightbulb className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-2">Insight-Driven</h3>
                  <p className="text-sm text-muted-foreground">Data without action is noise. We help you find signal.</p>
                </div>
                <div className="p-6 rounded-2xl bg-muted/30 border border-border/60">
                  <Users className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-2">User-Focused</h3>
                  <p className="text-sm text-muted-foreground">Non-intrusive popups that respect visitor experience.</p>
                </div>
                <div className="p-6 rounded-2xl bg-muted/30 border border-border/60">
                  <Heart className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-lg mb-2">Customer-First</h3>
                  <p className="text-sm text-muted-foreground">Your success is our success. We grow together.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================
            SECTION 3: OUR STORY (How It Started)
            Purpose: Problem found → Solution built
        ============================================ */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-muted/30 to-background">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              {/* Section badge */}
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                OUR STORY
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                How Leavewords Started
              </h2>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Like many great ideas, Leavewords was born from frustration — and a determination to fix it.
              </p>
            </motion.div>

            {/* Story timeline */}
            <div className="grid gap-8 lg:grid-cols-3">
              {storyMilestones.map((milestone, index) => (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full relative overflow-hidden border-2 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xl transition-all duration-300">
                    {/* Step number badge */}
                    <div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <CardHeader className="pt-6 pb-2">
                      <CardTitle className="text-xl pr-12">{milestone.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {milestone.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Additional story context */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
                Today, <strong className="text-foreground">15,000+ websites</strong> trust Leavewords to understand their visitors. 
                We've helped capture <strong className="text-foreground">2.5 million+ feedback responses</strong>, 
                turning silent bounces into actionable insights that drive real business growth.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============================================
            SECTION 4: WHAT WE DO (Features Summary)
            Purpose: 3 core features with icons
        ============================================ */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              {/* Section badge */}
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                WHAT WE DO
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Powerful Tools, Simple Experience
              </h2>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to capture, analyze, and act on visitor feedback — in one elegant platform.
              </p>
            </motion.div>

            {/* 3 Feature columns */}
            <div className="grid gap-8 md:grid-cols-3">
              {whatWeDo.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 hover:-translate-y-2 group">
                    <CardHeader className="space-y-4 pt-8">
                      {/* Icon container - matching reference style */}
                      <div className="mx-auto h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed px-2">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Link to features page */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/features">
                <Button variant="outline" size="lg">
                  Explore All Features
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ============================================
            SECTION 5: USE CASES
            Purpose: Show who can benefit from Leavewords
            (Duplicated from Landing page)
        ============================================ */}
        <section className="py-16 sm:py-24 bg-gradient-to-b from-background to-slate-50 dark:to-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section header */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Section badge */}
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-4">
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

            {/* Use case cards - 4 column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border-2 hover:border-blue-200 dark:hover:border-blue-800">
                    <CardHeader className="pb-8">
                      {/* Icon container - matching reference style */}
                      <div className="mx-auto h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6">
                        <useCase.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl mb-4">{useCase.title}</CardTitle>
                      <div className="pt-2 space-y-3">
                        {/* Problem badge */}
                        <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                          <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                            Problem: {useCase.problem}
                          </p>
                        </div>
                        {/* Solution text */}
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

        {/* ============================================
            FINAL CTA SECTION
            Purpose: Drive signups - consistent with other pages
        ============================================ */}
        <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-grid-white/[0.08]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Icon */}
              <Rocket className="h-16 w-16 mx-auto mb-6 text-white/90" />

              {/* Headline */}
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
                Ready to Understand Your Visitors?
              </h2>

              {/* Subtext */}
              <p className="text-xl text-blue-50 mb-3">
                Join 15,000+ websites using Leavewords to capture valuable insights.
              </p>
              <p className="text-lg text-blue-100 mb-10">
                Start your free trial today. No credit card required. Setup in 60 seconds.
              </p>

              {/* CTA Button */}
              <Link to="/signup">
                <Button
                  size="lg"
                  className="text-base sm:text-lg px-8 sm:px-10 h-12 sm:h-14 bg-white text-blue-700 hover:bg-white/90 hover:text-blue-800 border border-white/30 shadow-xl hover:shadow-2xl transition duration-300"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>

              {/* Trust badges */}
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
        <MarketingFooter />
      </main>
    </div>
  )
}

