import { Sparkle, Twitter, Linkedin, Github } from "lucide-react";
import { footerLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-14">
      <div className="container-max section-pad">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg text-ink-100">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta-gradient">
                <Sparkle className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
              NexaAI
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              AI-powered automation for teams who want their tools to do the
              busywork, not just track it.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="NexaAI on Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg glass text-ink-300 transition-colors hover:text-ink-100"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="NexaAI on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg glass text-ink-300 transition-colors hover:text-ink-100"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="NexaAI on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg glass text-ink-300 transition-colors hover:text-ink-100"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Product">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-700">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-ink-500 transition-colors hover:text-ink-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-700">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-ink-500 transition-colors hover:text-ink-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-700">
              Stay updated
            </h3>
            <p className="mt-4 text-sm text-ink-500">
              Product news and automation tips, monthly.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-xs text-ink-700">
            © {new Date().getFullYear()} NexaAI, Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ink-700">
            <a href="#" className="hover:text-ink-300">Privacy Policy</a>
            <a href="#" className="hover:text-ink-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
