// Pressehistorien (0x72d270 del A, src/ui/cmMediaNews.ts): faste pladser → forventet engelsk tekst. Strengvalget pr. type × variant ×
// lokal/udenlandsk er kørt af i unicorn (hele exe'en på dagsbilledet k-2001-10-13, Everton = lokal for en engelsk manager, Roma = udenlandsk).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { CM_MEDIA_STORY, cmBdd2aPick, cmBdd33Pick, cmBdd34Pick, cmBdd34Star, cmBdd2f31Pick, cmBddBody, cmBddHideClub, cmBddHeadKey, cmBddPick, cmBddReply, cmMediaStoryBody, cmMediaTypeName, cmPlayerDesc } from '../src/ui/cmMediaNews';
import { en } from '../src/i18n/en';
import { STORY_TEXT, storyHeadline } from '../src/game/cmStoriesGame';
import { cmBdd33HeadKey, cmBdd34HeadKey, cmBddTypeHeadKey } from '../src/game/cmStory34';
import type { GameState, NewsItem } from '../src/game/types';

const g = {
  clubs: { 1: { name: 'Everton', short: 'Everton', nation: 0 }, 2: { name: 'AS Roma', short: 'Roma', nation: 1 }, 3: { name: 'Arsenal', short: 'Arsenal', nation: 0 } },
  nations: [{ name: 'England', adj: 'English' }, { name: 'Italy', adj: 'Italian' }],
  userClub: 1, manager: { nation: 0 },
} as unknown as GameState;
const story = (p: Record<string, string | number>) => cmMediaStoryBody(g, { params: { player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', mgrLast: 'Smith', mk: 1, ...p } } as unknown as NewsItem);

describe('pressehistorien 0x72d270 del A', () => {
  it('leveringen (cmStoriesGame STORY_TEXT) sender kun typer med tekst – fx 0x23 fra trin 5j ingen tom nyhed', () => {
    expect([...STORY_TEXT].sort((a, b) => a - b)).toEqual(Object.keys(CM_MEDIA_STORY).map(Number).sort((a, b) => a - b));
  });
  it('alle strenge findes på engelsk, og ingen pladsholder står tilbage', () => {
    for (const [t, tab] of Object.entries(CM_MEDIA_STORY))
      for (let v = 0; v < tab.length + 2; v++)
        for (const club of [1, 2]) {
          for (const k of tab[Math.min(v, tab.length - 1)]) expect(en[`cmmn.${k}`], k).toBeTruthy();
          const s = story({ t: Number(t), v, club, rival: 3, rivalMgr: 'Arsène Wenger' });
          expect(s, `${t}/${v}/${club}`).not.toMatch(/[{}<>]|cmmn\./);
        }
  });
  it('medietypens navn: lokalt ordet, udenlandsk med nationaliteten', () => {
    expect(cmMediaTypeName(g, 1, 1, true)).toBe('national newspaper');
    expect(cmMediaTypeName(g, 1, 2, false)).toBe('Italian national newspaper');
    expect(cmMediaTypeName(g, 3, 1, true)).toBe('national radio station');
    expect(cmMediaTypeName(g, 3, 2, false)).toBe('Italian radio station');
    expect(cmMediaTypeName(g, 7, 2, false)).toBe('Italian website');
    expect(cmMediaTypeName(g, 0, 1, true)).toBe('website');
    expect(cmMediaTypeName(g, 1, 1, true, 'The Sun')).toBe('The Sun');
  });
  it('type 0xe (målmandens form): lokal og udenlandsk variant 0', () => {
    expect(story({ t: 0xe, v: 0, club: 1 })).toBe("A national newspaper has run a column indicating that Marc Vaughan's inconsistent form is costing Everton dearly.");
    expect(story({ t: 0xe, v: 0, club: 2 })).toBe("An Italian national newspaper has run a column indicating that Marc Vaughan's inconsistent form is costing Roma dearly.");
    expect(story({ t: 0xe, v: 9, club: 2 })).toBe("A media pundit has questioned whether Roma's Marc Vaughan can still command the respect of his teammates after his recent erratic displays.");
  });
  it('type 0x23 (reserven, 0x5cff53): variantvalget som unicorn (0x72da96: 0 lokal a23d38/udenlandsk a23c40, 1 a23e0c, 2 a23efc, ellers a23ffc)', () => {
    expect(story({ t: 0x23, v: 0, club: 1 })).toBe("Everton's Marc Vaughan has told the press that he cannot believe a player of his ability and experience could be seemingly forgotten about for so long by his manager.");
    expect(story({ t: 0x23, v: 0, club: 2 })).toBe("Roma's Marc Vaughan has told the Italian press that he cannot believe a player of his ability and experience could be seemingly forgotten about for so long by his manager.");
    expect(story({ t: 0x23, v: 1, club: 2 })).toMatch(/^Roma's Marc Vaughan has told a journalist that he is fed up/);
    expect(story({ t: 0x23, v: 2, club: 1 })).toMatch(/^Everton's Marc Vaughan has voiced his current frustration/);
    expect(story({ t: 0x23, v: -1, club: 1 })).toMatch(/^Marc Vaughan has been quoted by a national newspaper as saying .* value to Everton\.$/s);
    expect(storyHeadline(0x23, 2)).toBe('a18e14');
  });
  it('type 8 (igen for sent til træning, 0x4194e0): som unicorn (0x72f0fe: v 0 lokal a20244/udenlandsk a20174, ellers a202f8; overskrift a18ad4)', () => {
    expect(story({ t: 8, v: 0, club: 1 })).toBe("A media pundit has said that he would never put up with Marc Vaughan's lax attitude towards training if he managed Everton.");
    expect(story({ t: 8, v: 0, club: 2 })).toBe("A media pundit in Italy has said that he would never put up with Marc Vaughan's lax attitude towards training if he managed Roma.");
    expect(story({ t: 8, v: 3, club: 1 })).toBe("A national newspaper reports that Marc Vaughan's lax attitude towards training is setting a bad example for the youngsters at Everton.");
    expect(story({ t: 8, v: -1, club: 2, mk: 5 })).toBe("An Italian magazine reports that Marc Vaughan's lax attitude towards training is setting a bad example for the youngsters at Roma.");
    expect(storyHeadline(8, 0)).toBe('a18ad4');
    // del B (seerens klub, 0x731270) svar 1 a1ab14 / 2 a1b674; del C (anden klub) 1 a195e0 / 2 a1a440 – unicorn run72d270(h)
    const gs = { ...g, cmStories: true } as unknown as GameState;
    const storyR = (p: Record<string, string | number>) => cmMediaStoryBody(gs, { params: { player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', mgrLast: 'Smith', mk: 1, ...p } } as unknown as NewsItem);
    expect(storyR({ t: 8, v: 0, club: 1, ans: 1 })).toMatch(/\n\nYou have told the press that this an internal club matter and have no further comment\.$/);
    expect(storyR({ t: 8, v: 0, club: 1, ans: 2 })).toMatch(/\n\nYou have told the press that if he doesn't apply himself better, then his future at the club will be in the balance\.$/);
    expect(storyR({ t: 8, v: 0, club: 2, ans: 2 })).toMatch(/\n\nHis manager Walter Smith said if Vaughan fails to apply himself better his future at the club will be in the balance\.$/);
  });
  it('type 2 (pladsen i truppen) med medietypen og a/an', () => {
    expect(story({ t: 2, v: 3, club: 1 })).toBe("A national newspaper has raised doubts over Marc Vaughan's claims for a place in the Everton squad.");
    expect(story({ t: 2, v: 0, club: 2, mk: 5 })).toBe("An Italian magazine has raised doubts over Marc Vaughan's claims for a place in the Roma squad.");
  });
  it('type 9 (dårligt køb): rivalen og hans manager', () => {
    expect(story({ t: 9, v: 0, club: 2, rival: 3, rivalMgr: 'Arsène Wenger' })).toBe('Arsenal boss Arsène Wenger has been quoted in the Italian press as saying that while he believes Marc Vaughan to be a quality player, he cannot see him doing the business under the current regime at Roma.');
    expect(story({ t: 9, v: 1, club: 1, rival: 3, rivalMgr: 'Arsène Wenger' })).toBe("Arsenal supremo Arsène Wenger is quoted as being 'highly amused' at Everton's recent purchase of Marc Vaughan.");
  });
  it('type 0x22 og 0x21 (manageren): navn og efternavn', () => {
    expect(story({ t: 0x22, v: 1, club: 1 })).toBe('Everton manager Walter Smith has come under fire from one of his own players.\n\nMarc Vaughan claims he does not believe Smith has what it takes to motivate the players and needs to improve his communication skills.');
    expect(story({ t: 0x21, v: 2, club: 1 })).toBe('Marc Vaughan has blamed his recent dip in form on manager Walter Smith.\n\nVaughan said that he would never find his best form while Smith remained at the club.');
  });
  it('type 0: ni varianter, standardgrenen ved negativ/stor variant', () => {
    expect(story({ t: 0, v: 5, club: 2 })).toBe("A radio debate raged in Italy over the reason Roma's manager Walter Smith persists in playing Marc Vaughan when it is obvious that he isn't producing the goods on the pitch.");
    expect(story({ t: 0, v: 8, club: 1 })).toBe("A national newspaper has suggested that Marc Vaughan's poor movement is leaving the Everton midfield short of attacking outlets.");
    expect(story({ t: 0, v: -1, club: 1 })).toBe(story({ t: 0, v: 8, club: 1 }));
    expect(story({ t: 0x20, v: 0, club: 1 })).toMatch(/^An Everton supporters' club spokesman/);
  });
});

// NewsItem 0xbdd typerne 0x2f (0x749b63) og 0x31 (0x745ed9): strengvalget mod unicorn (tests/fixtures/cm-bdd2f31-744f80.json)
describe('0xbdd typerne 0x2f og 0x31 (0x744f80)', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/cm-bdd2f31-744f80.json', import.meta.url), 'utf8')) as {
    pick: [number, number, number, number, number, number, string][]; head: [number, number, number, string][] };
  it('brødtekstens streng (260 kald) og overskriften (16)', () => {
    for (const [tp, v, st, sc, c4, s0, k] of fx.pick) expect(cmBdd2f31Pick(tp, v, st, sc, c4, s0), JSON.stringify([tp, v, st, sc, c4])).toBe(k);
    for (const [tp, v, s0, k] of fx.head) expect(cmBddTypeHeadKey(tp, v, s0)).toBe(k);
  });
});

// NewsItem 0xbdd type 0x2a (den unge spiller, 0x746851): strengvalget mod unicorn (tests/fixtures/cm-bdd2a-744f80.json; 908 Everton = lokal)
describe('0xbdd type 0x2a «Youngster X praised» (0x744f80)', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/cm-bdd2a-744f80.json', import.meta.url), 'utf8')) as {
    pick: [number, number, number, string][]; head: [number, number, number, string][]; desc: [number, number, number, string][] };
  it('brødtekstens streng (40), overskriften (80) og beskrivelsen kun fra variant 2 (20)', () => {
    for (const [v, c4, l, k] of fx.pick) expect(cmBdd2aPick(v, l === 1), `${v}/${c4}`).toBe(k);
    for (const [tp, v, s0, k] of fx.head) expect(cmBddTypeHeadKey(tp, v, s0), `${v}/${s0}`).toBe(k);
    for (const [v, F, w, k] of fx.desc) {
      expect(cmBdd2aPick(v, true)).toBe(k);
      if (F) expect(Number(v >= 2 && cmPlayerDesc(8248, 672, F, 19, 0) !== ''), `${v}/${F}`).toBe(w);
    }
  });
  it('teksten bygges på engelsk', () => {
    for (const [, , , k] of fx.pick) expect(en[`cmbb.${k}`], k).toBeTruthy();
    for (const [, , , k] of fx.head) expect(en[`cmbh.${k}`], k).toBeTruthy();
    const body = (p: Record<string, string | number>) => cmBddBody(g,
      { params: { t: 0x2a, player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', mk: 1, m: 0x240, s0: 196, a18: 19, b22: 0, F: 0, ...p } } as unknown as NewsItem);
    expect(body({ v: 1, club: 1 })).toMatch(/^Everton .+ Marc Vaughan has been heralded by the media as an exciting prospect for the future\.$/);
    expect(body({ v: 2, club: 2 })).toMatch(/^An exciting future lies ahead for Roma's .+ Marc Vaughan according to one of Italy's daily newspapers\./);
    expect(body({ v: 3, club: 2 })).toMatch(/^[A-Z].+ Marc Vaughan has been touted .+ journalists in Italy\.\n\nThe talented Roma youngster is said/);
  });
});

// NewsItem 0xbdd (0x744f80, type 0x2b): strengvalget mod unicorn-afkørslen (tests/fixtures/cm-bdd-744f80.json; club4 1256 = Liverpool = lokal)
describe('den positive historie 0xbdd (0x744f80 type 0x2b)', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/cm-bdd-744f80.json', import.meta.url), 'utf8')) as {
    pick: [number, number, number, number, string][]; head: [number, number, string][]; reply: [number, number, number, number, string][];
    desc: [number, number, number, number, number, string][] };
  it('brødtekstens streng (440 kald), overskriften (33) og svaret (80)', () => {
    for (const [v, F, l, c4, k] of fx.pick) expect(cmBddPick(v, F, l === 1, c4)[0], `${v}/${F}/${c4}`).toBe(k);
    for (const [v, s0, k] of fx.head) expect(cmBddHeadKey(v, s0)).toBe(k);
    for (const [own, s13, age, pm, k] of fx.reply) expect(cmBddReply(own === 1, s13, age, pm !== 0)).toBe(k);
  });
  it('0x5465a0 spillerens beskrivelse (600 kald)', () => {
    for (const [sid, m, F, age, b22, w] of fx.desc) expect(cmPlayerDesc(sid, m, F, age, b22), `${sid}/${m}/${F}`).toBe(w);
  });
  it('alle nøgler findes på engelsk, og teksten bygges', () => {
    for (const [, , , , k] of fx.pick) expect(en[`cmbb.${k}`], k).toBeTruthy();
    for (const [, , , , , w] of fx.desc) if (w) expect(en[`cmbw.${w}`], w).toBeTruthy();
    const body = (p: Record<string, string | number>) => cmBddBody({ ...g, leagues: { pl: { name: 'English Premier Division' } } } as unknown as GameState,
      { params: { t: 0x2b, player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', mk: 1, m: 0x240, s0: 196, a18: 25, b22: 0, ...p } } as unknown as NewsItem);
    expect(body({ v: 1, F: 0, club: 1, c4: 0 })).toBe("Everton's Marc Vaughan is at the very top of his form according to a newspaper column written by a well respected ex-professional.");
    expect(body({ v: 0, F: 0, club: 2, c4: 0 })).toBe('Various journalists in Italy have been hailing the performances of Roma forward Marc Vaughan.\n\nHis recent displays have also attracted praise from rival managers and players.');
    // v ≥ 4 uden kvaliteter → beskrivelsen 0x5465a0 (F & 0x40000: 'free-scoring midfielder' for en midtbanespiller), så v = klub % 4
    expect(body({ v: 5, F: 0x40000, m: 0x10, club: 1, c4: 4 })).toMatch(/of Everton free-scoring midfielder Marc Vaughan\./);
    expect(body({ v: 1, F: 0, club: 1, c4: 0, own: 1, s13: 3 })).toMatch(/\n\nYou have chosen not to reply to this press statement\.$/);
    expect(body({ v: 1, F: 0, club: 1, c4: 0, own: 0, s13: 2, age: 36 })).toMatch(/Manager Walter Smith indicated that Vaughan has been performing as well as any of the younger players/);
  });
});

// NewsItem 0xbdd type 0x34 (0x744f80 → 0x746bd1–0x7483d2): strengvalget mod unicorn (tests/fixtures/cm-bdd34-744f80.json; base34.json = Brasilien
// mod Tyskland, VM 404) over varianten × målene (0x1a/0x1b) × klubben (0x1d) × skiftet (0x1e) × interessen (0x21) × straffesparkene (0x28)
describe('den positive historie 0xbdd type 0x34 (spilleren stråler ved en slutrunde)', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/cm-bdd34-744f80.json', import.meta.url), 'utf8')) as {
    pick: [number, number, number, number, number, number, number, string[]][]; head: [number, number, string][] };
  it('brødtekstens strenge (720 kald) og overskriften (81)', () => {
    expect(fx.pick.length).toBe(720);
    for (const [v, o, p, cl, sg, it, pen, k] of fx.pick) expect(cmBdd34Pick(v, o, p, cl, sg, it, pen), `${v}/${o}-${p}/${cl}/${sg}/${it}/${pen}`).toEqual(k);
    for (const [v, s0, k] of fx.head) expect(cmBdd34HeadKey(v, s0), `${v}/${s0}`).toBe(k);
    expect([0, 1, 2, 3, -1].map((v) => cmBdd34Star(v, 0))).toEqual(['a434f0', 'a43500', 'a43510', 'a43518', 'a43518']);
  });
  it('den fælles 0x745332: klubben skjules uden skifte/interesse ved staff-id % 4 ≠ 0 og klubbens land = menneskets (klubs land / nationalitet)', () => {
    const { hide } = fx as unknown as { hide: [number, number, number, number, number, number, number, number, number, number, string[]][] };
    expect(hide.length).toBe(1152);
    for (const [v, o, p, cl, sg, it, pen, s0, nh, cloc, k] of hide)
      expect(cmBdd34Pick(v, o, p, cmBddHideClub(sg, it, s0, !!cloc) ? -1 : cl, sg, it, pen), JSON.stringify([v, o, p, cl, sg, it, pen, s0, nh, cloc])).toEqual(k);
    expect(hide.some((r) => r[8] && r[9] && r[7] % 4 && !r[4] && !r[5])).toBe(true);    // uden klub: nationaliteten (0x745386)
  });
  it('alle nøgler findes på engelsk, og teksten bygges', () => {
    for (const [, , , , , , , ks] of fx.pick) for (const k of ks) expect(en[`cmbb.${k}`], k).toBeTruthy();
    const body = (p: Record<string, string | number>) => cmBddBody({ ...g, nations: [...g.nations, { name: 'Brazil' }, { name: 'Germany' }] } as unknown as GameState,
      { params: { t: 0x34, player: 'Marc Vaughan', playerLast: 'Vaughan', m: 0x240, s0: 196, a18: 25, b22: 0, F: 0, cnat: 'Brazil', onat: 'Germany', comp: 'FIFA World Cup', st: 0, rd: 0, ...p } } as unknown as NewsItem);
    expect(body({ v: 0, g0: 2, g1: 0, hc: 1, cl: 1 })).toBe("Marc Vaughan shone in Brazil's 2-0 FIFA World Cup win against Germany.\n\nForward Vaughan, who plays for Everton, has been hailed as one of the stars of this year's tournament.");
    expect(body({ v: 3, g0: 1, g1: 1, hc: 1, cl: 2, pen: 2 })).toBe('After Brazil played out a 1-1 FIFA World Cup draw with Germany, their forward Marc Vaughan was named by former star Johan Cruyff as one of the stars of the tournament.\n\nVaughan currently plays in Italy for Roma.\n\nBrazil eventually lost the match on penalties.');
    expect(body({ v: 1, g0: 0, g1: 3, hc: 0 })).toBe("After Marc Vaughan starred in Brazil's 3-0 FIFA World Cup draw with Germany, he was being hailed as one of the best players in the competition by pundits all over the world.");
  });
});

// NewsItem 0xbdd type 0x33 (0x744f80 → 0x7483d2–0x74948e): strengvalget mod unicorn (tests/fixtures/cm-bdd33-744f80.json; base33 = Brasiliens spiller,
// menneskets Everton/England) over varianten × værterne (0x1b/0x1c) × stjernen (0x17) × stjernens klub (0x1f) × klubben (0x12) × skiftet (0x13) ×
// interessen (0x16) × staff-id × lokalt medie
describe('den positive historie 0xbdd type 0x33 (landsholdsspilleren før en slutrunde)', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures/cm-bdd33-744f80.json', import.meta.url), 'utf8')) as {
    pick: [number, number, number, number, number, number, number, number, number, number, number, number, string[]][]; head: [number, number, string][] };
  it('brødtekstens strenge (2472 kald) og overskriften (56)', () => {
    expect(fx.pick.length).toBe(2472);
    for (const [v, own, h1, h2, star, sc, cl, sg, it, s0, loc, cloc, k] of fx.pick)
      expect(cmBdd33Pick(v, own, h1, h2, star, sc > -1 && sc < 5000, cl, sg, it, s0, !!loc, !!cloc), JSON.stringify([v, own, h1, h2, star, sc, cl, sg, it, s0, loc, cloc])).toEqual(k);
    for (const [v, s0, k] of fx.head) expect(cmBdd33HeadKey(v, s0), `${v}/${s0}`).toBe(k);
  });
  it('alle nøgler findes på engelsk', () => {
    for (const r of fx.pick) for (const k of r[12]) expect(en[`cmbb.${k}`], k).toBeTruthy();
    expect(en['cmbh.a39734']).toBe('{playerLast} tipped to shine on world stage');
  });
});
