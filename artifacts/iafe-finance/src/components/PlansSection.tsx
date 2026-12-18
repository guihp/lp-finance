import { Check, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { AUTH_URL, PRICE, planFeatures } from "@/lib/site";

export default function PlansSection() {
  return (
    <section id="planos" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Plano</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Um plano simples para organizar seu dinheiro 24h por dia.
          </h2>
          <p className="mt-4 text-lg text-slate-600">Tudo incluído. Sem taxas escondidas, sem pegadinha.</p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-md">
          <div
            className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-brand-600 to-brand-800 p-8 text-white shadow-lift sm:p-10"
            data-testid="plan-card"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden />

            <div className="relative flex items-center justify-between">
              <span className="text-sm font-semibold text-brand-100">Plano Mensal</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-amber-950">
                <Star size={12} fill="currentColor" /> Completo
              </span>
            </div>

            <div className="relative mt-6 flex items-end gap-1.5">
              <span className="pb-2 text-lg font-semibold text-brand-100">R$</span>
              <span className="text-6xl font-extrabold leading-none tracking-tight">{PRICE}</span>
              <span className="pb-2 text-brand-200">/mês</span>
            </div>

            <div className="relative my-7 border-t border-white/20" />

            <ul className="relative space-y-3.5">
              {planFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] text-white/95" data-testid={`feature-${f}`}>
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={AUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-9 block rounded-full bg-white py-4 text-center text-base font-bold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-50"
              data-testid="plan-cta"
            >
              Garantir agora
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
