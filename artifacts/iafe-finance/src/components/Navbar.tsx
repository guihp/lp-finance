import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import IafeLogo from "@/components/IafeLogo";
import { AUTH_URL } from "@/lib/site";

const links = [
  { id: "como-funciona", label: "Como funciona" },
  { id: "painel", label: "Painel" },
  { id: "recursos", label: "Recursos" },
  { id: "seguranca", label: "Segurança" },
  { id: "planos", label: "Plano" },
  { id: "perguntas", label: "Perguntas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/95 backdrop-blur-xl border-b border-brand-100/80 shadow-soft"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#topo" aria-label="IAFÉ Finance — início">
          <IafeLogo className="h-8" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
              data-testid={`nav-${l.id}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={AUTH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-700 hover:-translate-y-0.5"
            data-testid="nav-cta"
          >
            Começar agora
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-slate-700 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-100 bg-white px-5 pb-6 pt-3 md:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3.5 text-base font-medium text-slate-700"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href={AUTH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-full bg-brand-600 py-3.5 text-center font-semibold text-white"
          >
            Começar agora
          </a>
        </div>
      )}
    </header>
  );
}
