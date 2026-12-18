export default function IafeLogo({
  className = "h-9",
  light = false,
}: {
  className?: string;
  /** Versão branca para fundos escuros (mesma logo, só invertida). */
  light?: boolean;
}) {
  return (
    <img
      src="/logo-iafe.png"
      alt="IAFÉ Finance"
      className={`${className} w-auto ${light ? "brightness-0 invert" : ""}`}
      data-testid="logo"
    />
  );
}
