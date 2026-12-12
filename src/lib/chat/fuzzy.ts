/** Edit distance with an early exit once it exceeds `max`. */
export function editDistance(a: string, b: string, max = 3): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** How many typos we forgive for a word of this length (short words must be exact). */
const allowed = (len: number) => (len <= 4 ? 0 : len <= 8 ? 1 : 2);

/** Words that must never be "corrected" into something else. */
const KEEP = new Set([
  "where", "there", "their", "which", "would", "could", "should", "about", "other", "thing", "things", "going", "house", "home", "place", "places",
  "near", "nearby", "great", "needs", "today", "right", "night", "sweet", "tamil", "english", "please", "thanks", "thank", "bored", "plan", "friends",
  "family", "something", "anything", "everything", "morning", "evening", "afternoon", "weekend", "sunday", "monday", "tuesday", "wednesday",
  "thursday", "friday", "saturday", "people", "children", "parents", "outside", "inside", "hours", "timings", "street", "shops", "chennai",
]);

/**
 * Correct likely typos against a vocabulary (single words). Only touches words of 5+ letters that are
 * not already known, share the first letter with the match, and are within the allowed edit distance.
 */
export function correctTypos(text: string, vocab: Set<string>, byFirst: Map<string, string[]>): string {
  return text
    .split(" ")
    .map((tok) => {
      if (tok.length < 5 || vocab.has(tok) || KEEP.has(tok) || /\d/.test(tok)) return tok;
      const max = allowed(tok.length);
      let best: string | null = null;
      let bestD = max + 1;
      let tie = false;
      for (const cand of byFirst.get(tok[0]) ?? []) {
        if (Math.abs(cand.length - tok.length) > max) continue;
        const d = editDistance(tok, cand, max);
        if (d < bestD) {
          best = cand;
          bestD = d;
          tie = false;
        } else if (d === bestD && cand !== best) tie = true;
      }
      return best && bestD <= max && !tie ? best : tok;
    })
    .join(" ");
}

export function buildVocab(words: Iterable<string>) {
  const vocab = new Set<string>();
  for (const w of words) if (w.length >= 3) vocab.add(w);
  const byFirst = new Map<string, string[]>();
  for (const w of vocab) {
    if (w.length < 5) continue;
    const k = w[0];
    byFirst.set(k, [...(byFirst.get(k) ?? []), w]);
  }
  return { vocab, byFirst };
}

/** Closest few names to a message, for "did you mean". */
export function nearestNames(text: string, names: Array<{ key: string; id: string }>, limit = 3): string[] {
  const toks = text.split(" ").filter((t) => t.length >= 4);
  const scored: Array<{ id: string; d: number }> = [];
  for (const n of names) {
    const parts = n.key.split(" ").filter((p) => p.length >= 4);
    let best = 9;
    for (const t of toks) for (const p of parts) best = Math.min(best, editDistance(t, p, 3));
    if (best <= 3) scored.push({ id: n.id, d: best });
  }
  scored.sort((a, b) => a.d - b.d);
  const seen = new Set<string>();
  return scored.filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true))).slice(0, limit).map((s) => s.id);
}
