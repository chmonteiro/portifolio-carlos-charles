import { ArrowUp } from 'lucide-react'
import { links } from '../../data/profile'
import { scrollToPhase } from '../../lib/scroll'
import { Lockup } from '../brand/Mark'

/* Rodapé: marca, links e volta ao início. */
export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-ch flex flex-col gap-8 split:flex-row split:items-center split:justify-between">
        <div>
          <Lockup />
          <p className="meta mt-3 text-sm text-fg-3">© {new Date().getFullYear()} Carlos Charles · React, TypeScript e Tailwind CSS</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-fg-2 transition-colors hover:text-fg">
            LinkedIn<span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-fg-2 transition-colors hover:text-fg">
            GitHub<span className="sr-only"> (abre em nova aba)</span>
          </a>
          <button
            type="button"
            onClick={() => scrollToPhase('inicio')}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-fg transition-colors hover:text-accent"
          >
            <ArrowUp aria-hidden className="size-4" /> Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  )
}
