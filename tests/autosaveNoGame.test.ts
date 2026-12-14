// (14/12, "Error: Intet spil indlæst" fra gs() via flushAutosave) autogem uden indlæst spil springes over – kaster ikke
import { describe, expect, it } from 'vitest';
import { flushAutosave, scheduleAutosave } from '../src/game/save';
import { hasGame, setGame } from '../src/game/state';

describe('autogem uden spil', () => {
  it('flushAutosave kaster ikke, når intet spil er indlæst', async () => {
    setGame(null);
    expect(hasGame()).toBe(false);
    scheduleAutosave(10_000);
    await expect(flushAutosave()).resolves.toBeUndefined();
  });
});
