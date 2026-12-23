'use client'

import { RotateCcw } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/store'
import { resetMarketplaceFilter, setMarketplaceFilter } from '@/store/slices/uiSlice'
import { VEHICLE_CATEGORIES } from '@/lib/constants'

const SEAT_OPTIONS = [
  { value: 1, label: 'Any number' },
  { value: 5, label: '5 or more' },
  { value: 7, label: '7 or more' },
  { value: 12, label: '12 or more' },
  { value: 20, label: '20 or more' },
]

const OLDEST_YEAR = 2015
const YEAR_OPTIONS = Array.from(
  { length: new Date().getFullYear() - OLDEST_YEAR + 1 },
  (_, i) => new Date().getFullYear() - i,
)

export function FilterBar() {
  const dispatch = useAppDispatch()
  const filter = useAppSelector((s) => s.ui.activeMarketplaceFilter)

  return (
    <div className="relative z-10 mb-8 -translate-y-6 rounded-xl bg-white p-5 shadow-card ring-1 ring-line lg:-translate-y-8 lg:p-6">
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="filter-type" className="field-label">Vehicle type</label>
          <select
            id="filter-type"
            className="field"
            value={filter.vehicleType}
            onChange={(e) => dispatch(setMarketplaceFilter({ vehicleType: e.target.value }))}
          >
            {VEHICLE_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c === 'All' ? 'All types' : c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-year" className="field-label">Model year from</label>
          <select
            id="filter-year"
            className="field"
            value={filter.minYear}
            onChange={(e) => dispatch(setMarketplaceFilter({ minYear: Number(e.target.value) }))}
          >
            {YEAR_OPTIONS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-seats" className="field-label">Seats</label>
          <select
            id="filter-seats"
            className="field"
            value={filter.minSeats}
            onChange={(e) => dispatch(setMarketplaceFilter({ minSeats: Number(e.target.value) }))}
          >
            {SEAT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => dispatch(resetMarketplaceFilter())}
          className="btn btn-outline sm:col-span-3 lg:col-span-1"
        >
          <RotateCcw size={15} aria-hidden />
          Clear filters
        </button>
      </div>
    </div>
  )
}
