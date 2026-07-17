"use client";

import { motion } from "framer-motion";
import { Bot, ArrowUpRight, ArrowDownRight, Users2, Clock } from "lucide-react";
import { SectionHeading, GlassCard } from "./ui";

const stats = [
  { label: "Active users", value: "48,201", delta: "+12.4%", up: true },
  { label: "Tasks automated", value: "1.2M", delta: "+8.1%", up: true },
  { label: "Avg. response time", value: "312ms", delta: "-4.6%", up: false },
];

const timeline = [
  { time: "09:41", text: "Invoice #4021 auto-approved by AI agent" },
  { time: "09:36", text: "New workflow published — Vendor Onboarding" },
  { time: "09:22", text: "Anomaly detected in Q3 spend report" },
  { time: "09:05", text: "3 teammates joined workspace \u201cGrowth\u201d" },
];

const barHeights = [45, 62, 38, 75, 55, 90, 68, 82, 60, 95, 74, 88];

export default function ProductShowcase() {
  return (
    <section id="showcase" className="relative py-24 sm:py-32">
      <div className="container-max section-pad">
        <SectionHeading
          eyebrow="Product"
          title="One dashboard, your entire operation"
          description="See performance, automation activity, and AI recommendations side by side, updated in real time as work moves through your systems."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-16 glass-strong rounded-3xl p-3 shadow-card sm:p-4"
        >
          <div className="rounded-2xl bg-base-950/70 p-4 sm:p-6 lg:p-8">
            {/* Stat row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <GlassCard key={s.label} className="p-5">
                  <p className="text-xs font-medium text-ink-500">{s.label}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <p className="font-display text-2xl font-semibold text-ink-100">
                      {s.value}
                    </p>
                    <span
                      className={`flex items-center gap-0.5 text-xs font-semibold ${
                        s.up ? "text-emerald-400" : "text-brand-cyan"
                      }`}
                    >
                      {s.up ? (
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {s.delta}
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Analytics chart */}
              <GlassCard className="p-6 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink-100">
                    Workflow completions
                  </p>
                  <div className="flex gap-1.5 text-xs text-ink-500">
                    <span className="rounded-md bg-white/[0.06] px-2 py-1 text-ink-100">
                      Week
                    </span>
                    <span className="px-2 py-1">Month</span>
                    <span className="px-2 py-1">Year</span>
                  </div>
                </div>
                <div className="mt-6 flex h-40 items-end gap-2 sm:gap-3">
                  {barHeights.map((h, i) => (
                    <div key={i} className="group flex-1">
                      <div
                        className="rounded-t-md bg-gradient-to-t from-brand-indigo via-brand-violet to-brand-cyan opacity-80 transition-opacity group-hover:opacity-100"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-[11px] text-ink-700">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </GlassCard>

              {/* AI assistant panel */}
              <GlassCard className="p-6 flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta-gradient">
                    <Bot className="h-4 w-4 text-white" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-semibold text-ink-100">AI Assistant</p>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="rounded-lg bg-white/[0.05] p-3 text-ink-300">
                    Spend in the marketing workflow is trending 18% above forecast this week.
                  </div>
                  <div className="rounded-lg bg-white/[0.05] p-3 text-ink-300">
                    Suggest routing new vendor requests through the fast-track approval path.
                  </div>
                </div>
                <div className="mt-auto pt-4 flex items-center gap-2 text-xs text-ink-500">
                  <Users2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Shared with 4 teammates
                </div>
              </GlassCard>
            </div>

            {/* Activity timeline */}
            <GlassCard className="mt-4 p-6">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-500" aria-hidden="true" />
                <p className="text-sm font-semibold text-ink-100">Activity timeline</p>
              </div>
              <ul className="mt-4 space-y-4">
                {timeline.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-sm">
                    <span className="mt-0.5 w-12 shrink-0 font-mono text-xs text-ink-700">
                      {item.time}
                    </span>
                    <span className="relative pl-4 text-ink-300 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-violet">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
