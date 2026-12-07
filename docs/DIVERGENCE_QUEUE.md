# Divergenskø – dag for dag mod originalen

Genereret 2026-12-07 af `scripts/divergence-queue.ts` på origin/main 1fa60a94; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 46 opgaver, 68 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | Mark Allen (Birmingham City) | 489/5016 første dag, spids 4495 | L | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Mark Allen (Birmingham City): 0 mod -1 |
| dq-02 | 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | Bruce Dyer (Barnsley) | 872/3312 første dag, spids 1549; bias 18 % (vores − orakel) | L | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | fordelingen «kontrakt: trupstatus 7 (andel)» uden for spredningen fra 2002-02-16 (19/52 billeder). Bruce Dyer (Barnsley): 4 mod 2 |
| dq-03 | 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | Keith Evans (Leigh RMI) | 73/5016 første dag, spids 871 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Keith Evans (Leigh RMI): false mod true |
| dq-04 | 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | David Scullion (Aston Villa) | 1/5016 første dag, spids 183 | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | David Scullion (Aston Villa): - mod leje |
| dq-05 | 2001-07-14 | økonomi: saldo ±1 % | Arsenal | 72/92 første dag, spids 92; bias -23 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: saldo (£)» uden for spredningen fra 2001-10-06 (37/52 billeder). Arsenal: 24674747 mod 27526742 |
| dq-06 | 2001-07-14 | klub: omdømme (+0x80) | Aston Villa | 2/92 første dag, spids 92; bias 76 % (vores − orakel) | L | sel-rep0xd:progress | cmRepMem / cmClubRep (omdømme +9/+0xb/+0xd, +0x80) | src/game/cmBTeam.ts · ~/cm0102-engine/notes/agent-notes/buys-data/k7i/tmp-orep.ts | fordelingen «klub: omdømme Δ fra start» uden for spredningen fra 2002-01-26 (18/52 billeder). Aston Villa: 7000 mod 7002 |
| dq-07 | 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | Newcastle United | 1/1 første dag, spids 88; bias -16 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost bonuses (£)» uden for spredningen fra 2001-07-14 (37/49 billeder). Newcastle United: 0 mod 1684 |
| dq-08 | 2001-07-14 | stab: manager (club +0xcf) | Exeter City | 1/91 første dag, spids 45 | L | staff-jobs:progress, news-freestaff:progress | 0x68f9c0 MANAGER_MANAGER; 0x8c9720 job | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Exeter City: Miles Lyons mod - |
| dq-09 | 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | Paul Shepherd (Oldham Athletic) | 8/5016 første dag, spids 29 | S | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Paul Shepherd (Oldham Athletic): true mod false |
| dq-10 | 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 2001-07-16 John Karelse → Sparta | 51/55 første dag, spids 1046 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-16 John Karelse → Sparta: ingen mod 2001-07-16 → Sparta |
| dq-11 | 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 2001-07-18 Stuart Evans → Moor Green mod | 43/47 første dag, spids 918 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-18 Stuart Evans → Moor Green mod ingen handel |
| dq-12 | 2001-07-21 | kontrakt: flag +0x45 | Lee Jones (Barnsley) | 125/5021 første dag, spids 721; bias -5 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» uden for spredningen fra 2001-07-28 (15/52 billeder). Lee Jones (Barnsley): 0 mod 10 |
| dq-13 | 2001-07-21 | kontrakt: findes | John Jackson (-) | 11/5032 første dag, spids 136 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | John Jackson (-): nej mod ja |
| dq-14 | 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | (alle) | 51/52 billeder; bias -95 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 51/52 billeder. 2001-07-21: 4.00 mod 55.00 |
| dq-15 | 2001-07-21 | udvikling: CA Δ fra start 24-29 | (alle) | 28/52 billeder; bias 28 % (vores − orakel) | M | (intet punkt) |  |  | uden for spredningen på 28/52 billeder. 2001-07-21: 0.02 mod -0.01 |
| dq-16 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 21/51 billeder; bias -1 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 21/51 billeder. 2001-07-21: 11.00 mod 20.00 |
| dq-17 | 2001-07-21 | udvikling: CA Δ fra start 21-23 | (alle) | 20/52 billeder; bias -32 % (vores − orakel) | S | (intet punkt) |  |  | uden for spredningen på 20/52 billeder. 2001-07-21: 0.03 mod 0.06 |
| dq-18 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-19 | 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2001-07-20 transfer.o.1 {"to":"Lazio","f | 2/2 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-07-20 transfer.o.1 {"to":"Lazio","from":"Chelsea","player":"Roberto Di Matteo",: findes mod mangler (0xfa |
| dq-20 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Allan Smart (Watford) | 8/5034 første dag, spids 263 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Allan Smart (Watford): true mod false |
| dq-21 | 2001-07-28 | transfers: leje (England, siden spilstart) | (alle) | 36/51 billeder; bias -6 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 36/51 billeder. 2001-07-28: 14.00 mod 8.00 |
| dq-22 | 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | (alle) | 26/52 billeder; bias 10 % (vores − orakel) | S | (intet punkt) |  |  | uden for spredningen på 26/52 billeder. 2001-07-28: 55.00 mod 48.00 |
| dq-23 | 2001-07-28 | spiller: lejeklub | Lucas Neill (Southend United) | 1/33 første dag, spids 26 | L | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | Lucas Neill (Southend United): Southend United mod Cheltenham Town |
| dq-24 | 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | (alle) | 14/52 billeder; bias -64 % (vores − orakel) | S | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 14/52 billeder. 2001-07-28: 0.00 mod 0.20 |
| dq-25 | 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | Blackpool | 17/23 første dag, spids 58; bias 34 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost interestOut (£)» uden for spredningen fra 2001-09-01 (38/46 billeder). Blackpool: 177 mod 0 |
| dq-26 | 2001-08-04 | økonomi: sæsonpost investments ±5 % | Bolton Wanderers | 12/14 første dag, spids 35; bias 691 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost investments (£)» uden for spredningen fra 2001-08-04 (41/46 billeder). Bolton Wanderers: 6803 mod 8369 |
| dq-27 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-28 | 2001-08-11 | bestyrelse: tabelpost kampe (+4) | Barnsley | 70/92 første dag, spids 90 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Barnsley: 0 mod 1 |
| dq-29 | 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | Bradford City | 2/22 første dag, spids 76 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Bradford City: 0 mod 14 (0 kampe) |
| dq-30 | 2001-08-11 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Bradford City | 2/22 første dag, spids 76 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Bradford City: 0/0 mod 1/24 (nu 0/14, 0 kampe) |
| dq-31 | 2001-08-18 | transfers: art 5 (England, siden spilstart) | (alle) | 32/51 billeder; bias 9 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 32/51 billeder. 2001-08-18: 28.00 mod 22.00 |
| dq-32 | 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 2001-08-18 Arsenal–West Ham United mangl | 18/18 første dag, spids 294 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-18 Arsenal–West Ham United mangler hos os |
| dq-33 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 37/53 første dag, spids 83; bias -22 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-11-17 (14/43 billeder). Barnsley: 3480 mod 3723 |
| dq-34 | 2001-08-25 | tabel: PL-point ens | Charlton Athletic 6 mod 0 | 14/20 første dag, spids 20 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Charlton Athletic 6 mod 0 |
| dq-35 | 2001-08-25 | tabel: samme førerhold | Charlton Athletic mod Leeds United (20 h | 1/1 første dag, spids 1 | XS | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Charlton Athletic mod Leeds United (20 hold) |
| dq-36 | 2001-09-01 | transfers: leje slut (England, siden spilstart) | (alle) | 38/51 billeder; bias -11 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 38/51 billeder. 2001-09-01: 6.00 mod 2.00 |
| dq-37 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Arsenal–Sunderland 4-0 mod 3- | 6/6 første dag, spids 82 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | 2001-09-08 Arsenal–Sunderland 4-0 mod 3-0 |
| dq-38 | 2001-09-29 | kontrakt: flag +0x45 bit 0x20000000 (‰) | (alle) | 28/52 billeder; bias 101 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 28/52 billeder. 2001-09-29: 0.99 mod 0.59 |
| dq-39 | 2001-10-13 | bestyrelse: andel klubber med en anden manager end ved spilstart | (alle) | 33/52 billeder; bias 13 % (vores − orakel) | M | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 33/52 billeder. 2001-10-13: 0.04 mod 0.02 |
| dq-40 | 2001-10-20 | kontrakt: flag +0x45 bit 0x20000 (‰) | (alle) | 16/52 billeder; bias 39 % (vores − orakel) | S | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 16/52 billeder. 2001-10-20: 0.40 mod 0.59 |
| dq-41 | 2001-11-03 | kontrakt: type (+0x35) | Michael Price (Hull City) | 2/5048 første dag, spids 101 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Michael Price (Hull City): 1 mod 2 |
| dq-42 | 2001-12-08 | kontrakt: flag +0x45 bit 0x80000000 (‰) | (alle) | 31/52 billeder; bias 100 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 31/52 billeder. 2001-12-08: 0.20 mod 0.00 |
| dq-43 | 2001-12-15 | tabel: mesterens point | (alle) | 30/46 billeder; bias 13 % (vores − orakel) | M | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | uden for spredningen på 30/46 billeder. 2001-12-15: 40.00 mod 35.00 |
| dq-44 | 2002-04-27 | økonomi: sæsonpost fines ±5 % | Halifax Town | 1/1 første dag, spids 2; bias -100 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-04-27 (8/8 billeder). Halifax Town: 0 mod 25000 |
| dq-45 | 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | Barnsley | 85/92 første dag, spids 85; bias -9 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmFinance.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost seasonTickets (£)» uden for spredningen fra 2002-06-29 (2/2 billeder). Barnsley: 435666 mod 946670 |
| dq-46 | 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 2001-08-22 | 43/109 første dag, spids 43 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-22: 6 mod 7 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| kontrakt | 2001-07-14 | 9 | dq-01 kontrakt: tællere +0x44 (tilfredshed) | eco-renew; tr-target; engine-badday |
| transferstatus | 2001-07-14 | 3 | dq-03 transferstatus: lejelistet (+0x4e bit 2) | tr-target |
| spiller | 2001-07-14 | 3 | dq-04 spiller: udlejet (række +4 ≥ 0) | tr-loan; (intet punkt) |
| økonomi | 2001-07-14 | 7 | dq-05 økonomi: saldo ±1 % | eco-renew, eco-board |
| klub | 2001-07-14 | 1 | dq-06 klub: omdømme (+0x80) | sel-rep0xd |
| stab | 2001-07-14 | 1 | dq-08 stab: manager (club +0xcf) | staff-jobs, news-freestaff |
| transfers | 2001-07-21 | 7 | dq-10 transfers: originalens handel findes hos os (spiller → klub, leje/køb) | tr-target, tr-meas; tr-pool; tr-loan |
| udvikling | 2001-07-21 | 2 | dq-15 udvikling: CA Δ fra start 24-29 | (intet punkt) |
| nyheder | 2001-07-21 | 3 | dq-27 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| bestyrelse | 2001-08-11 | 4 | dq-28 bestyrelse: tabelpost kampe (+4) | eco-board, staff-jobs |
| tabel | 2001-08-25 | 6 | dq-32 tabel: PL-kamp på samme dato (kampprogram) | cal-rng; cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3957/4867 første dag, spids 4892 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4714/4797 første dag, spids 4869 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2748/4781 første dag, spids 4586 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4520 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4104/4462 første dag, spids 4104 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 43/5016 første dag, spids 3457 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3080 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3024 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2799 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2249/3480 første dag, spids 2704 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2270 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1988 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1753 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1065/2634 første dag, spids 1605 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1553 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1248 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1222 | fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 43/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 706/1536 første dag, spids 1131 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1097 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1047 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 379/1704 første dag, spids 882 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 175/5016 første dag, spids 594 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 433 | fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 215 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 168 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 90 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 47/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 90 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 39/49 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 82 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 45/92 første dag, spids 76 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 204 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/151 første dag, spids 143 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 42/46 første dag, spids 91 | fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/25 første dag, spids 90 | fordelingen «økonomi: sæsonpost sold (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 30/31 første dag, spids 82 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 82/92 første dag, spids 83 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 45/50 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 8/92 første dag, spids 69 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 10/52 billeder | inden for spredningen på 42/52 billeder |
| 2001-07-21 | spiller: klubløse i hukommelsen (originalens personer) | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-21 | transfers: køb med sum (England, siden spilstart) | 8/51 billeder | inden for spredningen på 43/51 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 83 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 75/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 58/73 første dag, spids 80 | fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x75 dårligst | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-18 | nyheder: pr. dag | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-11-10 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 8/51 billeder | inden for spredningen på 43/51 billeder |
| 2002-03-16 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-06-08 | transferstatus: andel lejelistet | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 5/40 billeder | inden for spredningen på 35/40 billeder |

Ens hele vejen: 1 felter.
