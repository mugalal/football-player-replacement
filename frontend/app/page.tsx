import { ArrowRight, Boxes, Layers, Sparkles, Target, UserPlus, Users, Zap } from "lucide-react";
import Link from "next/link";

import { AppShell } from "@/components/layout/AppShell";

interface Scenario {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  hint: string;
  photo: string;
}

/**
 * Photography: Pexels, free for commercial use and no attribution required
 * (pexels.com/license). Loaded straight from the Pexels CDN at 900x675, so
 * there is nothing to add to the repo. Each tile also has a gradient under the
 * image, so if a photo ever fails to load the card still reads.
 */
const SCENARIOS: Scenario[] = [
  {
    title: "Replace a player",
    description: "Pick one source player and find the closest match in the dataset, with optional profile upgrades.",
    href: "/replace",
    icon: UserPlus,
    hint: "Single source · 1 click",
    photo:
      "https://images.pexels.com/photos/39692381/pexels-photo-39692381/free-photo-of-soccer-player-mid-action-on-a-sunny-day.jpeg?auto=compress&cs=tinysrgb&w=900&h=675&fit=crop",
  },
  {
    title: "Scouting brief",
    description: "Pool several sources into one target profile. Ideal for replacing a role, not just a name.",
    href: "/brief",
    icon: Users,
    hint: "Multi-source · weighted",
    photo:
      "https://images.pexels.com/photos/32101180/pexels-photo-32101180/free-photo-of-soccer-coaches-discussing-strategy-outdoors.jpeg?auto=compress&cs=tinysrgb&w=900&h=675&fit=crop",
  },
  {
    title: "Mané validation",
    description: "Given Liverpool's 2015-16 attackers + Klopp upgrades, the methodology recovers Sadio Mané.",
    href: "/validations/mane",
    icon: Sparkles,
    badge: "Locked regression",
    hint: "Cached after first run",
    photo:
      "https://images.pexels.com/photos/30651230/pexels-photo-30651230/free-photo-of-illuminated-soccer-stadium-at-night-with-crowd.jpeg?auto=compress&cs=tinysrgb&w=900&h=675&fit=crop",
  },
];

const HOW_IT_WORKS: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }[] = [
  {
    icon: Layers,
    title: "On-ball + off-ball split",
    body: "Separate Doc2Vec corpora preserve information that token-level mixing throws away.",
  },
  {
    icon: Boxes,
    title: "Player2Vec embeddings",
    body: "Per-match vectors averaged into a 64-d player representation used for similarity search.",
  },
  {
    icon: Zap,
    title: "Profile interventions",
    body: "Modify a source's tokens (cut-inside, finishing, pressing…) and re-infer to nudge the target.",
  },
];

export default function HomePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        {/* HERO */}
        <header className="max-w-3xl">
          <div className="flex items-center gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary uppercase tracking-wider">
              <Target className="h-3 w-3" />
              GP2 methodology
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
            Find the right replacement,
            <br />
            <span className="text-primary">not just the closest name.</span>
          </h1>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            A football scouting tool built on on-ball / off-ball player-match
            embeddings. Search across ~2,200 players, pool multiple sources
            into a single target profile, and apply Klopp-style upgrades —
            with a locked historical regression that recovers
            Liverpool&apos;s actual 2016 signing of Sadio Mané.
          </p>
        </header>

        {/* SCENARIO TILES - photo-led, FIFA menu style */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENARIOS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group relative flex min-h-[288px] flex-col justify-end overflow-hidden rounded-lg border border-border bg-muted shadow-sm transition-colors hover:border-primary/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {/* photo */}
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                style={{ backgroundImage: `url("${s.photo}")` }}
              />
              {/* legibility gradient */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.78)_30%,rgba(0,0,0,0.22)_60%,rgba(0,0,0,0.04))]"
              />

              {/* icon chip */}
              <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-black/35 text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
                <s.icon className="h-4 w-4" />
              </div>

              {/* badge */}
              {s.badge && (
                <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
                  {s.badge}
                </span>
              )}

              {/* label + copy */}
              <div className="relative p-4 text-white">
                <h3 className="text-base font-semibold tracking-tight [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-snug text-white/85">
                  {s.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5">
                  <span className="font-mono text-[11px] text-white/70" data-numeric>
                    {s.hint}
                  </span>
                  <ArrowRight className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* HOW IT WORKS */}
        <section className="mt-20">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              How it works
            </h2>
            <Link
              href="/validations/mane"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              See the validation →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-lg border border-border bg-card/50 p-5"
              >
                <div className="flex items-center justify-between">
                  <step.icon className="h-4 w-4 text-primary" />
                  <span className="font-mono text-[10px] text-muted-foreground" data-numeric>
                    0{i + 1}
                  </span>
                </div>
                <h4 className="mt-4 text-sm font-semibold">{step.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
