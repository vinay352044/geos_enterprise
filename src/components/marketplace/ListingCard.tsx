'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import { formatCurrency, formatKm } from '@/lib/utils'
import { getListingCategory } from '@/lib/fleet'
import type { MarketplaceListing } from '@/types'

interface ListingCardProps {
  listing: MarketplaceListing
}

export function ListingCard({ listing }: ListingCardProps) {
  const [imgError, setImgError] = useState(false)
  const name = `${listing.make} ${listing.model}`
  const photo = imgError ? null : listing.images[0]
  const hasPrice = !listing.callForPrice && !!listing.price

  const specs = [
    ['Year', String(listing.year)],
    ['Km', formatKm(listing.kmDriven).replace(' km', '')],
    ['Seats', String(listing.seatingCapacity)],
    ['Engine', `${(listing.engineCC / 1000).toFixed(1)} L`],
  ]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_48px_-20px_rgba(13,43,94,0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {photo ? (
          <Image
            src={photo}
            alt={`${listing.year} ${name}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={photo.startsWith('http')}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full items-end justify-center pb-3">
            <VehicleProfile
              category={getListingCategory(listing)}
              className="block h-auto w-[58%] transition-transform duration-500 group-hover:translate-x-2"
            />
          </div>
        )}
        {photo && listing.representativePhotoCredit && (
          <span className="absolute bottom-0 left-0 right-0 bg-navy-dark/70 px-3 py-1 text-sm text-white">
            Representative photo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[20px] leading-snug">
          <Link href={`/marketplace/${listing.slug}`} className="after:absolute after:inset-0 hover:text-accent">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-muted">
          {listing.registrationType} · {listing.condition} condition
        </p>

        <dl className="mt-4 grid grid-cols-4 divide-x divide-line rounded-xl bg-mist py-3 text-center">
          {specs.map(([k, v]) => (
            <div key={k} className="px-1">
              <dt className="text-xs uppercase tracking-wide text-slate-muted">{k}</dt>
              <dd className="mt-0.5 font-semibold text-navy">{v}</dd>
            </div>
          ))}
        </dl>

        {listing.features.length > 0 && (
          <p className="mt-4 line-clamp-1 text-sm text-slate">
            <span className="font-semibold text-navy">Includes: </span>
            {listing.features.slice(0, 3).join(', ')}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="font-heading text-[22px] font-extrabold tracking-[-0.02em] text-navy">
            {hasPrice ? formatCurrency(listing.price!) : 'Price on call'}
          </p>
          <div className="relative z-10 flex gap-2">
            <Link
              href={`/marketplace/${listing.slug}`}
              aria-label={`Details of ${name}`}
              className="grid size-11 place-items-center rounded-full bg-navy text-white transition-transform group-hover:translate-x-0.5"
            >
              <ArrowRight size={20} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
