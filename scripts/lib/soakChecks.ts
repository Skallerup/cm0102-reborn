import type { Player } from '../../src/game/types';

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
