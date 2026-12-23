'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Card, CardContent } from '@mui/material'
import { Reveal } from '@/components/ui/Reveal'

type Testimonial = {
  quote: string
  name: string
  role: string
  photo?: string // only with the person's written consent
  sample?: boolean // placeholder: shown in dev for layout, never in production
}

// Add real quotes here (name + role + consent). Gujarati typed in English is fine as-is.
// MOCK reviews for layout only (sample: true): hidden in production. Replace with real, consented quotes.
const TESTIMONIALS: Testimonial[] = [
  {
    sample: true,
    quote:
      'GEOS ma 9 varas thi gaadi chalavu chhu. Pagaar time par aave chhe ane gaadi hamesha service kareli hoy chhe.',
    name: 'Ramesh Bhai',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: 'Driver, GEOS fleet',
  },
  {
    sample: true,
    quote:
      'On a night call the ambulance cannot fail. Ours is always fuelled, clean and on time, and the driver knows every lane in the city.',
    name: 'Sister Priya',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    role: 'Nurse, emergency response',
  },
  {
    sample: true,
    quote: 'Roj savare 6 vage pickup, ek pan divas late nathi thayu. Plant shift ma pahochvanu tension nathi.',
    name: 'Kiran Patel',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
    role: 'Plant staff, daily commute',
  },
  {
    sample: true,
    quote: 'Every vehicle comes with its permit, insurance and fitness papers ready. Audit time is easy for us now.',
    name: 'Anil Mehta',
    photo: 'https://randomuser.me/api/portraits/men/52.jpg',
    role: 'Admin, PSU site office',
  },
]

const SHOWN = TESTIMONIALS.filter((t) => !t.sample || process.env.NODE_ENV !== 'production')

const initials = (s: string) =>
  s
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)

export function Testimonials() {
  const still = useReducedMotion()
  if (SHOWN.length === 0) return null

  return (
    <section className="section-py bg-white" aria-labelledby="testimonials-title">
      <div className="container-wide">
        <Reveal className="max-w-2xl">
          <h2 id="testimonials-title" className="text-navy">
            People who ride with GEOS
          </h2>
          <p className="mt-3 text-lg text-slate-muted">Drivers, crews, commuters and the teams who hire us.</p>
        </Reveal>
      </div>

      {/* ponytail: same CSS marquee as Services (globals .animate-scroll); pauses on hover, static under reduced motion */}
      <motion.div
        initial={still ? false : { opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul
          className="animate-scroll flex w-max gap-6 hover:[animation-play-state:paused]"
          style={{ '--animation-duration': '50s' } as React.CSSProperties}
        >
          {[...SHOWN, ...SHOWN].map((t, i) => (
            <li
              key={i}
              data-cloned={i >= SHOWN.length || undefined}
              aria-hidden={i >= SHOWN.length || undefined}
              className="w-[320px] shrink-0 sm:w-[440px]"
            >
              <Card
                variant="outlined"
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  borderColor: 'divider',
                  boxShadow: '0 1px 2px rgba(13,43,94,0.06), 0 8px 24px -12px rgba(13,43,94,0.18)',
                  transition: 'transform .3s, box-shadow .3s',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 2px 4px rgba(13,43,94,0.06), 0 28px 48px -20px rgba(13,43,94,0.4)',
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 3, sm: 4 }, height: '100%' }}>
                  <figure className="flex h-full flex-col">
                    <figcaption className="flex items-center gap-4">
                      {t.photo ? (
                        <Image
                          src={t.photo}
                          alt=""
                          width={64}
                          height={64}
                          className="size-16 rounded-full object-cover ring-4 ring-mist"
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="grid size-16 shrink-0 place-items-center rounded-full bg-navy font-heading text-lg font-bold text-white"
                        >
                          {initials(t.name)}
                        </span>
                      )}
                      <span>
                        <span className="block text-lg font-bold text-navy">{t.name}</span>
                        <span className="block text-slate-muted">{t.role}</span>
                      </span>
                    </figcaption>
                    <blockquote className="mt-6 flex-1 border-t border-line pt-6 text-[18px] leading-relaxed text-navy">
                      {t.quote}
                    </blockquote>
                  </figure>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
