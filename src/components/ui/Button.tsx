import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ink'
type Size = 'md' | 'sm'

// Pressionar: scale 0.97 em 160ms. Hover de cor: 200ms. Movimento de hover só com mouse.
const base =
  'group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97] active:duration-150'
const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  secondary: 'border border-line-strong text-fg hover:border-fg-3 hover:bg-surface-2',
  ink: 'bg-accent-ink text-fg hover:bg-surface-3',
}
const sizes: Record<Size, string> = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-11 px-5 text-sm',
}

const cls = (variant: Variant, size: Size, extra = '') => `${base} ${variants[variant]} ${sizes[size]} ${extra}`

type Common = { variant?: Variant; size?: Size; children: ReactNode }

export function Button({ variant = 'primary', size = 'md', className, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cls(variant, size, className)} {...rest} />
}

export function LinkButton({ variant = 'primary', size = 'md', className, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cls(variant, size, className)} {...rest} />
}

/* Link externo: abre em nova aba e mostra a seta ↗, que avança no hover. */
export function ExternalLink({ variant = 'secondary', size = 'sm', children, className, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={cls(variant, size, className)} {...rest}>
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover/btn:translate-x-0.5 [@media(hover:hover)]:group-hover/btn:-translate-y-0.5"
      />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  )
}
