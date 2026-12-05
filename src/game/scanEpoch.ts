// Tæller for ændringer, originalens levende hukommelse ser med det samme: lejeaftaler (spillerens +0x39-lejer / Contract-posten) og stabens
// klubskift (staff +0x4/klubbens stabslister). cmWageGame.ts scanOf's genbrug inden for samme dag nøgles på den, så en lejeaftale eller et
// stabsskift i løbet af dagen ses af det næste kald – som i originalen (ingen forsinkelse til næste dag).
let n = 0;
export function bumpScan(): void { n++; }
export function scanEpoch(): number { return n; }
