/** Et punkt kan vælges med dato og/eller skridtnummer. Første skridt på datoen, også hvis der er en ventende kamp. */
export function snapPoints(points: string, firstMatch = false) {
  const missing = new Set(points.split(',').map(p => p.trim()).filter(Boolean));
  if (!missing.size && !firstMatch) throw Error('Ingen gemmepunkter angivet');
  for (const p of missing) if (!/^(0|[1-9]\d*|\d{4}-\d{2}-\d{2})$/.test(p)) throw Error(`Ugyldigt gemmepunkt: ${p}`);
  const taken: number[] = [];
  return {
    take(step: number, date: string, pending = false) {
      const byStep = missing.delete(String(step)), byDate = missing.delete(date);
      if (!byStep && !byDate && !(firstMatch && pending)) return false;
      if (pending) firstMatch = false;
      taken.push(step);
      return true;
    },
    verify(steps: number, windowSteps = 0) {
      if (missing.size) throw Error(`Gemmepunkter ikke nået: ${[...missing].join(', ')}`);
      if (firstMatch) throw Error('Ingen kamp nået');
      if (taken.some(at => at >= steps)) throw Error('Ingen skridt efter sidste gemmepunkt – vælg en senere slutdato');
      if (taken.some(at => steps - at < windowSteps)) throw Error(`Ufuldstændigt vindue – kræver ${windowSteps} skridt efter hvert gemmepunkt`);
    },
  };
}
