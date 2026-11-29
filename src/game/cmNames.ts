// Originalens navnevalg for nye personer: 0x539c60 (fornavn) og 0x53a1b0 (efternavn) med C-bibliotekets rand (0x946a04, frøet [0xad6c30]).
//   Landets liste: [0xae2338] + 0x24·land: +0 fornavnenes start, +4 efternavnenes start, +0x18/+0x1c antal (first/second_names.dat i filens
//   rækkefølge, poster pr. land samlet). Over 100 navne: 20 forsøg idx = start + rand()·antal / 0x8000 (64-bit), behold den med størst
//   +0x3b (signed byte; navnets hyppighed i databasen) – strengt større, start −1, så negative aldrig vælges. Fornavne på ét tegn eller med
//   '.' springes over (0x539d0e/0x539d23). Intet valgt → tabellens post 0.
//   Spilstarten: 0x90d0a0 (spillets talrække) kalder srand(frø) og trækker to rand() (0x90d0d0/0x90d0ea); oraklet (frø 1) viser, at
//   0x527240's genererede stab er de næste CRT-træk (355 af 355 navne ens, daysnap s1-3.9.60-e1 14/7-01).
// Ikke porteret: lande med ≤ 100 navne (regionstabellen +0x77 / springtabel 0x53a060 og efternavnets 0x53a28a) – her vender null tilbage.

/** MSVC rand/srand (0x9469fa/0x946a04) */
export class Crt {
  s: number;
  constructor(seed: number) { this.s = seed >>> 0; }
  rand(): number { this.s = (Math.imul(this.s, 214013) + 2531011) >>> 0; return (this.s >>> 16) & 0x7fff; }
}

/** CRT-tilstanden efter 0x90d0a0(frø): srand(frø) + 2 træk */
export function crtAfterRngInit(seed: number): Crt { const c = new Crt(seed); c.rand(); c.rand(); return c; }

export type NameList = [string, number[], string, number[]];
const split = new WeakMap<NameList, [string[], string[]]>();
const parts = (l: NameList): [string[], string[]] => {
  let p = split.get(l);
  if (!p) { p = [l[0] ? l[0].split('|') : [], l[2] ? l[2].split('|') : []]; split.set(l, p); }
  return p;
};

const pick20 = (crt: Crt, counts: number[]): number => {
  const n = counts.length;
  let best = -1, at = -1;
  for (let t = 0; t < 20; t++) {
    const i = Math.floor((crt.rand() * n) / 0x8000);
    const c = counts[i];
    if (c > best) { best = c; at = i; }
  }
  return at;
};

/** 0x539c60(land) – fornavnet; null = landet har ≤ 100 fornavne (ikke porteret) */
export function firstName0x539c60(crt: Crt, l: NameList | undefined, zero: string): string | null {
  if (!l || l[1].length <= 100) return null;
  const i = pick20(crt, l[1]);
  return i < 0 ? zero : parts(l)[0][i];
}

/** 0x53a1b0(land) – efternavnet; null = landet har ≤ 100 efternavne (ikke porteret) */
export function secondName0x53a1b0(crt: Crt, l: NameList | undefined, zero: string): string | null {
  if (!l || l[3].length <= 100) return null;
  const i = pick20(crt, l[3]);
  return i < 0 ? zero : parts(l)[1][i];
}
