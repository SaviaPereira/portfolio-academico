import { ArrowRight, LineChart } from 'lucide-react'
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { profile } from '../config'

/** Série fictícia — últimos 30 min (amostras a cada ~5 min). */
const snapshotSeries = [
  { m: '0', requisicoes: 1120, latencia: 28 },
  { m: '5', requisicoes: 1180, latencia: 27 },
  { m: '10', requisicoes: 1250, latencia: 25 },
  { m: '15', requisicoes: 1310, latencia: 24 },
  { m: '20', requisicoes: 1420, latencia: 23 },
  { m: '25', requisicoes: 1510, latencia: 21 },
  { m: '30', requisicoes: 1580, latencia: 19 },
]

const tipStyle = {
  background: '#18181b',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  fontSize: 12,
}

function SnapshotTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div
      className="rounded-lg border border-white/10 px-3 py-2 shadow-lg"
      style={tipStyle}
    >
      <p className="mb-1.5 text-[11px] font-medium text-zinc-400">Minuto {label}</p>
      <ul className="space-y-1">
        {payload.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-4 text-xs">
            <span className="text-zinc-300">{p.name}</span>
            <span className="tabular-nums font-semibold" style={{ color: p.color }}>
              {p.name === 'Latência' ? `${p.value} ms` : Number(p.value).toLocaleString('pt-BR')}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-4 pb-20 pt-16 md:px-6 md:pt-24"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-teal-300/90">
            <LineChart className="size-3.5" aria-hidden />
            {profile.projetoAcademico}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {profile.nome}
          </h1>
          <p className="mt-2 text-lg text-teal-400/90 md:text-xl">{profile.titulo}</p>
          <p className="mt-4 max-w-xl text-pretty text-zinc-400 md:text-lg">
            {profile.subtitulo}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-teal-500/20 transition hover:bg-teal-400"
            >
              Ver demo de painel
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-teal-500/30 hover:bg-white/[0.06]"
            >
              Sobre mim
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal-500/15 via-transparent to-orange-500/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121214] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between text-xs text-zinc-500">
              <span className="font-medium text-zinc-300">Snapshot</span>
              <span>Últimos 30 min · fictício</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: 'Requisições', v: '67.589', d: '↑ 14%', up: true },
                { k: 'Latência méd.', v: '22 ms', d: '↓ 14%', up: true },
                { k: 'Feedback', v: '83,57%', d: '↓ 2,44%', up: false },
              ].map((c) => (
                <div
                  key={c.k}
                  className="rounded-xl border border-white/[0.06] bg-zinc-900/40 p-3"
                >
                  <p className="text-[10px] uppercase tracking-wide text-zinc-500">{c.k}</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-white">{c.v}</p>
                  <p
                    className={
                      c.up
                        ? 'mt-1 text-[11px] font-medium text-teal-400'
                        : 'mt-1 text-[11px] font-medium text-orange-400'
                    }
                  >
                    {c.d}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 h-[148px] rounded-xl border border-white/[0.06] bg-zinc-950/50 px-1 pb-1 pt-0.5">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={snapshotSeries} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heroSnapshotReq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="m"
                    tick={{ fill: '#71717a', fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    label={{ value: 'min', position: 'insideBottom', offset: -2, fill: '#52525b', fontSize: 9 }}
                  />
                  <YAxis
                    yAxisId="req"
                    tick={{ fill: '#71717a', fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    width={36}
                    tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`.replace('.', ',')}
                  />
                  <YAxis
                    yAxisId="lat"
                    orientation="right"
                    tick={{ fill: '#fb923c', fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    width={32}
                    domain={['dataMin - 2', 'dataMax + 2']}
                    tickFormatter={(v) => `${v}`}
                  />
                  <Tooltip
                    content={<SnapshotTooltip />}
                    cursor={{ stroke: 'rgba(255,255,255,0.12)', strokeWidth: 1 }}
                  />
                  <Area
                    yAxisId="req"
                    type="monotone"
                    dataKey="requisicoes"
                    name="Requisições (vol.)"
                    stroke="#2dd4bf"
                    strokeWidth={2}
                    fill="url(#heroSnapshotReq)"
                    isAnimationActive
                    animationDuration={900}
                  />
                  <Line
                    yAxisId="lat"
                    type="monotone"
                    dataKey="latencia"
                    name="Latência"
                    stroke="#fb923c"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#fb923c', strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#fdba74', stroke: '#fff', strokeWidth: 1 }}
                    isAnimationActive
                    animationDuration={900}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-3 text-center text-[11px] text-zinc-500">
              Dados fictícios — passe o cursor sobre o gráfico para ver valores por instante.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
