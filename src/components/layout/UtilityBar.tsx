'use client'

import { usePathname } from 'next/navigation'
import { Mail, Phone } from 'lucide-react'
import { companyInfo } from '@/data/companyInfo'
import { PHONE_HREF } from '@/lib/constants'

export function UtilityBar() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <div className="on-navy hidden bg-navy-deep text-[13px] text-white/80 lg:block">
      <div className="container-wide flex h-10 items-center justify-between">
        <div className="flex items-center gap-7">
          <a href={PHONE_HREF} className="flex items-center gap-2 font-medium text-white hover:text-plate">
            <Phone size={13} aria-hidden />
            {companyInfo.phone}
            <span className="font-normal text-white/65">24×7 dispatch</span>
          </a>
          <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-2 hover:text-plate">
            <Mail size={13} aria-hidden />
            {companyInfo.email}
          </a>
        </div>
        <span>GSTIN {companyInfo.gst}</span>
      </div>
    </div>
  )
}
