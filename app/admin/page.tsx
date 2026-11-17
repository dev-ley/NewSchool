
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Languages,
  ClipboardList,
  CalendarDays,
  Wallet,
  MessageSquare,
  Settings,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Clock,
  CalendarCheck,
  BookOpen,
  UserPlus,
  CreditCard,
  Menu,
  X,
  TrendingUp,
  CircleDollarSign,
} from "lucide-react";

const navigation = [
  {
    title: "PRINCIPAL",
    items: [
      { label: "Visão geral", icon: LayoutDashboard },
      { label: "Alunos", icon: Users },
      { label: "Professores", icon: GraduationCap },
      { label: "Cursos e idiomas", icon: Languages },
    ],
  },
  {
    title: "GESTÃO",
    items: [
      { label: "Matrículas", icon: ClipboardList },
      { label: "Agenda", icon: CalendarDays },
      { label: "Financeiro", icon: Wallet },
      { label: "Aulas experimentais", icon: MessageSquare },
    ],
  },
  {
    title: "SISTEMA",
    items: [{ label: "Configurações", icon: Settings }],
  },
];

const metrics = [
  {
    title: "Alunos ativos",
    value: "10",
    change: "+2 este mês",
    positive: true,
    icon: Users,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    title: "Professores",
    value: "02",
    change: "Equipe atual",
    positive: true,
    icon: GraduationCap,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Receita mensal",
    value: "R$ 2.700",
    change: "+12,5% vs. mês anterior",
    positive: true,
    icon: CircleDollarSign,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "Aulas este mês",
    value: "86",
    change: "12 aulas restantes",
    positive: true,
    icon: CalendarCheck,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

const classes = [
  {
    name: "Maria Oliveira",
    course: "Inglês • Intermediário",
    teacher: "Ana Souza",
    time: "09:00",
    duration: "50 min",
    color: "bg-violet-100 text-violet-700",
    initials: "MO",
  },
  {
    name: "Pedro Santos",
    course: "Francês • Iniciante",
    teacher: "Ana Souza",
    time: "11:00",
    duration: "50 min",
    color: "bg-blue-100 text-blue-700",
    initials: "PS",
  },
  {
    name: "Julia Costa",
    course: "Inglês • Avançado",
    teacher: "Ana Souza",
    time: "14:00",
    duration: "50 min",
    color: "bg-emerald-100 text-emerald-700",
    initials: "JC",
  },
];

const activities = [
  {
    title: "Nova matrícula realizada",
    description: "Maria Oliveira • Inglês",
    time: "Há 20 minutos",
    icon: UserPlus,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Pagamento recebido",
    description: "Pedro Santos • R$ 270,00",
    time: "Há 2 horas",
    icon: CreditCard,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Aula experimental agendada",
    description: "Carlos Mendes • Inglês",
    time: "Há 4 horas",
    icon: CalendarCheck,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Novo material disponibilizado",
    description: "Inglês • Módulo 02",
    time: "Ontem",
    icon: BookOpen,
    color: "bg-orange-50 text-orange-600",
  },
];

const revenue = [
  { month: "Jun", value: 35 },
  { month: "Jul", value: 48 },
  { month: "Ago", value: 42 },
  { month: "Set", value: 63 },
  { month: "Out", value: 55 },
  { month: "Nov", value: 82 },
];

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("Visão geral");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-[#17213f]">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          aria-label="Fechar menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#111827]/50 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#17213f] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[78px] items-center justify-between border-b border-white/10 px-6">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5948e8]">
              <Languages size={22} />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">
                Language<span className="text-[#a9a0ff]">School</span>
              </p>
              <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-white/40">
                Administration
              </p>
            </div>
          </a>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-white/60 lg:hidden"
            aria-label="Fechar menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-7">
          {navigation.map((group) => (
            <div key={group.title} className="mb-8">
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.18em] text-white/35">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.label;

                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setActivePage(item.label);
                        setSidebarOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium transition-all ${
                        active
                          ? "bg-[#5948e8] text-white shadow-lg shadow-[#5948e8]/20"
                          : "text-white/60 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5948e8] text-sm font-bold">
              WR
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Administrador</p>
              <p className="mt-0.5 text-[11px] text-white/40">
                Gestão da escola
              </p>
            </div>
            <MoreHorizontal size={19} className="text-white/50" />
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[#e7e9f1] bg-white/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e7e9f1] lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                {activePage}
              </h1>
              <p className="hidden text-xs text-[#929bb0] sm:block">
                Acompanhe e gerencie sua escola de idiomas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-xl border border-[#e7e9f1] px-3 py-2.5 md:flex">
              <Search size={16} className="text-[#929bb0]" />
              <input
                type="search"
                placeholder="Buscar..."
                className="w-32 bg-transparent text-xs outline-none placeholder:text-[#929bb0]"
              />
              <span className="rounded border border-[#e7e9f1] px-1.5 py-0.5 text-[9px] text-[#929bb0]">
                /
              </span>
            </div>

            <button
              aria-label="Notificações"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#e7e9f1] text-[#68718a] hover:bg-[#f7f8fc]"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
            </button>

            <div className="hidden h-8 w-px bg-[#e7e9f1] sm:block" />

            <button className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#efedff] text-xs font-bold text-[#5948e8]">
                WR
              </div>
              <ChevronDown size={15} className="hidden text-[#929bb0] sm:block" />
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="mx-auto max-w-[1500px] p-5 sm:p-8">
          {/* WELCOME */}
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#5948e8]">
                Segunda-feira, 16 de novembro
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Bem-vindo de volta! 👋
              </h2>
              <p className="mt-2 text-sm text-[#68718a]">
                Aqui está o resumo da sua escola hoje.
              </p>
            </div>

            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5948e8] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5948e8]/15 transition-all hover:-translate-y-0.5 hover:bg-[#4938d0]">
              <UserPlus size={17} />
              Novo aluno
            </button>
          </section>

          {/* METRICS */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  key={metric.title}
                  className="rounded-2xl border border-[#e7e9f1] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-medium text-[#68718a]">
                      {metric.title}
                    </p>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${metric.iconBg} ${metric.iconColor}`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight">
                    {metric.value}
                  </h3>

                  <p className="mt-2 flex items-center gap-1 text-[11px] text-emerald-600">
                    <ArrowUpRight size={14} />
                    {metric.change}
                  </p>
                </article>
              );
            })}
          </section>

          {/* CHART AND CLASSES */}
          <section className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            {/* REVENUE CHART */}
            <article className="rounded-2xl border border-[#e7e9f1] bg-white p-5 sm:p-7">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold">Receita da escola</h3>
                  <p className="mt-1 text-xs text-[#929bb0]">
                    Evolução mensal de faturamento
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-lg border border-[#e7e9f1] px-3 py-2 text-xs font-medium text-[#68718a]">
                  Últimos 6 meses
                  <ChevronDown size={14} />
                </button>
              </div>

              <div className="mt-8">
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold">R$ 2.700</span>
                  <span className="mb-1 flex items-center text-xs font-medium text-emerald-600">
                    <TrendingUp size={14} />
                    12,5%
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#929bb0]">
                  Faturamento de novembro (dado demonstrativo)
                </p>
              </div>

              <div className="mt-8 flex h-[190px] items-end justify-between gap-3 border-b border-[#e7e9f1] pb-2">
                {revenue.map((item, index) => (
                  <div
                    key={item.month}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                  >
                    <div
                      className={`w-full max-w-[45px] rounded-t-lg transition-all ${
                        index === revenue.length - 1
                          ? "bg-[#5948e8]"
                          : "bg-[#e9e7ff]"
                      }`}
                      style={{ height: `${item.value}%` }}
                    />
                    <span className="text-[11px] text-[#929bb0]">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* UPCOMING CLASSES */}
            <article className="rounded-2xl border border-[#e7e9f1] bg-white p-5 sm:p-7">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold">Próximas aulas</h3>
                  <p className="mt-1 text-xs text-[#929bb0]">
                    Agenda de hoje
                  </p>
                </div>

                <button
                  aria-label="Mais opções"
                  className="text-[#929bb0] hover:text-[#17213f]"
                >
                  <MoreHorizontal size={21} />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {classes.map((item) => (
                  <div key={item.name} className="flex gap-3">
                    <div className="flex w-[62px] shrink-0 flex-col items-center justify-center rounded-xl bg-[#f7f8fc] py-3">
                      <Clock size={15} className="text-[#929bb0]" />
                      <span className="mt-1 text-sm font-bold">
                        {item.time}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {item.name}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#68718a]">
                        {item.course}
                      </p>
                      <p className="mt-1 text-[11px] text-[#929bb0]">
                        Prof. {item.teacher} • {item.duration}
                      </p>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${item.color}`}
                    >
                      {item.initials}
                    </span>
                  </div>
                ))}
              </div>

              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#e7e9f1] py-3 text-xs font-semibold text-[#5948e8] transition-colors hover:bg-[#f7f8fc]">
                Ver agenda completa
                <ArrowUpRight size={15} />
              </button>
            </article>
          </section>

          {/* BOTTOM SECTION */}
          <section className="mt-7 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
            {/* ACTIVITIES */}
            <article className="rounded-2xl border border-[#e7e9f1] bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold">Atividades recentes</h3>
                  <p className="mt-1 text-xs text-[#929bb0]">
                    Últimas movimentações da escola
                  </p>
                </div>

                <button className="text-xs font-semibold text-[#5948e8] hover:underline">
                  Ver todas
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {activities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <div key={activity.title} className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {activity.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-[#929bb0]">
                          {activity.description}
                        </p>
                      </div>

                      <span className="hidden text-[11px] text-[#929bb0] sm:block">
                        {activity.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* QUICK SUMMARY */}
            <article className="rounded-2xl border border-[#e7e9f1] bg-white p-5 sm:p-7">
              <div>
                <h3 className="text-base font-bold">Resumo da escola</h3>
                <p className="mt-1 text-xs text-[#929bb0]">
                  Indicadores operacionais
                </p>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#68718a]">
                      Inglês
                    </span>
                    <span className="text-xs font-bold">07 alunos</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f0f1fa]">
                    <div className="h-full w-[70%] rounded-full bg-[#5948e8]" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#68718a]">
                      Francês
                    </span>
                    <span className="text-xs font-bold">03 alunos</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f0f1fa]">
                    <div className="h-full w-[30%] rounded-full bg-[#23b6a4]" />
                  </div>
                </div>

                <div className="border-t border-[#e7e9f1] pt-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <Wallet size={19} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#68718a]">
                          Pagamentos recebidos
                        </p>
                        <p className="mt-1 text-sm font-bold">R$ 2.160,00</p>
                      </div>
                    </div>
                    <ArrowUpRight size={17} className="text-emerald-600" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <Clock size={19} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#68718a]">
                        Pagamentos pendentes
                      </p>
                      <p className="mt-1 text-sm font-bold">R$ 540,00</p>
                    </div>
                  </div>
                  <ArrowDownRight size={17} className="text-orange-600" />
                </div>
              </div>
            </article>
          </section>

          {/* FOOTER */}
          <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-[#e7e9f1] py-6 text-[11px] text-[#929bb0] sm:flex-row">
            <p>© 2026 Language School • Painel administrativo</p>
            <p>Gestão inteligente para uma escola em crescimento.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
