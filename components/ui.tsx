"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";

export function PrimaryButton({
  children,
  className,
  icon = true,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: boolean;
}) {
  return (
    <button
      className={clsx(
        "group relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5",
        "bg-cta-gradient bg-[length:200%_200%] text-white font-semibold text-sm",
        "shadow-glow transition-all duration-300 ease-out",
        "hover:shadow-[0_0_50px_-8px_rgba(139,92,246,0.75)] hover:-translate-y-0.5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        "active:translate-y-0",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5",
        "glass text-ink-100 font-semibold text-sm",
        "transition-all duration-300 ease-out hover:bg-white/[0.08] hover:-translate-y-0.5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "glass rounded-2xl shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-300">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-glow-cyan" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left"
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink-100 max-w-3xl">
        {title}
      </h2>
      {description && (
        <p className={clsx("text-ink-500 text-base sm:text-lg leading-relaxed", align === "center" ? "max-w-2xl" : "max-w-xl")}>
          {description}
        </p>
      )}
    </div>
  );
}
