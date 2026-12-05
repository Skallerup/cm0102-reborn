// Gem-vagten i skyen (api/account.ts save-commit) – egen fil, så den kan testes uden Redis/Blob.
export interface CloudRecLike { date: string; seq?: number }
/** (5/12, ejerens datatab: en gammel fane overskrev det nyere gem i skyen) et gem må ikke overskrive en nyere udgave af samme spil: senere
 *  spildato, eller samme dato og højere løbenummer (seq). force = spillerens eget valg (gendan backup). */
export function cloudConflict(old: CloudRecLike | undefined, rec: CloudRecLike, force = false): boolean {
  if (!old || force) return false;
  if (old.date > rec.date) return true;
  return old.date === rec.date && (old.seq ?? 0) > (rec.seq ?? 0);
}
