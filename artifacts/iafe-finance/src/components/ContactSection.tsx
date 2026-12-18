import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "@/components/Reveal";
import { AUTH_URL, CONTACT_WEBHOOK_URL, IS_PREVIEW, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/site";

const field =
  "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder-white/45 outline-none transition focus:border-white/50 focus:bg-white/15";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [waLink, setWaLink] = useState("");

  const sessionId = useRef(
    typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `lead-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  );
  const lastPartial = useRef("");

  const buildPayload = (evento: string) => ({
    evento,
    sessao_id: sessionId.current,
    origem: "LP IAFÉ Finance",
    timestamp: new Date().toISOString(),
    pagina: typeof window !== "undefined" ? window.location.href : "",
    lead: { nome: name.trim(), whatsapp: phone.trim(), mensagem: message.trim() },
    campos_preenchidos: { nome: !!name.trim(), whatsapp: !!phone.trim(), mensagem: !!message.trim() },
    completo: !!name.trim() && !!phone.trim(),
  });

  const post = (payload: object) =>
    fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

  // Preenchimento parcial (mesmo comportamento do site atual): registra o lead mesmo sem envio
  useEffect(() => {
    if (IS_PREVIEW || sent || (!name.trim() && !phone.trim() && !message.trim())) return;
    const id = window.setTimeout(() => {
      const payload = buildPayload("preenchimento_parcial");
      const key = JSON.stringify(payload.lead);
      if (key === lastPartial.current) return;
      lastPartial.current = key;
      post(payload).catch(() => {});
    }, 900);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, phone, message, sent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Preencha seu nome e WhatsApp para continuarmos.");
      return;
    }

    const text = `Olá! Me chamo ${name.trim()}. Meu WhatsApp: ${phone.trim()}. ${message.trim() || "Quero conhecer a IAFÉ Finance."}`;

    if (!IS_PREVIEW) {
      setLoading(true);
      try {
        const res = await post(buildPayload("envio_formulario"));
        if (!res.ok) throw new Error(String(res.status));
      } catch {
        setError("Não foi possível registrar seu contato. Tente novamente ou chame no WhatsApp.");
        setLoading(false);
        return;
      }
      setLoading(false);
    }

    setWaLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
    setSent(true);
    lastPartial.current = "";
    sessionId.current =
      typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `lead-${Date.now()}`;
  };

  return (
    <section id="contato" className="relative overflow-hidden bg-brand-950 py-24 text-white">
      <div className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/15 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Assuma o comando da sua <span className="text-brand-300">vida financeira</span> hoje.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-brand-100/80">
            Comece agora ou deixe seu contato: nossa equipe responde pelo WhatsApp para tirar dúvidas e
            oferecer atendimento personalizado.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={AUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-700 shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-50"
              data-testid="final-cta"
            >
              Começar agora
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <FaWhatsapp size={18} className="text-[#25d366]" />
              Chamar no WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            <h3 className="text-xl font-bold">Fale com a gente</h3>
            <p className="mt-1.5 text-sm text-brand-100/70">Respondemos pelo WhatsApp.</p>

            {sent ? (
              <div
                className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-white/10 px-6 py-12 text-center"
                role="status"
              >
                <CheckCircle2 size={44} className="text-emerald-400" />
                <p className="text-lg font-bold">Recebemos seu contato!</p>
                <p className="text-sm text-brand-100/80">
                  {waLink ? "Continue a conversa direto no WhatsApp:" : "Em breve falamos com você pelo WhatsApp."}
                </p>
                {waLink && (
                  <>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-lift transition hover:bg-brand-50"
                    >
                      <FaWhatsapp size={18} className="text-[#25d366]" /> Abrir WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setWaLink("");
                        setName("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="text-xs text-brand-100/60 underline"
                    >
                      Enviar outra mensagem
                    </button>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-brand-100/80">
                    Nome <span className="text-amber-300">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    autoComplete="name"
                    className={field}
                    data-testid="contact-name"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-brand-100/80">
                    WhatsApp <span className="text-amber-300">*</span>
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 9 9999-9999"
                    autoComplete="tel"
                    className={field}
                    data-testid="contact-phone"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold text-brand-100/80">
                    Mensagem
                  </label>
                  <textarea
                    id="c-msg"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Como podemos ajudar?"
                    rows={4}
                    className={`${field} resize-none`}
                    data-testid="contact-message"
                  />
                </div>

                {error && <p className="-mt-1 text-sm font-semibold text-amber-300">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 py-4 font-bold text-white shadow-lift transition hover:bg-brand-400 disabled:opacity-70"
                  data-testid="contact-submit"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Enviando…
                    </>
                  ) : (
                    "Enviar mensagem"
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
