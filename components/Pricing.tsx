"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import { PrimaryButton, SecondaryButton, SectionHeading } from "./ui";
import clsx from "clsx";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="container-max section-pad">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing that scales with your team"
          description="Start free, upgrade when your workflows grow. No hidden fees, cancel any time."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-center">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={clsx(
                "relative rounded-2xl p-8",
                plan.highlighted
                  ? "glass-strong border border-brand-violet/40 shadow-glow lg:scale-105 lg:py-10"
                  : "glass"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-cta-gradient px-4 py-1 text-xs font-semibold text-white shadow-glow">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-xl font-semibold text-ink-100">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-ink-500">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold text-ink-100">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-ink-500">{plan.period}</span>
                )}
              </div>

              <ul className="mt-7 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {plan.highlighted ? (
                  <PrimaryButton className="w-full" icon={false}>
                    {plan.cta}
                  </PrimaryButton>
                ) : (
                  <SecondaryButton className="w-full">{plan.cta}</SecondaryButton>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
