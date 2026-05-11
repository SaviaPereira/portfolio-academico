import { Mail, MapPin } from 'lucide-react'
import { profile } from '../config'

export function Footer() {
  return (
    <footer id="contato" className="border-t border-white/[0.06] py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:flex-row md:items-start md:justify-between md:px-6">
        <div>
          <p className="text-sm font-semibold text-white">{profile.nome}</p>
          <p className="mt-1 text-sm text-zinc-500">{profile.titulo}</p>
          <p className="mt-4 max-w-md text-sm text-zinc-400">{profile.projetoAcademico}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-zinc-300 transition hover:text-teal-400"
          >
            <Mail className="size-4 shrink-0 text-teal-500/80" aria-hidden />
            {profile.email}
          </a>
          <span className="inline-flex items-center gap-2 text-zinc-500">
            <MapPin className="size-4 shrink-0" aria-hidden />
            {profile.cidade}
          </span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 underline-offset-4 hover:text-teal-400 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} {profile.nome}. Conteúdo educacional — métricas da demo são fictícias.
      </p>
    </footer>
  )
}
