'use client'

import { useState } from 'react'
import Image from 'next/image'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import type { VehicleCategory } from '@/types'
import { cn } from '@/lib/utils'

interface ListingGalleryProps {
  images: string[]
  name: string
  category: VehicleCategory
}

export function ListingGallery({ images, name, category }: ListingGalleryProps) {
  const [failed, setFailed] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const available = images.filter((src) => !failed.includes(src))
  const current = available[active] ?? available[0]

  if (!current) {
    return (
      <div className="self-start overflow-hidden rounded-xl border border-line bg-mist">
        <div className="flex aspect-[16/10] items-end justify-center border-b-[3px] border-navy">
          <VehicleProfile category={category} className="block h-auto w-[78%]" />
        </div>
        <p className="bg-white px-5 py-4 text-[15px] text-slate-muted">
          Photos on request. Message us on WhatsApp and we will send current pictures of this vehicle.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-mist">
        <Image
          key={current}
          src={current}
          alt={name}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 55vw"
          unoptimized={current.startsWith('http')}
          onError={() => setFailed((f) => [...f, current])}
        />
      </div>
      {available.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {available.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${name}`}
              aria-pressed={src === current}
              className={cn(
                'relative aspect-[4/3] overflow-hidden rounded-lg border-2',
                src === current ? 'border-navy' : 'border-transparent opacity-75 hover:opacity-100',
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="160px"
                unoptimized={src.startsWith('http')}
                onError={() => setFailed((f) => [...f, src])}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
