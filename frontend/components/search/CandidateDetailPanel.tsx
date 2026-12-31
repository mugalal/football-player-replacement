"use client";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { PlayerAvatar } from "@/components/player/PlayerAvatar";
import type { Candidate } from "@/lib/types";
import { cn, fmtNum, fmtPct } from "@/lib/utils";

interface CandidateDetailPanelProps {
  candidate: Candidate | null;
  /** Rank as displayed in the table (attacker rank when the table is sorted by it). */
  rank: number | null;
  onClose: () => void;
}

/**
 * Side panel (bottom sheet on phones) with everything the search API returns
 * for one candidate: photo, club, position, and the numbers behind the score.
 * Rows open it; Escape, the backdrop and the close button dismiss it.
 */
export function CandidateDetailPanel({ candidate, rank, onClose }: CandidateDetailPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!candidate) return;
    // Move focus into the panel so Escape and screen readers land here, but
    // keep the ring off the close button on touch devices.
    panelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [candidate, onClose]);

  if (!candidate) return null;

  const similarity = Math.max(0, Math.min(100, candidate.similarity * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-stretch sm:justify-end">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[1px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${candidate.name} details`}
        className={cn(
          "relative flex w-full max-h-[85vh] flex-col overflow-y-auto bg-card shadow-xl animate-fade-in focus:outline-none",
          "rounded-t-xl border-t border-border",
          "sm:max-h-none sm:w-[26rem] sm:rounded-none sm:rounded-l-xl sm:border-t-0 sm:border-l",
        )}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground" data-numeric>
            {rank !== null ? `Rank ${rank}` : "Candidate"}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="-mr-1 -mt-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 px-5 py-5">
          <PlayerAvatar photoUrl={candidate.photo_url} name={candidate.name} size="lg" />
          <div className="min-w-0">
            <h2 className="text-lg font-semibold leading-tight tracking-tight">{candidate.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {candidate.primary_position} · {candidate.team}
            </p>
            {candidate.player_id ? (
              <p className="mt-1 font-mono text-[10px] text-muted-foreground/70">{candidate.player_id}</p>
            ) : null}
          </div>
        </div>

        <div className="px-5">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Similarity
            </span>
            <span className="font-mono text-lg font-semibold text-foreground" data-numeric>
              {fmtPct(candidate.similarity, 1)}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary"
              style={{ width: `${similarity}%` }}
            />
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 px-5 pb-5">
          <div className="rounded-md border border-border bg-muted/30 px-3 py-2.5">
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Versatility</dt>
            <dd className="mt-1 font-mono text-sm" data-numeric>
              {fmtNum(candidate.versatility_score, 2)}
            </dd>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-2.5">
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Matches</dt>
            <dd className="mt-1 font-mono text-sm" data-numeric>
              {candidate.num_matches}
            </dd>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-2.5">
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Table rank</dt>
            <dd className="mt-1 font-mono text-sm" data-numeric>
              {candidate.rank}
            </dd>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-2.5">
            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">Attacker rank</dt>
            <dd className="mt-1 font-mono text-sm" data-numeric>
              {candidate.attacker_rank ?? "--"}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center gap-2 border-t border-border px-5 py-4">
          <Link
            href={`/player/${encodeURIComponent(candidate.player_id)}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Open full profile
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center justify-center rounded-md border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
