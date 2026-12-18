import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    q: "Preciso entender de finanças para usar?",
    a: "Não! A FÊH foi criada justamente para quem não entende de finanças. Basta mandar uma mensagem pelo WhatsApp e ela cuida do resto automaticamente.",
  },
  {
    q: "Como registro meus gastos?",
    a: "É simples: envie uma mensagem de texto ou áudio para a FÊH no WhatsApp descrevendo sua compra ou gasto. Ela vai categorizar e registrar tudo automaticamente.",
  },
  {
    q: "O que posso registrar?",
    a: "Despesas, receitas, transferências, compras no cartão de crédito, PIX, agendamentos e muito mais. A FÊH entende linguagem natural.",
  },
  {
    q: "A IAFÉ Finance acessa minha conta bancária?",
    a: "Não. A IAFÉ Finance não acessa sua conta bancária em nenhum momento. Tudo é registrado através das suas mensagens no WhatsApp.",
  },
  {
    q: "É seguro usar a IAFÉ Finance?",
    a: "Sim! Seus dados são protegidos com criptografia e nunca são compartilhados com terceiros. E como não acessamos sua conta bancária, não há risco para o seu dinheiro.",
  },
  {
    q: "Preciso instalar algum aplicativo?",
    a: "Não! A FÊH funciona direto no WhatsApp que você já usa. Basta salvar o número e começar a conversar. O painel, se quiser usar, instala-se como app em um toque.",
  },
  {
    q: "Como acompanho minha vida financeira?",
    a: "Pelo próprio WhatsApp: pergunte seu saldo, peça resumos e consulte seus gastos quando quiser. Se preferir ver em gráficos e telas maiores, use o painel financeiro pelo link que a FÊH te envia.",
  },
  {
    q: "O painel é obrigatório?",
    a: "Não. Tudo, desde lançar gastos até acompanhar saldo e resumos, pode ser feito só pelo WhatsApp. O painel é opcional, para quem quer uma visualização melhor.",
  },
  {
    q: "Posso usar o painel no celular e no computador?",
    a: "Sim. O painel funciona no navegador e pode ser instalado como app (PWA) pelo botão “Instalar app”, sem baixar nada da loja.",
  },
  {
    q: "Quais são os principais benefícios?",
    a: "Controle financeiro automático, sem aprender finanças e sem mudar sua rotina, disponível 24h por dia, com painel visual completo e relatórios detalhados.",
  },
];

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div
      className={`rounded-2xl border bg-white transition-shadow ${open ? "border-brand-300 shadow-lift" : "border-brand-100 shadow-soft"}`}
      data-testid="faq-item"
    >
      <button
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={onToggle}
        aria-expanded={open}
        data-testid="faq-toggle"
      >
        <span className="font-semibold text-brand-950">{q}</span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all ${
            open ? "rotate-45 bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
          }`}
        >
          <Plus size={18} />
        </span>
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-5 leading-relaxed text-slate-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="perguntas" className="bg-brand-50/60 py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Dúvidas</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.04, 0.2)}>
              <Item q={f.q} a={f.a} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
