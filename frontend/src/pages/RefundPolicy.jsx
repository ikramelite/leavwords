import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Target, RefreshCcw, Check, X, Mail, Shield, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function RefundPolicy() {
  const lastUpdated = 'November 25, 2025'

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="text-base sm:text-xl font-bold">Feedback-Flow</span>
            </Link>
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm">
                <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden xs:inline">Back to Home</span>
                <span className="xs:hidden">Back</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-10 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 sm:mb-6">
              <RefreshCcw className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
              Refund Policy
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
              We stand behind Feedback-Flow with a fair, transparent refund policy.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4">
              Last Updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-4 sm:py-6 border-y bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              Used by 15,000+ websites — built to deliver real insights.
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 sm:space-y-10 lg:space-y-12">

            {/* Section 1: Summary of Our Commitment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                Our Commitment to You
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-3 sm:space-y-4">
                <p>
                  We believe in the value Feedback-Flow provides. That's why we offer a <strong className="text-foreground">risk-free 7-day refund</strong> on your <strong className="text-foreground">FIRST upgrade</strong> — but only if the tool was actually tested.
                </p>
                <p>
                  We want you to experience the power of exit-intent feedback collection before making a final decision. If you've genuinely tried our service and it doesn't meet your needs, we'll make it right.
                </p>
              </div>
            </motion.div>

            {/* Section 2: Eligibility for Refund */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                Eligibility for Refund
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  Refunds are available <strong className="text-foreground">only for first-time purchases or upgrades</strong>. This ensures that users who genuinely test our platform can request a refund if it doesn't work for their specific use case.
                </p>
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 sm:p-6">
                  <p className="font-semibold text-foreground mb-2">Important:</p>
                  <p>Only <strong className="text-foreground">1 refund per account</strong> is allowed, ever. This policy exists to prevent abuse while still protecting genuine customers.</p>
                </div>
              </div>
            </motion.div>

            {/* Section 3: Conditions for Refund */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                Conditions for Refund
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  To qualify for a refund, <strong className="text-foreground">ALL</strong> of the following conditions must be met:
                </p>
                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4 sm:p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-600 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p><strong className="text-foreground">You installed our embed script</strong> on your website</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-600 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p><strong className="text-foreground">You collected at least 20 feedback responses</strong> through the popup</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-600 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p><strong className="text-foreground">You contact us within 7 days</strong> of your purchase date</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-600 flex items-center justify-center mt-0.5">
                      <Check className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p><strong className="text-foreground">This is your first payment</strong> (not a renewal or subsequent upgrade)</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Section 4: When Refunds Are NOT Provided */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                When Refunds Are NOT Provided
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  We do <strong className="text-foreground">not</strong> issue refunds in the following situations:
                </p>
                <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4 sm:p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
                      <X className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p>Renewals or subscription auto-payments</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
                      <X className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p>Plan upgrades or downgrades</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
                      <X className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p>Failure to install the embed script correctly</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
                      <X className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p>Not receiving enough traffic or feedback results</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
                      <X className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <p>Any attempt to abuse the refund system</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Section 5: How to Request a Refund */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                How to Request a Refund
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  If you meet all the eligibility requirements, follow these simple steps:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm sm:text-base font-bold text-primary-foreground">1</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Email us</p>
                      <p>Send your request to <strong className="text-primary">support@feedback-flow.com</strong></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm sm:text-base font-bold text-primary-foreground">2</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Include your details</p>
                      <p>Provide your account email address and the domain name where you installed the script</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm sm:text-base font-bold text-primary-foreground">3</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">We verify your usage</p>
                      <p>Our team will review your account to confirm eligibility requirements are met</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-sm sm:text-base font-bold text-primary-foreground">4</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Refund processed</p>
                      <p>If eligible, your refund will be issued within <strong className="text-foreground">5–7 business days</strong></p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Section 6: Final Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                Our Confidence in Feedback-Flow
              </h2>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-3 sm:space-y-4">
                <p>
                  We've built Feedback-Flow to deliver real, actionable insights that help businesses understand why visitors leave. Our customers consistently see improved conversion rates and deeper understanding of their audience.
                </p>
                <p>
                  This refund policy exists because we're confident in the value we provide. We want you to genuinely test the platform, see the results for yourself, and make an informed decision.
                </p>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 sm:p-6 mt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <p className="font-semibold text-foreground">Join thousands of satisfied users</p>
                  </div>
                  <p>
                    Over 15,000 websites trust Feedback-Flow to capture valuable exit-intent insights. We're here to help you succeed.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Section 7: Contact Support CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="bg-muted/50 rounded-xl p-6 sm:p-8 text-center">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                  Have Questions?
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground mb-6">
                  Our support team is here to help with any questions about refunds or your account.
                </p>
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href="mailto:support@feedback-flow.com">
                    <Mail className="h-4 w-4 mr-2" />
                    Contact Support
                  </a>
                </Button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-6 sm:py-8 border-t bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="h-5 w-5 sm:h-6 sm:w-6 rounded bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <Target className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-semibold">Feedback-Flow</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
              <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-foreground transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/refund-policy" className="hover:text-foreground transition-colors">
                Refund Policy
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-xs sm:text-sm text-muted-foreground">
              © 2025 Feedback-Flow
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

