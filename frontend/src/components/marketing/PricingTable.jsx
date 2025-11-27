import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, X, Zap, ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BASE_PLANS, getDisplayPrice, getYearlySavings } from '@/lib/plans'

export function PricingTable() {
  const [billingCycle, setBillingCycle] = useState('monthly')

  const isYearly = billingCycle === 'yearly'
  const discount = 0.15 // 15% discount

  // Use shared BASE_PLANS so marketing pricing never drifts from the actual product plans.
  const plans = BASE_PLANS.map((plan) => {
    if (plan.tier === 'free') {
      return { ...plan, cta: 'Get Started Free', popular: false }
    }
    if (plan.tier === 'standard') {
      return { ...plan, cta: 'Upgrade Now', popular: true }
    }
    return { ...plan, cta: 'Upgrade Now', popular: false }
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <div className="inline-block px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-semibold mb-4">
          PRICING
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mt-4">
          Choose the perfect plan for your business. All plans include our core features.
        </p>
      </motion.div>

      {/* Billing Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="flex justify-center mb-12"
      >
        <div className="inline-flex items-center space-x-4 bg-background border border-border rounded-full p-1">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              !isYearly
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              isYearly
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Yearly
            {isYearly && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                Save 15%
              </span>
            )}
          </button>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {plan.popular && (
              <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                <div className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-lg">
                  <Zap className="h-4 w-4" />
                  Most Popular
                </div>
              </div>
            )}
            <Card
              className={`h-full flex flex-col ${
                plan.popular
                  ? 'border-primary shadow-xl lg:scale-[1.02] relative'
                  : 'hover:shadow-lg transition-shadow'
              }`}
            >
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-xl md:text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-sm md:text-base mb-4">
                  {plan.description}
                </CardDescription>
                <div className="space-y-1">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl md:text-5xl font-bold tracking-tight">
                      {getDisplayPrice(plan, { isYearly, discount })}
                    </span>
                    {plan.monthlyPrice > 0 && (
                      <span className="text-sm md:text-base text-muted-foreground">/month</span>
                    )}
                  </div>
                  {isYearly && plan.monthlyPrice > 0 && (
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                      {getYearlySavings(plan, { discount })}
                    </p>
                  )}
                  {isYearly && plan.monthlyPrice > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Billed ${(plan.monthlyPrice * 12 * (1 - (isYearly ? discount : 0))).toFixed(2)} annually
                    </p>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col px-4 md:px-6">
                <ul className="space-y-2.5 md:space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 md:gap-3">
                      {feature.included ? (
                        <Check className="h-4 w-4 md:h-5 md:w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground/40 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm md:text-base ${
                          feature.included
                            ? 'text-foreground'
                            : 'text-muted-foreground/60 line-through'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/signup" className="block">
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


