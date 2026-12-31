// CM 01/02: at se en spiller opdaterer hans træning (TRAINING_MANAGER 0x8b1750). Kaldestederne (xref 0x8b1750): profilen 0x870650 (0x879a6a),
// stabsprofilens Playing-del 0x87a510 (0x87a720), trupskærmen 0x456900 (0x45ae98), Squad Numbers/European Squad 0x475520 (0x478d87),
// byttelisten 0x47c180 (0x47fd42), træningsskærmen 0x8b5930 (0x8b79f1) og træningens Ok 0x8b0b40 → 0x8b2250 (0x8b2297) ved ny plads.
// Før besøget viser fx Player Search egenskaberne uden de uger, der er gået siden sidst (originalbilledet 28/10-01: Youssef Acc 12 → 11 efter profilen).
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => {
  const gl = globalThis as Record<string, unknown>;
  const store = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  gl.window ??= Object.assign(globalThis, { addEventListener: () => {}, removeEventListener: () => {}, location: { search: '', hash: '', pathname: '/' } });
  gl.localStorage ??= store; gl.sessionStorage ??= store;
  gl.document ??= { addEventListener: () => {}, documentElement: { dataset: {}, style: {} }, createElement: () => ({ style: {} }), head: { appendChild: () => {} }, body: {} };
});
const seen = vi.hoisted(() => [] as { ids: number[]; site: number; on: boolean }[]);
vi.mock('../src/ui/viewTraining', () => ({ useViewTraining: (ids: readonly number[], site: number, on = true) => { seen.push({ ids: [...ids], site, on }); } }));
vi.mock('react', async (orig) => { // bundbjælken (useSyncExternalStore uden server-snapshot) i renderToString
  const m = await orig<typeof import('react')>(); const useSyncExternalStore = (_s: unknown, get: () => unknown) => get();
  return { ...m, default: { ...m, useSyncExternalStore }, useSyncExternalStore };
});
vi.mock('../src/ui/core', async (orig) => {
  const m = await orig<typeof import('../src/ui/core')>();
  const st = await import('../src/game/state');
  const state: Record<string, unknown> = {};
  const useRouteState = <T,>(key: string, init: T) => { if (!(key in state)) state[key] = init; return [state[key] as T, (v: T) => { state[key] = v; }] as const; };
  return { ...m, useRouteState, useGame: () => (st.hasGame() ? st.gs() : null), useNav: () => ({ route: { name: 'x', state }, nav: () => {}, back: () => {} }) };
});
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { act } from '../src/game/actions';
import { setLang } from '../src/i18n';
import { ClassicSquadNumbers } from '../src/ui/screens/SquadNumbers';
import { ClassicEuroSquad } from '../src/ui/screens/EuroSquad';
import { CmTraining } from '../src/ui/screens/TrainingCm';
import { humanLevels, newHumanSchedules, playerSlot } from '../src/game/cmTraining';
import { trainingLoad } from '../src/game/cmFitness';
import { newsDue } from '../src/ui/screens/newsRespond';

const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const eng = world.nations.findIndex((x) => x.name === 'England');
const club = world.clubs.find((c) => c[1] === 'Wrexham')![0];

describe('ClassicSquadNumbers – numre fra tidligere klubber', () => {
  const draft = (missing = false) => {
    const html = renderToString(createElement(ClassicSquadNumbers, { missing }));
    return Object.fromEntries([...html.matchAll(/data-pid="(\d+)"[^>]*>(\d*)<\/span>/g)].map(([, id, n]) => [id, Number(n)]));
  };

  it('foreslår unikke numre uden at ændre truppen før Submit og frigiver Fortsæt', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs(), ps = squad(club).filter(p => !p.reserves);
    ps.forEach((p, i) => { p.number = [7, 7, 2, 100][i]; });
    for (const n of g.news) n.read = true;
    g.clubs[club].sqnDue = g.season;
    g.news.unshift({ id: g.nextId.news++, date: g.date, read: true, cat: 'general', key: 'sqn.request', params: {} });
    const nums = draft();
    expect(Object.keys(nums)).toHaveLength(ps.length);
    expect(ps.slice(0, 4).map(p => p.number)).toEqual([7, 7, 2, 100]);
    expect(nums[ps[2].id]).toBe(2);
    expect(nums[ps[4].id]).toBe(0);
    expect(newsDue(g)?.key).toBe('sqn.request');
    expect(act({ t: 'squadNumbers', nums })).toBe('ok');
    expect(newsDue(g)).toBeUndefined();
    const assigned = ps.map(p => p.number).filter(Boolean);
    expect(assigned).toContain(7);
    expect(new Set(assigned).size).toBe(4);
  });

  it('respekterer låste numre uden for kamptruppen, også når de kolliderer med en udtaget spiller', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs(), ps = squad(club).filter(p => !p.reserves);
    g.tactic!.lineup = ps.slice(0, 11).map(p => p.id);
    g.tactic!.bench = [];
    ps.forEach((p, i) => { p.number = i === 0 || i === 11 ? 9 : undefined; });
    const nums = draft(true);
    expect(Object.keys(nums)).toHaveLength(11);
    expect(Object.values(nums)).not.toContain(9);
    expect(new Set(Object.values(nums)).size).toBe(11);
    expect(act({ t: 'squadNumbers', nums })).toBe('ok');
    expect(ps[11].number).toBe(9);
  });
});

