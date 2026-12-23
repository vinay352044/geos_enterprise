'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, CarFront, House, Mail, Menu, Phone, X, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, PHONE_HREF } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'
import { cn } from '@/lib/utils'

const NAV_ICONS: Record<string, LucideIcon> = {
  '/': House,
  '/marketplace': CarFront,
  '/about': BookOpen,
  '/contact': Mail,
}

const PORTAL_URL = 'https://portal.geosenterprises.in/login'

function isActivePath(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  if (pathname.startsWith('/admin')) return null

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b border-line bg-white transition-shadow duration-300',
          scrolled && 'shadow-card',
        )}
      >
        <div className="container-wide flex h-16 items-center justify-between gap-5 lg:h-[76px]">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative block h-11 w-11 flex-shrink-0 overflow-hidden rounded-md lg:h-[52px] lg:w-[52px]">
              <Image
                src="/images/geos-logo-new.jpg"
                alt=""
                fill
                sizes="52px"
                className="scale-110 object-cover"
                priority
              />
            </span>
            <span className="font-heading leading-none text-navy">
              <span className="block text-[20px] font-extrabold tracking-[-0.03em]">GEOS</span>
              <span className="mt-1 block text-sm font-medium text-slate-muted">Enterprises</span>
            </span>
          </Link>

          <nav className="hidden h-full items-stretch gap-8 lg:flex" aria-label="Main">
            {NAV_LINKS.map((l) => {
              const active = isActivePath(pathname, l.href)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2 border-b-[3px] border-t-[3px] border-transparent text-[15px] font-medium transition-colors',
                    active ? 'border-b-crimson text-navy' : 'text-slate hover:text-accent',
                  )}
                >
                  <NavIcon href={l.href} className="size-4" />
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 lg:gap-6">
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-[15px] font-medium text-slate hover:text-accent lg:block"
            >
              Login
            </a>
            <Link href="/#call-basis-form" className="btn btn-navy hidden lg:inline-flex">
              Request a vehicle
            </Link>
            <a
              href={PHONE_HREF}
              aria-label={`Call ${companyInfo.phone}`}
              className="grid h-11 w-11 place-items-center rounded-lg bg-mist text-navy lg:hidden"
            >
              <Phone size={18} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid h-11 w-11 place-items-center rounded-lg text-navy lg:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[80] bg-navy-deep/60"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 z-[90] flex w-[min(320px,88vw)] flex-col bg-white p-5"
            >
              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center self-end rounded-lg text-navy"
              >
                <X size={24} />
              </button>
              <nav className="mt-4 flex flex-col" aria-label="Mobile">
                {NAV_LINKS.map((l) => {
                  const active = isActivePath(pathname, l.href)
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 border-b border-line py-4 font-heading text-[20px] font-bold',
                        active ? 'text-crimson' : 'text-navy',
                      )}
                    >
                      <NavIcon href={l.href} className="size-5" />
                      {l.label}
                    </Link>
                  )
                })}
                <a
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 text-[16px] font-medium text-slate"
                >
                  Login
                </a>
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <Link href="/#call-basis-form" onClick={() => setMobileOpen(false)} className="btn btn-navy">
                  Request a vehicle
                </Link>
                <a href={PHONE_HREF} className="btn btn-outline">
                  <Phone size={16} aria-hidden />
                  {companyInfo.phone}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function NavIcon({ href, className }: { href: string; className: string }) {
  const Icon = NAV_ICONS[href]
  return Icon ? <Icon className={className} aria-hidden /> : null
}
