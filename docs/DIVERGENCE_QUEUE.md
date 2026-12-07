# Divergenskø – dag for dag mod originalen

Genereret 2026-12-07 af `scripts/divergence-queue.ts` på origin/main 8d3bb57c; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 41 opgaver, 73 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | Mark Allen (Birmingham City) | 489/5016 første dag, spids 4513 | L | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | Mark Allen (Birmingham City): 0 mod -1 |
| dq-02 | 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | Bruce Dyer (Barnsley) | 872/3312 første dag, spids 1532; bias 18 % (vores − orakel) | L | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | fordelingen «kontrakt: trupstatus 7 (andel)» uden for spredningen fra 2002-02-23 (18/52 billeder). Bruce Dyer (Barnsley): 4 mod 2 |
| dq-03 | 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | Keith Evans (Leigh RMI) | 73/5016 første dag, spids 874 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Keith Evans (Leigh RMI): false mod true |
| dq-04 | 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | David Scullion (Aston Villa) | 1/5016 første dag, spids 190 | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | David Scullion (Aston Villa): - mod leje |
| dq-05 | 2001-07-14 | økonomi: saldo ±1 % | Arsenal | 72/92 første dag, spids 92; bias -23 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: saldo (£)» uden for spredningen fra 2001-10-06 (30/52 billeder). Arsenal: 24674747 mod 27526742 |
| dq-06 | 2001-07-14 | stab: manager (club +0xcf) | Exeter City | 1/91 første dag, spids 40 | L | staff-jobs:progress, news-freestaff:progress | 0x68f9c0 MANAGER_MANAGER; 0x8c9720 job | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Exeter City: Miles Lyons mod - |
| dq-07 | 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | Paul Shepherd (Oldham Athletic) | 8/5016 første dag, spids 26 | S | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Paul Shepherd (Oldham Athletic): true mod false |
| dq-08 | 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 2001-07-16 John Karelse → Sparta | 51/55 første dag, spids 1042 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-16 John Karelse → Sparta: ingen mod 2001-07-16 → Sparta |
| dq-09 | 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 2001-07-18 Stuart Evans → Moor Green mod | 42/46 første dag, spids 988 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | 2001-07-18 Stuart Evans → Moor Green mod ingen handel |
| dq-10 | 2001-07-21 | kontrakt: findes | John Jackson (-) | 11/5032 første dag, spids 100 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | John Jackson (-): nej mod ja |
| dq-11 | 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | (alle) | 51/52 billeder; bias -96 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 51/52 billeder. 2001-07-21: 4.00 mod 55.00 |
| dq-12 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 38/51 billeder; bias -13 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 38/51 billeder. 2001-07-21: 39.00 mod 45.00 |
| dq-13 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 30/51 billeder; bias 1 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 30/51 billeder. 2001-07-21: 11.00 mod 20.00 |
| dq-14 | 2001-07-21 | udvikling: CA Δ fra start 21-23 | (alle) | 19/52 billeder; bias -31 % (vores − orakel) | S | engine-est:open | 0x6dbc50 pick_team (bænken); motorens indskiftninger; venskabskampenes indskiftninger; 0x5d38f9 udvikling (1:1, inddata A = kampe) | src/game/cmContention.ts · ~/cm0102-engine/notes/6dbc50-pick-team.md | uden for spredningen på 19/52 billeder. 2001-07-21: 0.03 mod 0.06 |
| dq-15 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-16 | 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2001-07-20 transfer.o.1 {"to":"Lazio","f | 2/2 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-07-20 transfer.o.1 {"to":"Lazio","from":"Chelsea","player":"Roberto Di Matteo",: findes mod mangler (0xfa |
| dq-17 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Allan Smart (Watford) | 9/5037 første dag, spids 282 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | Allan Smart (Watford): true mod false |
| dq-18 | 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | (alle) | 47/52 billeder; bias 12 % (vores − orakel) | M | (intet punkt) |  |  | uden for spredningen på 47/52 billeder. 2001-07-28: 53.00 mod 48.00 |
| dq-19 | 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | (alle) | 37/52 billeder; bias -8 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 37/52 billeder. 2001-07-28: 0.00 mod 0.20 |
| dq-20 | 2001-07-28 | transfers: leje (England, siden spilstart) | (alle) | 22/51 billeder; bias 21 % (vores − orakel) | S | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 22/51 billeder. 2001-07-28: 12.00 mod 8.00 |
| dq-21 | 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | AFC Bournemouth | 15/22 første dag, spids 61; bias -12 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost interestOut uden klubber med begivenheder (£)» uden for spredningen fra 2001-09-01 (40/47 billeder). AFC Bournemouth: 215 mod 668 |
| dq-22 | 2001-08-04 | økonomi: sæsonpost investments (£) | (alle) | 37/47 billeder; bias 772 % (vores − orakel) | M | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | uden for spredningen på 37/47 billeder. 2001-08-04: 492322.29 mod 8480.79 |
| dq-23 | 2001-08-04 | spiller: lejeklub | Paul Heald (Northwich Victoria) | 2/34 første dag, spids 29 | L | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | Paul Heald (Northwich Victoria): Northwich Victoria mod Rochdale |
| dq-24 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-25 | 2001-08-18 | kontrakt: flag +0x45 bit 0x20000 (‰) | (alle) | 23/52 billeder; bias 45 % (vores − orakel) | S | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 23/52 billeder. 2001-08-18: 0.40 mod 0.20 |
| dq-26 | 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 2001-08-18 Arsenal–West Ham United mangl | 18/18 første dag, spids 292 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-18 Arsenal–West Ham United mangler hos os |
| dq-27 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 40/56 første dag, spids 86; bias -9 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-09-29 (32/43 billeder). Barnsley: 0 mod 3723 |
| dq-28 | 2001-08-25 | tabel: PL-point ens | Arsenal 6 mod 3 | 13/20 første dag, spids 20 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Arsenal 6 mod 3 |
| dq-29 | 2001-08-25 | tabel: samme førerhold | Arsenal mod Leeds United (20 hold) | 1/1 første dag, spids 1 | XS | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | Arsenal mod Leeds United (20 hold) |
| dq-30 | 2001-09-01 | økonomi: sæsonpost interestOut (£) | (alle) | 39/47 billeder; bias 36 % (vores − orakel) | M | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | uden for spredningen på 39/47 billeder. 2001-09-01: 107724.27 mod 118261.97 |
| dq-31 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Derby County–Tottenham Hotspu | 3/6 første dag, spids 76 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | 2001-09-08 Derby County–Tottenham Hotspur 2-0 mod 0-2 |
| dq-32 | 2001-09-22 | kontrakt: flag +0x45 bit 0x20000000 (‰) | (alle) | 22/52 billeder; bias 66 % (vores − orakel) | S | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 22/52 billeder. 2001-09-22: 0.20 mod 0.99 |
| dq-33 | 2001-10-06 | transfers: leje slut (England, siden spilstart) | (alle) | 28/51 billeder; bias -10 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 28/51 billeder. 2001-10-06: 20.00 mod 16.00 |
| dq-34 | 2001-10-06 | tabel: mesterens point | (alle) | 21/46 billeder; bias 3 % (vores − orakel) | S | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | uden for spredningen på 21/46 billeder. 2001-10-06: 22.00 mod 18.00 |
| dq-35 | 2001-10-06 | transfers: art 5 (England, siden spilstart) | (alle) | 19/51 billeder; bias 8 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 19/51 billeder. 2001-10-06: 99.00 mod 93.00 |
| dq-36 | 2001-10-13 | bestyrelse: andel klubber med en anden manager end ved spilstart | (alle) | 24/52 billeder; bias 4 % (vores − orakel) | S | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | uden for spredningen på 24/52 billeder. 2001-10-13: 0.04 mod 0.02 |
| dq-37 | 2001-11-24 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | (alle) | 19/51 billeder; bias -22 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | uden for spredningen på 19/51 billeder. 2001-11-24: 8.00 mod 12.00 |
| dq-38 | 2002-01-26 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Arsenal | 3/73 første dag, spids 86 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | Arsenal: 1/20 mod 1/19 (nu 1/2, 24 kampe) |
| dq-39 | 2002-04-27 | økonomi: sæsonpost fines ±5 % | Halifax Town | 1/1 første dag, spids 2; bias -100 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-04-27 (8/8 billeder). Halifax Town: 0 mod 25000 |
| dq-40 | 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | Barnsley | 72/92 første dag, spids 89; bias 57 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | fordelingen «økonomi: sæsonpost seasonTickets (£)» uden for spredningen fra 2002-06-30 (1/2 billeder). Barnsley: 679272 mod 946670 |
| dq-41 | 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 2001-08-22 | 36/106 første dag, spids 36 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | 2001-08-22: 6 mod 7 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| kontrakt | 2001-07-14 | 6 | dq-01 kontrakt: tællere +0x44 (tilfredshed) | eco-renew; tr-target; engine-badday |
| transferstatus | 2001-07-14 | 3 | dq-03 transferstatus: lejelistet (+0x4e bit 2) | tr-target |
| spiller | 2001-07-14 | 3 | dq-04 spiller: udlejet (række +4 ≥ 0) | tr-loan; (intet punkt) |
| økonomi | 2001-07-14 | 7 | dq-05 økonomi: saldo ±1 % | eco-renew, eco-board |
| stab | 2001-07-14 | 1 | dq-06 stab: manager (club +0xcf) | staff-jobs, news-freestaff |
| transfers | 2001-07-21 | 9 | dq-08 transfers: originalens handel findes hos os (spiller → klub, leje/køb) | tr-target, tr-meas; tr-pool; tr-loan |
| udvikling | 2001-07-21 | 1 | dq-14 udvikling: CA Δ fra start 21-23 | engine-est |
| nyheder | 2001-07-21 | 3 | dq-24 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| tabel | 2001-08-25 | 6 | dq-26 tabel: PL-kamp på samme dato (kampprogram) | cal-rng; cal-rng, engine-view |
| bestyrelse | 2001-10-13 | 2 | dq-38 bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | eco-board, staff-jobs |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3957/4867 første dag, spids 4895 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4714/4797 første dag, spids 4871 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2748/4781 første dag, spids 4589 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4495 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4104/4462 første dag, spids 4104 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 43/5016 første dag, spids 3441 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3074 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3028 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2788 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2249/3480 første dag, spids 2738 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2273 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1984 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1754 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1065/2634 første dag, spids 1582 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1532 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1253 | fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 41/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1250 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 706/1536 første dag, spids 1111 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1071 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1050 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 379/1704 første dag, spids 870 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 175/5016 første dag, spids 590 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 440 | fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 214 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 167 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: omdømme (+0x80) | 2/92 første dag, spids 92 | fordelingen «klub: omdømme Δ fra start» inden for spredningen på 44/52 billeder |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 88 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 88 | fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 47/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 87 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 88 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 44/49 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 1/1 første dag, spids 85 | fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 39/49 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 45/92 første dag, spids 76 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | kontrakt: flag +0x45 | 126/5021 første dag, spids 728 | fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» inden for spredningen på 41/52 billeder |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 206 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 50/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/151 første dag, spids 148 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 8/92 første dag, spids 91 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 90 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 46/50 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/25 første dag, spids 88 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 42/46 første dag, spids 87 | fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 30/31 første dag, spids 81 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | spiller: klubløse i hukommelsen (originalens personer) | 11/52 billeder | inden for spredningen på 41/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 92 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/47 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 92 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/47 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 75/92 første dag, spids 92 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/47 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 60/73 første dag, spids 85 | fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 46/47 billeder |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 34 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/47 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 67/90 første dag, spids 84 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 40 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-18 | nyheder: pr. dag | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-09-22 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-11-03 | kontrakt: type (+0x35) | 2/5051 første dag, spids 128 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-11-24 | udvikling: CA Δ fra start 24-29 | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 59 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-03-30 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 4/40 billeder | inden for spredningen på 36/40 billeder |

Ens hele vejen: 1 felter.
