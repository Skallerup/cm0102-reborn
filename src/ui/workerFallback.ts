// dayWorker-infrastrukturfejl (9/12): beslutningen, når workeren ikke kan hentes/startes. Ingen motor-imports (testes isoleret).

/** 'reload' = /build.json viser en nyere version → gem, vis "ny version – genindlæs" og kør IKKE videre i hovedtråden;
 *  'main' = ingen ny version → fallback til hovedtråden som før */
export function decideWorkerFallback(newerBuild: boolean): 'reload' | 'main' {
  return newerBuild ? 'reload' : 'main';
}

/** fejlrapportens tekst for en worker-onerror: filnavn, linje/kolonne og eventtype (også uden message) */
export function workerErrorWhere(e: { filename?: string; lineno?: number; colno?: number; type?: string }): string {
  const file = e.filename ? e.filename.split('/').pop() : '';
  const pos = file ? `${file}:${e.lineno ?? 0}:${e.colno ?? 0}` : '';
  const parts = [pos, e.type ? `type=${e.type}` : ''].filter(Boolean);
  return parts.length ? ` (${parts.join(' ')})` : '';
}
