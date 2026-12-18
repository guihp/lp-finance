import { useState } from "react";
import { ArrowRight, Mic, ShieldCheck, TrendingUp, Tag } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PhoneChat from "@/components/PhoneChat";
import Reveal from "@/components/Reveal";
import { AUTH_URL, WHATSAPP_URL } from "@/lib/site";

export default function HeroSection() {
  const [category, setCategory] = useState<string | null>(null);

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pb-20 pt-28 sm:pt-32 lg:pb-28"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-brand-300/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-40 top-64 h-[26rem] w-[26rem] rounded-full bg-fuchsia-300/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-soft backdrop-blur">
              <FaWhatsapp className="text-[#25d366]" size={14} />
              Sua assistente financeira direto no WhatsApp
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl lg:text-[3.6rem]">
              Controle seu dinheiro <span className="text-gradient">só mandando uma mensagem.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Conheça a <strong className="font-bold text-brand-700">FÊH</strong>, sua amiga financeira.
              Ela entende texto ou áudio, registra cada gasto, organiza tudo por categoria e mostra
              seu saldo em tempo real. <strong className="font-semibold text-slate-800">24 horas por dia.</strong>
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={AUTH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-700"
                data-testid="hero-cta"
              >
                Começar agora
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-7 py-4 text-base font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50"
                data-testid="hero-whatsapp"
              >
                <FaWhatsapp size={18} className="text-[#25d366]" />
                Falar com a Féh
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <li className="flex items-center gap-2">
                <Mic size={16} className="text-brand-600" /> Texto ou áudio
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-brand-600" /> Não acessa sua conta bancária
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp size={16} className="text-brand-600" /> Sem instalar app
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} y={40} className="relative">
          <div className="relative mx-auto w-fit">
            <div className="absolute inset-x-6 -bottom-6 top-12 rounded-[3rem] bg-gradient-to-b from-brand-500 to-brand-800 opacity-25 blur-2xl" aria-hidden />
            <div className="relative z-10">
              <PhoneChat onCategorize={setCategory} />
            </div>

            {/* Cards ficam ATRÁS do celular, aparecendo só pelas laterais (não cobrem a conversa) */}
            <div className="absolute right-[calc(100%-46px)] top-24 z-0 hidden animate-float rounded-2xl border border-brand-100 bg-white/95 py-3 pl-4 pr-12 shadow-lift backdrop-blur sm:block">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <TrendingUp size={14} className="text-emerald-500" /> Saldo do mês
              </div>
              <div className="mt-0.5 whitespace-nowrap text-lg font-extrabold text-brand-950">R$ 3.865,15</div>
            </div>

            <div
              className="absolute bottom-28 left-[calc(100%-46px)] z-0 hidden animate-float rounded-2xl border border-brand-100 bg-white/95 py-3 pl-12 pr-4 shadow-lift backdrop-blur sm:block"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                <Tag size={14} className="text-brand-600" /> Categorizado
              </div>
              <div className="mt-0.5 whitespace-nowrap text-sm font-bold text-brand-950">{category ?? "Aguardando lançamento…"}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
