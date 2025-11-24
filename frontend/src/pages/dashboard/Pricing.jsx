import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Check, X, Zap, ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { billing, usage as usageApi } from '@/lib/api'
import { useAuthStore } from '@/store/auth-store'

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly')
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { data: usageData } = useQuery({
    queryKey: ['usage'],
    queryFn: usageApi.get,
  })

  const isYearly = billingCycle === 'yearly'
  const discount = 0.15 // 15% discount
  const normalizedProfilePlan = user?.plan_tier ? user.plan_tier.toLowerCase() : null
  const currentPlan = usageData?.plan || normalizedProfilePlan || 'free'

  const plans = [
    {
      tier: 'free',
      name: 'Free',
      description: 'Perfect for trying out Feedback-Flow',
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        { text: '70 responses/month', included: true },
        { text: '3 questions', included: true },
        { text: 'Basic analytics', included: true },
        { text: '1 domain', included: true },
        { text: 'Exit-intent detection', included: true },
        { text: 'Basic popup behavior', included: true },
        { text: 'Email support', included: true },
        { text: 'Design customization', included: false },
        { text: 'Custom CSS', included: false },
      ],
      cta: 'Switch to Free',
      popular: false,
    },
    {
      tier: 'standard',
      name: 'Standard',
      description: 'Best for growing businesses',
      monthlyPrice: 19.5,
      yearlyPrice: 19.5 * 12 * (1 - discount),
      features: [
        { text: '2,000 responses/month', included: true },
        { text: 'Unlimited questions', included: true },
        { text: 'Analytics & charts', included: true },
        { text: 'Up to 5 domains', included: true },
        { text: 'Exit-intent detection', included: true },
        { text: 'Advanced popup behavior controls', included: true },
        { text: 'Full design customization', included: true },
        { text: 'Custom CSS editor', included: true },
        { text: 'Priority email support', included: true },
      ],
      cta: 'Upgrade to Standard',
      popular: true,
    },
    {
      tier: 'business',
      name: 'Business',
      description: 'For enterprises and high-volume sites',
      monthlyPrice: 29.5,
      yearlyPrice: 29.5 * 12 * (1 - discount),
      features: [
        { text: 'Unlimited responses', included: true },
        { text: 'Unlimited questions', included: true },
        { text: 'Advanced analytics & charts', included: true },
        { text: 'Unlimited domains', included: true },
        { text: 'Exit-intent detection', included: true },
        { text: 'Advanced popup behavior controls', included: true },
        { text: 'Full design customization', included: true },
        { text: 'Custom CSS editor', included: true },
        { text: 'Priority email support', included: true },
      ],
      cta: 'Upgrade to Business',
      popular: false,
    },
  ]

  const getPrice = (plan) => {
    if (plan.monthlyPrice === 0) return '$0'
    const price = isYearly ? plan.yearlyPrice / 12 : plan.monthlyPrice
    return `$${price.toFixed(2)}`
  }

  const getSavings = (plan) => {
    if (plan.monthlyPrice === 0 || !isYearly) return null
    const monthlyCost = plan.monthlyPrice * 12
    const yearlyCost = plan.yearlyPrice
    const savings = monthlyCost - yearlyCost
    return `Save $${savings.toFixed(0)}/year`
  }

  const handleCTA = async (plan) => {
    if (plan.tier === 'free' || plan.tier === currentPlan) {
      return
    }
    const selectedPlan = plan.tier // 'standard' | 'business'
    const interval = isYearly ? 'yearly' : 'monthly'
    try {
      const { url } = await billing.createCheckout({ plan: selectedPlan, interval })
      if (url) {
        window.location.href = url
      }
    } catch (_) {
      // noop: optionally handle error UI
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl md:text-4xl font-bold">Upgrade Your Plan</h1>
        <p className="text-muted-foreground mt-2 text-sm md:text-base">
          Choose the perfect plan for your business. All plans include our core features.
        </p>
      </motion.div>

      {/* Billing Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex justify-center"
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6 px-4 md:px-6 lg:px-0 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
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
                      {getPrice(plan)}
                    </span>
                    {plan.monthlyPrice > 0 && (
                      <span className="text-sm md:text-base text-muted-foreground">/month</span>
                    )}
                  </div>
                  {isYearly && plan.monthlyPrice > 0 && (
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                      {getSavings(plan)}
                    </p>
                  )}
                  {isYearly && plan.monthlyPrice > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Billed ${plan.yearlyPrice.toFixed(2)} annually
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
                {plan.tier === currentPlan && (
                  <div className="mb-3 text-sm font-medium text-green-600 dark:text-green-400">
                    Current plan
                  </div>
                )}
                <Button
                  onClick={() => handleCTA(plan)}
                  className="w-full"
                  variant={plan.tier === currentPlan ? 'outline' : plan.popular ? 'default' : 'outline'}
                  size="lg"
                  disabled={plan.tier === currentPlan || plan.tier === 'free'}
                >
                  {plan.tier === currentPlan ? 'Current Plan' : plan.cta}
                  {plan.tier !== currentPlan && plan.tier !== 'free' && (
                    <ArrowRight className="ml-2 h-4 w-4" />
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-12 px-4 md:px-6 lg:px-0 max-w-6xl mx-auto"
      >
        <h2 className="text-xl md:text-2xl font-bold mb-6 text-center md:text-left">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">Can I change plans later?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect
                immediately, and we'll prorate any differences.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">What happens if I exceed my response limit?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Your feedback collection will continue, but you'll be prompted to upgrade to
                access the responses. No data is lost.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">Do you offer refunds?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Yes, we offer a 30-day money-back guarantee on all paid plans. Contact us for a
                full refund within 30 days of purchase.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg">What payment methods do you accept?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                We accept all major credit cards (Visa, MasterCard, American Express) and process
                payments securely through Stripe.
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

    </div>
  )
}

