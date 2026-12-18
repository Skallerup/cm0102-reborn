/** Et punkt kan vælges med dato og/eller skridtnummer. Første skridt på datoen, også hvis der er en ventende kamp. */
export function snapPoints(points: string) {
  const missing = new Set(points.split(',').map(p => p.trim()).filter(Boolean));
  if (!missing.size) throw Error('Ingen gemmepunkter angivet');
  for (const p of missing) if (!/^(0|[1-9]\d*|\d{4}-\d{2}-\d{2})$/.test(p)) throw Error(`Ugyldigt gemmepunkt: ${p}`);
  const taken: number[] = [];
  return {
    take(step: number, date: string) {
      const byStep = missing.delete(String(step)), byDate = missing.delete(date);
      if (!byStep && !byDate) return false;
      taken.push(step);
      return true;
    },
    verify(steps: number) {
      if (missing.size) throw Error(`Gemmepunkter ikke nået: ${[...missing].join(', ')}`);
      if (taken.some(at => at >= steps)) throw Error('Ingen skridt efter sidste gemmepunkt – vælg en senere slutdato');
    },
  };
}
