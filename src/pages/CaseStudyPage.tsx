import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, CircleCheck, FileClock, Lock } from 'lucide-react'
import { cases, type CaseStudy } from '../data/cases'
import { caseHref } from '../lib/route'
import { Bullets, CaseSection } from '../components/case/CaseSection'
import { DataTable } from '../components/case/DataTable'
import { Pipeline } from '../components/case/Pipeline'
import { Chip } from '../components/ui/Chip'

const backLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg-2 transition-colors duration-200 hover:text-fg'

/* Página de estudo de caso: mesmo roteiro editorial para todos os projetos.
   Seções sem conteúdo comprovado não aparecem; o que falta fica listado em "Pendências". */
export function CaseStudyPage({ study }: { study?: CaseStudy }) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus()
    if (study) document.title = `${study.title} · Carlos Charles`
    return () => {
      document.title = 'Carlos Charles · Analista de Dados e Desenvolvedor Web | Portfólio'
    }
  }, [study])

  if (!study)
    return (
      <main className="container-ch py-28">
        <h1 ref={titleRef} tabIndex={-1} className="display text-5xl outline-none">
          Projeto não encontrado
        </h1>
        <p className="mt-4 text-fg-2">O endereço não corresponde a nenhum estudo de caso.</p>
        <a href="#projetos" className={`${backLink} mt-6`}>
          <ArrowLeft aria-hidden className="size-4" /> Ver todos os projetos
        </a>
      </main>
    )

  const next = cases[(cases.indexOf(study) + 1) % cases.length]
  const done = study.status === 'publicado'

  return (
    <main className="container-ch pt-8 pb-20">
      <a href="#projetos" className={backLink}>
        <ArrowLeft aria-hidden className="size-4" /> Todos os projetos
      </a>

      <header className="mt-10 sm:mt-14">
        <p className={`meta flex flex-wrap items-center gap-2 text-sm ${done ? 'text-accent' : 'text-fg-2'}`}>
          {done ? <CircleCheck aria-hidden className="size-4" /> : <FileClock aria-hidden className="size-4" />}
          {done ? 'Missão concluída' : 'Em documentação'}
          <span className="text-fg-3">· Estudo de caso · {study.kind}</span>
        </p>
        <h1 ref={titleRef} tabIndex={-1} className="display mt-5 max-w-[18ch] text-[clamp(38px,6.4vw,84px)] outline-none">
          {study.title}
        </h1>
        <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-fg-2 sm:text-xl">{study.summary}</p>

        <dl className="mt-10 grid gap-6 border-t border-line pt-8 split:grid-cols-2">
          <div>
            <dt className="meta text-sm text-fg-3">Minha contribuição</dt>
            <dd className="mt-1.5 text-fg">{study.role}</dd>
          </div>
          <div>
            <dt className="meta text-sm text-fg-3">Tecnologias</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {study.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]" aria-label="Evidências">
          {study.proofs.map((p) => (
            <li key={p.label} className="bg-surface-1 p-6">
              <p className="display tabular text-4xl text-accent">{p.value}</p>
              <p className="mt-3 text-[15px] text-fg-2">{p.label}</p>
            </li>
          ))}
        </ul>
        {!done && (
          <p className="mt-4 rounded-2xl border border-line bg-surface-1 px-5 py-4 text-[15px] text-fg-2">
            Estudo de caso em documentação: os pontos ainda não comprovados estão listados no fim da página.
          </p>
        )}
      </header>

      <div className="mt-16">
        <CaseSection id="contexto" title="Contexto">
          <p>{study.context}</p>
        </CaseSection>

        <CaseSection id="problema" title="Problema original">
          <Bullets items={study.problem} />
        </CaseSection>

        <CaseSection id="solucao" title="Como a solução funciona">
          <Pipeline steps={study.steps} />
          {study.architecture && (
            <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line text-[15px]">
              {study.architecture.map((a) => (
                <div key={a.layer} className="flex flex-col gap-1 bg-surface-1 px-5 py-4 sm:flex-row sm:gap-6">
                  <dt className="meta text-sm text-fg-3 sm:w-28 sm:shrink-0">{a.layer}</dt>
                  <dd className="text-fg">{a.tech}</dd>
                </div>
              ))}
            </dl>
          )}
        </CaseSection>

        {study.rules.length > 0 && (
          <CaseSection id="regras" title="Regras de negócio">
            <Bullets items={study.rules} />
          </CaseSection>
        )}

        {study.example && (
          <CaseSection id="exemplo" title={study.example.title}>
            <p className="meta mb-4 text-sm text-fg-3">{study.example.note}</p>
            <div className="space-y-4">
              {study.example.before && <DataTable caption="Antes" table={study.example.before} />}
              <DataTable caption={study.example.before ? 'Depois' : 'Resultado'} table={study.example.after} />
            </div>
          </CaseSection>
        )}

        {study.validation.length > 0 && (
          <CaseSection id="validacao" title="Como a saída é validada">
            <Bullets items={study.validation} />
          </CaseSection>
        )}

        <CaseSection id="resultados" title="Resultados">
          <Bullets items={study.results} />
        </CaseSection>

        <CaseSection id="confidencialidade" title="Confidencialidade e pendências">
          <p className="flex gap-3">
            <Lock aria-hidden className="mt-1.5 size-4 shrink-0 text-fg-3" />
            {study.confidentiality}
          </p>
          {study.pending && (
            <>
              <p className="meta mt-6 mb-3 text-sm text-fg-3">Ainda não comprovado ou em documentação</p>
              <Bullets items={study.pending} />
            </>
          )}
        </CaseSection>
      </div>

      <nav aria-label="Navegação entre estudos de caso" className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <a href="#projetos" className={backLink}>
          <ArrowLeft aria-hidden className="size-4" /> Todos os projetos
        </a>
        {next !== study && (
          <a
            href={caseHref(next.slug)}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-accent-ink transition-[background-color,transform] duration-200 ease-[var(--ease-out)] hover:bg-accent-hover active:scale-[0.97]"
          >
            Próximo: {next.title}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5" />
          </a>
        )}
      </nav>
    </main>
  )
}
