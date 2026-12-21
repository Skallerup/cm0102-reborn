// ?play=1 er fortsat den almindelige menu. Kun eksplicitte sæsonlinks
// starter et nyt forløb, og ingen af dem sletter markøren for et gemt spil.
export function kickoff(search = location.search) {
  const q = new URLSearchParams(search);
  const db = q.get('play');
  if (db !== 'original' && db !== 'modern') return null;
  return { db: db as 'original' | 'modern', club: q.get('club')?.trim().slice(0, 100) || '' };
}
