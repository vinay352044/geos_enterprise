import Link from 'next/link'
import { PageHeader } from '@/components/layout/PageHeader'

export default function NotFound() {
  return (
    <div className="min-h-[60vh]">
      <PageHeader
        eyebrow="Page not found"
        title="This road does not go anywhere"
        lead="The page has moved or never existed. These links get you back on route."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn btn-plate">Go to homepage</Link>
          <Link href="/marketplace" className="btn btn-line">See vehicles for sale</Link>
        </div>
      </PageHeader>
    </div>
  )
}
