/** Live-kampens knapper (Kick Off, taktik, tempo, Continue efter kampen) står kun i sidebaren under en kamp, der spilles –
 *  en spillet kamp (rapporten, åbnet fra Results/Fixtures/nyheder) viser den normale menu (ejerens ønske 4/12). */
export function showLiveMatchSide(route: string, s: { finished: boolean }): boolean {
  return route === 'match' || (route === 'report' && !s.finished);
}
