import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Target, Menu, X } from 'lucide-react'

import { Button } from '@/components/ui/button'

const defaultLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
]

const normalizePath = (to) => {
  if (!to || !to.startsWith('/')) {
    return ''
  }
  const [path] = to.split('#')
  return path || '/'
}

export function MarketingNav({ links = defaultLinks }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const mergedLinks = links.length ? links : defaultLinks

  const isActive = (to) => normalizePath(to) === location.pathname
  const handleToggle = () => setMobileOpen((prev) => !prev)
  const handleClose = () => setMobileOpen(false)

  const renderLink = (item, className = '') => {
    if (item.href) {
      const anchorClass = className || 'text-muted-foreground hover:text-foreground'
      return (
        <a
          key={`${item.label}-anchor`}
          href={item.href}
          onClick={handleClose}
          className={`text-sm font-medium transition-colors ${anchorClass}`}
        >
          {item.label}
        </a>
      )
    }

    return (
      <Link
        key={item.to}
        to={item.to}
        onClick={handleClose}
        className={`text-sm font-medium transition-colors ${isActive(item.to) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          } ${className}`}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight" aria-label="Go to homepage">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600">
            <Target className="h-5 w-5 text-white" />
          </div>
          <span>Leavewords</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {mergedLinks.map((item) => renderLink(item))}
          <Link to="/login" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Login
          </Link>
          <Link to="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </nav>

        <button
          type="button"
          onClick={handleToggle}
          className="rounded-xl border border-border/60 p-2 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4">
            {mergedLinks.map((item) =>
              renderLink(
                item,
                isActive(item.to) ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )
            )}
            <Link
              to="/login"
              onClick={handleClose}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Login
            </Link>
            <Link to="/signup" onClick={handleClose}>
              <Button className="w-full">Get Started</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}


