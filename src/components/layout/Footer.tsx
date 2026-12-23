'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { NAV_LINKS, PHONE_HREF, VEHICLE_CATEGORIES } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

const linkClass = 'inline-flex min-h-6 items-center text-white/75 transition-colors hover:text-plate'
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.address.full)}`

// Compliance points from the 30 March 2026 Our Story page
const COMPLIANCE = ['GST registered', 'All India permit', '100% taxi plated', 'Commercial insurance']

const CONTACTS = [
  { icon: Phone, label: 'Call dispatch', value: companyInfo.phone, note: 'Open 24×7', href: PHONE_HREF },
  {
    icon: Mail,
    label: 'Email',
    value: companyInfo.email,
    note: 'Replies within a working day',
    href: `mailto:${companyInfo.email}`,
  },
  { icon: MapPin, label: 'Office', value: 'Motera, Ahmedabad', note: 'Get directions', href: MAPS_URL },
]

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-plate">{title}</h3>
      {children}
    </div>
  )
}

export function Footer() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <footer
      id="contact"
      className="on-navy relative overflow-hidden bg-navy-deep pb-24 pt-16 text-[15px] text-white/75 lg:pb-8 lg:pt-20"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-heading text-[14vw] font-black leading-none tracking-[-0.06em] text-white/[0.05] lg:text-[180px]"
      >
        GEOS
      </p>
      <div className="container-wide relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/geos-logo-new.jpg"
              alt=""
              width={64}
              height={64}
              className="size-16 rounded-xl bg-white object-contain p-1"
            />
            <div>
              <p className="font-heading text-[28px] font-extrabold leading-none tracking-[-0.03em] text-white">
                GEOS Enterprises
              </p>
              <p className="mt-2 text-white/75">
                Fleet solutions for India&apos;s infrastructure giants. Ahmedabad, since {companyInfo.establishedYear}.
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {CONTACTS.map(({ icon: Icon, label, value, note, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-plate/60 hover:bg-white/[0.07]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-plate text-navy-deep">
                  <Icon size={20} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-white/70">{label}</span>
                  <span className="block truncate font-heading text-[18px] font-bold text-white">{value}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-sm text-white/70">
                    {label === 'Call dispatch' && <Clock size={13} aria-hidden />}
                    {note}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-white/40 transition-colors group-hover:text-plate"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr_1.3fr] lg:gap-14">
          <Column title="Explore">
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/photo-credits" className={linkClass}>
                  Photo credits
                </Link>
              </li>
            </ul>
          </Column>

          <Column title="Buy from our fleet">
            <ul className="space-y-2.5">
              {VEHICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <li key={c}>
                  <Link href={`/marketplace?category=${encodeURIComponent(c)}`} className={linkClass}>
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Head office">
            <address className="not-italic leading-relaxed">{companyInfo.address.full}</address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} mt-3 gap-1 font-semibold text-white`}
            >
              Open in Google Maps <ArrowUpRight size={15} aria-hidden />
            </a>
          </Column>

          <Column title="Registration">
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-white/70">GSTIN</dt>
                <dd className="font-mono tracking-wide text-white">{companyInfo.gst}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Founded</dt>
                <dd className="text-white">
                  {companyInfo.establishedYear}, by {companyInfo.founder}
                </dd>
              </div>
            </dl>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COMPLIANCE.map((c) => (
                <li key={c} className="rounded-md border border-white/15 px-2.5 py-1 text-sm text-white/80">
                  {c}
                </li>
              ))}
            </ul>
          </Column>
        </div>

        <iframe
          src={companyInfo.mapEmbedUrl}
          title="GEOS Enterprises head office on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-14 h-72 w-full rounded-2xl border-0 ring-1 ring-white/10 lg:h-80"
        />

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
          <p>
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p>Serving PSUs, government and industry since {companyInfo.establishedYear}.</p>
        </div>
      </div>
    </footer>
  )
}
