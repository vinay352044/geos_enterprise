'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Pause, Phone, Play } from 'lucide-react'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { PHONE_HREF } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb'
// Wikimedia Commons photos taken in India; credits listed in the footer of this section
const SLIDES = [
  {
    src: `${W}/0/05/Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG/1920px-Ambulance_-_Force_Motors_-_Traveller_-_Kolkata_2015-02-06_5788.JPG`,
    alt: 'Government ambulance with a yellow commercial plate',
    label: 'Ambulances',
    credit: 'Biswarup Ganguly, CC BY 3.0',
  },
  {
    src: `${W}/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg/1920px-Toyota_Innova_Crysta_2.4_Z_front_right.jpg`,
    alt: 'Toyota Innova Crysta in India',
    label: 'SUVs and sedans',
    credit: 'Premnath Kudva, CC BY-SA 4.0',
  },
  {
    src: `${W}/6/61/Force_Traveller%2C_Leh-Manali_Highway.jpg/1920px-Force_Traveller%2C_Leh-Manali_Highway.jpg`,
    alt: 'Force Traveller with a yellow taxi plate',
    label: 'Travellers',
    credit: 'Yann Forget, CC BY-SA 3.0',
  },
]
const SLIDE_MS = 6000

// Figures from the 30 March 2026 site (f7e2b07)
const STATS = [
  { value: 500, suffix: '+', label: 'Fleet vehicles' },
  { value: 35, suffix: '+', label: 'Years of service' },
  { value: 100, suffix: '%', label: 'Taxi plated' },
  { value: 25, suffix: '+', label: 'Corporate clients' },
]

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const still = useReducedMotion()
  const [n, setN] = useState(still ? to : 0)
  useEffect(() => {
    if (!inView || still) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, still, to])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export function HeroSection() {
  const still = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || still) return
    const t = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, paused, still])

  const slide = SLIDES[i]

  return (
    <section id="home" className="container-wide bg-white pb-10 pt-3 sm:pt-5">
      <div className="on-navy relative overflow-hidden rounded-3xl bg-navy-dark">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: still ? 1 : 1.08 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.2, ease: 'linear' }}
            >
              <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/75 to-navy-dark/10"
        />

        <div className="relative grid gap-10 px-6 pb-28 pt-14 sm:px-12 lg:min-h-[620px] lg:items-center lg:pb-36">
          <motion.div
            initial={still ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[640px]"
          >
            <NumberPlate size="md" className="mb-6">
              100% Taxi Plated
            </NumberPlate>
            <h1 className="text-white">Fleet solutions for India&apos;s infrastructure giants.</h1>
            <p className="mt-5 max-w-[520px] text-[18px] leading-relaxed text-white/85">
              Vehicles for PSUs, government bodies and companies. Every vehicle 100% commercially plated, no exceptions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="#call-basis-form" className="btn btn-plate min-h-[52px] px-7 text-[16px]">
                Request a vehicle
                <ArrowRight size={18} aria-hidden />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 font-heading text-[17px] font-bold text-white hover:text-plate"
              >
                <Phone size={18} className="text-plate" aria-hidden />
                {companyInfo.phone}
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {SLIDES.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show ${s.label}`}
                  aria-current={n === i}
                  className={`h-1.5 rounded-full transition-all ${n === i ? 'w-10 bg-plate' : 'w-4 bg-white/40 hover:bg-white/70'}`}
                />
              ))}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="ml-2 grid size-8 place-items-center rounded-full border border-white/40 text-white hover:bg-white/10"
              >
                {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-16 grid max-w-[1240px] grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(13,43,94,0.35)] ring-1 ring-line lg:grid-cols-4">
        {STATS.map((s, n) => (
          <div
            key={s.label}
            className={`px-6 py-6 sm:px-8 ${n ? 'border-line lg:border-l' : ''} ${n % 2 ? 'border-l' : ''} ${n > 1 ? 'border-t lg:border-t-0' : ''}`}
          >
            <p className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-slate-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
