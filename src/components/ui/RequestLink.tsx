'use client'

import Link from 'next/link'
import { useAppDispatch } from '@/store'
import { setRequestPrefill } from '@/store/slices/formSlice'
import type { VehicleCategory } from '@/types'

interface RequestLinkProps {
  serviceType?: 'trip' | 'contract'
  vehicleType?: VehicleCategory
  className?: string
  onClick?: () => void
  children: React.ReactNode
}

/** Goes to the request slip with the visitor's choice already ticked. */
export function RequestLink({ serviceType, vehicleType, className, onClick, children }: RequestLinkProps) {
  const dispatch = useAppDispatch()
  return (
    <Link
      href="/#call-basis-form"
      className={className}
      onClick={() => {
        if (serviceType || vehicleType) dispatch(setRequestPrefill({ serviceType, vehicleType }))
        onClick?.()
      }}
    >
      {children}
    </Link>
  )
}
