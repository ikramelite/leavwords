import { Link } from 'react-router-dom'
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react'

export function MarketingFooter() {
    return (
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
                        <Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap">
                            About Us
                        </Link>
                    </div>

                    {/* Center - Copyright */}
                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 order-last md:order-none text-center">
                        © 2025, Leavewords, All Rights Reserved.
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
    )
}
