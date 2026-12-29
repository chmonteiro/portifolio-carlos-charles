import photo from '../../assets/carlos-charles.webp'
import { bio, education, profile } from '../../data/profile'
import { Section } from '../layout/Section'

/* **trecho** da bio vira destaque em branco e peso maior (o laranja fica para ação). */
const highlight = (text: string) =>
  text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-fg">
        {part}
      </strong>
    ) : (
      part
    ),
  )

const facts = [
  { label: 'Base', value: profile.region },
  { label: 'Formação', value: `${education.course} · ${education.school}`, note: education.status },
  { label: 'Especialidade', value: profile.specialty },
]

export function About() {
  const [lead, ...rest] = bio
  return (
    <Section id="sobre" title="Sobre">
      <div className="grid gap-10 split:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] split:gap-16">
        <figure>
          <img
            src={photo}
            alt="Carlos Charles"
            width={640}
            height={640}
            loading="lazy"
            className="aspect-square w-full rounded-[var(--radius-card)] border border-line object-cover"
          />
          <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-4 bg-surface-1 px-5 py-4">
                <dt className="meta text-sm text-fg-3">{f.label}</dt>
                <dd className="text-right text-sm">
                  {f.value}
                  {f.note && <span className="mt-0.5 block text-fg-3">{f.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </figure>

        <div>
          <p className="text-[clamp(22px,2.4vw,28px)] leading-snug font-medium text-fg">{lead}</p>
          <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-fg-2">
            {rest.map((p, i) => (
              <p key={i}>{highlight(p)}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
