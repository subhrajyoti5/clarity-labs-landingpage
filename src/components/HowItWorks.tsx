"use client";

import MagicBento from "./MagicBento";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-outline">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 md:py-24">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h2 className="font-serif text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[40px]">
            Quiet clarity from search to report.
          </h2>
        </div>

        <MagicBento
          columns={4}
          rowHeight={200}
          gap={12}
          radius={20}
          theme="light"
          glowColor="#14367D"
          enableBorderGlow={true}
          enableSpotlight={true}
          spotlightRadius={300}
          clickEffect={true}
        />
      </div>
    </section>
  );
}
