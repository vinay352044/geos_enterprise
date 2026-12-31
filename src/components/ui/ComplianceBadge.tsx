import { NumberPlate } from '@/components/ui/NumberPlate'

interface ComplianceBadgeProps {
  label?: string
  size?: 'small' | 'medium'
  className?: string
}

/** Taxi Plated trust badge, drawn as the plate it refers to. */
export function ComplianceBadge({ label = 'Taxi Plated', size = 'small', className }: ComplianceBadgeProps) {
  return (
    <NumberPlate size={size === 'small' ? 'sm' : 'md'} className={className}>
      {label}
    </NumberPlate>
  )
}
