# Divergenskø – dag for dag mod originalen

Genereret 2026-12-06 af `scripts/divergence-queue.ts` på origin/main 04e77206; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1, 3.9.60, CM_DBSIZE=2). 50 opgaver, 64 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | Mark Allen (Birmingham City) | 489/4942 første dag, spids 4434 | L | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Mark Allen (Birmingham City): 0 mod -1 |
| dq-02 | 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | Andreas Dahl (Coventry City) | 883/3315 første dag, spids 1538; bias 19 % (vores − orakel) | L | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | fordelingen «kontrakt: trupstatus 7 (andel)» uden for spredningen fra 2002-02-02 (21/52 billeder). Andreas Dahl (Coventry City): 5 mod 6 |
| dq-03 | 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | Keith Evans (Leigh RMI) | 74/4942 første dag, spids 914 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Keith Evans (Leigh RMI): false mod true |
| dq-04 | 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | Andy Banks (Bishop Auckland) | 401/466 første dag, spids 428; bias -3 % (vores − orakel) | L | eco-bonus:done | 0x4ca6d0 bonusserne | src/game/clauses.ts · ~/cm0102-engine/notes/cm-player-data.md | fordelingen «kontrakt: clean sheetbonus (£, andel med)» uden for spredningen fra 2001-09-15 (43/52 billeder). Andy Banks (Bishop Auckland): 32 mod 30 |
| dq-05 | 2001-07-14 | spiller: 18 interne egenskaber ens | Richard Mitchell (Northwich Victoria) | 3/227 første dag, spids 211 | L | sel-fck:done, sel-retire:done | 0x5d38f9 udvikling | src/game/cmDevelop.ts · ~/cm0102-engine/notes/cm-development.md | Richard Mitchell (Northwich Victoria): anticipation -31/-30 crossing -21/-20 decisions -11/-10 |
| dq-06 | 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | David Scullion (Aston Villa) | 1/4942 første dag, spids 208 | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | David Scullion (Aston Villa): - mod leje |
| dq-07 | 2001-07-14 | spiller: direkte egenskaber ens | Richard Williams (Stafford Rangers) | 2/166 første dag, spids 159 | L | sel-fck:done, sel-retire:done | 0x5d38f9 udvikling | src/game/cmDevelop.ts · ~/cm0102-engine/notes/cm-development.md | Richard Williams (Stafford Rangers): jumping 7/9 |
| dq-08 | 2001-07-14 | økonomi: saldo ±1 % | Arsenal | 72/92 første dag, spids 92; bias -16 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: saldo (£)» uden for spredningen fra 2001-10-06 (37/52 billeder). Arsenal: 24674747 mod 27526742 |
| dq-09 | 2001-07-14 | økonomi: sæsonpost tv ±5 % | Aston Villa | 2/2 første dag, spids 90; bias -16 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost tv (£)» uden for spredningen fra 2001-07-14 (36/52 billeder). Aston Villa: 0 mod 62500 |
| dq-10 | 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) | Aston Villa | 51/92 første dag, spids 83 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Aston Villa: 8 mod 7 |
| dq-11 | 2001-07-14 | stab: manager (club +0xcf) | Exeter City | 1/91 første dag, spids 38 | L | staff-jobs:progress, news-freestaff:progress | 0x68f9c0 MANAGER_MANAGER; 0x8c9720 job | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Exeter City: Freddie Little mod - |
| dq-12 | 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | Paul Morgan (Lincoln City) | 6/4942 første dag, spids 32 | S | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Paul Morgan (Lincoln City): true mod false |
| dq-13 | 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 2001-07-17 Stuart Evans → Nuneaton Borou | 34/34 første dag, spids 912 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-17 Stuart Evans → Nuneaton Borough mod ingen handel |
| dq-14 | 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 2001-07-16 John Karelse → Sparta | 45/47 første dag, spids 875 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-16 John Karelse → Sparta: ingen mod 2001-07-16 → Sparta |
| dq-15 | 2001-07-21 | kontrakt: flag +0x45 | Bruce Dyer (Barnsley) | 121/4946 første dag, spids 752; bias -8 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» uden for spredningen fra 2001-07-21 (15/52 billeder). Bruce Dyer (Barnsley): 10 mod 0 |
| dq-16 | 2001-07-21 | kontrakt: findes | Taribo West (Preston North End) | 2/4948 første dag, spids 132 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Taribo West (Preston North End): ja mod nej |
| dq-17 | 2001-07-21 | økonomi: sæsonpost sold ±5 % | Blackpool | 28/28 første dag, spids 89; bias -9 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost sold (£)» uden for spredningen fra 2001-07-21 (42/51 billeder). Blackpool: 0 mod 42478 |
| dq-18 | 2001-07-21 | økonomi: sæsonpost signOn ±5 % | Barnsley | 44/46 første dag, spids 84; bias -13 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost signOn (£)» uden for spredningen fra 2001-07-21 (51/51 billeder). Barnsley: 0 mod 3061 |
| dq-19 | 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | (alle) | 51/52 billeder; bias -96 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 51/52 billeder. 2001-07-21: 2.00 mod 47.00 |
| dq-20 | 2001-07-21 | økonomi: sæsonpost bought ±5 % | Barnsley | 30/31 første dag, spids 77; bias 4 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost bought (£)» uden for spredningen fra 2001-07-21 (35/51 billeder). Barnsley: 0 mod 8969 |
| dq-21 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 32/51 billeder; bias -11 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 32/51 billeder. 2001-07-21: 32.00 mod 45.00 |
| dq-22 | 2001-07-21 | udvikling: CA Δ fra start 21-23 | (alle) | 20/52 billeder; bias -41 % (vores − orakel) | S | (intet punkt) |  |  | uden for spredningen på 20/52 billeder. 2001-07-21: 0.02 mod 0.07 |
| dq-23 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 14/51 billeder; bias -11 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 14/51 billeder. 2001-07-21: 14.00 mod 20.00 |
| dq-24 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Paul Hall (Walsall) | 8/4957 første dag, spids 272 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Paul Hall (Walsall): true mod false |
| dq-25 | 2001-07-28 | udvikling: CA Δ fra start 24-29 | (alle) | 35/52 billeder; bias -9 % (vores − orakel) | M | (intet punkt) |  |  | uden for spredningen på 35/52 billeder. 2001-07-28: -0.02 mod -0.05 |
| dq-26 | 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | (alle) | 30/52 billeder; bias -100 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 30/52 billeder. 2001-07-28: 0.00 mod 0.20 |
| dq-27 | 2001-07-28 | spiller: lejeklub | Lucas Neill (Plymouth Argyle) | 1/32 første dag, spids 26 | L | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | Lucas Neill (Plymouth Argyle): Plymouth Argyle mod Cheltenham Town |
| dq-28 | 2001-07-28 | nyheder: antal på dagen (menneskemanageren) | 2001-07-27 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-07-27: 0 () mod 1 (0x7d1×1) |
| dq-29 | 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | Arsenal | 81/92 første dag, spids 81; bias 7 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost otherIn (£)» uden for spredningen fra 2001-08-04 (17/46 billeder). Arsenal: 28326 mod 14661 |
| dq-30 | 2001-08-04 | spiller: udlejede fra engelske klubber (antal) | (alle) | 39/52 billeder; bias 19 % (vores − orakel) | M | (intet punkt) |  |  | uden for spredningen på 39/52 billeder. 2001-08-04: 49.00 mod 54.00 |
| dq-31 | 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | AFC Bournemouth | 15/22 første dag, spids 60; bias 41 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost interestOut (£)» uden for spredningen fra 2001-09-01 (38/46 billeder). AFC Bournemouth: 278 mod 668 |
| dq-32 | 2001-08-04 | økonomi: sæsonpost investments ±5 % | Bolton Wanderers | 12/14 første dag, spids 38; bias 692 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost investments (£)» uden for spredningen fra 2001-08-04 (41/46 billeder). Bolton Wanderers: 6779 mod 8369 |
| dq-33 | 2001-08-11 | bestyrelse: tabelpost kampe (+4) | Barnsley | 70/92 første dag, spids 90 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Barnsley: 0 mod 1 |
| dq-34 | 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | Bradford City | 2/22 første dag, spids 72 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Bradford City: 0 mod 14 (0 kampe) |
| dq-35 | 2001-08-11 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Bradford City | 2/22 første dag, spids 77 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Bradford City: 0/0 mod 1/24 (nu 0/14, 0 kampe) |
| dq-36 | 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 2001-08-18 Arsenal–West Ham United mangl | 18/18 første dag, spids 298 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-18 Arsenal–West Ham United mangler hos os |
| dq-37 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 40/53 første dag, spids 85; bias -18 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2002-01-05 (19/43 billeder). Barnsley: 3480 mod 3723 |
| dq-38 | 2001-08-25 | tabel: PL-point ens | Blackburn Rovers 6 mod 4 | 17/20 første dag, spids 20 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Blackburn Rovers 6 mod 4 |
| dq-39 | 2001-08-25 | tabel: samme førerhold | Blackburn Rovers mod Leeds United (20 ho | 1/1 første dag, spids 1 | XS | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Blackburn Rovers mod Leeds United (20 hold) |
| dq-40 | 2001-09-01 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-31 0x20 cmint.wd [1818,2442,7643 | 2/2 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-08-31 0x20 cmint.wd [1818,2442,7643,0]: mangler hos os mod findes |
| dq-41 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Arsenal–Sunderland 1-0 mod 3- | 5/6 første dag, spids 73 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | 2001-09-08 Arsenal–Sunderland 1-0 mod 3-0 |
| dq-42 | 2001-09-15 | transfers: leje slut (England, siden spilstart) | (alle) | 31/51 billeder; bias -10 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 31/51 billeder. 2001-09-15: 11.00 mod 4.00 |
| dq-43 | 2001-10-06 | kontrakt: type (+0x35) | Rik Lopez (Bristol Rovers) | 1/4969 første dag, spids 98 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Rik Lopez (Bristol Rovers): 2 mod 1 |
| dq-44 | 2001-10-13 | bestyrelse: andel klubber med en anden manager end ved spilstart | (alle) | 39/52 billeder; bias -17 % (vores − orakel) | M | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 39/52 billeder. 2001-10-13: 0.04 mod 0.02 |
| dq-45 | 2001-10-20 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | (alle) | 31/52 billeder; bias 262 % (vores − orakel) | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | uden for spredningen på 31/52 billeder. 2001-10-20: 4.27 mod 1.22 |
| dq-46 | 2001-12-01 | transfers: leje slut i historikken (art 4) (England, siden spilstart) | (alle) | 32/40 billeder; bias -100 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 32/40 billeder. 2001-12-01: 0.00 mod 4.00 |
| dq-47 | 2002-01-05 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2002-01-04 transfer.o.1 {"to":"Sunderlan | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2002-01-04 transfer.o.1 {"to":"Sunderland","from":"Q.P.R.","player":"Richard Langley: findes mod mangler (0xfa |
| dq-48 | 2002-04-27 | økonomi: sæsonpost fines ±5 % | Halifax Town | 1/1 første dag, spids 2; bias -100 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-04-27 (8/8 billeder). Halifax Town: 0 mod 25000 |
| dq-49 | 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | Barnsley | 85/92 første dag, spids 85; bias -9 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost seasonTickets (£)» uden for spredningen fra 2002-06-29 (2/2 billeder). Barnsley: 472910 mod 946670 |
| dq-50 | 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 2001-08-22 | 42/105 første dag, spids 42 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-22: 8 mod 7 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| kontrakt | 2001-07-14 | 8 | dq-01 kontrakt: tællere +0x44 (tilfredshed) | eco-renew; tr-target; eco-bonus; engine-badday |
| transferstatus | 2001-07-14 | 3 | dq-03 transferstatus: lejelistet (+0x4e bit 2) | tr-target |
| spiller | 2001-07-14 | 5 | dq-05 spiller: 18 interne egenskaber ens | sel-fck, sel-retire; tr-loan; (intet punkt) |
| økonomi | 2001-07-14 | 11 | dq-08 økonomi: saldo ±1 % | eco-renew, eco-board |
| bestyrelse | 2001-07-14 | 5 | dq-33 bestyrelse: tabelpost kampe (+4) | eco-board, staff-jobs |
| stab | 2001-07-14 | 1 | dq-11 stab: manager (club +0xcf) | staff-jobs, news-freestaff |
| transfers | 2001-07-21 | 7 | dq-13 transfers: vores handel findes i originalen (spiller → klub) | tr-target, tr-meas; tr-pool; tr-loan |
| udvikling | 2001-07-21 | 2 | dq-25 udvikling: CA Δ fra start 24-29 | (intet punkt) |
| nyheder | 2001-07-28 | 3 | dq-40 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| tabel | 2001-08-25 | 5 | dq-36 tabel: PL-kamp på samme dato (kampprogram) | cal-rng; cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3884/4776 første dag, spids 4769 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4636/4715 første dag, spids 4751 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2694/4708 første dag, spids 4554 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 61/4942 første dag, spids 4430 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 3969/4360 første dag, spids 3969 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 46/4942 første dag, spids 3400 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA | 10/3864 første dag, spids 3036 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2530/2965 første dag, spids 2992 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2662/3040 første dag, spids 2747 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2213/3414 første dag, spids 2630 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2168/2182 første dag, spids 2192 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 54/1977 første dag, spids 1973 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1690/1979 første dag, spids 1694 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1040/2580 første dag, spids 1541 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2760 første dag, spids 1526 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1195/1347 første dag, spids 1233 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/4942 første dag, spids 1172 | fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 43/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 739/1528 første dag, spids 1154 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 3/2362 første dag, spids 1056 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 958/1078 første dag, spids 987 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 381/1627 første dag, spids 869 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 159/4942 første dag, spids 590 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/234 første dag, spids 214 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 161/2963 første dag, spids 164 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: omdømme (+0x80) | 2/92 første dag, spids 92 | fordelingen «klub: omdømme Δ fra start» inden for spredningen på 48/52 billeder |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 89/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 85/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 85 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 85 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 88 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 39/49 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 1/1 første dag, spids 87 | fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 40/49 billeder |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 45/50 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 13/92 første dag, spids 65 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x200 (‰) | 12/52 billeder | inden for spredningen på 40/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | udvikling: CA Δ fra start ≤20 | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 83/92 første dag, spids 83 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 60/75 første dag, spids 79 | fordelingen «økonomi: sæsonpost interestIn (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 52/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | transfers: leje (England, siden spilstart) | 7/51 billeder | inden for spredningen på 44/51 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-11 | udvikling: andel med ændret intern egenskab | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x75 dårligst | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-18 | nyheder: pr. dag | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-09-01 | kontrakt: flag +0x45 bit 0x20000 (‰) | 11/52 billeder | inden for spredningen på 41/52 billeder |
| 2001-09-08 | udvikling: andel CA op | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | transfers: art 5 (England, siden spilstart) | 7/51 billeder | inden for spredningen på 44/51 billeder |
| 2001-11-17 | tabel: mesterens point | 9/46 billeder | inden for spredningen på 37/46 billeder |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-03-23 | spiller: klubløse i hukommelsen (originalens personer) | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2002-04-13 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 4/49 billeder | inden for spredningen på 45/49 billeder |
| 2002-06-08 | kontrakt: assistbonus (£) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2002-06-08 | transfers: køb uden sum (England, siden spilstart) | 5/33 billeder | inden for spredningen på 28/33 billeder |
| 2002-06-22 | kontrakt: målbonus (£) | 3/52 billeder | inden for spredningen på 49/52 billeder |

Ens hele vejen: 1 felter.
