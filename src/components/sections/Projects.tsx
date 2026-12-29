import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { caseBySlug } from '../../data/cases'
import { coverFile, covers } from '../../data/covers'
import { webProjects } from '../../data/profile'
import { caseHref } from '../../lib/route'
import { ExternalLink } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Section } from '../layout/Section'

const ease = [0.23, 1, 0.32, 1] as const

/* Vitrine: a capa domina o card. Com estudo de caso, o card inteiro leva até ele. */
export function Projects() {
  return (
    <Section
      id="projetos"
      title="Projetos que resolvem problemas reais"
      intro="Sistemas, automações, aplicativo e sites que construí. Os estudos de caso mostram o problema, a solução e como o resultado foi validado."
    >
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:gap-8 split:grid-cols-2">
        {covers.map(({ slug, alt, note }, i) => {
          const study = caseBySlug(slug)
          const web = webProjects.find((p) => p.slug === slug)
          const p = study ? { name: study.title, kind: study.kind, text: study.summary, stack: study.stack } : web
          if (!p) return null
          const featured = i < 2
          return (
            <motion.li
              key={slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease }}
              className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-1 transition-colors duration-200 hover:border-line-strong ${
                featured ? `split:col-span-2 wide:grid ${i % 2 ? 'wide:grid-cols-[1fr_1.7fr]' : 'wide:grid-cols-[1.7fr_1fr]'}` : ''
              }`}
            >
              <div className={`relative overflow-hidden bg-surface-2 ${featured && i % 2 ? 'wide:order-2' : ''}`}>
                <img
                  src={coverFile(slug)}
                  srcSet={`${coverFile(slug, '-900')} 900w, ${coverFile(slug)} 1800w`}
                  sizes={featured ? '(min-width: 1200px) 740px, (min-width: 1100px) 62vw, 100vw' : '(min-width: 1200px) 570px, (min-width: 820px) 50vw, 100vw'}
                  width={1800}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                  className="aspect-3/2 min-h-full w-full object-cover object-right transition-transform duration-500 ease-[var(--ease-out)] motion-safe:[@media(hover:hover)]:group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-out)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-x-100"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <p className="meta text-sm text-fg-3">{study?.status === 'documentacao' ? `${p.kind} · Em documentação` : p.kind}</p>
                <h3 className={`heading mt-2 ${featured ? 'text-[clamp(24px,2.6vw,34px)]' : 'text-[clamp(22px,2.2vw,26px)]'}`}>{p.name}</h3>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-fg-2">{p.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
                  {p.stack.slice(0, 5).map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
                  {study && (
                    <a
                      href={caseHref(slug)}
                      className="inline-flex min-h-11 items-center gap-2 font-semibold text-fg after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-['']"
                    >
                      Ver estudo de caso
                      <ArrowRight
                        aria-hidden
                        className="size-4 text-accent transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-1"
                      />
                      <span className="sr-only">: {p.name}</span>
                    </a>
                  )}
                  {web?.links.map((l, k) => (
                    <ExternalLink key={l.href} href={l.href} variant={k === 0 ? 'primary' : 'secondary'}>
                      {l.label}
                    </ExternalLink>
                  ))}
                  {web?.note && <span className="meta text-sm text-fg-3">{web.note}</span>}
                  {note && <span className="meta text-sm text-fg-3 sm:ml-auto">{note}</span>}
                </div>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </Section>
  )
}
