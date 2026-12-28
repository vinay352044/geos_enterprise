import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import type { VehicleCategory } from '@/types'

interface PageHeaderProps {
  title: string
  eyebrow?: string
  lead?: string
  /** Vehicle parked on the road under the header */
  vehicle?: VehicleCategory
  children?: React.ReactNode
}

/** Shared opening for every page except the homepage: the same night road, seen closer. */
export function PageHeader({ title, eyebrow, lead, vehicle = 'SUV', children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(60%_220px_at_70%_100%,#1e3a75_0%,rgb(30_58_117/0)_100%)]">
      <div className="container-wide relative pb-24 pt-10 lg:pb-28 lg:pt-16">
        {eyebrow && <p className="eyebrow rise mb-3">{eyebrow}</p>}
        <h1 className="rise max-w-[880px] text-[clamp(40px,5.4vw,76px)] [--rise-delay:0.06s]">{title}</h1>
        {lead && <p className="rise mt-5 max-w-[600px] text-[clamp(17px,1.5vw,20px)] text-mist [--rise-delay:0.12s]">{lead}</p>}
        {children && <div className="rise mt-6 [--rise-delay:0.18s]">{children}</div>}
      </div>
      <div aria-hidden>
        <div className="container-wide relative">
          <div className="absolute -bottom-3.5 right-[8%] z-10 w-[118px] animate-[van-arrive_1.7s_cubic-bezier(0.16,0.84,0.34,1)_both] motion-reduce:animate-none lg:w-[150px]">
            <div className="absolute left-[97%] top-[34%] h-[56%] w-[150%] bg-gradient-to-r from-glow/45 to-transparent [clip-path:polygon(0_34%,100%_0,100%_100%,0_58%)]" />
            <VehicleProfile category={vehicle} className="relative block h-auto w-full" />
          </div>
        </div>
        <div className="road-strip" />
      </div>
    </section>
  )
}
