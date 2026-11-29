/** Svaret på action 'interact' er {key, mood} – men applyAction svarer med en streng ('authentic' i ægte tilstand, 'error' for fyldspillere),
 *  og med key '' når originalens bøde (cmFine) kun giver en nyhed. Alt andet end en tekstnøgle må aldrig nå t(). */
export function talkResult(r: unknown): { key: string; mood: string } | null {
  if (!r || typeof r !== 'object') return null;
  const o = r as { key?: unknown; mood?: unknown };
  if (typeof o.key !== 'string' || !o.key) return null;
  return { key: o.key, mood: typeof o.mood === 'string' ? o.mood : 'neutral' };
}
