// Datoer gemmes som ISO-strenge 'YYYY-MM-DD' og regnes i UTC.

export function toDate(iso: string): Date {
  return new Date(iso + 'T00:00:00Z');
}

export function iso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(isoDate: string, n: number): string {
  const d = toDate(isoDate);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((toDate(b).getTime() - toDate(a).getTime()) / 86400000);
}

export function weekday(isoDate: string): number {
  return toDate(isoDate).getUTCDay(); // 0 = søndag
}

export function ymd(y: number, m: number, d: number): string {
  return iso(new Date(Date.UTC(y, m - 1, d)));
}

/** n'te ugedag (0=søn) i måned (1-12). n=-1 = sidste */
export function nthWeekday(y: number, m: number, wd: number, n: number): string {
  if (n > 0) {
    const first = new Date(Date.UTC(y, m - 1, 1));
    const offset = (wd - first.getUTCDay() + 7) % 7;
    return ymd(y, m, 1 + offset + (n - 1) * 7);
  }
  const last = new Date(Date.UTC(y, m, 0));
  const offset = (last.getUTCDay() - wd + 7) % 7;
  return ymd(y, m, last.getUTCDate() - offset);
}

/** dagen i året (0 = 1. januar) for en ISO-dato */
function doyIso(iso: string): number {
  const y = Number(iso.slice(0, 4)), mo = Number(iso.slice(5, 7)), d = Number(iso.slice(8, 10));
  return (Date.UTC(y, mo - 1, d) - Date.UTC(y, 0, 1)) / 86400000;
}
/** originalens alder 0x53ab90 (staff +0x18): årene minus 1, når fødselsdatoens dag i året (s16 +0x10) er STØRRE end datoens – dagen i året,
 *  ikke måned/dag: født efter 28/2 i et skudår (eller dato efter 28/2 i et skudår) flytter fødselsdagen én dag (født 30/6-1976 = dag 181:
 *  25 år på 30/6-2002 = dag 180; ageOn siger 26). Uden fuld fødselsdato: ageOn. */
export function ageCm(dob: string, date: string): number {
  if (dob.length < 10 || date.length < 10) return ageOn(dob, date);
  const age = Number(date.slice(0, 4)) - Number(dob.slice(0, 4));
  return doyIso(dob) > doyIso(date) ? age - 1 : age;
}

export function ageOn(dob: string, date: string): number {
  // direkte på ISO-strengene (kaldes for alle spillere hver dag – Date-objekter er for dyre)
  const age = Number(date.slice(0, 4)) - Number(dob.slice(0, 4));
  return date.slice(5, 10) < dob.slice(5, 10) ? age - 1 : age;
}

export function month(isoDate: string): number {
  return Number(isoDate.slice(5, 7));
}

export function day(isoDate: string): number {
  return Number(isoDate.slice(8, 10));
}

export function year(isoDate: string): number {
  return Number(isoDate.slice(0, 4));
}

/** Sæson (startår) for en dato: juli-juni */
export function seasonOf(isoDate: string): number {
  const y = year(isoDate);
  return month(isoDate) >= 7 ? y : y - 1;
}
