import { BengalLabMap, type BengalLabPin } from "./BengalLabMap";

const LAB_PARTNERS: BengalLabPin[] = [
  {
    name: "Aster Diagnostics",
    location: "Tamluk, Purba Medinipur",
    category: "Clinical Pathology",
    lat: 22.2977,
    lng: 87.9219,
  },
  {
    name: "Meridian Pathology",
    location: "Haldia, Purba Medinipur",
    category: "Hematology & Biochemistry",
    lat: 22.0667,
    lng: 88.0698,
  },
  {
    name: "GreenCross Labs",
    location: "Contai, Purba Medinipur",
    category: "Preventive Screening",
    lat: 21.7781,
    lng: 87.7517,
  },
  {
    name: "Northstar Diagnostics",
    location: "Egra, Purba Medinipur",
    category: "Diagnostic Imaging",
    lat: 21.8988,
    lng: 87.5376,
  },
  {
    name: "ClearView Pathology",
    location: "Nandigram, Purba Medinipur",
    category: "General Diagnostics",
    lat: 22.0084,
    lng: 87.9922,
  },
];

export function LabNetworkSection() {
  return (
    <section
      id="network"
      className="border-b border-outline bg-surface-card"
      aria-labelledby="network-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2
            id="network-heading"
            className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[42px]"
          >
            Reliable diagnostics, closer to home.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-[16px]">
            A growing network of independent diagnostic laboratories working
            together to make local healthcare more accessible.
          </p>
        </div>

        <BengalLabMap labs={LAB_PARTNERS} />
      </div>
    </section>
  );
}
