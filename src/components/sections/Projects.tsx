import { motion } from 'motion/react'
import { ArrowRight, CircleCheck, FileClock } from 'lucide-react'
import { cases } from '../../data/cases'
import { webProjects } from '../../data/profile'
import { caseHref } from '../../lib/route'
import { CaseVisual } from '../projects/CaseVisual'
import { ExternalLink } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Section } from '../layout/Section'

const ease = [0.23, 1, 0.32, 1] as const

/* Projetos: cada estudo de caso entra uma vez ao aparecer na tela; o card inteiro leva ao estudo. */
export function Projects() {
  return (
    <Section
      id="projetos"
      title="Projetos que resolvem problemas reais"
      intro="O problema, o que construí e como o resultado foi validado. Sem métricas inventadas: cada número vem do próprio projeto."
    >
      <ol className="grid gap-6 sm:gap-8">
        {cases.map((c, i) => {
          const done = c.status === 'publicado'
          return (
            <motion.li
              key={c.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease }}
              className="group relative grid grid-cols-[minmax(0,1fr)] gap-6 rounded-[var(--radius-card)] border border-line bg-surface-1 p-5 transition-colors duration-200 hover:border-line-strong sm:p-8 split:grid-cols-2 split:gap-10"
            >
              <div className={`flex flex-col ${i % 2 ? 'split:order-2' : ''}`}>
                <p className={`meta flex items-center gap-2 text-sm ${done ? 'text-accent' : 'text-fg-2'}`}>
                  {done ? <CircleCheck aria-hidden className="size-4" /> : <FileClock aria-hidden className="size-4" />}
                  {done ? 'Missão concluída' : 'Em documentação'}
                  <span className="text-fg-3">· {c.kind}</span>
                </p>
                <h3 className="heading mt-4 text-[clamp(26px,3.2vw,40px)]">{c.title}</h3>
                <p className="mt-4 max-w-[58ch] leading-relaxed text-fg-2">{c.summary}</p>

                <dl className="mt-6 grid gap-4 border-t border-line pt-6 text-[15px]">
                  <div>
                    <dt className="meta text-sm text-fg-3">Problema</dt>
                    <dd className="mt-1">{c.problem[0]}</dd>
                  </div>
                  <div>
                    <dt className="meta text-sm text-fg-3">Minha contribuição</dt>
                    <dd className="mt-1">{c.role}</dd>
                  </div>
                  <div>
                    <dt className="meta text-sm text-fg-3">Resultado</dt>
                    <dd className="mt-1 flex flex-wrap items-baseline gap-x-3">
                      <span className="display text-3xl text-accent tabular">{c.proofs[0].value}</span>
                      <span className="text-fg-2">{c.proofs[0].label}</span>
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
                  {c.stack.slice(0, 5).map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </ul>

                <a
                  href={caseHref(c.slug)}
                  className="mt-auto inline-flex items-center gap-2 self-start pt-8 font-semibold text-fg after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-['']"
                >
                  Ver estudo de caso
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-accent transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-1"
                  />
                  <span className="sr-only">: {c.title}</span>
                </a>
              </div>

              <div className={i % 2 ? 'split:order-1' : ''}>
                <CaseVisual study={c} />
              </div>
            </motion.li>
          )
        })}
      </ol>

      <div className="mt-16 sm:mt-20">
        <h3 className="heading text-2xl sm:text-3xl">Outros projetos</h3>
        <p className="mt-2 text-fg-2">Sites desenvolvidos do zero, publicados e no ar.</p>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line split:grid-cols-2">
          {webProjects.map((p) => (
            <li key={p.name} className="flex flex-col bg-surface-1 p-6 sm:p-8">
              <p className="meta text-sm text-fg-3">{p.kind}</p>
              <h4 className="heading mt-2 text-xl">{p.name}</h4>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-fg-2">{p.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                {p.links.map((l, i) => (
                  <ExternalLink key={l.href} href={l.href} variant={i === 0 ? 'primary' : 'secondary'}>
                    {l.label}
                  </ExternalLink>
                ))}
                {p.note && <span className="meta text-sm text-fg-3">{p.note}</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
