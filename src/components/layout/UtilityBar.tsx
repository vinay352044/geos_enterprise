'use client'

import { usePathname } from 'next/navigation'
import { Clock, Mail, MapPin, Phone, ShieldCheck, type LucideIcon } from 'lucide-react'
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards'
import { companyInfo } from '@/data/companyInfo'
import { PHONE_HREF } from '@/lib/constants'

type Item = { icon: LucideIcon; text: string; href?: string }

const ITEMS: Item[] = [
  { icon: Phone, text: companyInfo.phone, href: PHONE_HREF },
  { icon: Mail, text: companyInfo.email, href: `mailto:${companyInfo.email}` },
  { icon: Clock, text: '24×7 dispatch' },
  { icon: ShieldCheck, text: '100% taxi plated fleet' },
  { icon: MapPin, text: 'Ahmedabad, Gujarat · since 1988' },
]

export function UtilityBar() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <div className="on-navy bg-navy-deep text-sm text-white/85">
      <InfiniteMovingCards
        items={ITEMS}
        getKey={(it) => it.text}
        speed="slow"
        itemClassName="flex h-10 items-center px-6"
        renderItem={({ icon: Icon, text, href }) => {
          const body = (
            <>
              <Icon size={14} className="text-plate" aria-hidden />
              {text}
            </>
          )
          return href ? (
            <a href={href} className="flex items-center gap-2 font-medium text-white hover:text-plate">
              {body}
            </a>
          ) : (
            <span className="flex items-center gap-2">{body}</span>
          )
        }}
      />
    </div>
  )
}
