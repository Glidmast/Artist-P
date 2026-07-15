import React from "react";

const tiers = [
  {
    title: "Chalk Initiate",
    description:
      "Early access participant invited into Artist P’s developing cultural network, private previews, and select conversations.",
  },
  {
    title: "Chalk Mentor",
    description:
      "A guiding voice offering critique, insight, and professional perspective to artists and creative projects within Artist P.",
  },
  {
    title: "Chalk Architect",
    description:
      "A strategic contributor helping shape exhibitions, partnerships, collector experiences, and public programming.",
  },
  {
    title: "Chalk Oracle",
    description:
      "A rare advisory seat reserved for individuals whose perspective carries long-term cultural and institutional weight.",
  },
];

const functions = [
  "Guide artist development and critique",
  "Support exhibition and event direction",
  "Connect Artist P with collectors, dealers, sponsors, and partners",
  "Provide cultural, commercial, and strategic insight",
  "Help identify valuable opportunities before they become obvious",
];

export default function SmartChalkSection() {
  return (
    <section className="relative overflow-hidden bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#d4af37]">
            Artist P Advisory Circle
          </p>

          <h2 className="mb-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Smart Chalk
          </h2>

          <p className="text-xl leading-8 text-neutral-300 sm:text-2xl">
            The invitation-based circle shaping Artist P’s cultural and commercial
            direction.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/40 sm:p-10">
            <h3 className="mb-5 text-2xl font-medium text-white">
              Not a membership. A signal.
            </h3>

            <p className="mb-6 leading-8 text-neutral-300">
              Smart Chalk is Artist P’s developing advisory and cultural
              intelligence circle, created for mentors, collectors, curators,
              dealers, and strategic partners who help identify value before it
              becomes obvious.
            </p>

            <p className="leading-8 text-neutral-400">
              Members are recognized for more than affiliation. They contribute
              perspective, access, critique, and strategic direction to the
              ecosystem Artist P is building across exhibitions, artist
              development, collector relationships, and B2B partnerships.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="rounded-full bg-[#d4af37] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-white"
              >
                Request Consideration
              </a>

              <a
                href="/partners"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                Partner With Artist P
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#d4af37]/30 bg-[#d4af37]/[0.06] p-8 sm:p-10">
            <h3 className="mb-6 text-2xl font-medium text-[#d4af37]">
              What Smart Chalk Does
            </h3>

            <ul className="space-y-4">
              {functions.map((item) => (
                <li key={item} className="flex gap-3 text-neutral-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d4af37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-7 text-neutral-400">
              Smart Chalk is currently in its founding phase and will be
              introduced alongside Artist P’s first public launch.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#d4af37]">
                Circle Structure
              </p>
              <h3 className="text-3xl font-medium sm:text-4xl">
                Levels of Influence
              </h3>
            </div>

            <p className="max-w-xl text-sm leading-7 text-neutral-400">
              The structure is designed to make contribution visible. Influence
              must be earned, not decorated.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition hover:-translate-y-1 hover:border-[#d4af37]/60 hover:bg-white/[0.05]"
              >
                <div className="mb-5 h-10 w-10 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10" />
                <h4 className="mb-3 text-xl font-medium text-white">
                  {tier.title}
                </h4>
                <p className="text-sm leading-7 text-neutral-400">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#d4af37]">
            Founding Circle
          </p>

          <h3 className="mb-5 text-3xl font-medium sm:text-4xl">
            Access Is Considered
          </h3>

          <p className="mx-auto max-w-3xl leading-8 text-neutral-300">
            Entry into Smart Chalk is by invitation or review. Individuals and
            organizations aligned with Artist P’s vision may request
            consideration as the circle forms ahead of public launch.
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-neutral-500">
            Selected contributors may be credited across exhibitions,
            publications, curated releases, and private collector experiences.
          </p>
        </div>
      </div>
    </section>
  );
}