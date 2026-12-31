import { NextResponse } from 'next/server'
import { getPublicListings } from '@/lib/marketplaceDb'

export const dynamic = 'force-dynamic'

export async function GET() {
  const listings = getPublicListings()
  return NextResponse.json({ success: true, data: listings })
}
