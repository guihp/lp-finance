import { ArrowRight, Mic, ShoppingCart, PiggyBank, CreditCard, CalendarClock } from "lucide-react";
import LazyVideo from "@/components/LazyVideo";
import Reveal from "@/components/Reveal";
import { AUTH_URL } from "@/lib/site";

const showcase = [
  {
    tag: "Visual intuitivo",
    title: "Dados que qualquer pessoa entende.",
    text: "Uma interface limpa para ver seu fluxo de caixa, identificar para onde o dinheiro vai e decidir com segurança, mesmo sem ser especialista.",
    video: "/video-visual-intuitivo.mp4",
  },
  {
    tag: "Automação total",
    title: "Deixe o sistema trabalhar por você.",
    text: "Menos tarefa manual, menos erro, mais tempo. Tudo se organiza sozinho enquanto você foca no que importa: o seu negócio e a sua vida.",
    video: "/video-automacao-total.mp4",
  },
  {
    tag: "Painel organizado",
    title: "Tudo em um único lugar.",
    text: "Acompanhe cadastros, movimentações e informações em tempo real, de forma simples e integrada ao WhatsApp, sem processos manuais.",
    video: "/video-painel-organizado.mp4",
  },
];

const extras = [
  { icon: Mic, title: "Texto ou áudio", text: "Fale como falaria com uma amiga. A FÊH transcreve e lança." },
  { icon: ShoppingCart, title: "Lista de compras", text: "Monte a lista do supermercado e acompanhe quanto vai gastar." },
  { icon: PiggyBank, title: "Orçamento", text: "Defina limites por categoria e saiba quando está perto de estourar." },
  { icon: CreditCard, title: "Cartão de crédito", text: "Controle faturas e compras parceladas sem susto no fim do mês." },
  { icon: CalendarClock, title: "Agendamentos", text: "Contas a pagar e receber com lembretes direto no seu WhatsApp." },
];

export default function FeaturesSection() {
  return (
    <section id="recursos" className="relative overflow-hidden bg-brand-950 py-24 text-white">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-300">Recursos</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tudo o que você precisa para assumir o controle.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20">
          {showcase.map((f, i) => (
            <div key={f.tag} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-brand-200">
                  {f.tag}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">{f.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-brand-100/80">{f.text}</p>
              </Reveal>

              <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur">
                  <LazyVideo
                    src={f.video}
                    className="aspect-video w-full rounded-2xl bg-brand-900 object-cover"
                  />
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {extras.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-400/60 hover:bg-white/10">
                <e.icon size={24} className="text-brand-300" strokeWidth={1.8} />
                <h4 className="mt-4 font-bold">{e.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100/70">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a
            href={AUTH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-700 shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-50"
            data-testid="features-cta"
          >
            Começar agora
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
