'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { useAppDispatch } from '@/store'
import { setPrefilledVehicleType, setTripDraft } from '@/store/slices/formSlice'
import { PHONE_HREF, VEHICLE_CATEGORIES } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

// Toyota Innova Crysta on an Indian highway
const HERO_PHOTO = 'https://images.unsplash.com/photo-1627927141576-0256f4c21ab1?w=1920&q=75&auto=format'

export function HeroSection() {
  const dispatch = useAppDispatch()
  const [trip, setTrip] = useState({ pickup: '', drop: '', vehicle: '', date: '' })

  const update =
    (key: keyof typeof trip) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setTrip((t) => ({ ...t, [key]: e.target.value }))

  const startRequest = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(
      setTripDraft({ pickupLocation: trip.pickup, dropLocation: trip.drop, tripStartDate: trip.date }),
    )
    if (trip.vehicle) dispatch(setPrefilledVehicleType(trip.vehicle))
    document.getElementById('call-basis-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="on-navy relative bg-navy-dark">
      <div className="relative overflow-hidden">
        <div className="relative h-[230px] overflow-hidden sm:h-[320px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[59%]">
          <motion.div
            initial={{ x: -48 }}
            animate={{ x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 -left-12 right-0"
          >
            <Image
              src={HERO_PHOTO}
              alt="Toyota Innova Crysta driving on a highway"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover object-[0%_62%] brightness-110 saturate-[1.25]"
            />
          </motion.div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy-dark to-transparent to-40% lg:hidden"
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-navy-dark)_0%,rgb(10_31_69/0.86)_8%,rgb(10_31_69/0.55)_18%,rgb(10_31_69/0.22)_30%,rgb(10_31_69/0.06)_42%,transparent_55%)] lg:block"
          />
        </div>

        <div className="container-wide relative pb-12 pt-6 lg:flex lg:min-h-[600px] lg:flex-col lg:justify-center lg:pb-36 lg:pt-16">
          <div className="max-w-[620px]">
            <NumberPlate size="lg" className="mb-7 lg:mb-9">
              100% Taxi Plated
            </NumberPlate>
            <h1 className="text-white">Contract fleet, ready for audit.</h1>
            <p className="mt-6 max-w-[500px] text-[18px] leading-relaxed text-white/80">
              500+ commercially registered sedans, SUVs, travellers and buses for PSUs, government
              departments and companies across India. Run from Ahmedabad since 1988.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-8 inline-flex items-center gap-3 font-heading text-[18px] font-bold text-white hover:text-plate"
            >
              <Phone size={18} className="text-plate" aria-hidden />
              {companyInfo.phone}
              <span className="font-body text-[14px] font-normal text-white/70">open 24×7</span>
            </a>
          </div>
        </div>
      </div>

      {/* First step of the booking form; carries over to the full request below */}
      <div className="relative bg-gradient-to-b from-navy-dark from-50% to-white to-50% lg:-mt-20 lg:bg-none">
        <div className="container-wide lg:translate-y-1/2">
          <form
            onSubmit={startRequest}
            aria-label="Start a vehicle request"
            className="grid gap-4 rounded-xl bg-white p-5 shadow-lift ring-1 ring-line sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr_0.8fr_auto] lg:items-end lg:p-6"
          >
            <div>
              <label htmlFor="hero-pickup" className="field-label">Pickup</label>
              <input id="hero-pickup" className="field" placeholder="City or site" value={trip.pickup} onChange={update('pickup')} />
            </div>
            <div>
              <label htmlFor="hero-drop" className="field-label">Drop</label>
              <input id="hero-drop" className="field" placeholder="City or site" value={trip.drop} onChange={update('drop')} />
            </div>
            <div className="hidden sm:block">
              <label htmlFor="hero-vehicle" className="field-label">Vehicle</label>
              <select id="hero-vehicle" className="field" value={trip.vehicle} onChange={update('vehicle')}>
                <option value="">Not sure yet</option>
                {VEHICLE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="hidden sm:block">
              <label htmlFor="hero-date" className="field-label">Start date</label>
              <input id="hero-date" type="date" className="field" value={trip.date} onChange={update('date')} />
            </div>
            <button type="submit" className="btn btn-navy sm:col-span-2 lg:col-span-1">
              Continue
              <ArrowRight size={16} aria-hidden />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
