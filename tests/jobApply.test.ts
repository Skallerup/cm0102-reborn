// Jobansøgning og jobtilbud uden klub (ejerens spil 28/3-02): Apply → 0x69ca00 (svaret "acknowledge" samme dag); tilbuddet 0x1774 kræver
// svar (Respond) dag efter dag, indtil det besvares – afslaget (0x6b2790 knap 1) sætter felt 1 = 2: "You have declined this job offer."
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { addNews, gs } from '../src/game/state';
import { act } from '../src/game/actions';
import { continueGame, playPendingAsAi } from '../src/game/sim';
import { canApplyForJob, openVacancies } from '../src/game/board';
import { newsMustRespond } from '../src/ui/screens/newsRespond';
import { setLang, t } from '../src/i18n';

describe('jobansøgning uden klub (ægte tilstand)', () => {
  it('Apply registreres, tilbuddet kan besvares indtil afslaget, og nyheden viser svaret', () => {
    const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
    const den = world.nations.findIndex((n) => n.name === 'Denmark');
    const vejle = world.clubs.find((c) => c[2] === 'Vejle')![0];
    createGame(world, { managerName: 'T', managerNation: den, clubId: vejle, activeNations: [den], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    setLang('en');
    const g = gs();
    expect(act({ t: 'resign' })).toBe('ok');
    expect(g.userClub).toBe(0);
    const vac = openVacancies(g);
    expect(vac).toContain(vejle);
    expect(canApplyForJob(g, vejle)).toBe(true);
    const n0 = g.news.length;
    expect(act({ t: 'applyJob', club: vejle })).toBe('sent');
    // svaret samme dag: "acknowledge your job application" – eller (forrige manager, sagt op) straks ansat igen
    expect(g.news.slice(n0).map((n) => n.key).some((k) => k === 'job.cmAck' || k === 'news.cmAppoint')).toBe(true);
    if (g.userClub) expect(act({ t: 'resign' })).toBe('ok');

    // et ubesvaret tilbud (0x1774, felt 1 = 0) fra en ledig klub
    const other = g.clubs[openVacancies(g)[0]];
    g.jobOffers.push(other.id);
    addNews({ cat: 'job', key: 'news.jobOffer', params: { club: other.name }, link: { kind: 'club', id: other.id } });
    const offer = g.news.find((n) => n.key === 'news.jobOffer')!;
    offer.read = true;
    for (let i = 0; i < 3; i++) { playPendingAsAi(); for (const n of g.news) n.read = true; continueGame(); }
    expect(g.userClub).toBe(0);
    expect(newsMustRespond(g, offer)).toBe(true);
    act({ t: 'declineJob', club: other.id });
    expect(newsMustRespond(g, offer)).toBe(false);
    expect(offer.params.st).toBe(2);
    expect(`${t('news.jobOffer.lead', { club: other.name })} ${t('news.jobOffer.dec')}`).toBe(`${other.name} offer you the position of manager. You have declined this job offer.`);
  });
});
