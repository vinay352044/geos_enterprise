'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, PHONE_HREF, VEHICLE_CATEGORIES } from '@/lib/constants'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { companyInfo } from '@/data/companyInfo'

const linkClass = 'text-white/75 transition-colors hover:text-plate'

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-[16px] text-white">{title}</h3>
      {children}
    </div>
  )
}

export function Footer() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <footer id="contact" className="on-navy bg-navy-deep pb-24 pt-16 text-[15px] text-white/75 lg:pb-8 lg:pt-20">
      <div className="container-wide">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-[26px] font-extrabold tracking-[-0.03em] text-white">GEOS Enterprises</p>
            <address className="mt-5 max-w-[340px] not-italic leading-relaxed">{companyInfo.address.full}</address>
            <p className="mt-5 flex flex-col gap-1.5">
              <a href={PHONE_HREF} className="self-start font-heading text-[20px] font-bold text-white hover:text-plate">
                {companyInfo.phone}
              </a>
              <a href={`mailto:${companyInfo.email}`} className={`${linkClass} self-start`}>
                {companyInfo.email}
              </a>
            </p>
          </div>

          <Column title="Company">
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy" className={linkClass}>Privacy policy</Link>
              </li>
            </ul>
          </Column>

          <Column title="Vehicles for sale">
            <ul className="space-y-2.5">
              {VEHICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <li key={c}>
                  <Link href={`/marketplace?category=${encodeURIComponent(c)}`} className={linkClass}>{c}</Link>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Registration">
            <dl className="space-y-3">
              {[
                ['GST', companyInfo.gst],
                ['CIN', companyInfo.cin],
                ['Established', String(companyInfo.establishedYear)],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[13px] text-white/60">{k}</dt>
                  <dd className="text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Column>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-7 text-[14px]">
          <p>&copy; {new Date().getFullYear()} GEOS Enterprises</p>
          <ComplianceBadge label="100% Taxi Plated" />
        </div>
      </div>
    </footer>
  )
}
