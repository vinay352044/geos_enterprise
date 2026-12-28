import Image from 'next/image'
import { SectionHeading } from '@/components/ui/SectionHeading'

const CLIENTS = [
  {
    name: 'ONGC',
    logo: '/images/clients/ongc.jpg',
    tagline: 'Oil & Natural Gas',
    scope: 'Crew & field-site transport across Gujarat exploration assets, including offshore support rotations.',
    since: 2002,
    fleet: '60+',
  },
  {
    name: 'BPCL',
    logo: '/images/clients/bpcl.jpg',
    tagline: 'Bharat Petroleum',
    scope: 'Executive movement, depot operations and refinery staff transport across Gujarat distribution network.',
    since: 2008,
    fleet: '35+',
  },
  {
    name: 'NHSRCL',
    logo: '/images/clients/nhsrcl.jpg',
    tagline: 'High Speed Rail Corp.',
    scope: 'Project-site mobility on the Mumbai–Ahmedabad MAHSR corridor for engineers & senior officials.',
    since: 2019,
    fleet: '25+',
  },
  {
    name: 'IFFCO',
    logo: '/images/clients/iffco.jpg',
    tagline: 'Fertiliser Co-operative',
    scope: 'Plant operations & staff transport for the Kalol manufacturing unit, shift and executive movement.',
    since: 2005,
    fleet: '30+',
  },
  {
    name: 'Adani Group',
    logo: '/images/clients/adani.jpg',
    tagline: 'Infrastructure & Energy',
    scope: 'Port logistics, project-site transport and executive fleet at Mundra SEZ and regional HQ.',
    since: 2012,
    fleet: '45+',
  },
  {
    name: 'Vedanta',
    logo: '/images/clients/vedanta.jpg',
    tagline: 'Natural Resources',
    scope: 'Mining operations crew transport and management movement for Gujarat and Rajasthan sites.',
    since: 2014,
    fleet: '20+',
  },
  {
    name: 'GVK EMRI',
    logo: '/images/clients/gvk-emri.jpg',
    tagline: 'Emergency 112 Services',
    scope: 'Emergency response support fleet running 24×7 across Gujarat for the national 112 helpline.',
    since: 2010,
    fleet: '50+',
  },
  {
    name: 'EIL',
    logo: '/images/clients/eil.jpg',
    tagline: 'Engineers India Ltd.',
    scope: 'Engineering site-visit & survey mobility for project consultancy assignments across Western India.',
    since: 2011,
    fleet: '15+',
  },
]

const COLUMNS = 'lg:grid-cols-[92px_1fr_2fr_70px_80px] lg:gap-8'

/** Client contracts as a register on paper: who, what we run for them, since when, how many vehicles. */
export function ClientRegister() {
  return (
    <section className="section-py bg-night-2">
      <div className="container-wide">
        <SectionHeading
          title="What we run, and for whom"
          subtitle="Crew rotations, plant shifts, project sites and emergency response."
        />
        <div className="mt-8 rounded-md bg-paper px-[clamp(18px,3vw,40px)] py-4 text-ink shadow-paper">
          <div
            aria-hidden
            className={`hidden border-b-2 border-ink py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-muted lg:grid ${COLUMNS}`}
          >
            <span />
            <span>Client</span>
            <span>What we run</span>
            <span>Since</span>
            <span className="text-right">Vehicles</span>
          </div>
          <ul>
            {CLIENTS.map((c) => (
              <li
                key={c.name}
                className={`grid grid-cols-[76px_1fr] gap-x-5 gap-y-2.5 border-b border-rule py-4 last:border-0 lg:items-center ${COLUMNS}`}
              >
                <span className="relative block h-12">
                  <Image src={c.logo} alt="" fill sizes="110px" className="object-contain mix-blend-multiply" />
                </span>
                <div className="self-center">
                  <h3 className="text-[22px]">{c.name}</h3>
                  <p className="text-[14px] text-ink-muted">{c.tagline}</p>
                </div>
                <p className="col-span-2 text-[16px] leading-normal lg:col-span-1">{c.scope}</p>
                <p className="col-span-2 flex gap-6 font-mono text-[17px] font-bold lg:contents">
                  <span>
                    <span className="font-body text-[15px] font-normal text-ink-muted lg:sr-only">Since </span>
                    {c.since}
                  </span>
                  <span className="lg:text-right">
                    {c.fleet}
                    <span className="font-body text-[15px] font-normal text-ink-muted lg:sr-only"> vehicles</span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
