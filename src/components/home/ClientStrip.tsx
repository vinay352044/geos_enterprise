'use client'

import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'
import { clients } from '@/data/clients'
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards'
import type { Client } from '@/types'

// Each row gets different clients so the same logo is never on screen twice.
const ROWS = [clients.slice(0, 5), clients.slice(5)]

function Logo({ client }: { client: Client }) {
  if (client.logoPath === null) {
    return (
      <span role="img" aria-label={client.description} className="flex flex-col items-center leading-none text-navy">
        <span className="font-heading text-3xl font-extrabold tracking-wide">{client.name}</span>
        <span className="mt-1 text-sm font-semibold">{client.description}</span>
      </span>
    )
  }
  return (
    <Image
      src={client.logoPath}
      alt={client.description ?? client.name}
      width={200}
      height={56}
      unoptimized
      className="h-11 w-auto max-w-[150px] object-contain sm:h-14 sm:max-w-[200px]"
    />
  )
}

export function ClientStrip() {
  return (
    <section aria-label="Clients" className="bg-white py-12 lg:py-16">
      <div className="container-wide">
        <h2 className="mb-8 flex items-center justify-center gap-3 text-center font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          <ShieldCheck className="size-8 shrink-0 text-success sm:size-9" aria-hidden />
          Trusted by government and industry leaders
        </h2>
        {ROWS.map((row, i) => (
          <InfiniteMovingCards
            key={i}
            items={row}
            getKey={(c) => c.id}
            direction={i === 0 ? 'left' : 'right'}
            speed="slow"
            itemClassName="flex h-20 w-[180px] items-center justify-center sm:h-24 sm:w-[248px]"
            renderItem={(c) => <Logo client={c} />}
          />
        ))}
      </div>
    </section>
  )
}
