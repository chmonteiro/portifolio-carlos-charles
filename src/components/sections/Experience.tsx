import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { education, missions } from '../../data/profile'
import { Section } from '../layout/Section'

type Node = { period: string; status: string; active: boolean; title: string; role: string; text: string }

const nodes: Node[] = [
  ...missions.map((m) => ({ period: m.period, status: m.status, active: m.active, title: m.org, role: m.role, text: m.text })),
  {
    period: 'Em andamento',
    status: 'Formação',
    active: true,
    title: `${education.course} · ${education.school}`,
    role: education.status,
    text: `Base em ${education.chips.join(' e ')}.`,
  },
]

/* Progressão: a linha se preenche conforme o visitante desce pela trajetória. */
export function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })

  return (
    <Section id="experiencia" title="Experiência" intro="Da operação de estoque e marketplaces aos dados da saúde pública e aos sistemas para clientes.">
      <ol ref={list} className="relative ml-[7px] grid gap-12 border-l border-line pl-8 sm:pl-12">
        <motion.span
          aria-hidden
          className="absolute top-0 -left-px h-full w-px origin-top bg-accent"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        {nodes.map((n) => (
          <li key={n.title} className="relative grid gap-3 split:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] split:gap-10">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[39px] size-3.5 rounded-full border-2 sm:-left-[55px] ${n.active ? 'border-accent bg-accent' : 'border-fg-3 bg-bg'}`}
            />
            <div>
              <p className="meta tabular text-sm text-fg-2">{n.period}</p>
              <p className={`meta mt-1 text-sm ${n.active ? 'text-accent' : 'text-fg-3'}`}>{n.status}</p>
            </div>
            <div>
              <h3 className="heading text-[clamp(22px,2.4vw,30px)]">{n.title}</h3>
              <p className="mt-1.5 font-medium text-fg">{n.role}</p>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-fg-2">{n.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
