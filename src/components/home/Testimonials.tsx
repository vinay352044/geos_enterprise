import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

const LEAD = {
  stat: '40 vehicles in two weeks',
  quote:
    'We needed a 40-vehicle fleet across three states within two weeks. GEOS delivered — taxi-plated, GPS-tracked, full documentation. Their dispatch team works 24×7. Genuine professionals.',
  name: 'Operations Director',
  role: 'Infrastructure corporation',
}

const OTHERS = [
  {
    stat: '12 years on contract',
    quote:
      'GEOS has been our fleet partner for over a decade. Their commitment to compliance and on-time deployment across our Gujarat operations has been exceptional. Every vehicle, every contract — audit-ready.',
    name: 'Procurement Lead',
    role: 'Major PSU, oil and gas',
  },
  {
    stat: 'Running 24×7',
    quote:
      'Running emergency response operations means zero tolerance for downtime. GEOS maintains our support fleet with complete documentation and ensures vehicles are always audit-ready for government inspection.',
    name: 'Fleet Manager',
    role: 'Emergency response services',
  },
]

export function Testimonials() {
  return (
    <section className="section-py bg-white">
      <div className="container-wide grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <Reveal>
          <figure>
            <h2 className="text-accent">{LEAD.stat}</h2>
            <blockquote className="mt-6 max-w-[640px] font-heading text-[21px] font-medium leading-[1.5] tracking-[-0.01em] text-navy sm:text-[26px]">
              {LEAD.quote}
            </blockquote>
            <figcaption className="mt-7 text-[15px]">
              <span className="block font-bold text-navy">{LEAD.name}</span>
              <span className="text-slate-muted">{LEAD.role}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="lg:border-l lg:border-line lg:pl-12">
          {OTHERS.map((t, i) => (
            <figure key={t.name} className={cn(i > 0 && 'mt-9 border-t border-line pt-9')}>
              <h3>{t.stat}</h3>
              <blockquote className="mt-3 text-[16px] leading-relaxed text-slate">{t.quote}</blockquote>
              <figcaption className="mt-4 text-[14px]">
                <span className="font-bold text-navy">{t.name}</span>
                <span className="text-slate-muted">, {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
