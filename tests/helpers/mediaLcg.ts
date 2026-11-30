// Kontrollens rand-følge for mediekæden (scripts/cm-media-check.ts, scripts/cm-media-emu.py, tests/cmMediaGame.test.ts): samme tal i porten
// og i unicorn (krogen på 0x90cfc0). n = 0 → 0, negativt n → −(0..|n|−1) som 0x90cfc0.
export function lcgRand(seed: number): (n: number) => number {
  let s = seed & 0x7fffffff;
  return (n: number) => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    if (!n) return 0;
    const r = (s >>> 16) % Math.abs(n);
    return n < 0 ? -r : r;
  };
}
