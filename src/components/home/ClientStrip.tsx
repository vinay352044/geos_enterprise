import Image from 'next/image'
import { Marquee } from '@/components/ui/Marquee'
import { clients } from '@/data/clients'

export function ClientStrip() {
  return (
    <section aria-label="Clients" className="bg-paper py-8 text-ink">
      <p className="container-wide mb-5 text-center text-[15px] font-medium text-ink-muted">Who we have driven for</p>
      <Marquee label="Client logos" duration={45}>
        <ul className="flex items-center">
          {clients.map((c) => (
            <li key={c.id} className="flex h-16 w-[190px] flex-shrink-0 items-center justify-center px-5">
              {c.logoPath ? (
                <Image
                  src={c.logoPath}
                  alt={c.description ?? c.name}
                  width={200}
                  height={56}
                  unoptimized
                  className="h-12 w-auto max-w-[150px] object-contain"
                />
              ) : (
                <span className="font-heading text-[26px] font-semibold">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </Marquee>
    </section>
  )
}
