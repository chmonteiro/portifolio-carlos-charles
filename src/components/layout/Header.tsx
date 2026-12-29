import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { sections, type SectionId } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToPhase } from '../../lib/scroll'
import { Lockup } from '../brand/Mark'
import { LinkButton } from '../ui/Button'

const ids = sections.map((s) => s.id)
const nav = sections.filter((s) => s.label)

/* Cabeçalho fixo: marca, âncoras com a seção ativa destacada e linha de progresso do scroll.
   `current` fixa a seção destacada fora da página única (ex.: Projetos num estudo de caso). */
export function Header({ current }: { current?: SectionId }) {
  const observed = useActiveSection(ids) as SectionId
  const active = current ?? observed
  const { scrollYProgress } = useScroll()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false)
    // Fora da página única a seção não existe: o hash muda e o App volta para ela.
    if (!document.getElementById(id)) return
    e.preventDefault()
    scrollToPhase(id)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="container-ch flex h-16 items-center justify-between gap-6">
        <a href="#inicio" onClick={(e) => go(e, 'inicio')} aria-label="Carlos Charles, início" className="rounded-md">
          <Lockup />
        </a>

        <nav aria-label="Seções" className="hidden split:block">
          <ul className="flex items-center gap-1">
            {nav.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id} className="relative">
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => go(e, s.id)}
                    aria-current={on ? 'location' : undefined}
                    className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 pointer-coarse:py-3 ${on ? 'text-fg' : 'text-fg-2 hover:text-fg'}`}
                  >
                    {s.label}
                  </a>
                  {on && (
                    <motion.span
                      layoutId="nav-indicator"
                      aria-hidden
                      className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-accent"
                      transition={{ duration: 0.25, ease: [0.77, 0, 0.175, 1] }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden split:block">
          <LinkButton href="#contato" onClick={(e) => go(e, 'contato')} size="sm">
            Fale comigo
          </LinkButton>
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 grid size-11 place-items-center rounded-full text-fg split:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-celular"
            aria-label="Seções"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto bg-bg split:hidden"
          >
            <ul className="container-ch py-3">
              {nav.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => go(e, s.id)}
                    aria-current={active === s.id ? 'location' : undefined}
                    className={`heading flex min-h-14 items-center border-b border-line text-2xl ${active === s.id ? 'text-accent' : 'text-fg'}`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
