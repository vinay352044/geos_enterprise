'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PHONE_HREF } from '@/lib/constants'
import type { MarketplaceListing } from '@/types'

const PREVIEW_COUNT = 4

export function MarketplacePreview() {
  const [listings, setListings] = useState<MarketplaceListing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/marketplace')
      .then((r) => r.json())
      .then((d) => { if (d.success) setListings(d.data.slice(0, PREVIEW_COUNT)) })
      .catch(() => setListings([]))
      .finally(() => setLoading(false))
  }, [])

  const empty = !loading && listings.length === 0

  return (
    <section id="buy" className="section-py">
      <div className="container-wide">
        <SectionHeading
          title="Used vehicles for sale"
          subtitle="Retired from our own fleet, so we can show you the service records."
          action={!empty && <Link href="/marketplace" className="btn btn-line">See all vehicles for sale</Link>}
        />
        {empty ? (
          <p className="panel mt-8 p-6 text-mist">
            New vehicles coming soon.{' '}
            <a href={PHONE_HREF} className="font-semibold text-glow hover:underline">Call us</a> to ask what is available.
          </p>
        ) : (
          <div className="mt-8 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: PREVIEW_COUNT }, (_, i) => (
                  <div key={i} aria-hidden className="panel h-[400px] animate-pulse" />
                ))
              : listings.map((listing) => (
                  <Reveal key={listing.id} className="h-full">
                    <ListingCard listing={listing} />
                  </Reveal>
                ))}
          </div>
        )}
      </div>
    </section>
  )
}
