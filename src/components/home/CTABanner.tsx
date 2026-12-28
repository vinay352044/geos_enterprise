import { RequestLink } from '@/components/ui/RequestLink'
import { PHONE_HREF } from '@/lib/constants'

export function CTABanner() {
  return (
    <section className="bg-plate text-night">
      <div className="container-wide flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-[clamp(40px,5vw,64px)]">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 className="text-[clamp(42px,5.6vw,80px)] leading-[0.96]">Your team, home on time</h2>
          <p className="mt-3.5 max-w-[600px] text-[19px]">
            Tell us what you need. A fleet manager calls you back within 2 hours.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <RequestLink className="btn btn-night min-h-[54px] px-[26px]">Request a vehicle</RequestLink>
          <a href={PHONE_HREF} className="btn btn-line min-h-[54px]">Call dispatch, 24×7</a>
        </div>
      </div>
    </section>
  )
}
