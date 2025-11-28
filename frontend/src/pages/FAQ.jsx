import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Rocket } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MarketingNav } from '@/components/MarketingNav'
import { MarketingFooter } from '@/components/MarketingFooter'

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'FAQ', to: '/faq' },
    { label: 'About', to: '/about' },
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

export function FAQ() {
    const [openFaqIndex, setOpenFaqIndex] = useState(null)

    return (
        <div className="min-h-screen bg-background text-foreground">
            <MarketingNav links={navLinks} />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-900/40 dark:to-slate-900">
                <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                            SUPPORT & HELP
                        </div>
                        <h1 className="text-4xl font-bold leading-tight sm:text-6xl mb-6">
                            Frequently Asked Questions
                        </h1>
                        <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to know about Leavewords, from installation to billing and customization.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FAQ List Section */}
            <section className="py-16 sm:py-24 bg-background">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <Card
                                    className={`cursor-pointer hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 transition-all border-2 ${openFaqIndex === index ? 'border-blue-500 dark:border-blue-600 shadow-lg' : ''
                                        }`}
                                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                                >
                                    <CardHeader className="pb-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <CardTitle className="text-lg font-bold text-left">
                                                {faq.question}
                                            </CardTitle>
                                            <ChevronDown
                                                className={`h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform flex-shrink-0 ${openFaqIndex === index ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </div>
                                        {openFaqIndex === index && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <CardDescription className="text-base leading-relaxed pt-4 text-muted-foreground">
                                                    {faq.answer}
                                                </CardDescription>
                                            </motion.div>
                                        )}
                                    </CardHeader>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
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
                            Still have questions?
                        </h2>
                        <p className="text-xl text-blue-50 mb-10 max-w-2xl mx-auto">
                            We're here to help. Get started for free and see how Leavewords can help you recover lost visitors.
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
                    </motion.div>
                </div>
            </section>
            <MarketingFooter />
        </div>
    )
}
