import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ReadySection() {
  return (
    <section id="ready" className="section-py">
      <div className="container-wide grid items-start gap-x-14 gap-y-6 lg:grid-cols-2">
        <SectionHeading title="When it has to run, it has to be ready" />
        <Reveal>
          <p className="max-w-[620px] text-[clamp(18px,1.6vw,21px)] text-mist">
            An emergency vehicle cannot wait for a tyre, a battery or a service. GEOS looks after 400+ Boleros for the
            112 service across Gujarat. We bring the same care to every contract, whether you need one vehicle or a
            hundred.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
