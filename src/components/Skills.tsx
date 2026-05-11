const skills = [
  { name: 'Grafana / dashboards', tag: 'Visualização' },
  { name: 'Zabbix / coleta SNMP', tag: 'Infra' },
  { name: 'Prometheus · exporters', tag: 'Métricas' },
  { name: 'Logs e correlação', tag: 'Troubleshooting' },
  { name: 'Runbooks e documentação', tag: 'Processo' },
  { name: 'ITSM / tickets', tag: 'Operação' },
]

export function Skills() {
  return (
    <section id="competencias" className="py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">Competências</h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Stack e práticas comuns em centros de monitoramento — personalize com as ferramentas que você usa no
          dia a dia.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <li
              key={s.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#121214] px-4 py-3"
            >
              <span className="font-medium text-zinc-100">{s.name}</span>
              <span className="shrink-0 rounded-md bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-500">
                {s.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
