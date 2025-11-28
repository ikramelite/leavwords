import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, CheckCircle2, Copy, LineChart, Settings } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MarketingNav } from '@/components/MarketingNav'
import { MarketingFooter } from '@/components/MarketingFooter'
import { FEATURE_BENEFITS, HOW_IT_WORKS_STEPS } from '@/data/marketingContent'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
]

const heroStats = [
  { label: 'Avg. conversion lift', value: '35%' },
  { label: 'Signals captured / mo', value: '210K+' },
  { label: 'Setup time', value: '60 sec' },
]

export function Features() {
  const [copiedCode, setCopiedCode] = useState(false)

  const handleCopyCode = () => {
    navigator.clipboard.writeText('<script src="https://cdn.leavewords.com/embed.js" data-site-key="your-key"></script>')
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <MarketingNav links={navLinks} />
      <main>
        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-900/40 dark:to-slate-900">
          <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                Conversion psychology, engineered into every exit popup.
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Loss aversion prompts, authority cues, and risk reversal helpers are woven into the workflow so hesitant
                visitors stay, answer, and convert.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link to="/signup" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/pricing" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Compare plans
                  </Button>
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border/60 bg-white/70 p-4 text-left dark:bg-slate-900/40">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-4">
                  Powerful Features
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Why Leavewords?</h2>
                <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                  Everything you need to capture, analyze, and act on visitor feedback.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURE_BENEFITS.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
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
                      <CardDescription className="text-base leading-relaxed">{benefit.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-16 sm:py-24 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-4">
                  How It Works
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">From install to insights in 3 steps</h2>
                <p className="mt-4 text-lg sm:text-xl text-muted-foreground">Launch in minutes, keep iterating forever.</p>
              </motion.div>
            </div>

            <div className="space-y-12 sm:space-y-16">
              {HOW_IT_WORKS_STEPS.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
                >
                  <div className="flex-1">
                    <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                      Step {step.step}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4">{step.title}</h3>
                    <p className="text-lg text-muted-foreground mb-6">{step.description}</p>

                    {step.features && (
                      <ul className="space-y-3">
                        {step.features.map((feature) => (
                          <li key={feature} className="flex items-center text-base">
                            <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex-1 w-full">
                    <Card className="w-full p-6 bg-white dark:bg-slate-950">
                      {step.code ? (
                        <div className="relative">
                          <pre className="bg-slate-900 dark:bg-slate-950 text-green-400 p-6 rounded-lg overflow-x-auto text-sm">
                            <code>{step.code}</code>
                          </pre>
                          <Button size="sm" variant="secondary" className="absolute top-4 right-4" onClick={handleCopyCode}>
                            {copiedCode ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                            {copiedCode ? 'Copied!' : 'Copy'}
                          </Button>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 p-12 rounded-lg flex items-center justify-center min-h-[250px]">
                          <div className="text-center">
                            {index === 1 ? (
                              <Settings className="h-20 w-20 text-primary mx-auto mb-4" />
                            ) : (
                              <LineChart className="h-20 w-20 text-primary mx-auto mb-4" />
                            )}
                            <p className="text-muted-foreground">Visual dashboard preview</p>
                          </div>
                        </div>
                      )}
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Link to="/signup">
                <Button size="lg" className="text-lg px-8">
                  Get started in 60 seconds
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center space-y-6">
            <h2 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Keep visitors engaged, even when they already decided to leave.
            </h2>
            <p className="text-lg text-white/85">
              Launch the Features suite today, watch the first rescued conversion within the hour, and ship your next UX improvement with confidence.
            </p>
            <div className="flex justify-center">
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


