import { cn } from '@/lib/utils'

interface StepListProps {
  steps: { title: string; text: string }[]
  className?: string
}

/** Steps that happen in this order, side by side on wide screens. */
export function StepList({ steps, className }: StepListProps) {
  return (
    <ol className={cn('grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {steps.map((s, i) => (
        <li key={s.title} className="border-t-2 border-plate pt-4">
          <span aria-hidden className="block font-heading text-[34px] font-bold leading-none text-glow">{i + 1}</span>
          <strong className="mt-2 block font-semibold">{s.title}</strong>
          <span className="mt-1 block text-[16px] text-haze">{s.text}</span>
        </li>
      ))}
    </ol>
  )
}
