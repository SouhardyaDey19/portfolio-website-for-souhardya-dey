'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { SocialLinks } from './social-links'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled || open ? 'border-border bg-background/75 backdrop-blur-lg' : 'border-transparent',
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className="font-heading text-lg font-bold tracking-tight"
          aria-label={`${siteConfig.name}, back to top`}
        >
          {siteConfig.initials}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 text-sm transition-colors',
                  active === link.href ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active === link.href ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-muted"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                ) : null}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <SocialLinks size="sm" className="hidden lg:flex" />
          {siteConfig.resumeUrl ? (
            <a
              href={siteConfig.resumeUrl}
              download="Souhardya_Dey_Resume.pdf"
              className="hidden items-center gap-2 rounded-full border border-input px-4 py-1.5 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-muted sm:inline-flex"
            >
              <Download className="size-4" aria-hidden="true" />
              Resume
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-muted md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-border py-4 font-heading text-2xl"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                      {link.href.replace('#', '~/')}
                    </span>
                  </a>
                </li>
              ))}
              {siteConfig.resumeUrl ? (
                <li className="pt-6">
                  <a
                    href={siteConfig.resumeUrl}
                    download="Souhardya_Dey_Resume.pdf"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-medium text-background"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download Resume
                  </a>
                </li>
              ) : null}
              <li className="pt-6">
                <SocialLinks />
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
