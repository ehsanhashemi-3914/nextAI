"use client";

/**
 * Signature motif: a thin animated thread with pulsing nodes that
 * runs between sections, representing NexaAI stitching disparate
 * tools/data points into one automated flow.
 */
export default function NeuralThread({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-16 w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="threadGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="20%" stopColor="#6366f1" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 32 C 150 8, 300 56, 450 32 S 750 8, 900 32 S 1100 56, 1200 32"
          fill="none"
          stroke="url(#threadGradient)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          className="animate-[shimmer_6s_linear_infinite]"
        />
        {[100, 320, 540, 660, 880, 1020].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={32 + (i % 2 === 0 ? -10 : 10)}
            r="3"
            fill={i % 2 === 0 ? "#8b5cf6" : "#22d3ee"}
            className="animate-pulse-slow"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
