'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { MarketplaceListing } from '@/types'

export function MarketplacePreview() {
  const [listings, setListings] = useState<MarketplaceListing[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/marketplace')
      .then((r) => r.json())
      .then((d) => { if (d.success) setListings(d.data.slice(0, 3)) })
      .catch(() => setListings([]))
      .finally(() => setLoading(false))
  }, [])

  if (!loading && listings.length === 0) return null

  return (
    <section className="section-py bg-white">
      <div className="container-wide">
        <SectionHeading
          title="Buy a vehicle from our fleet"
          subtitle="Pre-owned commercial vehicles with taxi plate papers and service records, sold by the people who ran them."
          action={
            <Link href="/marketplace" className="btn btn-outline">
              See all vehicles
              <ArrowRight size={16} aria-hidden />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading
            ? [0, 1, 2].map((i) => <div key={i} aria-hidden className="h-[480px] animate-pulse rounded-xl bg-mist" />)
            : listings.map((listing, i) => (
                <Reveal key={listing.id} delay={i * 0.08} className="h-full">
                  <ListingCard listing={listing} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
