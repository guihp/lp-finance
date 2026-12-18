import {
  ArrowRight, Bell, CalendarDays, FileText, LayoutDashboard, Landmark, Download, Filter,
  MessageCircle, PieChart, PiggyBank, ReceiptText, Share2, ShoppingCart, Smartphone, Tags, TrendingDown,
  TrendingUp, Users, Wallet, DollarSign, MonitorSmartphone, Check,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const PANEL_URL = "https://financas.iafeoficial.com";

/* ------------------------------------------------------------------ */
/* Mockup do dashboard (dados fictícios)                               */
/* ------------------------------------------------------------------ */

const menu = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: DollarSign, label: "Transações" },
  { icon: FileText, label: "Extratos" },
  { icon: Landmark, label: "Cartões" },
  { icon: ReceiptText, label: "Faturas" },
  { icon: PieChart, label: "Estatísticas" },
  { icon: CalendarDays, label: "Agenda" },
  { icon: Tags, label: "Categorias" },
];

const cards = [
  { label: "Receitas", value: "R$ 5.200,00", color: "text-emerald-400", icon: TrendingUp },
  { label: "Despesas", value: "R$ 1.334,85", color: "text-rose-400", icon: TrendingDown },
  { label: "Saldo", value: "R$ 3.865,15", color: "text-emerald-400", icon: Wallet },
  { label: "Faturas", value: "R$ 0,00", color: "text-white", icon: ReceiptText },
];

const cats = [
  { name: "Moradia", pct: 38, color: "#8b5cf6" },
  { name: "Mercado", pct: 24, color: "#06b6d4" },
  { name: "Transporte", pct: 21, color: "#f59e0b" },
  { name: "Outros", pct: 17, color: "#ef4444" },
];

const donut = (() => {
  let acc = 0;
  return `conic-gradient(${cats
    .map((c) => {
      const from = acc;
      acc += c.pct;
      return `${c.color} ${from}% ${acc}%`;
    })
    .join(",")})`;
})();

const bars = [12, 30, 18, 55, 22, 40, 90];

