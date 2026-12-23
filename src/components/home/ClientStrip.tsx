import Image from 'next/image'
import { clients } from '@/data/clients'

export function ClientStrip() {
  return (
    <section aria-label="Clients" className="bg-white pb-12 pt-12 lg:pb-16 lg:pt-32">
      <div className="container-wide">
        <p className="mb-7 text-[15px] text-slate-muted">
          On contract with public sector undertakings, government services and private groups
        </p>
        <ul className="grid grid-cols-3 items-center gap-x-6 gap-y-7 sm:grid-cols-5 lg:grid-cols-10">
          {clients.map((c) => (
            <li key={c.id} className="relative h-14">
              <Image
                src={c.logoPath}
                alt={c.description ?? c.name}
                fill
                sizes="140px"
                className="object-contain mix-blend-multiply"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
