"use client";
import { Download } from "lucide-react";
import Link from "next/link";
import { useState, type MouseEvent } from "react";

import { PlayerAvatar } from "@/components/player/PlayerAvatar";
import { CandidateDetailPanel } from "@/components/search/CandidateDetailPanel";
import { Button } from "@/components/ui/button";
import { downloadCsv, toCsv } from "@/lib/csv";
import type { Candidate } from "@/lib/types";
import { cn, fmtNum, fmtPct } from "@/lib/utils";

interface ResultsTableProps {
  candidates: Candidate[];
  showAttackerRank?: boolean;
  highlightName?: string;
  /** When true, callers have already rendered ranks 1–3 above (e.g. as a podium). */
  skipTop3?: boolean;
}

export function ResultsTable({
  candidates,
  showAttackerRank,
  highlightName,
  skipTop3,
}: ResultsTableProps) {
  const [selected, setSelected] = useState<{ candidate: Candidate; rank: number } | null>(null);

  const visible = skipTop3
    ? candidates.filter((c) => {
        const r = showAttackerRank && c.attacker_rank ? c.attacker_rank : c.rank;
        return r > 3;
      })
    : candidates;

  if (visible.length === 0) return null;

  const rankOf = (c: Candidate) => (showAttackerRank && c.attacker_rank ? c.attacker_rank : c.rank);

  const onExport = () => {
    const rows: (string | number)[][] = [
      ["Rank", "Player", "Position", "Team", "Similarity (%)", "Versatility", "Matches", "Player ID"],
    ];
    for (const c of visible) {
      rows.push([
        rankOf(c),
        c.name,
        c.primary_position,
        c.team,
        (c.similarity * 100).toFixed(1),
        c.versatility_score.toFixed(2),
        c.num_matches,
        c.player_id,
      ]);
    }
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`replacement-scout-results-${stamp}.csv`, toCsv(rows));
  };

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between gap-2 border-b border-border px-2 py-2 sm:px-4">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground" data-numeric>
          {visible.length} players
        </span>
        <Button variant="outline" size="sm" onClick={onExport} className="gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-0 text-sm sm:min-w-[340px]">
          <thead className="border-b border-border bg-muted/30">
            <tr className="text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-2 py-2.5 sm:px-4 text-left font-semibold w-9 sm:w-12">#</th>
              <th className="px-2 py-2.5 sm:px-4 text-left font-semibold">Player</th>
              <th className="px-2 py-2.5 sm:px-4 text-left font-semibold hidden md:table-cell">
                Position
              </th>
              <th className="px-2 py-2.5 sm:px-4 text-left font-semibold hidden lg:table-cell">
                Team
              </th>
              <th className="px-2 py-2.5 sm:px-4 text-right font-semibold w-24 sm:w-40">Similarity</th>
              <th className="px-2 py-2.5 sm:px-4 text-right font-semibold w-20 hidden sm:table-cell">
                Versat.
              </th>
              <th className="px-2 py-2.5 sm:px-4 text-right font-semibold w-16 hidden sm:table-cell">
                Matches
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {visible.map((c) => {
              const rank = rankOf(c);
              const isHighlighted =
                highlightName && c.name.toLowerCase().includes(highlightName.toLowerCase());
              const isTop = rank === 1;
              const pct = Math.max(0, Math.min(100, c.similarity * 100));
              return (
                <tr
                  key={c.player_id}
                  tabIndex={0}
                  onClick={() => setSelected({ candidate: c, rank })}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelected({ candidate: c, rank });
                    }
                  }}
                  aria-label={`${c.name} details`}
                  className={cn(
                    "group cursor-pointer transition-colors hover:bg-accent/40",
                    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring",
                    isHighlighted && "bg-primary/[0.06] hover:bg-primary/10",
                  )}
                >
                  <td className="px-2 py-3 sm:px-4">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded text-[11px] font-mono",
                        isTop
                          ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                          : "text-muted-foreground",
                      )}
                      data-numeric
                    >
                      {rank}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 sm:px-4">
                    <Link
                      href={`/player/${encodeURIComponent(c.player_id)}`}
                      onClick={(event: MouseEvent<HTMLAnchorElement>) => event.stopPropagation()}
                      className="flex items-center gap-3 group/link"
                    >
                      <PlayerAvatar
                        photoUrl={c.photo_url}
                        name={c.name}
                        size="md"
                      />
                      <div className="min-w-0 max-[389px]:max-w-[8rem] max-[339px]:max-w-[6rem]">
                        <div className="font-medium group-hover/link:text-primary transition-colors truncate">
                          {c.name}
                        </div>
                        <div className="text-xs text-muted-foreground md:hidden truncate">
                          {c.primary_position} · {c.team}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-2 py-3 sm:px-4 text-muted-foreground hidden md:table-cell">
                    {c.primary_position}
                  </td>
                  <td className="px-2 py-3 sm:px-4 text-muted-foreground hidden lg:table-cell truncate max-w-[160px]">
                    {c.team}
                  </td>
                  <td className="px-2 py-3 sm:px-4">
                    <div className="flex items-center gap-1 justify-end max-[389px]:flex-col max-[389px]:items-end max-[389px]:gap-1 sm:gap-2">
                      <div
                        className="h-2 w-10 sm:w-24 rounded-full bg-secondary ring-1 ring-inset ring-border/70 overflow-hidden shrink-0"
                        title={`${fmtPct(c.similarity, 1)} similarity`}
                        aria-hidden="true"
                      >
                        <div
                          className={cn(
                            "h-full rounded-full transition-all",
                            isTop ? "bg-primary" : "bg-primary/75",
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span
                        className={cn(
                          "font-mono text-xs w-11 text-right tabular-nums sm:w-12",
                          isTop ? "text-foreground font-semibold" : "text-muted-foreground",
                        )}
                        data-numeric
                      >
                        {fmtPct(c.similarity, 1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-3 sm:px-4 text-right font-mono text-xs text-muted-foreground hidden sm:table-cell" data-numeric>
                    {fmtNum(c.versatility_score, 2)}
                  </td>
                  <td className="px-2 py-3 sm:px-4 text-right font-mono text-xs text-muted-foreground hidden sm:table-cell" data-numeric>
                    {c.num_matches}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <CandidateDetailPanel
        candidate={selected?.candidate ?? null}
        rank={selected?.rank ?? null}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
