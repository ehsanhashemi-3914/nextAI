import { trustedCompanies } from "@/lib/data";

export default function TrustedBy() {
  return (
    <section aria-labelledby="trusted-heading" className="relative pb-20 sm:pb-28">
      <div className="container-max section-pad">
        <p
          id="trusted-heading"
          className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-700"
        >
          Trusted by fast-moving teams at
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {trustedCompanies.map((name) => (
            <li
              key={name}
              className="flex items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] py-5 transition-colors hover:bg-white/[0.05]"
            >
              <span className="font-display text-base font-semibold tracking-tight text-ink-500">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
