import { MapPin, Route, CalendarClock } from "lucide-react";

const ROUTING_NOTES = [
  {
    icon: CalendarClock,
    title: "Neighborhood slot batching",
    description:
      "Home collections are grouped into predictable morning and mid-day windows by sector instead of dispatched as isolated back-and-forth trips.",
  },
  {
    icon: MapPin,
    title: "Walk-in discovery first",
    description:
      "When a verified local lab is just down the street, patients see it clearly, making zero-dispatch lab visits an effortless default option.",
  },
  {
    icon: Route,
    title: "Less backtracking",
    description:
      "By sequencing nearby stops into one coherent loop, technicians spend less time crossing traffic and more time completing timely handoffs.",
  },
];

export function LowEmissionBlock() {
  return (
    <section
      id="low-emission"
      className="border-b border-outline bg-surface-card"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-container px-3 py-1 font-mono text-[11px] font-medium text-teal">
              Low-Emission Routing
            </span>

            <h2 className="mt-5 font-serif text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[38px]">
              Fewer redundant trips, not empty promises.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted">
              Home sample collection still uses real vehicles. We don&apos;t
              claim &ldquo;zero emissions.&rdquo; Instead, we reduce unnecessary
              mileage through honest logistics: batching nearby slots and
              surfacing nearby walk-in labs.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-outline overflow-hidden rounded-card border border-outline bg-canvas">
              {ROUTING_NOTES.map((note) => {
                const Icon = note.icon;
                return (
                  <div
                    key={note.title}
                    className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-5 sm:p-7"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline bg-surface-card text-teal">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold text-ink">
                        {note.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-muted">
                        {note.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
