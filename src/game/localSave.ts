import type { GameState, HumanSlot } from './types';

const record = (v: unknown) => v !== null && typeof v === 'object' && !Array.isArray(v);
function validPerson(p: GameState | HumanSlot): boolean {
  return record(p.manager) && typeof p.manager.name === 'string' &&
    Array.isArray(p.manager.history) && Array.isArray(p.manager.trophies) && record(p.board) && record(p.knowledge) &&
    Array.isArray(p.savedTactics) && Array.isArray(p.shortlist) && Array.isArray(p.jobOffers) &&
    Array.isArray(p.news) && p.news.every(record);
}

// Lokale AI-spil har også managerpladser, men ingen server. Ranking opretter
// 'host', addBot opretter resten. Online har egne pid'er og lastActionIdx.
export function canSaveLocal(g: GameState, stored = false): boolean {
  if (g.draft || g.lastActionIdx !== undefined) return false;
  const slots = g.humans;
  if (slots === undefined || (Array.isArray(slots) && !slots.length)) return !g.localMp && !g.active;
  if (g.localMp !== true || !Array.isArray(slots) || slots.length > 12 || g.active !== 'host') return false;
  if (!validPerson(g)) return false;
  const seen = new Set<string>(), clubs = new Set<number>();
  for (const [i, h] of slots.entries()) {
    if (!h || typeof h.pid !== 'string' || typeof h.name !== 'string' || seen.has(h.pid)) return false;
    seen.add(h.pid);
    if (!i) {
      if (h.pid !== 'host' || h.bot !== undefined || (stored && h.userClub !== g.userClub)) return false;
    } else if (!/^bot-\d+-\d+$/.test(h.pid) ||
      !['ambitious', 'developer', 'trader', 'pragmatic'].includes(h.bot?.style ?? '')) return false;
    // Værtspladsen kan være forældet indtil serializeBytes kalder stash.
    // I en gemt fil skal den allerede passe til spillets aktive klub.
    const person = !i && !stored ? g : h;
    const cid = person.userClub;
    if (!Number.isSafeInteger(cid) || cid < 0 || (cid && (!g.clubs?.[cid] || clubs.has(cid)))) return false;
    if (cid) clubs.add(cid);
    if ((i || stored) && !validPerson(h)) return false;
  }
  return true;
}
