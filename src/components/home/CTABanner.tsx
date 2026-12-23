import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { PHONE_HREF } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

// Open highway with painted kerbs
const PHOTO = 'https://images.unsplash.com/photo-1750715832092-120c462d4d65?w=1920&q=70&auto=format'

export function CTABanner() {
  return (
    <section className="on-navy relative overflow-hidden bg-navy-deep">
      <Image src={PHOTO} alt="" fill sizes="100vw" className="object-cover object-[50%_72%]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/75 to-navy-deep/5" />
      <div className="container-wide relative py-20 lg:py-28">
        <h2 className="max-w-[620px] text-white">One sedan for a week, or forty vehicles across three states.</h2>
        <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-white/85">
          Send the requirement and a fleet specialist will call you within 2 hours.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/#call-basis-form" className="btn btn-plate">
            Request a vehicle
            <ArrowRight size={16} aria-hidden />
          </Link>
          <a href={PHONE_HREF} className="btn btn-ghost">
            <Phone size={16} aria-hidden />
            {companyInfo.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
