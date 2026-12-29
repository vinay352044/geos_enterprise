import { Marquee } from '@/components/ui/Marquee'
import { SectionHeading } from '@/components/ui/SectionHeading'

type Testimonial = {
  quote: string
  name: string
  role: string
  sample?: boolean // placeholder: shown in dev for layout, never in production
}

// Sample quotes from feat/client-logo-marquee. Replace with real, consented quotes and drop `sample`.
const TESTIMONIALS: Testimonial[] = [
  {
    sample: true,
    quote: 'GEOS ma 9 varas thi gaadi chalavu chhu. Pagaar time par aave chhe ane gaadi hamesha service kareli hoy chhe.',
    name: 'Ramesh Bhai',
    role: 'Driver, GEOS fleet',
  },
  {
    sample: true,
    quote: 'On a night call the ambulance cannot fail. Ours is always fuelled, clean and on time, and the driver knows every lane in the city.',
    name: 'Sister Priya',
    role: 'Nurse, emergency response',
  },
  {
    sample: true,
    quote: 'Roj savare 6 vage pickup, ek pan divas late nathi thayu. Plant shift ma pahochvanu tension nathi.',
    name: 'Kiran Patel',
    role: 'Plant staff, daily commute',
  },
  {
    sample: true,
    quote: 'Every vehicle comes with its permit, insurance and fitness papers ready. Audit time is easy for us now.',
    name: 'Anil Mehta',
    role: 'Admin, PSU site office',
  },
]

const SHOWN = TESTIMONIALS.filter((t) => !t.sample || process.env.NODE_ENV !== 'production')

export function Testimonials() {
  if (SHOWN.length === 0) return null

  return (
    <section id="testimonials" className="section-py border-y border-line-dim bg-night-strip">
      <div className="container-wide">
        <SectionHeading title="People who ride with GEOS" subtitle="Drivers, crews, commuters and the teams who hire us." />
      </div>
      <div className="mt-9">
        <Marquee label="Testimonials" duration={60}>
          {SHOWN.map((t) => (
            <figure key={t.name} className="panel mr-4 flex w-[min(84vw,440px)] flex-shrink-0 flex-col p-6">
              {t.sample && <span className="mb-3 self-start text-[13px] font-semibold text-glow">Sample quote, not from a real person</span>}
              <blockquote className="text-mist">{t.quote}</blockquote>
              <figcaption className="mt-auto pt-5 text-[15px] text-haze">
                <span className="font-semibold text-snow">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
