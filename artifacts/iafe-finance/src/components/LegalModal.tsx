import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { LEGAL_SIGNATURE, legalDocs } from "@/lib/legal";

export type LegalKey = "terms" | "privacy";

export default function LegalModal({
  doc,
  onClose,
}: {
  doc: LegalKey | null;
  onClose: () => void;
}) {
  const data = doc ? legalDocs[doc] : null;

  return (
    <Dialog open={!!doc} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="flex max-h-[88vh] w-[calc(100vw-1.5rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-2xl border-brand-100 bg-white p-0"
        data-testid="legal-modal"
      >
        {data && (
          <>
            <div className="shrink-0 border-b border-brand-100 bg-gradient-to-r from-brand-50 to-white px-6 py-5 pr-12">
              <DialogTitle className="text-xl font-extrabold text-brand-950">{data.title}</DialogTitle>
              <DialogDescription className="mt-1 text-sm text-slate-500">{data.description}</DialogDescription>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-slate-600">
              {data.intro.map((p) => (
                <p key={p} className="break-words">
                  {p}
                </p>
              ))}

              {data.sections.map((s) => (
                <section key={s.title} className="space-y-2">
                  <h3 className="text-sm font-bold tracking-wide text-brand-800">{s.title}</h3>
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-brand-500">
                    {s.items.map((it, i) => (
                      <li key={i} className="break-words">
                        {it}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <div className="space-y-1 border-t border-brand-100 pt-4 text-[13px] text-slate-500">
                <p className="font-semibold text-brand-800">{LEGAL_SIGNATURE.company}</p>
                <p>
                  <a href={`mailto:${LEGAL_SIGNATURE.email}`} className="break-all text-brand-600 hover:underline">
                    {LEGAL_SIGNATURE.email}
                  </a>
                </p>
                <p>{LEGAL_SIGNATURE.version}</p>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
