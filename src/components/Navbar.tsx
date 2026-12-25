"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { LINKS } from "@/lib/links";
import GooeyNav from "./GooeyNav";

const NAV_ITEMS = [
  { href: "#", label: "Home" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-canvas/95 via-canvas/70 to-transparent backdrop-blur-md"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 48%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 48%, transparent 100%)",
        }}
      />
      <div className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-[22px] font-medium tracking-[-0.02em] text-ink transition-opacity duration-150 hover:opacity-80"
        >
          Clarity Labs<span className="text-brass">.</span>
        </Link>

        <div className="hidden md:flex">
          <GooeyNav
            items={NAV_ITEMS}
            initialActiveIndex={0}
            theme="light"
            color="#14367D"
            activeTextColor="#FFFFFF"
            size="sm"
            frame={true}
          />
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={LINKS.techWeb}
            className="rounded-[13px] px-3.5 py-2 text-[13px] font-semibold text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            Technician Portal
          </a>
          <a
            href={LINKS.patientWeb}
            className="rounded-[13px] bg-teal px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-teal/90"
          >
            Book a Test
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline bg-surface-card text-ink transition-colors duration-150 hover:border-teal md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-outline bg-surface-card px-5 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-ink transition-colors duration-150 hover:text-teal"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-outline pt-4">
              <a
                href={LINKS.patientWeb}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-[13px] bg-teal px-4 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-teal/90"
              >
                Book a Test
              </a>
              <a
                href={LINKS.techWeb}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-[13px] border border-outline bg-canvas px-4 py-2.5 text-[14px] font-semibold text-ink transition-colors duration-150 hover:border-teal"
              >
                Technician Portal
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
