import { Activity, Bell, ShieldCheck, Timer } from 'lucide-react'

const bullets = [
  {
    icon: Activity,
    title: 'Saúde de sistemas',
    text: 'Acompanhamento contínuo de disponibilidade, capacidade e degradação antes do impacto ao usuário.',
  },
  {
    icon: Bell,
    title: 'Alertas acionáveis',
    text: 'Redução de ruído, priorização por severidade e contexto para acelerar triagem e escalonamento.',
  },
  {
    icon: Timer,
    title: 'SLIs e SLOs',
    text: 'Indicadores alinhados ao negócio: latência, erros, throughput e janelas de erro orçadas.',
  },
  {
    icon: ShieldCheck,
    title: 'Pós-incidente',
    text: 'Linha do tempo de eventos, evidências em dashboards e aprendizados para fortalecer a operação.',
  },
]

export function About() {
  return (
    <section id="sobre" className="border-t border-white/[0.06] bg-[#080809]/60 py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Sobre</h2>
        <p className="mt-3 max-w-2xl text-pretty text-zinc-400">
          Atuo como analista de monitoramento com foco em tornar dados operacionais claros para times técnicos
          e de negócio — da coleta à visualização, passando por correlação e melhoria contínua de alertas.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {bullets.map((b) => (
            <article
              key={b.title}
              className="flex gap-4 rounded-2xl border border-white/[0.06] bg-zinc-900/30 p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 ring-1 ring-teal-500/20">
                <b.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-medium text-white">{b.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
