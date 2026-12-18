const banks = [
  { name: "neon", color: "#00C7B1", cls: "font-extrabold tracking-tight" },
  { name: "CAIXA", color: "#006E9C", cls: "font-extrabold tracking-wider" },
  { name: "C6 BANK", color: "#1a1a1a", cls: "font-bold" },
  { name: "Nubank", color: "#820AD1", cls: "font-extrabold" },
  { name: "inter", color: "#FF7A00", cls: "font-bold" },
  { name: "Itaú", color: "#EC7000", cls: "font-extrabold" },
  { name: "Bradesco", color: "#CC092F", cls: "font-bold" },
];

const loop = [...banks, ...banks];

export default function BankLogos() {
  return (
    <section className="border-y border-brand-100/70 bg-white py-10" aria-label="Contas e bancos">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        Registre gastos de qualquer conta ou banco
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16 px-8">
          {loop.map((b, i) => (
            <span
              key={i}
              className={`select-none text-2xl opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 ${b.cls}`}
              style={{ color: b.color }}
              data-testid={`bank-logo-${i}`}
            >
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
