import { useEffect, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import IafeLogo from "@/components/IafeLogo";
import LegalModal, { type LegalKey } from "@/components/LegalModal";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";

const nav = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#recursos", label: "Recursos" },
  { href: "#seguranca", label: "Segurança" },
  { href: "#planos", label: "Plano" },
  { href: "#perguntas", label: "Perguntas" },
];

const hashToDoc: Record<string, LegalKey> = { "#termos": "terms", "#privacidade": "privacy" };

export default function Footer() {
  const [doc, setDoc] = useState<LegalKey | null>(null);

  // permite link direto: /#termos e /#privacidade
  useEffect(() => {
    const sync = () => setDoc(hashToDoc[window.location.hash] ?? null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const open = (k: LegalKey) => {
    try {
      window.history.replaceState(null, "", k === "terms" ? "#termos" : "#privacidade");
    } catch {
      /* quadro isolado: segue sem alterar o endereço */
    }
    setDoc(k);
  };
  const close = () => {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      /* idem */
    }
    setDoc(null);
  };

  return (
    <footer className="border-t border-white/10 bg-brand-950 text-brand-100/80">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <IafeLogo light className="h-10" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/60">
              Sua amiga financeira no WhatsApp. Controle total do seu dinheiro, sem esforço, 24 horas por dia.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-sm font-bold text-white">Navegação</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold text-white">Acompanhe</p>
            <p className="mt-4 text-sm leading-relaxed text-brand-100/60">
              Conteúdos novos toda semana para você assumir o comando da sua vida financeira.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @iafefinance"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-500"
                data-testid="footer-instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#25d366]"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-brand-300 hover:underline"
            >
              @iafefinance
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-brand-100/50 sm:flex-row">
          <p>© 2026 IAFÉ Finance. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <button type="button" onClick={() => open("terms")} className="transition hover:text-white" data-testid="footer-terms">
              Termos de uso
            </button>
            <button type="button" onClick={() => open("privacy")} className="transition hover:text-white" data-testid="footer-privacy">
              Privacidade
            </button>
          </div>
        </div>
      </div>
      <LegalModal doc={doc} onClose={close} />
    </footer>
  );
}
