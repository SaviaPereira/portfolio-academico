import { BarChart3, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#competencias', label: 'Competências' },
  { href: '#demo', label: 'Demo' },
  { href: '#contato', label: 'Contato' },
]

type Props = {
  onLogout?: () => void
}

export function Header({ onLogout }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0c]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#inicio" className="flex items-center gap-2 text-white">
          <span className="flex size-9 items-center justify-center rounded-lg bg-teal-500/20 text-teal-400 ring-1 ring-teal-500/30">
            <BarChart3 className="size-5" aria-hidden />
          </span>
          <span className="text-left text-sm leading-tight">
            <span className="block font-semibold tracking-tight">Observabilidade</span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">
              Portfólio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
            >
              {l.label}
            </a>
          ))}
          {onLogout ? (
            <button
              type="button"
              onClick={onLogout}
              className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-200"
            >
              <LogOut className="size-3.5" aria-hidden />
              Sair
            </button>
          ) : null}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {onLogout ? (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1.5 text-xs text-zinc-300"
              aria-label="Sair"
            >
              <LogOut className="size-3.5" aria-hidden />
            </button>
          ) : null}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-300"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/[0.06] bg-[#0a0a0c] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-zinc-300"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            {onLogout ? (
              <button
                type="button"
                className="mt-1 rounded-md px-3 py-2 text-left text-sm text-red-300"
                onClick={() => {
                  setOpen(false)
                  onLogout()
                }}
              >
                Sair
              </button>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
