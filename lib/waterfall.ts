export type Candidate = { value: string; source: string; reliability: number; observedAt: string | null };
export type Match = { value: string; score: number; sources: string[] };

/** Score = 50% source reliability (1-5), 30% recency (linear over 2 years), 20% agreement between distinct sources. */
export function bestMatch(candidates: Candidate[], now = new Date()): Match | null {
  const groups = new Map<string, Candidate[]>();
  for (const c of candidates) {
    const key = c.value.trim().toLowerCase();
    if (key) groups.set(key, [...(groups.get(key) ?? []), c]);
  }
  let best: Match | null = null;
  for (const group of groups.values()) {
    const sources = [...new Set(group.map((c) => c.source))];
    const reliability = Math.max(...group.map((c) => c.reliability)) / 5;
    const recency = Math.max(...group.map((c) => {
      if (!c.observedAt) return 0;
      const days = (now.getTime() - new Date(c.observedAt).getTime()) / 86_400_000;
      return Math.min(1, Math.max(0, 1 - days / 730));
    }));
    const agreement = Math.min(1, (sources.length - 1) / 2);
    const score = Math.round(100 * (0.5 * reliability + 0.3 * recency + 0.2 * agreement));
    if (!best || score > best.score) best = { value: group[0].value.trim(), score, sources };
  }
  return best;
}
