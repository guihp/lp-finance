import { Landmark, Lock, ScrollText, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";

const items = [
  {
    icon: Landmark,
    title: "Sem acesso à sua conta bancária",
    text: "A IAFÉ Finance não se conecta ao seu banco. Tudo é registrado a partir das mensagens que você envia.",
  },
  {
    icon: Lock,
    title: "Dados protegidos por criptografia",
    text: "Suas informações financeiras são protegidas e tratadas com o cuidado que dinheiro exige.",
  },
  {
    icon: ScrollText,
    title: "Tratamento conforme a LGPD",
    text: "Seus dados pessoais são tratados de acordo com a Lei Geral de Proteção de Dados, e você pode pedir acesso, correção ou exclusão.",
  },
  {
    icon: Smartphone,
    title: "Nada para instalar",
    text: "Funciona no WhatsApp que você já tem. Salve o número e comece a conversar.",
  },
];

export default function SecuritySection() {
  return (
    <section id="seguranca" className="bg-brand-50/60 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Segurança e privacidade</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Praticidade sem abrir mão da tranquilidade.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.07}>
              <div className="h-full rounded-3xl border border-brand-100 bg-white p-6 shadow-soft">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <it.icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-brand-950">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
