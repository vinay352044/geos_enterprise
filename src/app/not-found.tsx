import Link from 'next/link'
import { VehicleProfile } from '@/components/fleet/VehicleProfile'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-mist py-20">
      <div className="container-wide w-full">
        <div className="mb-10 w-full max-w-[560px] border-b-[3px] border-navy">
          <VehicleProfile category="SUV" variant="outline" className="block h-auto w-[240px]" />
        </div>
        <h1>This road does not go anywhere</h1>
        <p className="mt-4 max-w-[460px] text-[18px] text-slate-muted">
          The page has moved or never existed. The links below will get you back on route.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-navy">Go to homepage</Link>
          <Link href="/marketplace" className="btn btn-outline">See vehicles for sale</Link>
        </div>
      </div>
    </section>
  )
}
