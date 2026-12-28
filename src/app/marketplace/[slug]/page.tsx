import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react'
import { BuyingGuide } from '@/components/marketplace/BuyingGuide'
import { ListingGallery } from '@/components/marketplace/ListingGallery'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { getListingBySlug } from '@/lib/marketplaceDb'
import { getListingCategory } from '@/lib/fleet'
import { formatCurrency, formatKm } from '@/lib/utils'
import { getWhatsAppInquiryUrl, PHONE_HREF } from '@/lib/constants'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) return { title: 'Listing Not Found' }
  return {
    title: `${listing.year} ${listing.make} ${listing.model} — Fleet Marketplace`,
    description: `Buy certified ${listing.year} ${listing.make} ${listing.model}. 100% taxi plated, ${formatKm(listing.kmDriven)}, ${listing.condition} condition. GEOS Enterprises Fleet Marketplace.`,
  }
}

export default async function ListingDetailPage({ params }: Props) {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) notFound()

  const name = `${listing.make} ${listing.model}`
  const whatsappUrl = getWhatsAppInquiryUrl(`${name} (${listing.year})`, listing.id)
  const hasPrice = !listing.callForPrice && !!listing.price

  return (
    <>
      <section className="pb-20 pt-6 lg:pb-28">
        <div className="container-wide">
          <Link href="/marketplace" className="text-link">
            <ArrowLeft size={16} aria-hidden />
            All vehicles
          </Link>

          <div className="mt-3 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <ListingGallery
              images={listing.images}
              name={`${listing.year} ${name}`}
              category={getListingCategory(listing)}
            />

            <div>
              {listing.taxiPlated && <ComplianceBadge size="medium" />}
              <h1 className="mt-5 text-[clamp(38px,4.4vw,60px)]">{name}</h1>
              <p className="mt-3 text-mist">
                {listing.year} model, {formatKm(listing.kmDriven)} driven, {listing.condition.toLowerCase()} condition
              </p>
              <p className="mt-6 font-heading text-[44px] font-bold leading-none text-glow">
                {hasPrice ? formatCurrency(listing.price!) : 'Price on call'}
              </p>
              <p className="mt-5 text-mist">{listing.description}</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-plate min-h-[54px]">
                  <MessageCircle size={18} aria-hidden />
                  Ask on WhatsApp
                </a>
                <a href={PHONE_HREF} className="btn btn-line min-h-[54px]">
                  <Phone size={17} aria-hidden />
                  Call
                </a>
              </div>

              {listing.features.length > 0 && (
                <ul className="mt-9 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {listing.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check size={17} className="flex-shrink-0 text-plate" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <h2 className="mt-14 text-[36px] lg:mt-16">Specifications</h2>
          <dl className="mt-5 border-t-2 border-plate sm:columns-2 sm:gap-12">
            {Object.entries(listing.specifications).map(([key, value]) => (
              <div key={key} className="flex break-inside-avoid justify-between gap-6 border-b border-line py-3.5">
                <dt className="text-haze">{key}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <BuyingGuide />
    </>
  )
}
