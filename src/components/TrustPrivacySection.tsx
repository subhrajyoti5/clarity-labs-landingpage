import {
  FileText,
  KeyRound,
  Lock,
  CheckCircle2,
  Building2,
} from "lucide-react";

const TRUST_POINTS = [
  {
    icon: FileText,
    title: "Private diagnostic reports",
    description:
      "Reports are kept strictly private and separated from public web pages.",
  },
  {
    icon: KeyRound,
    title: "Authenticated report access",
    description:
      "Only signed-in patients can view or download their own lab documents.",
  },
  {
    icon: Lock,
    title: "Careful information handling",
    description:
      "Booking and personal details are handled thoughtfully across every step.",
  },
  {
    icon: CheckCircle2,
    title: "Clear booking & collection status",
    description:
      "Follow progress calmly from confirmation through sample receipt.",
  },
  {
    icon: Building2,
    title: "Verified laboratory information",
    description:
      "Operating hours, locations, and test menus are clearly presented upfront.",
  },
];

export function TrustPrivacySection() {
  return (
    <section
      id="privacy"
      className="border-b border-outline bg-canvas"
      aria-labelledby="privacy-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="privacy-heading"
            className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[42px]"
          >
            Your health information stays yours.
          </h2>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-x-10 divide-y divide-outline border-y border-outline md:grid-cols-2 md:divide-y-0">
          {TRUST_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <li
                key={point.title}
                className="flex items-start gap-4 py-6 md:border-b md:border-outline"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="text-[15px] font-medium text-ink">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.55] text-ink-muted">
                    {point.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
