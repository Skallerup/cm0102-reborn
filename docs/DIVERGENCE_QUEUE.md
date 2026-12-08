# Divergenskø – dag for dag mod originalen

Genereret 2026-12-08 af `scripts/divergence-queue.ts` på origin/main 013a6fab; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 29 opgaver, 105 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | klub: omdømme (+0x80) | Aston Villa | 2/92 første dag, spids 92; bias 55 % (vores − orakel) | L | sel-rep0xd:progress | cmRepMem / cmClubRep (omdømme +9/+0xb/+0xd, +0x80) | src/game/cmBTeam.ts · ~/cm0102-engine/notes/dq03-NOTES.md | [frø 1!,2,3!] fordelingen «klub: omdømme Δ fra start» uden for spredningen fra 2002-01-05 (15/52 billeder). Aston Villa: 7000 mod 7002 |
| dq-02 | 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | Paul Shepherd (Oldham Athletic) | 10/5016 første dag, spids 34 | S | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | [frø 1!,2!,3!] Paul Shepherd (Oldham Athletic): true mod false |
| dq-03 | 2001-07-21 | kontrakt: findes | John Jackson (-) | 10/5033 første dag, spids 101 | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 1!,2!,3!] John Jackson (-): nej mod ja |
| dq-04 | 2001-07-21 | transfers: klubløs skriver under div 4 (England, siden spilstart) | (alle) | 48/51 billeder; bias -23 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 48/51 billeder. 2001-07-21: 4.00 mod 8.00 |
| dq-05 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 45/51 billeder; bias 14 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 45/51 billeder. 2001-07-21: 15.00 mod 20.00 |
| dq-06 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 43/51 billeder; bias -18 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 43/51 billeder. 2001-07-21: 40.00 mod 45.00 |
| dq-07 | 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | (alle) | 40/51 billeder; bias -30 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 40/51 billeder. 2001-07-21: 6.00 mod 11.00 |
| dq-08 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-09 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Allan Smart (Watford) | 10/5036 første dag, spids 262 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | [frø 1!,2!,3!] Allan Smart (Watford): true mod false |
| dq-10 | 2001-07-28 | transfers: køb med sum £100k–500k (England, siden spilstart) | (alle) | 49/51 billeder; bias -24 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2,3!] uden for spredningen på 49/51 billeder. 2001-07-28: 10.00 mod 16.00 |
| dq-11 | 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | (alle) | 42/51 billeder; bias -14 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2,3!] uden for spredningen på 42/51 billeder. 2001-07-28: 25.00 mod 29.00 |
| dq-12 | 2001-07-28 | transfers: køb med sum £500k–2M (England, siden spilstart) | (alle) | 38/51 billeder; bias 14 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2,3!] uden for spredningen på 38/51 billeder. 2001-07-28: 5.00 mod 1.00 |
| dq-13 | 2001-07-28 | spiller: klubløse i hukommelsen (originalens personer) | (alle) | 19/52 billeder; bias -10 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 19/52 billeder. 2001-07-28: 256.00 mod 239.00 |
| dq-14 | 2001-08-04 | transfers: køb med sum div 2 (England, siden spilstart) | (alle) | 46/51 billeder; bias -23 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 46/51 billeder. 2001-08-04: 26.00 mod 30.00 |
| dq-15 | 2001-08-04 | transfers: køb med sum div 3 (England, siden spilstart) | (alle) | 35/51 billeder; bias 2 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 35/51 billeder. 2001-08-04: 21.00 mod 17.00 |
| dq-16 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-17 | 2001-08-11 | transfers: køb med sum <£100k (England, siden spilstart) | (alle) | 39/51 billeder; bias -20 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 39/51 billeder. 2001-08-11: 108.00 mod 101.00 |
| dq-18 | 2001-08-18 | transfers: art 5 (England, siden spilstart) | (alle) | 21/51 billeder; bias 10 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 21/51 billeder. 2001-08-18: 27.00 mod 22.00 |
| dq-19 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 37/53 første dag, spids 86; bias -11 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-10-20 (14/43 billeder). Barnsley: 0 mod 3723 |
| dq-20 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Arsenal–Sunderland 1-1 mod 3- | 5/6 første dag, spids 75 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,3!] 2001-09-08 Arsenal–Sunderland 1-1 mod 3-0 |
| dq-21 | 2001-10-13 | transfers: køb med sum div 1 (England, siden spilstart) | (alle) | 39/51 billeder; bias -17 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 39/51 billeder. 2001-10-13: 30.00 mod 34.00 |
| dq-22 | 2001-11-17 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | (alle) | 25/51 billeder; bias -29 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3] uden for spredningen på 25/51 billeder. 2001-11-17: 7.00 mod 11.00 |
| dq-23 | 2001-11-24 | transfers: klubløs skriver under div 9 (England, siden spilstart) | (alle) | 29/51 billeder; bias 21 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 29/51 billeder. 2001-11-24: 35.00 mod 31.00 |
| dq-24 | 2001-12-08 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | (alle) | 29/52 billeder; bias 171 % (vores − orakel) | M | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 1!,2,3!] uden for spredningen på 29/52 billeder. 2001-12-08: 4.75 mod 1.19 |
| dq-25 | 2002-01-26 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Arsenal | 3/69 første dag, spids 84 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] Arsenal: 1/20 mod 1/19 (nu 2/2, 24 kampe) |
| dq-26 | 2002-01-26 | transfers: køb med sum ≥£2M (England, siden spilstart) | (alle) | 23/51 billeder; bias 47 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!] uden for spredningen på 23/51 billeder. 2002-01-26: 13.00 mod 9.00 |
| dq-27 | 2002-02-23 | økonomi: sæsonpost fines ±5 % | Sheffield United | 1/1 første dag, spids 3; bias 34 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-02-23 (16/17 billeder). Sheffield United: 25000 mod 0 |
| dq-28 | 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 2001-08-22 | 42/109 første dag, spids 42 | L | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | [frø 1!,2!,3!] 2001-08-22: 6 mod 7 |
| dq-29 | 2002-06-30 | tabel: samme 380 hjemme/ude-par | 1 par mangler | 1/1 første dag, spids 1 | XS | cal-rng:parked | 0x685640 kampprogrammet | src/game/cmCalendar.ts · ~/cm0102-engine/notes/agent-notes/agent-a1cb75875977b00e4.md | [frø 2!,3!] 1 par mangler |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| klub | 2001-07-14 | 1 | dq-01 klub: omdømme (+0x80) | sel-rep0xd |
| transferstatus | 2001-07-14 | 2 | dq-09 transferstatus: transferønske (+0x4e bit 8) | tr-target |
| kontrakt | 2001-07-21 | 2 | dq-03 kontrakt: findes | eco-renew |
| transfers | 2001-07-21 | 15 | dq-10 transfers: køb med sum £100k–500k (England, siden spilstart) | tr-pool; tr-target, tr-meas |
| nyheder | 2001-07-21 | 2 | dq-16 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| spiller | 2001-07-28 | 1 | dq-13 spiller: klubløse i hukommelsen (originalens personer) | tr-pool |
| økonomi | 2001-08-25 | 2 | dq-19 økonomi: sæsonpost prize ±5 % | eco-renew, eco-board |
| tabel | 2001-09-15 | 3 | dq-20 tabel: PL-resultat ens | cal-rng, engine-view; cal-rng |
| bestyrelse | 2002-01-26 | 1 | dq-25 bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | eco-board, staff-jobs |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3959/4868 første dag, spids 4894 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4714/4797 første dag, spids 4876 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2726/4781 første dag, spids 4589 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 60/5016 første dag, spids 4512 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 471/5016 første dag, spids 4502 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4066/4435 første dag, spids 4066 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 43/5016 første dag, spids 3489 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3083 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3031 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2784 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2245/3480 første dag, spids 2759 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2278 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1990 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1757 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1068/2634 første dag, spids 1586 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1533 | kun 1/3 frø afviger; fordelingen «kontrakt: andel fornyet siden start (samme klub)» uden for spredningen fra 2002-02-02 (18/52 billeder) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 850/3312 første dag, spids 1465 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1250 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1210 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 706/1536 første dag, spids 1123 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1058 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1058 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 74/5016 første dag, spids 877 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 380/1704 første dag, spids 832 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 166/5016 første dag, spids 592 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 440 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 212 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | 1/5016 første dag, spids 187 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 168 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 48/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 1/2 første dag, spids 91 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 45/49 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 86 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 86 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 1/1 første dag, spids 90 | fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 44/49 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 45/92 første dag, spids 82 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 39 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 52/55 første dag, spids 1052 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 44/47 første dag, spids 914 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 118/5023 første dag, spids 741 | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 206 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 47/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/150 første dag, spids 153 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 49/52 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 41/47 første dag, spids 86 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/25 første dag, spids 86 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 32/33 første dag, spids 82 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 83 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 8/92 første dag, spids 73 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x100 (‰) | 33/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 19/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 19/52 billeder | afgjort: ikke spilletid/udviklingskald; inden for ét orakelfrøs støj (notes/dq16-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost sold (£) | 8/51 billeder | kun 1/3 frø afviger; inden for spredningen på 43/51 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 3/49 billeder | inden for spredningen på 46/49 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2/2 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | 34/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | spiller: lejeklub | 1/32 første dag, spids 28 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 4/26 billeder | inden for spredningen på 22/26 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-28 | udvikling: interne egenskaber Σ Δ 30+ | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ ≤20 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 57/74 første dag, spids 82 | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 74/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 52/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 41/46 billeder | afgjort: støj – store begivenheder følger formændenes np, trukket pr. frø i begge (notes/dq23-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 18/24 første dag, spids 64 | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 33 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | transfers: leje (England, siden spilstart) | 16/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 68/90 første dag, spids 82 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 39 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 11/25 billeder | kun 1/3 frø afviger; uden for spredningen på 11/25 billeder |
| 2001-08-18 | kontrakt: flag +0x45 bit 0x20000 (‰) | 20/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-08-18 | nyheder: pr. dag | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 292 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | transfers: klubløs skriver under div 3 (England, siden spilstart) | 46/51 billeder | kun 1/3 frø afviger; uden for spredningen på 46/51 billeder |
| 2001-08-25 | tabel: mesterens point | 23/23 billeder | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: PL-point ens | 13/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 42/46 billeder | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 34/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-09-29 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5056 første dag, spids 134 | kun 1/3 frø afviger; fordelingen «kontrakt: andel fornyet siden start (samme klub)» uden for spredningen fra 2002-02-02 (18/52 billeder) |
| 2001-10-06 | bestyrelse: andel klubber med en anden manager end ved spilstart | 19/52 billeder | afgjort: fyringer nov–dec = spredning (notes/dq36d-NOTES.md) |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2001-11-17 | kontrakt: tilfredshed +0x44 (gns.) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-12-01 | økonomi: sæsonpost interestIn (£) | 29/46 billeder | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 56 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-02-23 | udvikling: CA Δ fra start 24-29 | 5/52 billeder | kun 1/3 frø afviger; inden for spredningen på 47/52 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 5/40 billeder | inden for spredningen på 35/40 billeder |
| 2002-06-22 | kontrakt: clean sheetbonus (£) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 75/92 første dag, spids 75 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |

Ens hele vejen: 1 felter.
