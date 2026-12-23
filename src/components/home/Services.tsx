'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

const WM = 'https://upload.wikimedia.org/wikipedia/commons/thumb'

// Wikimedia Commons photos, credited on /photo-credits; swap for GEOS fleet photos when available
const SERVICES = [
  {
    title: 'Employee transportation',
    text: 'Daily pickup and drop for plants, offices and campuses.',
    img: `${WM}/9/9d/Force_Motors_-_Traveller_26_-_Agra_2014-05-14_4222.JPG/1280px-Force_Motors_-_Traveller_26_-_Agra_2014-05-14_4222.JPG`,
    href: '#call-basis-form',
  },
  {
    title: 'Government & emergency fleet',
    text: 'Ambulances and pink vans run for government services.',
    img: `${WM}/0/05/Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG/1280px-Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG`,
    href: '#call-basis-form',
  },
  {
    title: 'Travellers for teams',
    text: '12 to 26 seat Force Travellers for site visits and events.',
    img: `${WM}/6/61/Force_Traveller%2C_Leh-Manali_Highway.jpg/1280px-Force_Traveller%2C_Leh-Manali_Highway.jpg`,
    href: '#call-basis-form',
  },
  {
    title: 'Cars with assured drivers',
    text: 'Sedans and SUVs with a dedicated driver, on long-term contract.',
    img: `${WM}/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg/1280px-Toyota_Innova_Crysta_2.4_Z_front_right.jpg`,
    href: '#call-basis-form',
  },
  {
    title: 'Used vehicle sales',
    text: 'Buy well-kept vehicles straight from our fleet.',
    img: `${WM}/d/de/2018_Toyota_Fortuner_2.4_TRD_Sportivo%2C_Ciater%2C_Subang.jpg/1280px-2018_Toyota_Fortuner_2.4_TRD_Sportivo%2C_Ciater%2C_Subang.jpg`,
    href: '/marketplace',
  },
]

function Card({ s }: { s: (typeof SERVICES)[number] }) {
  return (
    <Link
      href={s.href}
      className="group block w-[300px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(13,43,94,0.06)] ring-1 ring-line transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-18px_rgba(13,43,94,0.4)] sm:w-[360px]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={s.img}
          alt=""
          fill
          sizes="360px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <h3 className="text-[19px] text-navy">{s.title}</h3>
        <p className="mt-1.5 text-slate-muted">{s.text}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
          {s.href === '/marketplace' ? 'See vehicles' : 'Request this'}
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  )
}

export function Services() {
  return (
    <section className="bg-white py-16 lg:py-20" aria-label="What we do">
      <div className="container-wide">
        <Reveal>
          <h2 className="text-navy">What we do</h2>
        </Reveal>
      </div>

      {/* ponytail: CSS marquee (globals .animate-scroll), pauses on hover; reduced motion shows a static wrapped grid */}
      <div className="mt-10 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul
          className="animate-scroll flex w-max gap-6 hover:[animation-play-state:paused]"
          style={{ '--animation-duration': '45s' } as React.CSSProperties}
        >
          {[...SERVICES, ...SERVICES].map((s, n) => (
            <li key={n} data-cloned={n >= SERVICES.length || undefined} aria-hidden={n >= SERVICES.length || undefined}>
              <Card s={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
