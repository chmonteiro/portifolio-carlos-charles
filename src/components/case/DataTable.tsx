import type { Table } from '../../data/cases'

/* Tabela de exemplo. Rola dentro do próprio quadro no celular, sem rolar a página. */
export function DataTable({ caption, table }: { caption: string; table: Table }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface-1">
      <figcaption className="meta border-b border-line px-4 py-3 text-sm text-fg-3">{caption}</figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full border-collapse font-mono text-xs">
          <thead>
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="border-b border-line px-4 py-3 text-left font-medium whitespace-nowrap text-fg-3">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i} className="border-b border-line/60 last:border-0">
                {r.map((cell, j) => (
                  <td key={j} className="px-4 py-3 whitespace-nowrap text-fg-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}
