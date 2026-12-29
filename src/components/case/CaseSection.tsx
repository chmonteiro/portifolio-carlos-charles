import type { ReactNode } from 'react'

/* Seção do estudo de caso: título à esquerda, conteúdo à direita no desktop. */
export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-5 border-t border-line py-12 split:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] split:gap-12">
      <h2 id={id} className="heading text-2xl">
        {title}
      </h2>
      <div className="min-w-0 text-[17px] leading-relaxed text-fg-2">{children}</div>
    </section>
  )
}

/* Lista com marcador laranja, usada em problema, regras, validação e resultados. */
export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3.5">
    {items.map((t) => (
      <li key={t} className="flex gap-3.5">
        <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
)