describe('viewPlayers (0x8b1750 ved visning)', () => {
  it('bringer de viste spilleres træning op til ugetælleren – én gang', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const ps = Object.values(g.players).filter((p) => p.cmInt && p.club && p.club !== g.userClub && !p.regen).slice(0, 40);
    expect(ps.length).toBeGreaterThan(0);
    g.cmTrainWeek = ((g.cmTrainWeek ?? 0) + 6) & 0xffff;
    const before = ps.map((p) => JSON.stringify(p.attrs));
    act({ t: 'viewPlayers', pids: ps.map((p) => p.id), site: 0x879a6a });
    for (const p of ps) expect(p.cmTrain?.w).toBe(g.cmTrainWeek);
    expect(ps.some((p, i) => JSON.stringify(p.attrs) !== before[i])).toBe(true);
    const after = ps.map((p) => JSON.stringify(p.attrs));
    act({ t: 'viewPlayers', pids: ps.map((p) => p.id), site: 0x879a6a });
    expect(ps.map((p) => JSON.stringify(p.attrs))).toEqual(after);
  });

  it('skærmene kalder for de viste spillere med deres kaldested', async () => {
    await setLang('en');
    const g = gs();
    const own = squad(g.userClub).filter((p) => !p.reserves).map((p) => p.id).sort();
    const at = (site: number) => seen.filter((x) => x.site === site && x.on);
    seen.length = 0; renderToString(createElement(ClassicSquadNumbers, {}));
    expect(at(0x478d87).at(-1)!.ids.slice().sort()).toEqual(own);                    // Squad Numbers 0x475520
    seen.length = 0; renderToString(createElement(ClassicEuroSquad, { onClose: () => {} }));
    expect(at(0x478d87).at(-1)!.ids.length).toBe(squad(g.userClub).length);            // European Squad 0x475520 (hele truppen)
    // før kampen (0x474e00 → tilstand 1 med kamp): kun kamptruppen (0x8972c0-pladsen < 11 + udskifterne, 0x478d0b–0x478d6d)
    const ids = squad(g.userClub).filter((p) => !p.reserves).map((p) => p.id);
    const xi = ids.slice(0, 11), bench = ids.slice(11, 18);
    g.tactic!.lineup = xi.slice(); g.tactic!.bench = bench.slice();
    seen.length = 0; renderToString(createElement(ClassicSquadNumbers, { missing: true }));
    expect(at(0x478d87).at(-1)!.ids.slice().sort()).toEqual([...xi, ...bench.slice(0, 5)].sort());
    // European Squad (tilstand 2): intet filter – hele listen (0x478d0b springer filteret over)
    seen.length = 0; renderToString(createElement(CmTraining));
    expect(at(0x8b79f1).at(-1)!.ids.length).toBe(squad(g.userClub).filter((p) => !p.virtual).length); // træningsskærmen 0x8b5930
  });

  it('træningens Ok: ny plads → 0x8b1750 med den gamle plads først (0x8b2250), uændret plads → intet', () => {
    const g = gs();
    const ps = squad(g.userClub).filter((p) => p.cmInt).slice(0, 2);
    act({ t: 'viewPlayers', pids: ps.map((p) => p.id), site: 0x8b79f1 });
    g.cmTrainWeek = ((g.cmTrainWeek ?? 0) + 4) & 0xffff;
    const [a, b] = ps;
    const slotB = playerSlot(g, b);
    const newA = playerSlot(g, a) === 2 ? 3 : 2;
    act({ t: 'cmTraining', sched: g.clubs[g.userClub].cmSched ?? newHumanSchedules(), assign: [[a.id, newA], [b.id, slotB]], coaches: [] });
    expect(a.cmTrain?.w).toBe(g.cmTrainWeek);
    expect(a.cmTrain?.s).toBe(newA);
    expect(b.cmTrain?.w).not.toBe(g.cmTrainWeek);
    // 0x62c660: belastningen +0x1e følger den nye plads' skema (0x8b4f60) med det samme
    if (a.cmFit) expect(a.cmFit.load).toBe(trainingLoad(a, true, humanLevels(g, a)));
  });
});
