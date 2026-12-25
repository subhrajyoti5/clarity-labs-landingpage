const TRUST_ITEMS = [
  "Verified Local Labs",
  "Home Collection & Lab Visit",
  "Cluster-Routed Slots",
  "Private PDF Reports",
];

export function NetworkStrip() {
  return (
    <section
      aria-label="Platform capabilities"
      className="border-b border-outline bg-surface-card"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 divide-y divide-outline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_ITEMS.map((label, idx) => (
            <div
              key={label}
              className={`flex items-center justify-center px-6 py-7 text-center sm:px-8 ${
                idx < 2 ? "sm:border-b sm:border-outline lg:border-b-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-outline lg:border-l-0" : ""}`}
            >
              <div className="text-[16px] font-medium tracking-[-0.01em] text-ink sm:text-[17px]">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
