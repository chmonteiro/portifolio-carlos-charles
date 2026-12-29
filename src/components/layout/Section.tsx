import type { ReactNode } from 'react'

type Props = { id: string; title: ReactNode; intro?: ReactNode; children: ReactNode; className?: string }

/* Uma seção da página única. tabIndex -1 permite mover o foco ao navegar pelas âncoras. */
export function Section({ id, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={`py-20 outline-none sm:py-28 ${className}`}>
      <div className="container-ch">
        <header className="mb-10 grid gap-5 sm:mb-14 split:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] split:items-end">
          <h2 id={`${id}-title`} className="display text-[clamp(36px,6vw,72px)]">
            {title}
          </h2>
          {intro && <p className="max-w-[46ch] text-lg leading-relaxed text-fg-2 split:justify-self-end">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
