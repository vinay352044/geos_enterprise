'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/PageHeader'
import { BuyingGuide } from '@/components/marketplace/BuyingGuide'
import { FilterBar } from '@/components/marketplace/FilterBar'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { useAppDispatch, useAppSelector } from '@/store'
import { resetMarketplaceFilter, setMarketplaceFilter } from '@/store/slices/uiSlice'
import { getListingCategory } from '@/lib/fleet'
import { PHONE_HREF, VEHICLE_CATEGORIES } from '@/lib/constants'
import type { MarketplaceListing } from '@/types'

/** Applies ?category= from the footer links */
function CategoryFromUrl() {
  const dispatch = useAppDispatch()
  const category = useSearchParams().get('category')

  useEffect(() => {
    if (category && (VEHICLE_CATEGORIES as readonly string[]).includes(category)) {
      dispatch(setMarketplaceFilter({ vehicleType: category }))
    }
  }, [category, dispatch])

  return null
}

export default function MarketplacePage() {
  const dispatch = useAppDispatch()
  const [listings, setListings] = useState<MarketplaceListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const filter = useAppSelector((s) => s.ui.activeMarketplaceFilter)

  useEffect(() => {
    fetch('/api/marketplace')
      .then((r) => r.json())
      .then((d) => {
        if (!d.success) throw new Error('Listings request failed')
        setListings(d.data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const filtered = useMemo(
    () =>
      listings.filter(
        (l) =>
          (filter.vehicleType === 'All' || getListingCategory(l) === filter.vehicleType) &&
          l.year >= filter.minYear &&
          l.seatingCapacity >= filter.minSeats,
      ),
    [filter, listings],
  )

  return (
    <>
      <Suspense>
        <CategoryFromUrl />
      </Suspense>

      <PageHeader
        title="Used vehicles from our fleet"
        lead="Retired from our own fleet, so we can show you the service records."
      >
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="pb-20 pt-8 lg:pb-28 lg:pt-12">
        <div className="container-wide">
          {listings.length > 0 && <FilterBar />}

          {status === 'loading' && (
            <div role="status" aria-label="Loading vehicles" className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="panel h-[420px] animate-pulse" />
              ))}
            </div>
          )}

          {status === 'error' && (
            <p role="alert" className="py-16 text-[17px]">
              The vehicle list did not load. Refresh the page, or{' '}
              <Link href="/contact" className="font-semibold text-glow underline">contact us</Link> for current stock.
            </p>
          )}

          {status === 'ready' && listings.length === 0 && (
            <p className="panel p-6 text-[18px] text-mist">
              New vehicles coming soon.{' '}
              <a href={PHONE_HREF} className="font-semibold text-glow hover:underline">Call us</a> to ask what is available.
            </p>
          )}

          {status === 'ready' && listings.length > 0 && filtered.length === 0 && (
            <div className="max-w-[520px] py-16">
              <h2 className="text-[36px]">No vehicle matches these filters</h2>
              <p className="mt-3 text-[17px] text-haze">
                Clear the filters to see everything in stock, or tell us what you need and we will look for it.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => dispatch(resetMarketplaceFilter())} className="btn btn-plate">
                  Clear filters
                </button>
                <Link href="/contact" className="btn btn-line">Contact us</Link>
              </div>
            </div>
          )}

          {status === 'ready' && filtered.length > 0 && (
            <>
              <p className="mb-5 text-[15px] text-haze">
                {filtered.length} {filtered.length === 1 ? 'vehicle' : 'vehicles'} in stock
              </p>
              <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((listing) => (
                  <Reveal key={listing.id} className="h-full">
                    <ListingCard listing={listing} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <BuyingGuide />
    </>
  )
}
