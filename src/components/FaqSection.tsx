"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    question: "How does home sample collection work?",
    answer:
      "Choose a convenient time window when booking. A technician from your selected local laboratory visits your address, collects the sample, and logs it directly for lab handoff.",
  },
  {
    question: "Can I visit a laboratory directly instead?",
    answer:
      "Yes. You can compare nearby verified laboratories by location and operating hours, then book a direct walk-in visit with transparent pricing upfront.",
  },
  {
    question: "How will I receive my diagnostic reports?",
    answer:
      "Once your laboratory completes processing, your report becomes available inside your private authenticated account for secure viewing and PDF download.",
  },
  {
    question: "Are my health records and booking details kept private?",
    answer:
      "Diagnostic reports are never published on public pages or permanent open links. Only authenticated patients can access their own records.",
  },
  {
    question: "How does Clarity Labs coordinate nearby pickups?",
    answer:
      "Home collections are grouped into neighbourhood time windows so technicians can complete nearby visits in one calm route instead of making repeated trips.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-outline bg-surface-card"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2
            id="faq-heading"
            className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-[42px]"
          >
            Frequently asked questions.
          </h2>
        </div>

        <div className="divide-y divide-outline border-y border-outline">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-teal"
                >
                  <span className="text-[16px] font-medium tracking-[-0.01em] text-ink">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-teal">
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-[14px] leading-[1.65] text-ink-muted">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
