import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/lib/links";

export function Hero() {
  return (
    <section className="border-b border-outline bg-canvas px-4 py-5 sm:px-6 sm:py-6">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[14px] px-6 py-24 text-center text-white sm:px-10 sm:py-28 md:py-32"
        style={{
          backgroundColor: "#14367D",
          backgroundImage:
            "radial-gradient(62% 52% at 50% 108%, rgba(244, 246, 250, 0.92) 0%, rgba(147, 197, 253, 0.55) 24%, rgba(37, 99, 235, 0.36) 44%, rgba(20, 54, 125, 0) 72%), radial-gradient(95% 85% at 50% 0%, rgba(37, 99, 235, 0.55) 0%, rgba(15, 33, 71, 0.3) 60%, rgba(11, 24, 54, 0.6) 100%)",
        }}
      >
        {/* Prominent fine halftone dot texture matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.65) 0.9px, transparent 0.9px)",
            backgroundSize: "6px 6px",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.12) 85%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.12) 85%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="font-display text-[48px] font-normal leading-[1.04] tracking-[-0.02em] text-white sm:text-[68px] lg:text-[82px]">
            Diagnostics, routed closer to you.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.65] text-white/90 sm:text-[17px]">
            A community pathology platform connecting patients with verified
            local labs, and giving technicians a calm web console to cluster
            pickups and cut unnecessary trips.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LINKS.patientWeb}
              className="inline-flex items-center gap-2 rounded-[13px] bg-white px-6 py-3 text-[14px] font-semibold text-teal transition-colors duration-150 hover:bg-canvas"
            >
              Book on Web
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href={LINKS.iosApp}
              className="inline-flex items-center gap-2 rounded-[13px] border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-white/20"
            >
              Download Patient App
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
