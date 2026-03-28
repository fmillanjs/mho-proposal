'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Resources', href: '/resources' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  function isActive(href: string) {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const linkBase =
    'font-label text-sm transition-colors'
  const linkActive =
    'text-primary font-semibold border-b-2 border-primary/30 pb-1'
  const linkInactive =
    'text-on-surface-variant hover:text-primary'

  return (
    <>
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[rgba(252,249,244,0.8)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          {/* Brand */}
          <Link
            href="/"
            className="text-xl font-headline text-primary tracking-tight"
          >
            Grounded Sanctuary
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${linkBase} ${isActive(link.href) ? linkActive : linkInactive}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA button — desktop */}
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all active:scale-95 shadow-sm"
          >
            Book Consultation
          </Link>

          {/* Hamburger — mobile */}
          <button
            className="md:hidden text-on-surface"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-outline-variant/20 px-8 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-3 block ${linkBase} ${isActive(link.href) ? linkActive : linkInactive}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex justify-center bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all active:scale-95 shadow-sm"
            >
              Book Consultation
            </Link>
          </div>
        )}
      </nav>
    </>
  )
}
