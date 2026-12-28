import { Marquee } from '@/components/ui/Marquee'
import { CLIENT_NAMES } from '@/data/clients'

export function ClientStrip() {
  return (
    <section aria-label="Clients" className="border-y border-line-dim bg-night-strip">
      <div className="container-wide flex flex-col gap-x-11 gap-y-3 py-6 lg:flex-row lg:items-center">
        <p className="flex-shrink-0 text-[15px] font-medium leading-snug text-haze lg:w-[230px]">
          PSUs, emergency services and industry we drive for
        </p>
        <div className="min-w-0 flex-1">
          <Marquee label="Client names" duration={36}>
            <ul className="flex font-heading text-[24px] font-semibold uppercase tracking-[0.05em] text-[#e6ebf5]">
              {CLIENT_NAMES.map((name) => (
                <li key={name} className="flex items-center whitespace-nowrap">
                  {name}
                  <span aria-hidden className="mx-6 h-1 w-6 rounded-full bg-plate/70" />
                </li>
              ))}
            </ul>
          </Marquee>
        </div>
      </div>
    </section>
  )
}
