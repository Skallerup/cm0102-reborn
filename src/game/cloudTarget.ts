// Kontoen kendes kun af cloudSync. Fasthold modtageren, før en arbejder,
// en timer eller pakningen giver en anden fane tid til at skifte konto.
let owner: (() => string | undefined) | undefined;

export function setCloudOwner(read?: () => string | undefined) { owner = read; }

export type CloudTarget = (sid?: string) => boolean;

export function cloudTarget(): CloudTarget {
  const read = owner;
  const target = read?.();
  return (sid = read?.()) => read === owner && (!read || (!!target && target === sid));
}
