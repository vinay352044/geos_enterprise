import { AnimatedText } from '@/components/ui/AnimatedText'
import { RequestLink } from '@/components/ui/RequestLink'
import { PHONE_HREF } from '@/lib/constants'

export function CTABanner() {
  return (
    <section className="border-t border-line bg-night-deep">
      <div className="container-wide flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-[clamp(40px,5vw,64px)]">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="text-[clamp(34px,4.4vw,60px)]">
            <AnimatedText text="Tell us what your company needs" />
          </h2>
          <p className="mt-3.5 max-w-[600px] text-[18px] text-mist">
            Send us the site, the number of vehicles and your start date. We call you back within 2 hours, Monday to Sunday.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <RequestLink serviceType="contract" className="btn btn-plate min-h-[54px] px-[26px]">Get a contract quote</RequestLink>
          <a href={PHONE_HREF} className="btn btn-line min-h-[54px]">Call us</a>
        </div>
      </div>
    </section>
  )
}
