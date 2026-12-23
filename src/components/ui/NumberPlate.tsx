import { cn } from '@/lib/utils'

interface NumberPlateProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZES = {
  sm: { plate: 'rounded-[4px] border', ind: 'gap-px pl-1.5 text-[7px]', holo: 'size-[7px]', text: 'px-2 py-[3px] text-[12px]' },
  md: { plate: 'rounded-md border-[1.5px]', ind: 'gap-0.5 pl-2 text-[9px]', holo: 'size-[10px]', text: 'px-3 py-1 text-[17px]' },
  lg: {
    plate: 'rounded-lg border-2',
    ind: 'gap-1 pl-3 text-[11px] sm:text-[13px]',
    holo: 'size-[14px] sm:size-[18px]',
    text: 'px-4 py-1.5 text-[26px] sm:px-5 sm:text-[38px]',
  },
} as const

/**
 * Indian transport-vehicle plate: black on yellow (CMVR 1989, Rule 50), drawn
 * in the High Security Registration Plate layout (mandatory on new vehicles
 * since 1 April 2019): chromium Ashoka Chakra hologram with "IND" in blue below.
 */
export function NumberPlate({ children, size = 'sm', className }: NumberPlateProps) {
  const s = SIZES[size]
  return (
    <span
      className={cn(
        'inline-flex items-stretch overflow-hidden border-black bg-plate font-plate font-bold uppercase leading-none text-black',
        s.plate,
        className,
      )}
    >
      <span aria-hidden className={cn('flex flex-col items-center justify-center leading-none text-accent', s.ind)}>
        <span className={cn('rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#b8c0cc_55%,#7d8796)] ring-1 ring-black/20', s.holo)} />
        IND
      </span>
      <span className={cn('flex items-center whitespace-nowrap leading-none tracking-[0.05em]', s.text)}>
        {children}
      </span>
    </span>
  )
}
