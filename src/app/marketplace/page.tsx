'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/PageHeader'
import { FilterBar } from '@/components/marketplace/FilterBar'
import { ListingCard } from '@/components/marketplace/ListingCard'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { useAppDispatch, useAppSelector } from '@/store'
import { resetMarketplaceFilter, setMarketplaceFilter } from '@/store/slices/uiSlice'
import { getListingCategory } from '@/lib/fleet'
import { VEHICLE_CATEGORIES } from '@/lib/constants'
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
        title="Used commercial vehicles, papers in order"
        lead="Pre-owned fleet vehicles with documented service history, valid insurance and a GST invoice."
      >
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="min-h-[60vh] bg-mist pb-20 lg:pb-28">
        <div className="container-wide">
          <FilterBar />

          {status === 'loading' && (
            <div role="status" aria-label="Loading vehicles" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-[480px] animate-pulse rounded-xl bg-white" />
              ))}
            </div>
          )}

          {status === 'error' && (
            <p role="alert" className="py-16 text-[17px]">
              The vehicle list did not load. Refresh the page, or{' '}
              <Link href="/contact" className="font-medium text-accent underline">contact us</Link> for current stock.
            </p>
          )}

          {status === 'ready' && filtered.length === 0 && (
            <div className="max-w-[520px] py-16">
              <h2 className="text-[28px]">No vehicle matches these filters</h2>
              <p className="mt-3 text-[17px] text-slate-muted">
                Clear the filters to see everything in stock, or tell us what you need and we will look for it.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => dispatch(resetMarketplaceFilter())} className="btn btn-navy">
                  Clear filters
                </button>
                <Link href="/contact" className="btn btn-outline">Contact us</Link>
              </div>
            </div>
          )}

          {status === 'ready' && filtered.length > 0 && (
            <>
              <p className="mb-5 text-[15px] text-slate-muted">
                {filtered.length} {filtered.length === 1 ? 'vehicle' : 'vehicles'} in stock
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((listing, i) => (
                  <Reveal key={listing.id} delay={(i % 3) * 0.06} className="h-full">
                    <ListingCard listing={listing} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
