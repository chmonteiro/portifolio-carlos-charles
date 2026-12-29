import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { links, profile } from '../../data/profile'
import { copyText } from '../../lib/clipboard'
import { Button } from '../ui/Button'

type CopyState = 'idle' | 'copied' | 'manual'

const channels = [
  { label: 'LinkedIn', handle: 'linkedin.com/in/carlos-charles', href: links.linkedin },
  { label: 'GitHub', handle: 'github.com/chmonteiro', href: links.github },
]

/* Fechamento: o único campo laranja da página. Texto e controles em tinta escura (contraste 6,3:1). */
export function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle')
  const emailRef = useRef<HTMLSpanElement>(null)

  const onCopy = async () => {
    const ok = await copyText(profile.email, emailRef.current)
    setCopy(ok ? 'copied' : 'manual')
    if (ok) setTimeout(() => setCopy('idle'), 2500)
  }

  return (
    <section
      id="contato"
      tabIndex={-1}
      aria-labelledby="contato-title"
      className="bg-accent py-20 text-accent-ink outline-none selection:bg-accent-ink selection:text-accent sm:py-28 [&_:focus-visible]:outline-accent-ink"
    >
      <div className="container-ch">
        <h2 id="contato-title" className="display max-w-[14ch] text-[clamp(44px,8.5vw,128px)]">
          Vamos transformar seus dados em decisão?
        </h2>

        <div className="mt-12 grid gap-12 border-t border-accent-ink/20 pt-10 split:mt-16 split:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] split:gap-16">
          <div>
            <p className="max-w-[48ch] text-lg leading-relaxed font-medium sm:text-xl">
              Disponível para vagas em Dados, BI e Desenvolvimento e para projetos de dashboards, automações e sites.
            </p>
            <p className="meta mt-8 text-sm">E-mail</p>
            <span ref={emailRef} className="heading mt-1 block text-[clamp(22px,3.2vw,40px)] break-all select-all">
              {profile.email}
            </span>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="ink" onClick={onCopy}>
                {copy === 'copied' ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                {copy === 'copied' ? 'Copiado!' : 'Copiar e-mail'}
              </Button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-accent-ink/40 px-6 text-[15px] font-semibold transition-[background-color,transform] duration-200 ease-[var(--ease-out)] hover:bg-accent-ink/10 active:scale-[0.97]"
              >
                <Mail aria-hidden className="size-4" /> Escrever e-mail
              </a>
            </div>
            <p role="status" className="mt-4 text-sm font-medium empty:hidden">
              {copy === 'manual' && 'O navegador bloqueou a cópia. O e-mail está selecionado: use Ctrl+C (⌘+C no Mac).'}
            </p>
          </div>

          <ul className="grid content-start">
            {channels.map((c) => (
              <li key={c.label} className="border-b border-accent-ink/20 first:border-t">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-20 items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span className="heading block text-2xl">{c.label}</span>
                    <span className="meta text-sm">{c.handle}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-6 transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-1 [@media(hover:hover)]:group-hover:-translate-y-1"
                  />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
