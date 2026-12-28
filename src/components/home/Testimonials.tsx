import { Marquee } from '@/components/ui/Marquee'

const QUOTES = [
  {
    lead: '40 vehicles in two weeks',
    quote:
      'We needed a 40-vehicle fleet across three states within two weeks. GEOS delivered: taxi-plated, GPS-tracked, full documentation. Their dispatch team works 24×7.',
    name: 'Operations Director',
    role: 'Infrastructure corporation',
  },
  {
    lead: 'Over a decade on contract',
    quote:
      'GEOS has been our fleet partner for over a decade. Their commitment to compliance and on-time deployment across our Gujarat operations has been exceptional.',
    name: 'Procurement Lead',
    role: 'Major PSU, oil and gas',
  },
  {
    lead: 'No room for downtime',
    quote:
      'Emergency response means zero tolerance for downtime. GEOS maintains our support fleet with complete documentation, always audit-ready for government inspection.',
    name: 'Fleet Manager',
    role: 'Emergency response services',
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="border-y border-line-dim bg-night-strip py-[clamp(40px,4.6vw,60px)]">
      <div className="container-wide">
        <h2 id="testimonials-title" className="text-[clamp(30px,3.2vw,42px)]">What clients say</h2>
      </div>
      <div className="mt-6">
        <Marquee label="Client testimonials" duration={70}>
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              className="panel mr-[18px] flex w-[min(84vw,520px)] flex-shrink-0 flex-col p-6"
            >
              <h3 className="text-glow">{q.lead}</h3>
              <blockquote className="mt-2.5 text-mist">{q.quote}</blockquote>
              <figcaption className="mt-auto pt-4 text-[15px] text-haze">
                <span className="font-semibold text-snow">{q.name}</span>, {q.role}
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
