import { MARK_PATHS } from './markPaths'

/* Símbolo CH em uma cor (currentColor). */

export function Mark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className={className}>
      {MARK_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/* Lockup horizontal: símbolo laranja + nome em texto selecionável. */
export function Lockup({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="size-7 text-accent" />
      <span className="heading text-[15px] whitespace-nowrap">Carlos Charles</span>
    </span>
  )
}
