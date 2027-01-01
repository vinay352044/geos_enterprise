import { notFound } from 'next/navigation'
import { getListingById } from '@/lib/marketplaceDb'
import { ListingForm } from '../../_components/ListingForm'

interface Props { params: Promise<{ id: string }> }

export default async function EditListingPage({ params }: Props) {
  const { id } = await params
  const listing = getListingById(id)
  if (!listing) notFound()

  return <ListingForm listing={listing} />
}
