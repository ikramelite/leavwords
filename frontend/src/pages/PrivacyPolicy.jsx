import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Target, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PrivacyPolicy() {
  const lastUpdated = 'November 25, 2025'

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `Welcome to Feedback-Flow. We are committed to protecting your privacy and ensuring transparency about how we collect, use, and safeguard your information.

By using Feedback-Flow, you agree to the collection and use of information in accordance with this policy.`
    },
    {
      id: 'information-we-collect',
      title: '2. Information We Collect',
      content: `**Account Information:** Email address, name (optional), and password (securely hashed).

**Service Usage Data:** Domain names, custom questions, design settings, popup preferences, and API usage.

**Feedback Data:** Selected options, comments, page URLs, and timestamps from visitor submissions.

**Technical Information:** Browser type, device info, IP address, and referring URLs.`
    },
    {
      id: 'how-we-use',
      title: '3. How We Use Your Information',
      content: `We use your information to:

• Authenticate and manage your account
• Generate and serve embed scripts for your websites
• Display customized feedback popups
• Store and display feedback in your dashboard
• Provide analytics and insights
• Ensure security through domain verification and rate limiting
• Improve our services and fix technical issues`
    },
    {
      id: 'data-sharing',
      title: '4. Data Sharing',
      content: `We do not sell, rent, or trade your personal information.

We share data only with trusted service providers (Supabase for database/storage, Vercel for hosting, Google Fonts for typography) and when required by law.

In case of business transfers, you will be notified before your data is subject to a different privacy policy.`
    },
    {
      id: 'data-security',
      title: '5. Data Security',
      content: `We implement industry-standard security measures:

• SSL/TLS encryption for all data transmission
• Authentication and password hashing managed by Supabase using industry-standard practices
• Token-based authentication with secure session management
• Domain whitelisting and unique site keys
• Rate limiting and security headers
• Row-level database security policies

In case of a data breach, affected users will be notified within 72 hours.`
    },
    {
      id: 'your-rights',
      title: '6. Your Rights',
      content: `You have the right to:

• Access and export your personal data
• Update or correct your information
• Delete your account and associated data
• Opt-out of non-essential communications

For GDPR users: We act as Data Controller for your account data and Data Processor for feedback collected on your behalf. Contact us at privacy@feedback-flow.com to exercise your rights.`
    },
    {
      id: 'cookies',
      title: '7. Cookies & Tracking',
      content: `We use minimal cookies for authentication, session management, and preferences.

Our embed script uses session storage to track popup display frequency. We do not use third-party tracking cookies or advertising cookies.`
    },
    {
      id: 'changes',
      title: '8. Policy Changes',
      content: `We may update this policy to reflect changes in our practices or legal requirements. Material changes will be notified via email or website notice. The "Last Updated" date will be revised accordingly.`
    },
    {
      id: 'contact',
      title: '9. Contact Us',
      content: `For privacy-related questions or requests:

**Email:** privacy@feedback-flow.com
**Support:** support@feedback-flow.com

We respond to general inquiries within 5 business days and data requests within 30 days.`
    }
  ]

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
              <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
              Your privacy matters to us. This policy explains how Feedback-Flow collects, uses, and protects your information.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-3 sm:mt-4">
              Last Updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Table of Contents - Mobile Friendly */}
      <section className="py-4 sm:py-6 border-y bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm sm:text-base font-semibold mb-3 sm:mb-4">Contents</h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-6 sm:gap-y-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors py-1"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 sm:space-y-10 lg:space-y-12">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.03 }}
                viewport={{ once: true, margin: "-50px" }}
                className="scroll-mt-20 sm:scroll-mt-24"
              >
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-foreground">
                  {section.title}
                </h2>
                <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-3 sm:space-y-4">
                  {section.content.split('\n\n').map((paragraph, pIndex) => (
                    <div key={pIndex}>
                      {paragraph.includes('**') ? (
                        <p className="leading-relaxed">
                          {paragraph.split('**').map((part, i) => 
                            i % 2 === 1 ? (
                              <strong key={i} className="text-foreground font-semibold">{part}</strong>
                            ) : (
                              <span key={i}>{part}</span>
                            )
                          )}
                        </p>
                      ) : paragraph.startsWith('•') ? (
                        <ul className="space-y-1.5 sm:space-y-2">
                          {paragraph.split('\n').map((item, i) => (
                            <li key={i} className="flex items-start gap-2 sm:gap-3">
                              <span className="text-primary mt-0.5 sm:mt-1 flex-shrink-0">•</span>
                              <span>{item.replace('• ', '')}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="leading-relaxed">{paragraph}</p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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