function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1128] text-white shadow-[0_40px_80px_-24px_rgba(59,21,96,.6)]">
      {/* barra do navegador */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#140d20] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <div className="mx-auto rounded-md bg-white/5 px-4 py-1 text-[10px] text-white/50 sm:text-[11px]">
          financas.iafeoficial.com
        </div>
      </div>

      <div className="flex">
        {/* menu lateral */}
        <aside className="hidden w-36 shrink-0 border-r border-white/10 bg-[#140d20] p-2.5 sm:block">
          <div className="mb-3 px-1.5 text-sm font-black tracking-tight text-brand-400">IAFÉ</div>
          <ul className="space-y-0.5">
            {menu.map((m) => (
              <li
                key={m.label}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] ${
                  m.active ? "bg-white/10 font-semibold text-white" : "text-white/55"
                }`}
              >
                <m.icon size={13} /> {m.label}
              </li>
            ))}
          </ul>
        </aside>

        {/* conteúdo */}
        <div className="min-w-0 flex-1 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold sm:text-base">Dashboard</h3>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-white/60">
                <Filter size={10} />
                <span className="rounded bg-brand-500 px-1.5 py-0.5 font-semibold text-white">Este Mês</span>
              </span>
              <span className="hidden rounded-md bg-brand-500 px-2.5 py-1.5 font-semibold sm:block">+ Nova Transação</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div key={c.label} className="rounded-xl border border-white/10 bg-white/[.04] p-2.5">
                <div className="flex items-center justify-between text-[10px] text-white/55">
                  {c.label} <c.icon size={11} className={c.color} />
                </div>
                <div className={`mt-2.5 text-[13px] font-extrabold tabular-nums sm:text-sm ${c.color}`}>{c.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[.04] p-3">
              <div className="text-[11px] font-bold">Gastos por Categoria</div>
              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-20 w-20 shrink-0 rounded-full" style={{ background: donut }}>
                  <div className="absolute inset-[16px] rounded-full bg-[#1f1630]" />
                </div>
                <ul className="min-w-0 flex-1 space-y-1">
                  {cats.map((c) => (
                    <li key={c.name} className="flex items-center gap-1.5 text-[10px] text-white/70">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c.color }} />
                      <span className="truncate">{c.name}</span>
                      <span className="ml-auto tabular-nums text-white/50">{c.pct}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[.04] p-3">
              <div className="text-[11px] font-bold">Visão Geral</div>
              <div className="mt-3 flex h-20 items-end gap-1.5 border-b border-dashed border-white/10">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-rose-500 to-rose-400"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[8px] text-white/40">
                {["12/12", "13/12", "14/12", "15/12", "16/12", "17/12", "18/12"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 rounded-xl border border-white/10 bg-white/[.04] p-3">
            <div className="flex items-center justify-between text-[11px] font-bold">
              Últimas Transações
              <span className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-[9px] font-medium text-white/60">
                <Download size={9} /> Exportar PDF
              </span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[10px]">
              {[
                ["Academia", "Débito · Esporte", "-R$ 110,00", "text-rose-400"],
                ["Conta de luz", "Boleto · Energia", "-R$ 200,00", "text-rose-400"],
                ["Salário", "Pix · Renda", "+R$ 2.700,00", "text-emerald-400"],
              ].map(([t, s, v, c]) => (
                <li key={t} className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold">{t}</span>
                    <span className="ml-2 text-white/40">{s}</span>
                  </span>
                  <span className={`font-bold tabular-nums ${c}`}>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const points = [
  "Gráficos por categoria e visão geral do período",
  "Filtros por mês, mês passado ou período livre",
  "Todas as transações em uma lista, com exportação em PDF",
  "Cartões, faturas, orçamento e agenda lado a lado",
];

const panelFeatures = [
  { icon: LayoutDashboard, title: "Dashboard", text: "Receitas, despesas, saldo e faturas num relance." },
  { icon: DollarSign, title: "Transações", text: "Histórico completo, com busca e exportação em PDF." },
  { icon: FileText, title: "Extratos", text: "Cada conta e cada movimentação, organizadas." },
  { icon: Landmark, title: "Cartões", text: "Seus cartões e limites reunidos num só lugar." },
  { icon: ReceiptText, title: "Faturas", text: "Veja o que vence e acompanhe o que já foi pago." },
  { icon: PieChart, title: "Estatísticas", text: "Para onde o dinheiro vai, em gráficos claros." },
  { icon: CalendarDays, title: "Agenda", text: "Contas a pagar e receber com lembretes." },
  { icon: Tags, title: "Categorias", text: "Organize do seu jeito, com categorias próprias." },
  { icon: PiggyBank, title: "Orçamento", text: "Limites por categoria e alerta antes de estourar." },
  { icon: Share2, title: "Compartilhar", text: "Divida o controle com seu par ou sua família.", highlight: true },
  { icon: ShoppingCart, title: "Lista de Compras", text: "Monte a lista e saiba quanto vai gastar." },
  { icon: Bell, title: "Notificações", text: "Avisos do que precisa da sua atenção." },
];

const flow = [
  { icon: MessageCircle, title: "Você manda no WhatsApp", text: "“Lança 110 reais de academia, débito Nubank.”" },
  { icon: FaWhatsapp, title: "A FÊH registra e responde", text: "Confirma o lançamento e, se pedir, mostra saldo e resumos ali mesmo." },
  { icon: MonitorSmartphone, title: "O painel mostra com mais clareza", text: "O mesmo lançamento já aparece nos gráficos e na lista, quando você quiser ver." },
];

export default function PanelSection() {
  return (
    <>
      {/* 1. Painel */}
      <section id="painel" className="relative overflow-hidden bg-brand-50/60 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Painel financeiro</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Lance no WhatsApp. Veja tudo no painel, se quiser.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Tudo, do lançamento ao acompanhamento, você resolve conversando com a FÊH no WhatsApp. O painel é
              um extra para quem prefere enxergar o dinheiro em gráficos e telas maiores.
            </p>
          </Reveal>

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <ul className="space-y-4">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="text-[17px] leading-snug">{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-950">
                  <FaWhatsapp className="text-[#25d366]" size={18} /> Prefere só o WhatsApp?
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                  Sem problema. Pergunte “qual meu saldo?” ou peça um resumo do mês e a FÊH responde na hora. O
                  painel nunca é obrigatório.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <DashboardMockup />
              <p className="mt-3 text-center text-xs text-slate-400">Exemplo ilustrativo, com dados fictícios.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Do zap ao painel */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Do zap ao painel</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Um lançamento, dois jeitos de acompanhar.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {flow.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-brand-100 bg-white p-7 shadow-soft">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lift">
                    <s.icon size={26} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-brand-950">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Tudo que tem no painel */}
      <section className="bg-brand-50/60 pb-24 pt-4">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">O que tem lá dentro</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Tudo isso numa tela só. E também no seu WhatsApp.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.05}>
                <div
                  className={`h-full rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-lift ${
                    f.highlight ? "border-brand-300 bg-white shadow-lift" : "border-brand-100 bg-white shadow-soft"
                  }`}
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <f.icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 flex items-center gap-2 font-bold text-brand-950">
                    {f.title}
                    {f.highlight && (
                      <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        <Users size={10} className="mr-1 inline" />
                        Em dupla
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PWA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-950 px-8 py-12 text-white shadow-lift sm:px-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" aria-hidden />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-brand-300">
                    <Smartphone size={16} /> App no celular e no computador
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                    Instale o painel como app, sem passar pela loja.
                  </h2>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-brand-100/80">
                    Abra o link que a FÊH te envia, toque em “Instalar app” e pronto: o ícone fica na sua tela
                    inicial, como qualquer aplicativo. Funciona no celular e no computador.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={PANEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-50"
                    data-testid="panel-cta"
                  >
                    Acessar o painel
                    <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
                  >
                    <FaWhatsapp size={18} /> Falar com a FÊH
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
