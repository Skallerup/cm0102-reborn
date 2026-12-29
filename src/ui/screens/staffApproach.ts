import { cmStaffOn } from '../../game/cmPlayerData';
import { cmRolesFor, cmStaffCompensation } from '../../game/cmStaff';
import { poachFee, staffCount, STAFF_LIMITS } from '../../game/staff';
import type { GameState, Staff } from '../../game/types';

export function approachFee(g: GameState, s: Staff): number {
  if (!s.club) return 0;
  return cmStaffOn(g) ? cmStaffCompensation(g, s) : poachFee(s);
}

/** I forhandlingen vælges jobbet først efter klik. En fuld stab kan give
 *  udsættelse ved svar, og det valgte job kan være et andet end det nuværende. */
export function staffApproach(g: GameState, s: Staff) {
  const fee = approachFee(g, s);
  const club = g.clubs[g.userClub];
  if (!club || s.role === 'manager') return { fee, disabled: true, reason: 'staff.noManagerHire' };
  if (cmStaffOn(g)) {
    if (!cmRolesFor(s, g.date).length) return { fee, disabled: true };
  } else if (staffCount(s.role) >= STAFF_LIMITS[s.role]) {
    return { fee, disabled: true, reason: 'staff.limit' };
  }
  if (s.club > 0 && club.balance < fee) return { fee, disabled: true, reason: 'staff.noMoney' };
  return { fee, disabled: false };
}
