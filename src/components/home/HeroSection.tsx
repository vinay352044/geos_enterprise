import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { NightRoad } from '@/components/home/NightRoad'

const DOORS = [
  {
    href: '/#contract',
    kind: 'Long-term',
    title: 'Vehicles on contract',
    text: 'Daily vehicles for PSUs, government bodies and industry, for months or years.',
    action: 'See the contract fleet',
  },
  {
    href: '/#trip',
    kind: 'One-off',
    title: 'A vehicle for a trip',
    text: 'A car, a Traveller or a bus with a driver, for a day or a tour.',
    action: 'Fill the request slip',
  },
  {
    href: '/#buy',
    kind: 'For sale',
    title: 'Buy a used vehicle',
    text: 'Vehicles retired from our own fleet, sold directly by GEOS.',
    action: 'See vehicles for sale',
  },
]

const MILESTONES = [
  { top: 'Since', figure: '1988', bottom: 'Ahmedabad' },
  { top: 'Fleet', figure: '500+', bottom: 'taxi plated' },
  { top: 'Dispatch', figure: '24×7', bottom: 'day and night' },
]

function Moon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMaxYMin slice"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-[420px] w-full lg:block"
    >
      <path
        d="M52 18h.01M604 14h.01M820 58h.01M856 226h.01M905 318h.01M960 24h.01M1004 168h.01M1052 262h.01M1098 52h.01M1316 30h.01M1372 252h.01M1412 118h.01M1296 338h.01M1140 366h.01M1420 380h.01M940 392h.01M1338 190h.01M1022 96h.01"
        stroke="#dfe6f3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".6"
      />
      <path d="M884 122h.01M1060 372h.01M1352 312h.01M1398 56h.01M1000 30h.01" stroke="#f3f5fa" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="1190" cy="158" r="124" fill="#f3e7b8" opacity=".04" />
      <circle cx="1190" cy="158" r="88" fill="#f3e7b8" opacity=".07" />
      <circle cx="1190" cy="158" r="58" fill="#f3e7b8" />
      <circle cx="1170" cy="140" r="12" fill="#e0d09a" />
      <circle cx="1212" cy="174" r="8" fill="#e0d09a" />
      <circle cx="1182" cy="188" r="5" fill="#e0d09a" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(60%_300px_at_50%_calc(100%_-_230px),#1e3a75_0%,rgb(30_58_117/0)_100%)]"
    >
      <Moon />
      <div className="container-wide relative z-10 pt-[clamp(24px,3.4vw,46px)]">
        <p className="rise mb-3 font-heading text-[clamp(15px,1.25vw,18px)] font-semibold uppercase tracking-[0.1em] text-glow">
          Fleet and vehicle services, Ahmedabad
        </p>
        <h1 className="rise max-w-[980px] [--rise-delay:0.06s]">
          Driving India’s public sector <span className="text-glow">since 1988</span>
        </h1>
        <p className="rise mt-5 max-w-[640px] text-[clamp(17px,1.5vw,20px)] text-mist [--rise-delay:0.14s]">
          Vehicles on long-term contract, a vehicle for a single trip, and retired fleet vehicles for sale.
          Commercially plated and run from Ahmedabad, with dispatch staffed day and night.
        </p>

        <h2 className="rise mb-5 mt-[clamp(28px,3.2vw,40px)] text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.1] [--rise-delay:0.2s]">
          What do you need?
        </h2>
        {/* Three highway signs */}
        <div className="grid gap-[22px] md:grid-cols-3">
          {DOORS.map((d, i) => (
            <div key={d.href} className="rise" style={{ '--rise-delay': `${0.26 + i * 0.08}s` } as React.CSSProperties}>
              <Link
                href={d.href}
                className="group flex h-full flex-col gap-2 rounded-2xl border-[3px] border-snow bg-signal px-[22px] py-5 text-white shadow-sign transition-[transform,filter] duration-200 hover:-translate-y-1 hover:brightness-110"
              >
                <span className="font-heading text-[16px] font-semibold uppercase leading-snug tracking-[0.14em] text-glow">
                  {d.kind}
                </span>
                <span className="font-heading text-[clamp(28px,2.6vw,36px)] font-bold leading-[1.05]">{d.title}</span>
                <span className="text-[16px] text-[#dbe4f6]">{d.text}</span>
                <span className="mt-auto flex items-center gap-2.5 pt-2.5 font-semibold">
                  <span className="grid h-[34px] w-[34px] flex-shrink-0 place-items-center overflow-hidden rounded-full bg-plate text-night">
                    <ArrowDown
                      size={20}
                      strokeWidth={2.6}
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-y-[3px]"
                    />
                  </span>
                  {d.action}
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 lg:-mt-[3.2vw]">
        <NightRoad />
      </div>

      {/* Milestone stones at the roadside */}
      <div className="relative flow-root bg-night-deep">
        <dl className="container-wide relative -mt-[46px] flex justify-center gap-[clamp(12px,7vw,110px)] pb-7">
          {MILESTONES.map((m, i) => (
            <div
              key={m.top}
              className="rise w-[clamp(92px,11vw,148px)] overflow-hidden rounded-t-full rounded-b-lg bg-snow text-center text-[#10182c]"
              style={{ '--rise-delay': `${0.7 + i * 0.1}s` } as React.CSSProperties}
            >
              <dt className="bg-plate px-1.5 pb-1.5 pt-[22px] font-heading text-[clamp(12px,1vw,14px)] font-semibold uppercase tracking-[0.12em]">
                {m.top}
              </dt>
              <dd className="px-1.5 pb-3 pt-2">
                <span className="block font-heading text-[clamp(28px,3.2vw,42px)] font-bold leading-none">{m.figure}</span>
                <span className="block text-[13px] leading-[1.3]">{m.bottom}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
