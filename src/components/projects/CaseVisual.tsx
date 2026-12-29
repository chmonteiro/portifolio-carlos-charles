import { ArrowDown } from 'lucide-react'
import type { CaseStudy, Table } from '../../data/cases'

/* Cada card mostra o mecanismo do próprio projeto, desenhado a partir dos dados do estudo de caso. */
export function CaseVisual({ study }: { study: CaseStudy }) {
  if (study.slug === 'siresp' && study.example?.before) return <BeforeAfter before={study.example.before} after={study.example.after} />
  if (study.architecture) return <Layers layers={study.architecture} />
  return <Merge count={Number(study.proofs[0].value) || 5} />
}

const frame = 'relative flex h-full min-h-[300px] flex-col justify-center rounded-2xl border border-line bg-surface-2 p-5 sm:p-7'
const caption = 'meta text-[13px] text-fg-3'

function MiniTable({ table, cols, highlight }: { table: Table; cols: number[]; highlight?: number[] }) {
  return (
    <table className="w-full border-collapse font-mono text-[11px] sm:text-xs">
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c} scope="col" className={`border-b border-line px-2 py-1.5 font-medium whitespace-nowrap ${c === cols[0] ? 'text-left' : 'text-right'} text-fg-3`}>
              {table.columns[c]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((r, i) => (
          <tr key={i}>
            {cols.map((c) => (
              <td
                key={c}
                className={`px-2 py-1.5 whitespace-nowrap ${c === cols[0] ? 'text-left' : 'text-right tabular'} ${highlight?.includes(c) ? 'text-accent' : 'text-fg-2'}`}
              >
                {r[c]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function BeforeAfter({ before, after }: { before: Table; after: Table }) {
  return (
    <figure className={frame}>
      <figcaption className="sr-only">Exemplo fictício: relatório hierárquico transformado em base analítica.</figcaption>
      <p className={caption}>Antes · relatório hierárquico</p>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Antes: relatório hierárquico">
        <MiniTable table={before} cols={[0, 1, 2]} />
      </div>
      <ArrowDown aria-hidden className="mx-auto my-3 size-5 text-accent" />
      <p className={caption}>Depois · base analítica</p>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Depois: base analítica">
        <MiniTable table={after} cols={[2, 3, 4, 6, 7]} highlight={[6, 7]} />
      </div>
      <p className={`${caption} mt-4`}>Exemplo com dados fictícios</p>
    </figure>
  )
}

function Layers({ layers }: { layers: { layer: string; tech: string }[] }) {
  return (
    <figure className={frame}>
      <figcaption className={caption}>Arquitetura</figcaption>
      <ol className="mt-4 grid gap-3">
        {layers.map((l, i) => (
          <li key={l.layer} className="relative rounded-xl border border-line bg-surface-1 px-4 py-3.5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <span aria-hidden className={`size-1.5 rounded-full ${i === 1 ? 'bg-accent' : 'bg-fg-3'}`} />
              {l.layer}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-fg-2">{l.tech}</p>
          </li>
        ))}
      </ol>
    </figure>
  )
}

function Merge({ count }: { count: number }) {
  const ys = Array.from({ length: count }, (_, i) => 20 + i * (160 / (count - 1)))
  return (
    <figure className={frame}>
      <figcaption className={caption}>
        {count} centrais de regulação → 1 base
      </figcaption>
      <svg viewBox="0 0 320 200" className="mt-4 w-full" aria-hidden>
        {ys.map((y) => (
          <g key={y}>
            <path d={`M44 ${y} C150 ${y} 150 100 232 100`} fill="none" className="stroke-line-strong" strokeWidth="1.5" />
            <rect x="12" y={y - 11} width="32" height="22" rx="6" className="fill-surface-1 stroke-line-strong" strokeWidth="1.5" />
          </g>
        ))}
        <rect x="232" y="72" width="76" height="56" rx="10" className="fill-accent" />
        <text x="270" y="105" textAnchor="middle" className="fill-accent-ink text-[13px] font-semibold">
          Base única
        </text>
      </svg>
    </figure>
  )
}
