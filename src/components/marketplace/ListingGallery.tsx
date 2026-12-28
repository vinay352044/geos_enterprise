'use client'

import { useState } from 'react'
import Image from 'next/image'
import { NightBay } from '@/components/marketplace/NightBay'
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
      <div className="panel self-start overflow-hidden">
        <div className="aspect-[16/10]">
          <NightBay category={category} />
        </div>
        <p className="px-5 py-4 text-[16px] text-haze">
          Message us on WhatsApp and we send current pictures of this vehicle.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-panel-2">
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
                src === current ? 'border-plate' : 'border-transparent opacity-75 hover:opacity-100',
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
