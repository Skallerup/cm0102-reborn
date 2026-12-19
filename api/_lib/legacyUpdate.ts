/** Gamle, stadig åbne faner sender to normale opdateringsbeskeder som fejl.
 * Bevar især løkker (samme version), ukendt svar og egentlige arbejderfejl. */
export function legacyUpdateNotice(msg: string, version: unknown): boolean {
  if (typeof version !== 'string') return false;
  const patch = /^0\.48\.(\d+)$/.exec(version);
  if (msg === 'GameRunError: dayWorker: new version available – reload') {
    // DayUpdateRequired blev adskilt fra GameRunError i 0.48.181.
    return !!patch && Number(patch[1]) < 181;
  }
  if (version !== '0.47.0' && !(patch && Number(patch[1]) < 12)) return false;
  const toast = /^Error: UpdateToastShown: pending=(?:true|false) stale=true running=([^/]+)\/[a-f0-9]+ remote=(\{.*\}) sw=\w+$/.exec(msg);
  if (!toast || toast[1] !== version) return false;
  try {
    const remote: unknown = JSON.parse(toast[2]).version;
    if (typeof remote !== 'string' || !/^\d+\.\d+\.\d+$/.test(remote)) return false;
    const running = version.split('.').map(Number);
    for (const [i, part] of remote.split('.').map(Number).entries()) {
      if (part !== running[i]) return part > running[i];
    }
  } catch { /* ufuldstændig diagnose */ }
  return false;
}
