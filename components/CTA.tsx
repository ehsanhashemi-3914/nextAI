"use client";

import { motion } from "framer-motion";
import { PrimaryButton } from "./ui";

export default function CTA() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="container-max section-pad">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-cta-gradient px-8 py-16 text-center shadow-glow sm:px-16 sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay noise-overlay"
            aria-hidden="true"
          />
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-pulse-slow" aria-hidden="true" />
          <div className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-pulse-slow" aria-hidden="true" />

          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to transform your workflow with AI?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Join thousands of teams automating their busywork with NexaAI.
            Set up your first workflow in under ten minutes.
          </p>
          <div className="relative mt-9 flex justify-center">
            <PrimaryButton className="!bg-white !bg-none !text-brand-indigo shadow-none hover:!shadow-none hover:brightness-95">
              Start Building Today
            </PrimaryButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
