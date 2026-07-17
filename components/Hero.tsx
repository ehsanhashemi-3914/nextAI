"use client";

import { motion } from "framer-motion";
import { Play, TrendingUp, Zap, CheckCircle2, Bot } from "lucide-react";
import { PrimaryButton, SecondaryButton, Eyebrow } from "./ui";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-40 pb-28 sm:pt-48 sm:pb-36"
    >
      {/* Ambient gradient mesh background */}
      <div className="absolute inset-0 -z-20 bg-mesh-1" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 noise-overlay mix-blend-overlay"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[560px] bg-grid-fade"
        aria-hidden="true"
      />

      <div className="container-max section-pad relative">
        <div className="flex flex-col items-center text-center gap-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Eyebrow>Now with autonomous agent workflows</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink-100 sm:text-6xl lg:text-7xl"
          >
            Build Faster With{" "}
            <span className="text-gradient">AI-Powered Automation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl text-lg leading-relaxed text-ink-500 sm:text-xl"
          >
            NexaAI connects your tools, automates the busywork, and gives your
            team a live view of what&apos;s actually happening across the
            business, so decisions move as fast as the work does.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <PrimaryButton className="w-full sm:w-auto">
              Start Free Trial
            </PrimaryButton>
            <SecondaryButton className="w-full sm:w-auto">
              <Play className="h-4 w-4" aria-hidden="true" />
              Watch Demo
            </SecondaryButton>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xs uppercase tracking-[0.14em] text-ink-700 pt-1"
          >
            No credit card required · 14-day free trial
          </motion.p>
        </div>

        {/* Dashboard mockup with floating UI elements */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          <div className="absolute -inset-x-10 -inset-y-10 -z-10 bg-cta-gradient opacity-20 blur-[100px]" aria-hidden="true" />

          <div className="glass-strong rounded-2xl p-2 shadow-card sm:p-3">
            <div className="rounded-xl bg-base-950/80 p-4 sm:p-6">
              {/* fake window chrome */}
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-rose/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <div className="ml-4 h-6 flex-1 max-w-xs rounded-md bg-white/5" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="glass rounded-xl p-4 sm:col-span-2">
                  <p className="text-xs font-medium text-ink-500">Workflow throughput</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink-100">
                    12,482 tasks
                  </p>
                  <div className="mt-4 flex h-24 items-end gap-1.5">
                    {[30, 55, 40, 70, 50, 85, 60, 95, 72, 100, 80, 92].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-brand-indigo to-brand-cyan opacity-80"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
                <div className="glass rounded-xl p-4 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-ink-300 text-xs font-medium">
                    <Bot className="h-4 w-4 text-brand-violet" aria-hidden="true" />
                    AI Assistant
                  </div>
                  <p className="mt-3 text-sm text-ink-300 leading-relaxed">
                    &ldquo;3 invoices auto-approved, 1 flagged for review.&rdquo;
                  </p>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-white/5">
                    <div className="h-1.5 w-3/4 rounded-full bg-gradient-to-r from-brand-violet to-brand-cyan" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating card: uptime */}
          <motion.div
            className="absolute -left-6 top-10 hidden sm:block animate-float"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="glass-strong flex items-center gap-3 rounded-xl px-4 py-3 shadow-card">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-ink-500">System uptime</p>
                <p className="font-display text-sm font-semibold text-ink-100">99.98%</p>
              </div>
            </div>
          </motion.div>

          {/* Floating card: growth */}
          <motion.div
            className="absolute -right-6 top-4 hidden sm:block animate-float-delayed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="glass-strong flex items-center gap-3 rounded-xl px-4 py-3 shadow-card">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-indigo/15">
                <TrendingUp className="h-5 w-5 text-brand-indigo" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-ink-500">Efficiency gain</p>
                <p className="font-display text-sm font-semibold text-ink-100">+38%</p>
              </div>
            </div>
          </motion.div>

          {/* Floating card: automation triggered */}
          <motion.div
            className="absolute bottom-0 right-10 hidden md:block animate-float-slow translate-y-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <div className="glass-strong flex items-center gap-3 rounded-xl px-4 py-3 shadow-card">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/15">
                <Zap className="h-5 w-5 text-brand-cyan" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-ink-500">Automations run today</p>
                <p className="font-display text-sm font-semibold text-ink-100">1,204</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
