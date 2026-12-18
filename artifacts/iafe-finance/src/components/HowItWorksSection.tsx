import { MessageCircle, Sparkles, LayoutDashboard } from "lucide-react";
import Reveal from "@/components/Reveal";

const steps = [
  {
    icon: MessageCircle,
    title: "Você manda uma mensagem",
    text: "Escreva ou grave um áudio no WhatsApp: “gastei 80 no mercado, pix”. Do seu jeito, sem formulário.",
  },
  {
    icon: Sparkles,
    title: "A FÊH entende e organiza",
    text: "Ela identifica valor, categoria, conta e data, e lança tudo automaticamente. Sem digitar planilha.",
  },
  {
    icon: LayoutDashboard,
    title: "Você acompanha como preferir",
    text: "Pergunte o saldo e peça resumos direto no WhatsApp. Se quiser ver em gráficos, abra o painel.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Como funciona</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Controle sem esforço. Sem mudar sua rotina.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Você não precisa aprender finanças. Só precisa mandar uma mensagem.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden border-t-2 border-dashed border-brand-200 md:block"
            aria-hidden
          />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="relative h-full rounded-3xl border border-brand-100 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative z-10 mb-6 flex items-center gap-4">
                  <div className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lift">
                    <s.icon size={30} strokeWidth={1.8} />
                  </div>
                  <span className="text-5xl font-extrabold text-brand-100">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-brand-950">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
