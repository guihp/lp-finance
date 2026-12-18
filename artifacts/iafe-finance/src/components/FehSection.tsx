import { Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const points = [
  "Disponível 24 horas por dia, 7 dias por semana",
  "Entende linguagem natural: “paguei a luz, 142 reais”",
  "Responde seu saldo e resumos na hora",
  "Funciona no WhatsApp que você já usa",
];

export default function FehSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-[#9333ea] px-8 pt-8 text-white shadow-lift sm:px-12 sm:pt-12 lg:px-16 lg:pt-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-fuchsia-400/20 blur-3xl" aria-hidden />

          <div className="relative grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="pb-2 lg:pb-16">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-200">Conheça a FÊH</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Uma amiga que cuida do seu dinheiro enquanto você vive.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/85">
                Sem esforço. Sem complicação. Sem esquecer nada. A FÊH entende o que você escreve,
                organiza tudo e te mostra com clareza, automaticamente.
              </p>

              <ul className="mt-7 space-y-3">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-white/95">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-50"
                data-testid="control-cta"
              >
                <FaWhatsapp size={20} className="text-[#25d366]" />
                Fale com a Féh
              </a>
            </Reveal>

            {/* A imagem já termina na altura das coxas: ela fica colada na borda
                inferior do card, que esconde o corte (sem flutuar, senão o corte aparece). */}
            <Reveal delay={0.12} className="relative mx-auto w-full max-w-sm self-end">
              <div className="absolute inset-x-6 bottom-0 top-10 rounded-t-[3rem] bg-white/10 ring-1 ring-white/20" aria-hidden />
              <img
                src="/feh-agente2.webp"
                alt="FÊH, a assistente financeira da IAFÉ Finance"
                loading="lazy"
                decoding="async"
                className="relative mx-auto block h-[24rem] w-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(31,11,54,.45)] sm:h-[30rem]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
