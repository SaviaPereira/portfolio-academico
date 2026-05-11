import { ArrowRight, BarChart3, Eye, EyeOff, Lock, User } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { portfolioLogin } from '../config'

type Props = {
  onLogin: () => void
}

function credenciaisValidas(usuario: string, senha: string): boolean {
  const u = usuario.trim().toLowerCase()
  const esperado = portfolioLogin.emailOuUsuario.toLowerCase()
  return u === esperado && senha === portfolioLogin.senha
}

export function LoginPage({ onLogin }: Props) {
  const [showPass, setShowPass] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const user = String(fd.get('user') ?? '')
    const password = String(fd.get('password') ?? '')

    if (!credenciaisValidas(user, password)) {
      setErro('E-mail ou senha incorretos.')
      return
    }

    setErro(null)
    onLogin()
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121214] p-8 shadow-2xl ring-1 ring-white/[0.04]">
        <div className="mb-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-teal-500 text-white shadow-lg shadow-teal-500/25">
            <BarChart3 className="size-7" aria-hidden />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-white">AI Insights</h1>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Enterprise Analytics
          </p>
        </div>

        <h2 className="text-center text-lg font-semibold text-white">Entrar na plataforma</h2>
        <p className="mt-1 text-center text-sm text-zinc-500">
          Bem-vindo de volta!
        </p>

        {erro ? (
          <p
            className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-center text-sm text-red-200"
            role="alert"
          >
            {erro}
          </p>
        ) : null}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-400" htmlFor="login-user">
              E-mail ou usuário
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2.5 ring-teal-500/0 transition focus-within:border-teal-500/40 focus-within:ring-1 focus-within:ring-teal-500/30">
              <User className="size-4 shrink-0 text-zinc-500" aria-hidden />
              <input
                id="login-user"
                name="user"
                autoComplete="username"
                className="min-w-0 flex-1 bg-transparent text-sm text-zinc-200 outline-none placeholder:text-zinc-600"
                placeholder="Digite seu e-mail"
                required
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-zinc-400" htmlFor="login-pass">
                Senha
              </label>
              <button type="button" className="text-xs font-medium text-zinc-600">
                Esqueci minha senha
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 py-2.5 ring-teal-500/0 transition focus-within:border-teal-500/40 focus-within:ring-1 focus-within:ring-teal-500/30">
              <Lock className="size-4 shrink-0 text-zinc-500" aria-hidden />
              <input
                id="login-pass"
                name="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                className="min-w-0 flex-1 bg-transparent text-sm text-zinc-200 outline-none placeholder:text-zinc-600"
                placeholder="••••"
                required
              />
              <button
                type="button"
                className="shrink-0 text-teal-400 hover:text-teal-300"
                aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
                onClick={() => setShowPass((v) => !v)}
              >
                {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-400">
            <input type="checkbox" name="remember" className="size-3.5 rounded border-white/20 bg-zinc-900 accent-teal-500" />
            Lembrar de mim
          </label>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-teal-400"
          >
            Entrar
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Não tem uma conta?{' '}
          <span className="font-medium text-teal-400">Entre em contato com o administrador</span>
        </p>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-zinc-600">
          <span className="inline-block size-3 rounded border border-zinc-600" aria-hidden />
          Enterprise Grade Security
        </p>
      </div>

      <p className="mt-8 max-w-sm text-center text-xs leading-relaxed text-zinc-600">
        Autenticação apenas para demonstração: credenciais definidas no código (front-end), sem servidor.
      </p>
    </div>
  )
}
