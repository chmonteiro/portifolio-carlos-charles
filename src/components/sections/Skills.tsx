import { ArrowUpRight } from 'lucide-react'
import { techGroups, type Tech } from '../../data/profile'
import { ItemIcon } from '../ui/ItemIcon'
import { Section } from '../layout/Section'

/* Especialização mostrada por evidência: um ponto por projeto que comprova a habilidade. */
function Evidence({ count }: { count: number }) {
  return (
    <p className="meta flex items-center gap-2 text-sm whitespace-nowrap text-fg-3">
      <span className="flex gap-1" aria-hidden>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} className={`size-1.5 rounded-full ${i < count ? 'bg-accent' : 'bg-line-strong'}`} />
        ))}
      </span>
      {count ? `${count} ${count === 1 ? 'projeto' : 'projetos'}` : 'Sem estudo publicado'}
    </p>
  )
}

function SkillRow({ skill }: { skill: Tech }) {
  return (
    <li className="grid gap-4 border-t border-line py-6 first:border-0 first:pt-0 split:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] split:gap-8">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-surface-2">
          <ItemIcon icon={skill.icon} />
        </span>
        <div>
          <h4 className="heading text-lg">{skill.name}</h4>
          <div className="mt-1.5">
            <Evidence count={skill.usedIn.length} />
          </div>
        </div>
      </div>
      <div>
        <p className="leading-relaxed text-fg-2">{skill.text}</p>
        {skill.usedIn.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={`Onde ${skill.name} foi usado`}>
            {skill.usedIn.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-1 font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:decoration-accent pointer-coarse:min-h-11"
                >
                  {p.name}
                  {p.external && (
                    <>
                      <ArrowUpRight aria-hidden className="size-3.5 text-fg-3" />
                      <span className="sr-only">(abre em nova aba)</span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export function Skills() {
  return (
    <Section
      id="habilidades"
      title="Habilidades"
      intro="Sem notas de 0 a 100. Cada habilidade mostra como foi usada e em quais projetos dá para conferir."
    >
      <div className="grid gap-12 sm:gap-16">
        {techGroups.map((g) => (
          <div key={g.title} className="grid gap-6 split:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] split:gap-10">
            <h3 className="heading text-2xl text-fg split:sticky split:top-28 split:self-start">{g.title}</h3>
            <ul>
              {g.items.map((s) => (
                <SkillRow key={s.id} skill={s} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
