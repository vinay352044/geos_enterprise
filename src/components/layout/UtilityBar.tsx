'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { companyInfo } from '@/data/companyInfo'
import { ADMIN_URL, PHONE_HREF, PORTAL_URL } from '@/lib/constants'

const linkClass = 'inline-flex min-h-11 items-center hover:text-glow'

export function UtilityBar() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <div className="bg-night-deep text-[14px] text-haze print:hidden">
      <div className="container-wide flex min-h-[46px] items-center justify-between gap-5">
        <div className="flex items-center gap-[18px]">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span aria-hidden className="h-2 w-2 rounded-full bg-plate" />
            Dispatch open 24×7
          </span>
          <a href={PHONE_HREF} className={`${linkClass} font-semibold text-snow`}>
            {companyInfo.phone}
          </a>
        </div>
        <div className="flex items-center gap-6">
          <a href={`mailto:${companyInfo.email}`} className={`${linkClass} max-lg:hidden`}>
            {companyInfo.email}
          </a>
          <Link href="/contact" className={linkClass}>Contact</Link>
          <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Client login
          </a>
          {/* On phones this link is in the menu */}
          <Link href={ADMIN_URL} prefetch={false} className={`${linkClass} max-sm:hidden`}>Admin login</Link>
        </div>
      </div>
    </div>
  )
}
