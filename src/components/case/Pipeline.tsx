/* Fluxo da solução: a ordem é informação, então os passos são numerados. */
export function Pipeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4 bg-surface-1 p-5 sm:[&:last-child:nth-child(odd)]:col-span-2">
          <span className="meta tabular grid size-8 shrink-0 place-items-center rounded-full border border-accent text-sm text-accent">{i + 1}</span>
          <div>
            <p className="font-semibold text-fg">{s.title}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-fg-2">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
