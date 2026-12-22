import type { Player } from '../../src/game/types';

/** cmVirtual sætter CA og PA til samme signed word, som også kan være nul eller negativt. */
export function virtualRating(p: Pick<Player, 'virtual' | 'ca' | 'pa'>): boolean {
  return !!p.virtual && Number.isInteger(p.ca) && p.ca >= -32768 && p.ca <= 0 && p.pa === p.ca;
}

/** Begræns eksempler pr. målepunkt, aldrig optællingen eller senere sæsoners plads. */
export function findings(prefix: string, limit = 40) {
  let total = 0, count = 0;
  const examples: string[] = [];
  return {
    add(message: string) {
      total++;
      count++;
      if (examples.length < limit) examples.push(`${prefix} ${message}`);
    },
    flush(label: string, out: (line: string) => void = console.log) {
      for (const line of examples) out(line);
      if (count > examples.length) out(`${label}: ${count - examples.length} yderligere ${prefix} (medregnet i alt)`);
      examples.length = count = 0;
    },
    get total() { return total; },
  };
}

/** Kontrollér det rå indeks – squad() filtrerer netop de forældede id'er fra. */
export function checkSquads(
  players: Record<number, Pick<Player, 'id' | 'club'>>,
  clubs: Record<number, unknown>,
  squads: [number, number[]][],
  fail: (reason: string) => void,
) {
  const listed = new Set<number>();
  for (const [club, ids] of squads) {
    if (ids.length && !clubs[club]) fail(`trup for ukendt klub ${club}`);
    for (const id of ids) {
      const p = players[id];
      if (!p) fail(`ukendt spiller ${id} i trup ${club}`);
      else if (!club || p.club !== club) fail(`spiller ${id} i trup ${club}, tilhører ${p.club}`);
      else if (listed.has(id)) fail(`spiller ${id} gentaget i trup ${club}`);
      else listed.add(id);
    }
  }
  for (const p of Object.values(players)) {
    if (p.club && !listed.has(p.id)) fail(`spiller ${p.id} mangler i trup ${p.club}`);
  }
}

export function checkSeasons(first: number, requested: number, reached: number, changes: number) {
  if (reached !== first + requested || changes !== requested) {
    return `ufuldstændigt forløb: ${changes}/${requested} sæsonskifter, nåede ${reached}, forventede ${first + requested}`;
  }
}
