'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrandMark } from '@/components/ui/BrandMark'
import { RequestLink } from '@/components/ui/RequestLink'
import { ADMIN_URL, NAV_LINKS, PHONE_HREF } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'
import { cn } from '@/lib/utils'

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

  const close = () => setMobileOpen(false)

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-night transition-[border-color,box-shadow] duration-300 print:hidden',
          scrolled ? 'border-line shadow-[0_12px_28px_rgb(2_6_16/0.45)]' : 'border-transparent',
        )}
      >
        <div className="container-wide flex h-[72px] items-center gap-6">
          <Link href="/" aria-label="GEOS Enterprises, home" className="mr-auto flex items-center gap-3">
            <BrandMark />
            <span aria-hidden className="flex flex-col font-heading text-[26px] font-bold leading-none tracking-[0.02em]">
              GEOS
              <span className="mt-[3px] text-[13px] font-medium uppercase tracking-[0.2em] text-haze">Enterprises</span>
            </span>
          </Link>

          <nav className="hidden gap-[26px] xl:flex" aria-label="Main">
            {NAV_LINKS.map((l) => {
              const active = !l.href.includes('#') && pathname.startsWith(l.href)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center whitespace-nowrap text-[16px] font-medium transition-colors hover:text-glow',
                    active ? 'text-glow' : 'text-[#dfe6f3]',
                  )}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <RequestLink className="btn btn-plate max-sm:hidden">Request a vehicle</RequestLink>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="-mr-2 grid h-12 w-12 place-items-center rounded-md xl:hidden"
          >
            <Menu size={26} aria-hidden />
          </button>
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
              className="fixed inset-0 z-[80] bg-night-deep/75"
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 z-[90] flex w-[min(340px,90vw)] flex-col overflow-y-auto border-l border-line bg-night-2 p-5"
            >
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label="Close menu"
                className="grid h-12 w-12 flex-shrink-0 place-items-center self-end rounded-md"
              >
                <X size={26} aria-hidden />
              </button>
              <nav className="mb-8 mt-2 flex flex-col" aria-label="Mobile">
                {[...NAV_LINKS, { label: 'Contact', href: '/contact' }].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={close}
                    className="border-b border-line py-3 font-heading text-[26px] font-semibold leading-tight hover:text-glow"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <RequestLink onClick={close} className="btn btn-plate">Request a vehicle</RequestLink>
                <a href={PHONE_HREF} className="btn btn-line">
                  <Phone size={17} aria-hidden />
                  {companyInfo.phone}
                </a>
                <Link
                  href={ADMIN_URL}
                  prefetch={false}
                  onClick={close}
                  className="inline-flex min-h-11 items-center justify-center text-[15px] text-haze hover:text-glow"
                >
                  Admin login
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
