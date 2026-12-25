import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/lib/links";

export function FinalCtaSection() {
  return (
    <section
      id="get-started"
      className="bg-teal text-white"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 md:py-28">
        <h2
          id="final-cta-heading"
          className="text-[36px] font-medium leading-[1.08] tracking-[-0.025em] text-white sm:text-[48px] lg:text-[54px]"
        >
          Better access to diagnostics starts closer to home.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.65] text-white/80 sm:text-[17px]">
          Find a local laboratory, arrange a collection and manage your
          diagnostic journey in one place.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={LINKS.patientWeb}
            className="inline-flex items-center gap-2 rounded-[10px] bg-white px-6 py-3 text-[14px] font-semibold text-teal transition-colors duration-150 hover:bg-canvas"
          >
            Book a Test
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>

          <a
            href="#process"
            className="inline-flex items-center gap-2 rounded-[10px] border border-white/30 bg-transparent px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
          >
            Explore How It Works
          </a>
        </div>
      </div>
    </section>
  );
}
