import Link from "next/link";
import { LINKS } from "@/lib/links";

export function Footer() {
  return (
    <footer className="bg-surface-card">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-serif text-[22px] font-medium tracking-[-0.02em] text-ink"
            >
              Clarity Labs<span className="text-brass">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-[1.6] text-ink-muted">
              Community pathology booking and cluster-routed sample collection
              for verified local laboratories.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
              Product
            </div>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-ink">
              <li>
                <a
                  href="#how-it-works"
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#portals"
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Portals
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
              Portals
            </div>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-ink">
              <li>
                <a
                  href={LINKS.patientWeb}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Patient Web
                </a>
              </li>
              <li>
                <a
                  href={LINKS.androidApp}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Patient App (Android)
                </a>
              </li>
              <li>
                <a
                  href={LINKS.techWeb}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Technician Portal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
              Contact &amp; Legal
            </div>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-ink">
              <li>
                <a
                  href={`mailto:${LINKS.supportEmail}`}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {LINKS.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={LINKS.privacyUrl}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={LINKS.termsUrl}
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-outline pt-6 text-[12px] text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Clarity Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
