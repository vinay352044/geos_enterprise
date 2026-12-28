'use client'

import { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { NightBay } from '@/components/marketplace/NightBay'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { formatCurrency, formatKm } from '@/lib/utils'
import { getListingCategory } from '@/lib/fleet'
import { getWhatsAppInquiryUrl, PHONE_HREF } from '@/lib/constants'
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

  return (
    <article className="panel group relative flex h-full flex-col overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[#4a6199]">
      <div className="relative aspect-[4/3] overflow-hidden bg-panel-2">
        {photo ? (
          <Image
            src={photo}
            alt={`${listing.year} ${name}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            unoptimized={photo.startsWith('http')}
            onError={() => setImgError(true)}
          />
        ) : (
          <NightBay category={getListingCategory(listing)} />
        )}
        {listing.taxiPlated && <ComplianceBadge className="absolute left-3 top-3" />}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-2 pt-3.5">
        <h3 className="text-[22px] leading-[1.15]">
          <Link href={`/marketplace/${listing.slug}`} className="after:absolute after:inset-0 group-hover:text-glow">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-[15px] text-haze">
          {listing.year} · {formatKm(listing.kmDriven)} · {listing.seatingCapacity} seats
        </p>
        <div className="mt-auto pt-3">
          <p className="font-heading text-[28px] font-bold leading-none text-glow">
            {hasPrice ? formatCurrency(listing.price!) : 'Price on call'}
          </p>
          {/* Above the card-wide link */}
          <div className="relative z-10 mt-2 flex flex-wrap justify-between gap-x-4 border-t border-line text-[15px]">
            <a href={PHONE_HREF} aria-label={`Call about the ${name}`} className="text-link">
              <Phone size={16} aria-hidden />
              Call
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about the ${name} on WhatsApp`}
              className="text-link"
            >
              <MessageCircle size={16} aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
