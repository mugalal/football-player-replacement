"use client";
import { History, X } from "lucide-react";

import type { RecentSearch } from "@/lib/hooks/useRecentSearches";
import { fmtNum } from "@/lib/utils";

interface RecentSearchesProps {
  recents: RecentSearch[];
  onSelect: (entry: RecentSearch) => void;
  onClear: () => void;
}

/** The last few searches from this browser, one tap to run one again. */
export function RecentSearches({ recents, onSelect, onClear }: RecentSearchesProps) {
  if (recents.length === 0) return null;

  return (
    <section>
      <div className="mb-2.5 flex items-baseline justify-between">
        <h3 className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <History className="h-3 w-3" />
          Recent
        </h3>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-0.5 text-[10px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-3 w-3" />
          Clear
        </button>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {recents.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onSelect(entry)}
              title={`${entry.source.name} · ${entry.upgrades.length} upgrade${entry.upgrades.length === 1 ? "" : "s"} · intensity ${fmtNum(entry.uniformIntensity, 2)}`}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs transition-colors hover:border-primary/40 hover:bg-accent hover:text-foreground"
            >
              <span className="truncate font-medium">{entry.source.name}</span>
              {entry.upgrades.length > 0 && (
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground" data-numeric>
                  +{entry.upgrades.length}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
