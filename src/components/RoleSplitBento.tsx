import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { LINKS } from "@/lib/links";

const PATIENT_POINTS = [
  "Mobile app and web booking with transparent pricing",
  "Single-lab clear cart with fasting & prep notes",
  "Live tracking timeline from dispatch to lab receipt",
  "Private reports vault for PDF downloads",
];

const TECH_POINTS = [
  "Area-grouped pickup queues for morning and mid-day batches",
  "Clear ETA windows without chaotic dispatch feeds",
  "One-tap status handoffs: assigned → collected → received",
  "Built-in sample code verification at every stop",
];

export function RoleSplitBento() {
  return (
    <section id="portals" className="border-b border-outline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[38px]">
            Built for patients and field teams alike.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Patient Card */}
          <div className="card-interactive flex flex-col p-8 sm:p-10">
            <h3 className="font-serif text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-ink">
              For Patients
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted">
              Book from a single verified laboratory without cluttered bundles,
              countdown timers, or hidden collection charges.
            </p>

            <ul className="mt-7 flex flex-col gap-3 border-t border-outline pt-6">
              {PATIENT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-status-verified-ink"
                    strokeWidth={1.75}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3 pt-2">
              <a
                href={LINKS.patientWeb}
                className="inline-flex items-center gap-2 rounded-[13px] bg-teal px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-teal/90"
              >
                Open Patient Web
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
              <a
                href={LINKS.iosApp}
                className="inline-flex items-center gap-1.5 rounded-[13px] border border-outline bg-canvas px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:border-teal"
              >
                Get the App
              </a>
            </div>
          </div>

          {/* Technician Card */}
          <div className="card-interactive flex flex-col p-8 sm:p-10">
            <h3 className="font-serif text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-ink">
              For Technicians
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted">
              A calm operational console that organizes daily pickups by
              neighborhood cluster and keeps sample handoffs traceable.
            </p>

            <ul className="mt-7 flex flex-col gap-3 border-t border-outline pt-6">
              {TECH_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink"
                    strokeWidth={1.75}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3 pt-2">
              <a
                href={LINKS.techWeb}
                className="group inline-flex items-center gap-2 rounded-[13px] border border-ink bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:border-teal hover:bg-teal"
              >
                Open Technician Portal
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
