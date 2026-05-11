import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  BarChart3,
  ChevronDown,
  LayoutGrid,
  MessageSquare,
  Search,
  Settings,
  Users,
} from 'lucide-react'
import {
  costByHour,
  latencySeries,
  requestsBars,
  tokensSeries,
  usersArea,
} from '../data/dashboardMock'

const axis = { stroke: '#52525b', fontSize: 10 }
const grid = { stroke: '#27272a', strokeDasharray: '3 3' as const }
const tip = {
  contentStyle: {
    background: '#18181b',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 8,
    fontSize: 12,
  },
  labelStyle: { color: '#a1a1aa' },
}

function Kpi({
  label,
  value,
  delta,
  positive,
}: {
  label: string
  value: string
  delta: string
  positive: boolean
}) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-zinc-900/35 p-4">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-white">{value}</p>
      <p
        className={
          positive ? 'mt-1 text-xs font-medium text-teal-400' : 'mt-1 text-xs font-medium text-orange-400'
        }
      >
        {delta}
      </p>
    </div>
  )
}

export function DashboardPreview() {
  return (
    <section id="demo" className="border-t border-white/[0.06] bg-[#080809]/40 py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Demo conceitual de painel
        </h2>
        <p className="mt-3 max-w-2xl text-zinc-400">
          Dados ilustrativos para o portfólio — mesma linguagem visual de produtos de analytics e APM (cartões,
          séries temporais e legenda clara).
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f12] shadow-2xl ring-1 ring-white/[0.04]">
          <div className="flex min-h-[520px]">
            <aside className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-white/[0.06] bg-[#0c0c0e] py-4 md:flex">
              <span className="flex size-9 items-center justify-center rounded-lg bg-teal-500/15 text-teal-400">
                <BarChart3 className="size-5" />
              </span>
              {[LayoutGrid, BarChart3, Users, MessageSquare, Settings].map((Icon, i) => (
                <span
                  key={i}
                  className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-white/[0.04] hover:text-zinc-300"
                >
                  <Icon className="size-5" />
                </span>
              ))}
            </aside>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3 md:px-5">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-sm font-semibold text-white">Analytics</span>
                  <nav className="flex gap-3 text-xs font-medium text-zinc-500" aria-label="Abas">
                    {['Overview', 'Users', 'Label', 'Cache', 'Feedback'].map((t, idx) => (
                      <button
                        key={t}
                        type="button"
                        className={
                          idx === 0
                            ? 'border-b-2 border-teal-400 pb-0.5 text-teal-400'
                            : 'pb-0.5 hover:text-zinc-300'
                        }
                      >
                        {t}
                      </button>
                    ))}
                  </nav>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-300 sm:inline-flex"
                  >
                    Meu workspace <ChevronDown className="size-3.5 opacity-60" />
                  </button>
                  <span className="rounded-md bg-teal-500 px-2.5 py-1 text-xs font-semibold text-zinc-950">
                    + Invite
                  </span>
                  <span className="size-8 rounded-full bg-gradient-to-br from-teal-400 to-orange-400 opacity-90" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-4 py-3 md:px-5">
                <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-white/[0.06] bg-black/30 px-3 py-2">
                  <Search className="size-4 text-zinc-500" />
                  <span className="text-xs text-zinc-500">Filtrar métricas…</span>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300"
                >
                  Snapshot — últimos 30 min <ChevronDown className="size-3.5 opacity-60" />
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-300"
                >
                  Atualizar — 30 s <ChevronDown className="size-3.5 opacity-60" />
                </button>
              </div>

              <div className="space-y-4 p-4 md:p-5">
                <div className="grid gap-3 md:grid-cols-3">
                  <Kpi label="Total de requisições" value="67.589" delta="↑ 14%" positive />
                  <Kpi label="Latência média" value="22 ms" delta="↓ 14%" positive />
                  <Kpi label="Feedback de usuários" value="83,57%" delta="↓ 2,44%" positive={false} />
                </div>

                <div className="grid gap-3 lg:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-zinc-900/25 p-4">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-zinc-300">Custo</span>
                      <span className="text-lg font-semibold tabular-nums text-white">90.674</span>
                    </div>
                    <div className="h-52 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={costByHour} barGap={2}>
                          <CartesianGrid {...grid} />
                          <XAxis dataKey="t" tick={axis} tickLine={false} axisLine={false} />
                          <YAxis tick={axis} tickLine={false} axisLine={false} width={36} />
                          <Tooltip {...tip} />
                          <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                          <Bar dataKey="summarisation" fill="#a1a1aa" radius={[3, 3, 0, 0]} />
                          <Bar dataKey="askAi" fill="#2dd4bf" radius={[3, 3, 0, 0]} />
                          <Bar dataKey="aiSearch" fill="#fb923c" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-zinc-900/25 p-4">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-zinc-300">Latência</span>
                      <span className="text-lg font-semibold tabular-nums text-white">19 ms</span>
                    </div>
                    <div className="h-52 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={latencySeries}>
                          <CartesianGrid {...grid} />
                          <XAxis dataKey="m" tick={axis} tickLine={false} axisLine={false} unit="m" />
                          <YAxis tick={axis} tickLine={false} axisLine={false} width={28} domain={['dataMin - 2', 'dataMax + 2']} />
                          <Tooltip {...tip} />
                          <Line type="monotone" dataKey="v" stroke="#fb923c" strokeWidth={2} dot={false} name="ms" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 lg:grid-cols-3">
                  <div className="rounded-xl border border-white/[0.06] bg-zinc-900/25 p-4 lg:col-span-1">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-zinc-300">Tokens</span>
                      <span className="text-lg font-semibold tabular-nums text-white">23,67 mi</span>
                    </div>
                    <div className="h-44 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={tokensSeries}>
                          <CartesianGrid {...grid} />
                          <XAxis dataKey="m" tick={axis} tickLine={false} axisLine={false} />
                          <YAxis tick={axis} tickLine={false} axisLine={false} width={28} />
                          <Tooltip {...tip} />
                          <Legend wrapperStyle={{ fontSize: 10 }} />
                          <Line type="monotone" dataKey="total" stroke="#2dd4bf" strokeWidth={2} dot={false} name="total" />
                          <Line
                            type="monotone"
                            dataKey="request"
                            stroke="#fb923c"
                            strokeWidth={2}
                            strokeDasharray="4 4"
                            dot={false}
                            name="request"
                          />
                          <Line type="monotone" dataKey="response" stroke="#e4e4e7" strokeWidth={2} dot={false} name="response" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-zinc-900/25 p-4">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-zinc-300">Requisições</span>
                      <span className="text-lg font-semibold tabular-nums text-white">83,24 k</span>
                    </div>
                    <div className="h-44 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={requestsBars}>
                          <CartesianGrid {...grid} />
                          <XAxis dataKey="m" tick={axis} tickLine={false} axisLine={false} />
                          <YAxis tick={axis} tickLine={false} axisLine={false} width={28} />
                          <Tooltip {...tip} />
                          <Bar dataKey="q" fill="#2dd4bf" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-zinc-900/25 p-4">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-zinc-300">Usuários únicos</span>
                      <span className="text-lg font-semibold tabular-nums text-white">156</span>
                    </div>
                    <div className="h-44 w-full min-w-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={usersArea}>
                          <CartesianGrid {...grid} />
                          <XAxis dataKey="m" tick={axis} tickLine={false} axisLine={false} />
                          <YAxis tick={axis} tickLine={false} axisLine={false} width={28} />
                          <Tooltip {...tip} />
                          <Area type="monotone" dataKey="u" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.2} strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
