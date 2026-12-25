import { ShieldCheck } from "lucide-react";

const SECURITY_ITEMS = [
  {
    label: "Private Report Storage",
    detail: "Reports are delivered to authenticated patient sessions only.",
  },
  {
    label: "No Public Permanent Links",
    detail: "PDF downloads avoid static public URLs that can leak or be indexed.",
  },
  {
    label: "Zero Client-Side Log Exposure",
    detail: "Diagnostic records and identifiers are kept out of browser logs.",
  },
];

export function ArchitectureNote() {
  return (
    <section id="security" className="border-b border-outline">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-8 rounded-card border border-outline bg-surface-card p-7 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 lg:max-w-sm">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-container text-teal">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                Privacy &amp; Architecture
              </div>
              <h2 className="mt-1 font-serif text-[22px] font-medium leading-[1.2] text-ink">
                Quiet by default.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:flex-1 lg:pl-8">
            {SECURITY_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-t border-outline pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
              >
                <div className="text-[13px] font-semibold text-ink">
                  {item.label}
                </div>
                <p className="mt-1 text-[13px] leading-[1.5] text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
