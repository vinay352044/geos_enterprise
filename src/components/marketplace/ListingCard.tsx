'use client'

import { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { formatCurrency, formatKm } from '@/lib/utils'
import { getListingCategory } from '@/lib/fleet'
import { getWhatsAppInquiryUrl } from '@/lib/constants'
import type { MarketplaceListing } from '@/types'

interface ListingCardProps {
  listing: MarketplaceListing
}

export function ListingCard({ listing }: ListingCardProps) {
  const [imgError, setImgError] = useState(false)
  const name = `${listing.make} ${listing.model}`
  const whatsappUrl = getWhatsAppInquiryUrl(`${name} (${listing.year})`, listing.id)
  const photo = imgError ? null : listing.images[0]
  const hasPrice = !listing.callForPrice && !!listing.price

  const specs = [
    { label: 'Year', value: listing.year },
    { label: 'Driven', value: formatKm(listing.kmDriven) },
    { label: 'Seats', value: listing.seatingCapacity },
    { label: 'Condition', value: listing.condition },
  ]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow duration-300 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {photo ? (
          <Image
            src={photo}
            alt={`${listing.year} ${name}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={photo.startsWith('http')}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-end">
            <VehicleProfile category={getListingCategory(listing)} className="block h-auto w-[72%]" />
            <p className="w-full border-t-[3px] border-navy bg-white py-2.5 text-center text-[13px] text-slate-muted">
              Photos on request
            </p>
          </div>
        )}
        {listing.taxiPlated && <ComplianceBadge className="absolute left-4 top-4" />}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3>
          <Link href={`/marketplace/${listing.slug}`} className="after:absolute after:inset-0 hover:text-accent">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] text-slate-muted">{listing.registrationType}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
          {specs.map((s) => (
            <div key={s.label}>
              <dt className="text-[13px] text-slate-muted">{s.label}</dt>
              <dd className="font-medium text-navy">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-6">
          <p className="font-heading text-[24px] font-extrabold tracking-[-0.02em] text-navy">
            {hasPrice ? formatCurrency(listing.price!) : 'Price on call'}
          </p>
          <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-navy px-3">
              <MessageCircle size={16} aria-hidden />
              WhatsApp
            </a>
            <Link href={`/marketplace/${listing.slug}`} className="btn btn-outline px-3" aria-label={`Details of ${name}`}>
              Details
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
