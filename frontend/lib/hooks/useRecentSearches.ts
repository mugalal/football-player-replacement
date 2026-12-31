"use client";
import { useCallback, useEffect, useState } from "react";

import type { FilterState } from "@/components/search/FilterSidebar";
import type { PlayerSummary } from "@/lib/types";

/** One remembered search, enough to restore the controls and run it again. */
export interface RecentSearch {
  id: string;
  at: number;
  source: PlayerSummary;
  upgrades: string[];
  perUpgrade: boolean;
  uniformIntensity: number;
  perUpgradeIntensities: Record<string, number>;
  filters: FilterState;
}

const STORAGE_KEY = "replacement-scout:recent-searches:v1";
const MAX_ENTRIES = 5;

function isRecentSearch(value: unknown): value is RecentSearch {
  if (!value || typeof value !== "object") return false;
  const entry = value as Partial<RecentSearch>;
  return (
    typeof entry.id === "string" &&
    typeof entry.at === "number" &&
    !!entry.source &&
    typeof entry.source.player_id === "string" &&
    typeof entry.source.name === "string" &&
    Array.isArray(entry.upgrades) &&
    !!entry.filters
  );
}

/** Identity of a search: the same player with the same upgrades is one entry. */
function sameSearch(a: RecentSearch, b: RecentSearch): boolean {
  return (
    a.source.player_id === b.source.player_id &&
    a.perUpgrade === b.perUpgrade &&
    a.uniformIntensity === b.uniformIntensity &&
    [...a.upgrades].sort().join(",") === [...b.upgrades].sort().join(",")
  );
}

function readStored(): RecentSearch[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRecentSearch).slice(0, MAX_ENTRIES);
  } catch {
    // A corrupt or unavailable store should never break the page.
    return [];
  }
}

/**
 * Recent searches kept in the browser only. Nothing leaves the device and no
 * backend state is involved.
 */
export function useRecentSearches() {
  const [recents, setRecents] = useState<RecentSearch[]>([]);

  // Read after mount so the server and the first client render agree.
  useEffect(() => setRecents(readStored()), []);

  const persist = useCallback((next: RecentSearch[]) => {
    setRecents(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode with storage disabled: the list simply will not survive.
    }
  }, []);

  const remember = useCallback(
    (entry: Omit<RecentSearch, "id" | "at">) => {
      const full: RecentSearch = { ...entry, id: `${entry.source.player_id}-${Date.now()}`, at: Date.now() };
      setRecents((current) => {
        const next = [full, ...current.filter((item) => !sameSearch(item, full))].slice(0, MAX_ENTRIES);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [],
  );

  const clear = useCallback(() => persist([]), [persist]);

  return { recents, remember, clear };
}
