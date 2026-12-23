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

/** Client contracts as a register: who, what we run for them, since when, how many vehicles. */
export function ClientCarousel() {
  return (
    <section className="section-py border-y border-line bg-mist">
      <div className="container-wide">
        <SectionHeading
          title="What we run, and for whom"
          subtitle="Crew rotations, plant shifts, project sites and emergency response."
        />
        <div className="overflow-hidden rounded-xl border border-line bg-white">
          <div
            aria-hidden
            className="hidden border-b-2 border-navy px-7 py-4 text-[14px] text-slate-muted lg:grid lg:grid-cols-[88px_1fr_2fr_90px_90px] lg:gap-8"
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
                className="grid grid-cols-[72px_1fr] gap-x-5 gap-y-3 border-b border-line px-5 py-5 transition-colors last:border-0 hover:bg-mist/60 lg:grid-cols-[88px_1fr_2fr_90px_90px] lg:items-center lg:gap-8 lg:px-7"
              >
                <span className="relative block h-12">
                  <Image src={c.logo} alt="" fill sizes="110px" className="object-contain mix-blend-multiply" />
                </span>
                <div>
                  <h3 className="text-[18px]">{c.name}</h3>
                  <p className="text-[14px] text-slate-muted">{c.tagline}</p>
                </div>
                <p className="col-span-2 text-[15px] leading-relaxed lg:col-span-1">{c.scope}</p>
                <p className="col-span-2 flex gap-6 text-[15px] lg:contents">
                  <span>
                    <span className="text-slate-muted lg:sr-only">Since </span>
                    <span className="font-plate text-[18px] font-bold text-navy">{c.since}</span>
                  </span>
                  <span className="lg:text-right">
                    <span className="font-plate text-[18px] font-bold text-navy lg:text-[26px]">{c.fleet}</span>
                    <span className="text-slate-muted lg:sr-only"> vehicles</span>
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
