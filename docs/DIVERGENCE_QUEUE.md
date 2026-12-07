# Divergenskø – dag for dag mod originalen

Genereret 2026-12-07 af `scripts/divergence-queue.ts` på origin/main e2017093; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 37 opgaver, 84 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | Mark Allen (Birmingham City) | 471/5016 første dag, spids 4502 | L | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 1!,2!,3!] Mark Allen (Birmingham City): 0 mod -1 |
| dq-02 | 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | David Scullion (Aston Villa) | 1/5016 første dag, spids 1210; bias 7 % (vores − orakel) | L | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] fordelingen «spiller: klubløse i hukommelsen (alle)» uden for spredningen fra 2001-07-28 (18/52 billeder). David Scullion (Aston Villa): Aston Villa mod Ards |
| dq-03 | 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | David Scullion (Aston Villa) | 1/5016 første dag, spids 194 | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] David Scullion (Aston Villa): - mod leje |
| dq-04 | 2001-07-14 | klub: omdømme (+0x80) | Aston Villa | 2/92 første dag, spids 92; bias 63 % (vores − orakel) | L | sel-rep0xd:progress | cmRepMem / cmClubRep (omdømme +9/+0xb/+0xd, +0x80) | src/game/cmBTeam.ts · ~/cm0102-engine/notes/dq03-NOTES.md | [frø 1!,2,3!] fordelingen «klub: omdømme Δ fra start» uden for spredningen fra 2001-12-29 (24/52 billeder). Aston Villa: 7000 mod 7002 |
| dq-05 | 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | Paul Shepherd (Oldham Athletic) | 10/5016 første dag, spids 25 | S | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | [frø 1!,2!,3!] Paul Shepherd (Oldham Athletic): true mod false |
| dq-06 | 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 2001-07-16 John Karelse → Sparta | 52/55 første dag, spids 1048 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] 2001-07-16 John Karelse → Sparta: ingen mod 2001-07-16 → Sparta |
| dq-07 | 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 2001-07-17 Stuart Evans → Moor Green mod | 44/47 første dag, spids 951 | L | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] 2001-07-17 Stuart Evans → Moor Green mod ingen handel |
| dq-08 | 2001-07-21 | kontrakt: flag +0x45 | Lee Jones (Barnsley) | 118/5023 første dag, spids 734; bias 1 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» uden for spredningen fra 2001-08-04 (20/52 billeder). Lee Jones (Barnsley): 0 mod 10 |
| dq-09 | 2001-07-21 | kontrakt: findes | John Jackson (-) | 10/5033 første dag, spids 114 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 1!,2!,3!] John Jackson (-): nej mod ja |
| dq-10 | 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | (alle) | 51/52 billeder; bias -96 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 51/52 billeder. 2001-07-21: 3.00 mod 55.00 |
| dq-11 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 50/51 billeder; bias 17 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 50/51 billeder. 2001-07-21: 15.00 mod 20.00 |
| dq-12 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 41/51 billeder; bias -17 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 41/51 billeder. 2001-07-21: 40.00 mod 45.00 |
| dq-13 | 2001-07-21 | kontrakt: flag +0x45 bit 0x100 (‰) | (alle) | 28/52 billeder; bias -46 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] uden for spredningen på 28/52 billeder. 2001-07-21: 0.20 mod 0.00 |
| dq-14 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-15 | 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2001-07-20 transfer.o.1 {"to":"Lazio","f | 2/2 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20 transfer.o.1 {"to":"Lazio","from":"Chelsea","player":"Roberto Di Matteo",: findes mod mangler (0xfa |
| dq-16 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Allan Smart (Watford) | 10/5032 første dag, spids 253 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | [frø 1!,2!,3!] Allan Smart (Watford): true mod false |
| dq-17 | 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | (alle) | 42/52 billeder; bias 18 % (vores − orakel) | M | (intet punkt) |  |  | [frø 1!,2!,3!] uden for spredningen på 42/52 billeder. 2001-07-28: 44.00 mod 48.00 |
| dq-18 | 2001-07-28 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | (alle) | 37/51 billeder; bias 74 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 37/51 billeder. 2001-07-28: 5.00 mod 0.00 |
| dq-19 | 2001-07-28 | spiller: lejeklub | Lucas Neill (Leyton Orient) | 1/32 første dag, spids 31 | L | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] Lucas Neill (Leyton Orient): Leyton Orient mod Cheltenham Town |
| dq-20 | 2001-07-28 | spiller: klubløse i hukommelsen (originalens personer) | (alle) | 18/52 billeder; bias 7 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 18/52 billeder. 2001-07-28: 260.00 mod 239.00 |
| dq-21 | 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | Arsenal | 57/74 første dag, spids 80; bias -8 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2,3!] fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» uden for spredningen fra 2002-03-02 (16/46 billeder). Arsenal: 38493 mod 50094 |
| dq-22 | 2001-08-04 | transfers: leje (England, siden spilstart) | (alle) | 44/51 billeder; bias 12 % (vores − orakel) | M | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3] uden for spredningen på 44/51 billeder. 2001-08-04: 10.00 mod 14.00 |
| dq-23 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-24 | 2001-08-18 | kontrakt: flag +0x45 bit 0x20000 (‰) | (alle) | 27/52 billeder; bias 39 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] uden for spredningen på 27/52 billeder. 2001-08-18: 0.40 mod 0.20 |
| dq-25 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 37/52 første dag, spids 88; bias -16 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-11-10 (28/43 billeder). Barnsley: 3480 mod 3723 |
| dq-26 | 2001-09-08 | transfers: art 5 (England, siden spilstart) | (alle) | 21/25 billeder; bias 10 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1,2!,3!] uden for spredningen på 21/25 billeder. 2001-09-08: 54.00 mod 50.00 |
| dq-27 | 2001-09-08 | kontrakt: flag +0x45 bit 0x20000000 (‰) | (alle) | 18/26 billeder; bias 73 % (vores − orakel) | M | engine-badday:progress | 0x5ce2d0 daglig (+0x45-flag); 0x5d6d10 moral; 0x6b74a0 efter kampen | src/game/cmFine.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1,2!,3!] uden for spredningen på 18/26 billeder. 2001-09-08: 0.20 mod 1.00 |
| dq-28 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Chelsea–West Ham United 0-0 m | 5/6 første dag, spids 83 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,3!] 2001-09-08 Chelsea–West Ham United 0-0 mod 2-0 |
| dq-29 | 2001-09-15 | transfers: leje slut (England, siden spilstart) | (alle) | 16/51 billeder; bias -1 % (vores − orakel) | S | tr-loan:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x8c0080 salg/leje | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 16/51 billeder. 2001-09-15: 9.00 mod 4.00 |
| dq-30 | 2001-10-13 | bestyrelse: andel klubber med en anden manager end ved spilstart | (alle) | 36/52 billeder; bias 33 % (vores − orakel) | M | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] uden for spredningen på 36/52 billeder. 2001-10-13: 0.07 mod 0.02 |
| dq-31 | 2001-11-24 | tabel: mesterens point | (alle) | 29/46 billeder; bias -4 % (vores − orakel) | M | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] uden for spredningen på 29/46 billeder. 2001-11-24: 33.00 mod 29.00 |
| dq-32 | 2002-01-05 | økonomi: sæsonpost interestIn (£) | (alle) | 24/46 billeder; bias -9 % (vores − orakel) | M | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] uden for spredningen på 24/46 billeder. 2002-01-05: 59126.64 mod 63508.21 |
| dq-33 | 2002-01-05 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | (alle) | 14/52 billeder; bias 125 % (vores − orakel) | S | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 1!,2!,3!] uden for spredningen på 14/52 billeder. 2002-01-05: 4.76 mod 1.19 |
| dq-34 | 2002-01-26 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Arsenal | 3/72 første dag, spids 87 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] Arsenal: 1/20 mod 1/19 (nu 2/2, 24 kampe) |
| dq-35 | 2002-04-27 | økonomi: sæsonpost fines ±5 % | Halifax Town | 1/1 første dag, spids 2; bias -100 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-04-27 (8/8 billeder). Halifax Town: 0 mod 25000 |
| dq-36 | 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 2001-08-22 | 39/105 første dag, spids 39 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | [frø 1!,2!,3!] 2001-08-22: 6 mod 7 |
| dq-37 | 2002-06-30 | tabel: samme 380 hjemme/ude-par | 1 par mangler | 1/1 første dag, spids 1 | XS | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | [frø 2!,3!] 1 par mangler |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| kontrakt | 2001-07-14 | 7 | dq-01 kontrakt: tællere +0x44 (tilfredshed) | eco-renew; engine-badday |
| spiller | 2001-07-14 | 5 | dq-02 spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | tr-loan; (intet punkt); tr-pool |
| klub | 2001-07-14 | 1 | dq-04 klub: omdømme (+0x80) | sel-rep0xd |
| transferstatus | 2001-07-14 | 2 | dq-16 transferstatus: transferønske (+0x4e bit 8) | tr-target |
| transfers | 2001-07-21 | 9 | dq-06 transfers: originalens handel findes hos os (spiller → klub, leje/køb) | tr-target, tr-meas; tr-pool; tr-loan |
| nyheder | 2001-07-21 | 3 | dq-23 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| økonomi | 2001-08-04 | 4 | dq-25 økonomi: sæsonpost prize ±5 % | eco-renew, eco-board |
| tabel | 2001-09-15 | 4 | dq-28 tabel: PL-resultat ens | cal-rng, engine-view; cal-rng |
| bestyrelse | 2001-10-13 | 2 | dq-34 bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | eco-board, staff-jobs |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3959/4868 første dag, spids 4894 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4714/4797 første dag, spids 4870 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2726/4781 første dag, spids 4589 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 60/5016 første dag, spids 4500 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4066/4435 første dag, spids 4066 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 43/5016 første dag, spids 3482 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3078 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3048 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2784 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2245/3480 første dag, spids 2712 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2264 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1994 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1754 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1068/2634 første dag, spids 1591 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1520 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 51/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 850/3312 første dag, spids 1495 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1249 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 706/1536 første dag, spids 1164 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1051 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1036 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 74/5016 første dag, spids 909 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 380/1704 første dag, spids 855 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 166/5016 første dag, spids 588 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 432 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 216 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 167 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 50/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 1/1 første dag, spids 92 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 43/49 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 87 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 87 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 48/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 1/2 første dag, spids 91 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 45/49 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 82 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 45/92 første dag, spids 82 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 49 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 206 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 49/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/150 første dag, spids 151 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 49/52 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/25 første dag, spids 90 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 41/47 første dag, spids 88 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 32/33 første dag, spids 80 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 8/92 første dag, spids 66 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 19/52 billeder | afgjort: ikke spilletid/udviklingskald; inden for ét orakelfrøs støj (notes/dq16-NOTES.md) |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 12/52 billeder | inden for spredningen på 40/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 7/49 billeder | inden for spredningen på 42/49 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | økonomi: sæsonpost sold (£) | 4/51 billeder | inden for spredningen på 47/51 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | udvikling: interne egenskaber Σ Δ 30+ | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 3/26 billeder | inden for spredningen på 23/26 billeder |
| 2001-07-28 | udvikling: interne egenskaber Σ Δ 24-29 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ ≤20 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 74/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 52/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 41/46 billeder | afgjort: støj – store begivenheder følger formændenes np, trukket pr. frø i begge (notes/dq23-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 18/24 første dag, spids 62 | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 34 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 66/90 første dag, spids 87 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 43 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-18 | nyheder: pr. dag | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 291 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: PL-point ens | 15/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 38/46 billeder | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-09-08 | udvikling: CA Δ fra start 24-29 | 16/26 billeder | kun 1/3 frø afviger; uden for spredningen på 16/26 billeder |
| 2001-09-22 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5051 første dag, spids 142 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 51/52 billeder |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 57 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-04-13 | kontrakt: clean sheetbonus (£) | 11/52 billeder | kun 1/3 frø afviger; inden for spredningen på 41/52 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 4/40 billeder | inden for spredningen på 36/40 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 80/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |

Ens hele vejen: 1 felter.
