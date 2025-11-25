import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Target, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function TermsAndConditions() {
  const lastUpdated = 'November 25, 2025'

  const sections = [
    {
      id: 'agreement',
      title: '1. Agreement to Terms',
      content: `By accessing or using Feedback-Flow ("Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you disagree with any part of these Terms, you may not access or use our Service.

These Terms apply to all visitors, users, and customers who access or use the Service. By creating an account or using any part of the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.`
    },
    {
      id: 'description',
      title: '2. Description of Service',
      content: `Feedback-Flow is a software-as-a-service (SaaS) platform that enables website owners to collect exit-intent feedback through customizable popups.

**Our Service includes:**
• Exit-intent detection and popup display technology
• Customizable feedback forms and questions
• Analytics dashboard for viewing collected feedback
• Embed script generation for website integration
• Design customization (logo, colors, fonts, CSS)
• Domain whitelisting for security
• Data export functionality`
    },
    {
      id: 'accounts',
      title: '3. Account Terms',
      content: `**Account Creation:** You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials.

**Account Security:** You are responsible for all activities that occur under your account. Notify us immediately of any unauthorized use or security breach.

**Account Requirements:** You must be at least 16 years old to use this Service. By using the Service, you represent that you meet this requirement.

**One Account Per User:** Each user may maintain only one account. Creating multiple accounts to circumvent restrictions is prohibited.`
    },
    {
      id: 'acceptable-use',
      title: '4. Acceptable Use',
      content: `You agree NOT to use the Service to:

• Collect feedback for illegal purposes or promote illegal activities
• Harass, abuse, or harm visitors or third parties
• Distribute spam, malware, or malicious content
• Infringe upon intellectual property rights of others
• Attempt to gain unauthorized access to our systems
• Reverse engineer, decompile, or disassemble any part of the Service
• Use automated systems to access the Service without permission
• Resell or redistribute the Service without authorization
• Violate any applicable laws or regulations

We reserve the right to suspend or terminate accounts that violate these terms without prior notice.`
    },
    {
      id: 'embed-script',
      title: '5. Embed Script Usage',
      content: `**Installation:** You may install our embed script only on websites you own or have authorization to modify.

**Domain Whitelisting:** The embed script will only function on domains you have authorized in your dashboard. Attempting to use the script on unauthorized domains is prohibited.

**Site Key Security:** Your site key is confidential. Do not share it publicly or use it in a manner that could compromise your account security.

**Visitor Consent:** You are responsible for ensuring compliance with applicable privacy laws regarding data collection from your website visitors.`
    },
    {
      id: 'intellectual-property',
      title: '6. Intellectual Property',
      content: `**Our Property:** The Service, including its original content, features, functionality, design, and branding, is owned by Feedback-Flow and protected by intellectual property laws.

**Your Content:** You retain ownership of content you create (questions, custom CSS, uploaded logos). By uploading content, you grant us a license to use it solely for providing the Service.

**Feedback Data:** Feedback collected through your popups belongs to you. We act as a data processor on your behalf.

**Restrictions:** You may not copy, modify, distribute, or create derivative works based on our Service without explicit permission.`
    },
    {
      id: 'payment',
      title: '7. Payment Terms',
      content: `**Free Plan:** We offer a free tier with limited features. Free accounts are subject to usage limits as specified on our pricing page.

**Paid Plans:** Paid subscriptions are billed monthly or annually in advance. Prices are listed on our pricing page and may be updated with 30 days notice.

**Payment Processing:** Payments are processed securely through third-party payment providers. We do not store your full payment card details.

**Upgrades/Downgrades:** Plan changes take effect at the start of the next billing cycle. Downgrades may result in loss of access to certain features.

**No Refunds:** Except as specified in our Refund Policy, all payments are non-refundable. See our Refund Policy for eligible refund scenarios.`
    },
    {
      id: 'service-availability',
      title: '8. Service Availability',
      content: `**Uptime:** We strive to maintain 99.9% uptime but do not guarantee uninterrupted service. Scheduled maintenance will be communicated in advance when possible.

**Modifications:** We reserve the right to modify, suspend, or discontinue any part of the Service at any time. Material changes will be communicated with reasonable notice.

**Support:** Support is provided via email. Response times vary based on your subscription plan and the nature of the inquiry.`
    },
    {
      id: 'limitation',
      title: '9. Limitation of Liability',
      content: `**Disclaimer:** The Service is provided "as is" and "as available" without warranties of any kind, either express or implied.

**Limitation:** To the maximum extent permitted by law, Feedback-Flow shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities.

**Cap on Liability:** Our total liability for any claims arising from your use of the Service shall not exceed the amount you paid us in the 12 months preceding the claim.

**Exceptions:** Some jurisdictions do not allow limitation of liability for certain damages. In such cases, our liability is limited to the maximum extent permitted by law.`
    },
    {
      id: 'indemnification',
      title: '10. Indemnification',
      content: `You agree to indemnify, defend, and hold harmless Feedback-Flow, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:

• Your use of the Service
• Your violation of these Terms
• Your violation of any third-party rights
• Content you upload or collect through the Service
• Your website's compliance with applicable laws`
    },
    {
      id: 'termination',
      title: '11. Termination',
      content: `**By You:** You may terminate your account at any time through your account settings or by contacting support.

**By Us:** We may suspend or terminate your account immediately if you violate these Terms, engage in fraudulent activity, or for any other reason at our discretion.

**Effect of Termination:** Upon termination, your right to use the Service ceases immediately. Your data may be deleted after a retention period of 30 days unless legally required to retain it.

**Survival:** Sections relating to intellectual property, limitation of liability, indemnification, and governing law survive termination.`
    },
    {
      id: 'changes',
      title: '12. Changes to Terms',
      content: `We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website.

**Notification:** Material changes will be communicated via email or prominent notice on the Service at least 30 days before taking effect.

**Continued Use:** Your continued use of the Service after changes become effective constitutes acceptance of the revised Terms. If you do not agree to the changes, you must stop using the Service.`
    },
    {
      id: 'governing-law',
      title: '13. Governing Law',
      content: `These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles.

Any disputes arising from these Terms or your use of the Service shall be resolved through binding arbitration or in the courts of competent jurisdiction.

If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.`
    },
    {
      id: 'contact',
      title: '14. Contact Us',
      content: `If you have any questions about these Terms and Conditions, please contact us:

**Email:** legal@feedback-flow.com
**Support:** support@feedback-flow.com

We will respond to inquiries within 5 business days.`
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
              <FileText className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 sm:mb-4">
              Terms & Conditions
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
              Please read these terms carefully before using Feedback-Flow. By using our service, you agree to these terms.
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

