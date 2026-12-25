const PROCESS_STEPS = [
  {
    number: "01",
    title: "Find your lab",
    description:
      "Discover verified diagnostic laboratories in your neighbourhood and explore available tests.",
    image: "/modern%20lab.png",
    alt: "Modern diagnostic laboratory interior with architectural lighting",
  },
  {
    number: "02",
    title: "Choose your collection",
    description:
      "Book a convenient home collection or visit the laboratory directly.",
    image: "/home%20sample%20pickup.png",
    alt: "Healthcare technician conducting a home sample collection",
  },
  {
    number: "03",
    title: "Receive your report",
    description:
      "Follow your booking status and securely access your diagnostic reports.",
    image: "/patients%20are%20watching%20theire%20result.png",
    alt: "Patient calmly reviewing diagnostic results on a digital tablet",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-outline bg-canvas"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="process-heading"
            className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[42px]"
          >
            From booking to report, without the unnecessary steps.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-[16px]">
            Finding reliable diagnostics should feel simple. We bring patients,
            laboratories and collection teams together through one coordinated
            experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {PROCESS_STEPS.map((step) => (
            <article key={step.number} className="flex flex-col">
              <div className="overflow-hidden rounded-[10px] border border-outline bg-surface-subtle aspect-[4/3]">
                <img
                  src={step.image}
                  alt={step.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-5 flex items-baseline gap-3 border-t border-outline pt-4">
                <span className="font-mono text-[12px] font-medium tabular-nums text-teal">
                  {step.number}
                </span>
                <h3 className="text-[19px] font-medium tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>
              </div>

              <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
