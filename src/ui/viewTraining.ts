// CM 01/02: skærmene opdaterer de viste spilleres træning (TRAINING_MANAGER 0x8b1750(staff, 0) – cmFitnessGame.ts cmTrainOnView).
// Kaldestederne: profilen 0x870650 (0x879a6a) og stabsprofilens spillerdel 0x87a510 (0x87a720) i Playing-tilstand, trupskærmen 0x456900
// (0x45ae98), Squad Numbers/European Squad 0x475520 (0x478d87), byttelisten 0x47c180 (0x47fd42) og træningsskærmen 0x8b5930 (0x8b79f1) –
// hver spiller i den viste liste.
import { useEffect } from 'react';
import { act } from '../game/actions';

export function useViewTraining(ids: readonly number[], site: number, on = true): void {
  const key = on ? ids.join(',') : '';
  useEffect(() => { if (key) act({ t: 'viewPlayers', pids: key.split(',').map(Number), site }); }, [key, site]);
}
