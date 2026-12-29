import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { cases } from '../../data/cases'
import { hero, profile } from '../../data/profile'
import { scrollToPhase } from '../../lib/scroll'
import { MARK_PATHS } from '../brand/markPaths'
import { Button } from '../ui/Button'

const ease = [0.23, 1, 0.32, 1] as const
const published = cases.filter((c) => c.status === 'publicado').length

// Entrada única por visita: o título lidera (passos que encolhem), apoio vem em seguida.
const rise = (delay: number, y: number, duration = 0.6) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration, ease },
})

const status = [
  { label: 'Especialização', value: 'Análise de dados · Desenvolvimento web' },
  { label: 'Base', value: profile.region },
  { label: 'Missões concluídas', value: `${published} estudos de caso publicados` },
]

export function Hero() {
  const reduce = useReducedMotion()

  useEffect(() => {
    // Enter no topo da página leva aos projetos (Enter num controle mantém a ação dele).
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.key !== 'Enter' || window.scrollY > 80 || target.closest('a, button, input, textarea')) return
      e.preventDefault()
      scrollToPhase('projetos')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const lines = [...hero.title.map((t) => ({ t, accent: false })), { t: hero.titleAccent, accent: true }]

  return (
    <section id="inicio" tabIndex={-1} aria-labelledby="inicio-title" className="relative overflow-hidden outline-none">
      {/* Símbolo CH em linha, desenhado uma vez na entrada. A barra do H é o único traço laranja. */}
      <svg
        viewBox="-1 -1 34 34"
        aria-hidden
        className="pointer-events-none absolute top-20 -right-[28%] h-[44%] w-auto text-line-strong split:top-[6%] split:-right-[6%] split:h-[92%]"
      >
        {MARK_PATHS.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={0.12}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.15 + i * 0.2, duration: 1.4, ease }}
          />
        ))}
        <motion.path
          d="M22 13.5h5v5h-5z"
          fill="none"
          className="stroke-accent"
          strokeWidth={0.2}
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 0.6, ease }}
        />
      </svg>

      <div className="container-ch relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pt-20 pb-14 sm:pb-20">
        <h1 id="inicio-title" className="display text-[clamp(46px,11vw,152px)]">
          {lines.map(({ t, accent }, i) => (
            <motion.span key={t} className={`block ${accent ? 'text-accent' : ''}`} {...rise([0, 0.09, 0.16][i], 16)}>
              {t}
            </motion.span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 split:mt-14 split:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] split:items-end">
          <div>
            <motion.p className="max-w-[52ch] text-lg leading-relaxed text-fg-2 sm:text-xl" {...rise(0.24, 8, 0.5)}>
              {hero.text}
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" {...rise(0.3, 6, 0.5)}>
              <Button onClick={() => scrollToPhase('projetos')}>
                Ver projetos <ArrowDown aria-hidden className="size-4" />
              </Button>
              <Button variant="secondary" onClick={() => scrollToPhase('contato')}>
                Fale comigo
              </Button>
            </motion.div>
          </div>

          <motion.dl
            className="rounded-[var(--radius-card)] border border-line bg-surface-1/80 p-5 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36, duration: 0.5, ease }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <dt className="meta text-sm text-fg-3">Status</dt>
              <dd className="flex items-center gap-2 text-sm font-semibold">
                <span aria-hidden className="size-2 rounded-full bg-accent" />
                Disponível para vagas e projetos
              </dd>
            </div>
            {status.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0 last:pb-0">
                <dt className="meta text-sm text-fg-3">{s.label}</dt>
                <dd className="text-right text-sm text-fg">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
