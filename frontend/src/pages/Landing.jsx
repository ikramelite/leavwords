import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  ArrowRight,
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
  Copy,
  Settings,
  LineChart,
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
  Menu,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  { value: '2.5M+', label: 'Feedbacks Captured' },
  { value: '15,000+', label: 'Active Websites' },
  { value: '35%', label: 'Avg. Conversion Boost' },
  { value: '0ms', label: 'Display Delay' },
]

const benefits = [
  {
    icon: TrendingUp,
    title: 'Recover 35% More Conversions',
    description: 'Understand exactly why visitors leave and fix the friction points. Our customers see an average 35% increase in conversions within 30 days.',
  },
  {
    icon: MousePointerClick,
    title: 'Catch Them at the Perfect Moment',
    description: 'Exit-intent technology detects the exact millisecond a visitor is about to leave. No annoying interruptions, just perfect timing.',
  },
  {
    icon: Eye,
    title: 'See What Analytics Can\'t Tell You',
    description: 'Google Analytics shows WHAT happened. We show WHY. Real feedback from real people in their own words.',
  },
  {
    icon: Sparkles,
    title: 'Make It 100% Yours',
    description: 'Upload your logo, match your brand colors, choose from 1400+ Google Fonts, or add custom CSS. It looks like it was built by your team.',
  },
  {
    icon: Zap,
    title: 'Install in 60 Seconds',
    description: 'One line of code. That\'s it. No complex setup, no developer needed. Copy, paste, and you\'re live.',
  },
  {
    icon: BarChart3,
    title: 'Beautiful Insights Dashboard',
    description: 'Real-time analytics, trend charts, sentiment analysis, and exportable reports. All the insights you need in one place.',
  },
]

const howItWorks = [
  {
    step: '01',
    title: 'Add One Line of Code',
    description: 'Copy the embed script from your dashboard and paste it before the closing </body> tag. Works with any website platform.',
    code: '<script src="https://cdn.feedback-flow.com/embed.js" data-site-key="your-key"></script>',
  },
  {
    step: '02',
    title: 'Customize Your Popup',
    description: 'Design your questions, upload your logo, pick your colors. Make it perfectly match your brand in minutes, not hours.',
    features: ['Drag-and-drop question builder', 'Live preview', 'Custom CSS support'],
  },
  {
    step: '03',
    title: 'Watch Insights Roll In',
    description: 'As visitors interact with your popup, data flows into your analytics dashboard. Track trends, export reports, and take action.',
    features: ['Real-time analytics', 'Sentiment tracking', 'CSV export'],
  },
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
function PricingTable() {
  const [billingCycle, setBillingCycle] = useState('monthly')

  const isYearly = billingCycle === 'yearly'
  const discount = 0.15 // 15% discount

  const plans = [
    {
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
      cta: 'Get Started Free',
      popular: false,
    },
    {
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
    cta: 'Start Free Trial',
    popular: true,
  },
  {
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
    cta: 'Contact Sales',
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

export function Landing() {
  const [copiedCode, setCopiedCode] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleCopyCode = () => {
    navigator.clipboard.writeText('<script src="https://cdn.feedback-flow.com/embed.js" data-site-key="your-key"></script>')
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-md bg-background/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
            {/* Logo */}
              <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold">Feedback-Flow</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How It Works</a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
              <a href="#faq" className="text-sm font-medium hover:text-primary transition-colors">FAQ</a>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/signup">
                <Button>Get Started Free</Button>
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden py-4 border-t border-border/40"
            >
              <div className="flex flex-col space-y-4">
                <a 
                  href="#features" 
                  className="text-sm font-medium hover:text-primary transition-colors px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Features
                </a>
                <a 
                  href="#how-it-works" 
                  className="text-sm font-medium hover:text-primary transition-colors px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How It Works
                </a>
                <a 
                  href="#pricing" 
                  className="text-sm font-medium hover:text-primary transition-colors px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a 
                  href="#faq" 
                  className="text-sm font-medium hover:text-primary transition-colors px-4 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </a>
                <div className="flex flex-col space-y-2 px-4 pt-2">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full">Login</Button>
                  </Link>
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
          </div>
        </nav>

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
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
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

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 h-12 sm:h-14">
                <Eye className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                Watch Demo
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                <span>Setup in 60 seconds</span>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 px-4">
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
      <section className="py-24 bg-muted/30">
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
                  Feedback-Flow detects the exact moment a visitor is about to leave and displays 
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
      <section id="features" className="py-24 bg-background">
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
                Why Feedback-Flow?
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                Everything you need to capture, analyze, and act on visitor feedback
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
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

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-semibold mb-4">
                HOW IT WORKS
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                How It Works
              </h2>
              <p className="mt-4 text-lg sm:text-xl text-muted-foreground">
                From installation to insights in just 3 simple steps
              </p>
            </motion.div>
          </div>

          <div className="space-y-16">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                    STEP {step.step}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6">{step.description}</p>
                  
                  {step.features && (
                    <ul className="space-y-3">
                      {step.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-base">
                          <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex-1 w-full">
                  <Card className="p-6 bg-white dark:bg-slate-950">
                    {step.code ? (
                      <div className="relative">
                        <pre className="bg-slate-900 dark:bg-slate-950 text-green-400 p-6 rounded-lg overflow-x-auto text-sm">
                          <code>{step.code}</code>
                        </pre>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="absolute top-4 right-4"
                          onClick={handleCopyCode}
                        >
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
                Get Started in 60 Seconds
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 bg-gradient-to-b from-background to-slate-50 dark:to-slate-900/50">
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
      <section className="py-24 bg-background">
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
                See why Feedback-Flow beats traditional surveys and analytics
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
                          <span className="text-primary">Feedback-Flow</span>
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
                  Try Feedback-Flow Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-white dark:bg-slate-800 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-2">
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <PricingTable />
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white dark:bg-slate-950">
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
                Everything you need to know about Feedback-Flow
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

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button variant="outline" size="lg">
              <Mail className="mr-2 h-5 w-5" />
              Contact Support
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 border-y bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <div className="font-semibold">GDPR Compliant</div>
              <div className="text-sm text-muted-foreground">Data protection</div>
            </div>
            <div>
              <Lock className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <div className="font-semibold">SSL Encrypted</div>
              <div className="text-sm text-muted-foreground">Secure transmission</div>
            </div>
            <div>
              <Cpu className="h-12 w-12 text-indigo-600 mx-auto mb-3" />
              <div className="font-semibold">99.9% Uptime</div>
              <div className="text-sm text-muted-foreground">Always available</div>
            </div>
            <div>
              <Clock className="h-12 w-12 text-purple-600 mx-auto mb-3" />
              <div className="font-semibold">24/7 Monitoring</div>
              <div className="text-sm text-muted-foreground">Reliable service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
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
              Join 15,000+ websites using Feedback-Flow to capture valuable insights
            </p>
            <p className="text-lg text-blue-100 mb-10">
              Start your free trial today. No credit card required. Setup in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 h-12 sm:h-14 shadow-2xl hover:scale-105 transition-transform">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-8 sm:px-10 h-12 sm:h-14 border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all">
                <Mail className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                Contact Sales
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>14-day trial on paid plans</span>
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
              © 2025, Feedback-Flow, All Rights Reserved.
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
    </div>
  )
}

