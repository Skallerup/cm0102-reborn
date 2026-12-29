import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as state from '../src/game/state';
import * as core from '../src/ui/core';
import { StaffScreen } from '../src/ui/screens/Staff';
import { t } from '../src/i18n';
import { cmRolesFor } from '../src/game/cmStaff';
import { staffApproach } from '../src/ui/screens/staffApproach';
import type { GameState, Staff } from '../src/game/types';

vi.mock('../src/analytics', () => ({}));
vi.mock('../src/ui/screens/Club', () => ({}));
vi.mock('../src/ui/screens/StaffClassic', () => ({}));
vi.mock('../src/ui/screens/PlayerClassic', () => ({ ActionMenu: () => null }));

describe.each([2001, 2026])('staff recruitment in the modern view (%i)', (year) => {
  const game = () => ({
    date: `${year}-07-01`, dbKind: 'cm0102', dbYear: year, options: { mode: 'authentic' },
    cmStaffMem: true, userClub: 1, clubs: { 1: { balance: 7000 }, 2: {} },
    staff: { 1: { role: 'assistant', club: 1 } },
  } as unknown as GameState);
  const candidate = {
    role: 'coach', club: 2, wage: 1000, rep: 50, dob: '1960-05-01', cmDbJob: 8,
    expires: `${year}-08-19`,
  } as Staff;

  it('uses the seven remaining weeks, including the exact balance boundary', () => {
    const g = game();
    expect(staffApproach(g, candidate)).toMatchObject({ fee: 7000, disabled: false });
    g.clubs[1].balance--;
    expect(staffApproach(g, candidate)).toMatchObject({ disabled: true, reason: 'staff.noMoney' });
  });

  it('does not use a half-year estimate for a longer contract', () => {
    const g = game();
    g.clubs[1].balance = 40000;
    expect(staffApproach(g, { ...candidate, expires: `${year + 1}-06-30` }))
      .toMatchObject({ fee: 52000, disabled: true });
  });

  it('allows the role picker for a free assistant who can coach, even with an assistant in place', () => {
    const g = game();
    const assistant = { ...candidate, role: 'assistant' as const, club: 0, cmDbJob: 6 };
    expect(cmRolesFor(assistant, g.date)).toContain('coach');
    expect(staffApproach(g, assistant)).toMatchObject({ fee: 0, disabled: false });
  });

  it('avoids an empty role picker and keeps the manager restriction', () => {
    const g = game();
    expect(staffApproach(g, { ...candidate, club: 0, cmDbJob: 0, dob: `${year - 24}-01-01` }).disabled).toBe(true);
    expect(staffApproach(g, { ...candidate, role: 'manager' }).disabled).toBe(true);
  });

  it('renders an enabled offer button on the modern profile with the real screen header', () => {
    const g = game();
    g.nations = [];
    g.staff[3] = { ...candidate, id: 3, first: 'Test', last: 'Coach', club: 0, attrs: {} as Staff['attrs'] };
    const gs = vi.spyOn(state, 'gs').mockReturnValue(g);
    const useGame = vi.spyOn(core, 'useGame').mockReturnValue(g);
    try {
      const html = renderToStaticMarkup(createElement(core.NavProvider, {
        initial: { name: 'staff', id: 3 }, children: createElement(StaffScreen),
      }));
      const buttons = Array.from(html.matchAll(/<button([^>]*)>([^<]*)<\/button>/g));
      const hire = buttons.find(([, , label]) => label === t('staff.hireBtn'));
      expect(hire).toBeDefined();
      expect(hire![1]).not.toContain('disabled');
    } finally {
      useGame.mockRestore();
      gs.mockRestore();
    }
  });
});
