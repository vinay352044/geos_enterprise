import Image from 'next/image'
import { cn } from '@/lib/utils'

/** The brushed-metal GEOS mark, cropped to its plate. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative block h-[46px] w-[46px] flex-shrink-0 overflow-hidden rounded-[11px]', className)}>
      <Image src="/images/geos-logo-new.jpg" alt="" fill sizes="48px" className="scale-[1.16] object-cover" />
    </span>
  )
}
