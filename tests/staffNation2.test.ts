// Stabens anden nationalitet (personpost +0x1e) og yndlingsformation (+0x43) fra databasen – Altafini (3.9.68: Brazil/Italy, +0x43 = 3 = 4-4-2,
// ledig). Originalens profil 1.7.01: "Born 14.5.38 (Age 63). Brazilian/Italian." og Preferred Formation 4-4-2.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cmDualNation } from '../src/game/cmStaff';

const nations = [{ name: 'Brazil' }, { name: 'Italy' }, { name: 'Portugal' }];

describe('fødselslinjens anden nationalitet 0x874d10', () => {
  it('vises uden landskampe, ikke for Portugal eller samme nation', () => {
    expect(cmDualNation({ nation: 0, cmNation2: 1 }, nations)).toBe(1);
    expect(cmDualNation({ nation: 0, cmNation2: 1, cmHid: [0, 0, 0, 0, 0, 0, 0, 0, 3] }, nations)).toBeNull();
    expect(cmDualNation({ nation: 0, cmNation2: 2 }, nations)).toBeNull();
    expect(cmDualNation({ nation: 0, cmNation2: 0 }, nations)).toBeNull();
    expect(cmDualNation({ nation: 0 }, nations)).toBeNull();
  });
  it('world-filen har +0x1e og +0x43 for en ledig ikke-manager (Altafini)', () => {
    const w = JSON.parse(readFileSync('public/data/world-original-3968.json', 'utf8'));
    const row = w.staff.find((r: unknown[]) => r[2] === 'Altafini');
    expect(row).toBeTruthy();
    expect(w.nations[row[14][2]].name).toBe('Italy');
    expect(row[11][23]).toBe(3);
  });
});
