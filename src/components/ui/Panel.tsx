import type { ComponentProps } from 'react'

/* Superfície padrão: grafite um nível acima do fundo, borda fina e raio de card. */
export const Panel = ({ className = '', ...rest }: ComponentProps<'div'>) => (
  <div className={`rounded-[var(--radius-card)] border border-line bg-surface-1 ${className}`} {...rest} />
)
