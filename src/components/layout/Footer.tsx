'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, PHONE_HREF } from '@/lib/constants'
import { BrandMark } from '@/components/ui/BrandMark'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { companyInfo } from '@/data/companyInfo'

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-[18px] uppercase tracking-[0.1em] text-snow">{title}</h3>
      {children}
    </div>
  )
}

export function Footer() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <footer className="bg-night-deep pb-24 text-[15px] text-haze lg:pb-6 print:hidden">
      <div className="container-wide grid gap-x-10 gap-y-9 pb-9 pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.2fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <BrandMark />
            <span className="font-heading text-[24px] font-bold leading-none tracking-[0.02em] text-snow">
              GEOS Enterprises
            </span>
          </div>
          <p className="mb-4 mt-3">Vehicle hire, contracts and used vehicle sales in Ahmedabad since 1988.</p>
          <ComplianceBadge label="100% Taxi Plated" />
        </div>

        <Column title="Site">
          <ul className="-mt-1.5">
            {[...NAV_LINKS, { label: 'Privacy policy', href: '/privacy-policy' }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center hover:text-glow">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Contact">
          <a href={PHONE_HREF} className="flex min-h-9 items-center text-glow hover:underline">{companyInfo.phone}</a>
          <a href={`mailto:${companyInfo.email}`} className="flex min-h-9 items-center break-all text-glow hover:underline">
            {companyInfo.email}
          </a>
          <p className="mt-1.5">Dispatch open 24×7</p>
        </Column>

        <Column title="Office">
          <address className="not-italic">{companyInfo.address.full}</address>
          <Link href="/contact#map" className="mt-1.5 inline-flex min-h-9 items-center text-glow hover:underline">
            See the map
          </Link>
        </Column>

        <Column title="Company">
          <p>
            GSTIN {companyInfo.gst}
            <br />
            All India Permit
            <br />
            Commercial insurance
          </p>
        </Column>
      </div>
      <div className="container-wide">
        <p className="border-t border-line-dim pt-4 text-[14px]">© GEOS Enterprises, Ahmedabad</p>
      </div>
    </footer>
  )
}
