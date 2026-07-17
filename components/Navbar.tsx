"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkle } from "lucide-react";
import { navLinks } from "@/lib/data";
import { PrimaryButton } from "./ui";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`container-max section-pad flex items-center justify-between transition-all duration-300 ${
          scrolled ? "" : ""
        }`}
      >
        <div
          className={`flex w-full items-center justify-between rounded-2xl transition-all duration-300 ${
            scrolled
              ? "glass-strong px-5 py-2.5 shadow-card"
              : "px-1 py-1"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight text-ink-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta-gradient shadow-glow">
              <Sparkle className="h-4 w-4 text-white" aria-hidden="true" />
            </span>
            NexaAI
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink-300 transition-colors hover:text-ink-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <PrimaryButton className="px-5 py-2.5 text-sm" icon={false}>
              Get Started
            </PrimaryButton>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-100 glass"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-max section-pad mt-2 lg:hidden"
          >
            <div className="glass-strong rounded-2xl p-6 shadow-card flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-ink-300 hover:bg-white/[0.06] hover:text-ink-100"
                >
                  {link.label}
                </a>
              ))}
              <PrimaryButton className="mt-3 w-full" icon={false}>
                Get Started
              </PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
