import { AnimatedText } from '@/components/ui/AnimatedText'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { RequestLink } from '@/components/ui/RequestLink'
import { PHONE_HREF } from '@/lib/constants'

const DOORS = [
  {
    href: '/#contract',
    title: 'Vehicles on contract',
    text: 'Staff transport, officer cars, government fleets and fleet maintenance.',
    action: 'See the contract fleet',
  },
  {
    href: '/#trip',
    title: 'A vehicle for a trip',
    text: 'Airport run, outstation tour or site visit. Driver included, nothing to pay to ask.',
    action: 'Fill the request slip',
  },
  {
    href: '/#buy',
    title: 'Buy a used vehicle',
    text: 'Retired from our own fleet. You buy from the owner, with no dealer.',
    action: 'See vehicles for sale',
  },
]

const FIGURES = [
  { figure: '1988', label: 'Running in Ahmedabad since' },
  { figure: '3', label: 'Generations of one family' },
  { figure: '400+', label: 'Boleros on 112 duty' },
  { figure: '24×7', label: 'Phone on, Monday to Sunday' },
]

export function HeroSection() {
  return (
    <section id="home" className="border-b border-line">
      <div className="relative isolate">
        <video
          src="/videos/yard-placeholder.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/45" />
        <p className="absolute bottom-2 right-3 rounded bg-night/85 px-2 py-0.5 text-[12px] text-haze">
          AI-generated placeholder footage. Not GEOS vehicles.
        </p>
      <div className="container-wide grid items-end gap-x-16 gap-y-12 py-[clamp(56px,8vw,112px)] lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h1>
            <AnimatedText text="Fleet contracts you can depend on," accent="since 1988" />
          </h1>
          <p className="rise mt-6 max-w-[560px] text-[clamp(17px,1.4vw,19px)] text-mist [--rise-delay:0.12s]">
            GEOS Enterprises is a family-run fleet company from Ahmedabad, now in its third generation. We look after
            400+ Boleros for the 112 emergency service across Gujarat, and supply vehicles to energy companies,
            industry and government.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3 [--rise-delay:0.18s]">
            <RequestLink serviceType="contract" className="btn btn-plate min-h-[52px] px-7">Get a contract quote</RequestLink>
            <a href={PHONE_HREF} className="btn btn-line min-h-[52px] text-mist">
              <Phone size={18} aria-hidden />
              Call us
            </a>
          </div>
        </div>

        <ul className="rise panel px-5 shadow-paper [--rise-delay:0.24s]">
          {DOORS.map((d) => (
            <li key={d.href} className="border-b border-line last:border-b-0">
              <Link href={d.href} className="group flex items-center gap-5 py-5">
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[21px] font-semibold leading-tight group-hover:text-glow">
                    {d.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] text-haze">{d.text}</span>
                </span>
                <ArrowRight
                  size={20}
                  aria-hidden
                  className="flex-shrink-0 text-plate transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      </div>

      <div className="border-t border-line bg-night-deep">
        <dl className="container-wide grid grid-cols-2 gap-x-8 gap-y-7 py-8 lg:grid-cols-4">
          {FIGURES.map((f) => (
            <div key={f.label} className="reveal flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[14px] text-haze">{f.label}</dt>
              <dd className="font-heading text-[clamp(32px,3.6vw,48px)] font-semibold leading-none tracking-[-0.02em]">
                {f.figure}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
