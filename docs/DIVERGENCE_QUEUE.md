# Divergenskø – dag for dag mod originalen

Genereret 2026-12-09 af `scripts/divergence-queue.ts` på origin/main bcf84e17; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 24 opgaver, 107 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | klub: omdømme (+0x80) | Aston Villa | 2/92 første dag, spids 92; bias 84 % (vores − orakel) | L | sel-rep0xd:progress | cmRepMem / cmClubRep (omdømme +9/+0xb/+0xd, +0x80) | src/game/cmBTeam.ts · ~/cm0102-engine/notes/dq03-NOTES.md | [frø 1!,2!,3] fordelingen «klub: omdømme Δ fra start» uden for spredningen fra 2001-12-08 (31/52 billeder). Aston Villa: 7000 mod 7002 |
| dq-02 | 2001-07-21 | transfers: køb med sum £100k–500k (England, siden spilstart) | (alle) | 42/51 billeder; bias -14 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 42/51 billeder. 2001-07-21: 3.00 mod 7.00 |
| dq-03 | 2001-07-21 | transfers: køb med sum <£100k (England, siden spilstart) | (alle) | 40/51 billeder; bias -16 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3] uden for spredningen på 40/51 billeder. 2001-07-21: 26.00 mod 31.00 |
| dq-04 | 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | (alle) | 38/51 billeder; bias 5 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 38/51 billeder. 2001-07-21: 10.00 mod 20.00 |
| dq-05 | 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | (alle) | 36/51 billeder; bias -18 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 36/51 billeder. 2001-07-21: 3.00 mod 11.00 |
| dq-06 | 2001-07-21 | spiller: klubløse i hukommelsen (originalens personer) | (alle) | 14/52 billeder; bias -3 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 14/52 billeder. 2001-07-21: 274.00 mod 256.00 |
| dq-07 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-08 | 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | Allan Smart (Watford) | 8/5030 første dag, spids 247 | M | tr-target:progress | 0x4c7ac0 CONTRACT_MANAGER::daily_update; transferlisten | src/game/cmTransferList.ts · ~/cm0102-engine/notes/transfer-list.md | [frø 1!,2!,3!] Allan Smart (Watford): true mod false |
| dq-09 | 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | (alle) | 50/51 billeder; bias -20 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,3!] uden for spredningen på 50/51 billeder. 2001-07-28: 18.00 mod 29.00 |
| dq-10 | 2001-07-28 | transfers: klubløs skriver under div 9 (England, siden spilstart) | (alle) | 39/51 billeder; bias 14 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 39/51 billeder. 2001-07-28: 7.00 mod 12.00 |
| dq-11 | 2001-07-28 | transfers: køb med sum £500k–2M (England, siden spilstart) | (alle) | 24/51 billeder; bias 34 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3] uden for spredningen på 24/51 billeder. 2001-07-28: 6.00 mod 1.00 |
| dq-12 | 2001-07-28 | transfers: art 5 (England, siden spilstart) | (alle) | 19/51 billeder; bias 13 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 19/51 billeder. 2001-07-28: 12.00 mod 8.00 |
| dq-13 | 2001-08-04 | transfers: køb med sum div 3 (England, siden spilstart) | (alle) | 42/51 billeder; bias 0 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 42/51 billeder. 2001-08-04: 22.00 mod 17.00 |
| dq-14 | 2001-08-04 | transfers: køb med sum div 1 (England, siden spilstart) | (alle) | 35/51 billeder; bias -6 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 35/51 billeder. 2001-08-04: 15.00 mod 10.00 |
| dq-15 | 2001-08-04 | transfers: køb med sum div 2 (England, siden spilstart) | (alle) | 30/51 billeder; bias -8 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 30/51 billeder. 2001-08-04: 26.00 mod 30.00 |
| dq-16 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-17 | 2001-09-08 | tabel: samme førerhold | Manchester United mod Leeds United (20 h | 1/1 første dag, spids 1 | XS | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] Manchester United mod Leeds United (20 hold) |
| dq-18 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Chelsea–West Ham United 1-1 m | 4/6 første dag, spids 76 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] 2001-09-08 Chelsea–West Ham United 1-1 mod 2-0 |
| dq-19 | 2001-09-15 | transfers: køb med sum ≥£2M (England, siden spilstart) | (alle) | 42/51 billeder; bias 69 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 42/51 billeder. 2001-09-15: 8.00 mod 4.00 |
| dq-20 | 2001-09-15 | transfers: klubløs skriver under div 3 (England, siden spilstart) | (alle) | 32/51 billeder; bias 51 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!] uden for spredningen på 32/51 billeder. 2001-09-15: 11.00 mod 7.00 |
| dq-21 | 2002-01-26 | bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | Arsenal | 3/79 første dag, spids 87 | L | eco-board:done, staff-jobs:progress | 0x68f9c0 MANAGER_MANAGER; 0x68a850 tillid | src/game/cmBoard.ts · ~/cm0102-engine/notes/board/notes-A-daily.md | [frø 1!,2!,3!] Arsenal: 1/20 mod 1/19 (nu 2/2, 24 kampe) |
| dq-22 | 2002-02-09 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | (alle) | 11/25 billeder; bias 42 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1,2!,3!] uden for spredningen på 11/25 billeder. 2002-02-09: 21.00 mod 15.00 |
| dq-23 | 2002-02-23 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | (alle) | 10/26 billeder; bias 100 % (vores − orakel) | S | eco-renew:done | 0x4c7ac0 CONTRACT_MANAGER::daily_update | src/game/cmContract.ts · ~/cm0102-engine/notes/contract-manager.md | [frø 2!,3!] uden for spredningen på 10/26 billeder. 2002-02-23: 7.60 mod 4.09 |
| dq-24 | 2002-04-27 | økonomi: sæsonpost fines ±5 % | Halifax Town | 1/1 første dag, spids 2; bias -74 % (vores − orakel) | XS | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2!,3!] fordelingen «økonomi: sæsonpost fines (£)» uden for spredningen fra 2002-04-27 (8/8 billeder). Halifax Town: 0 mod 25000 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| klub | 2001-07-14 | 1 | dq-01 klub: omdømme (+0x80) | sel-rep0xd |
| transfers | 2001-07-21 | 14 | dq-09 transfers: køb med sum div 9 (England, siden spilstart) | tr-target, tr-meas; tr-pool |
| spiller | 2001-07-21 | 1 | dq-06 spiller: klubløse i hukommelsen (originalens personer) | tr-pool |
| nyheder | 2001-07-21 | 2 | dq-16 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| transferstatus | 2001-07-28 | 1 | dq-08 transferstatus: transferønske (+0x4e bit 8) | tr-target |
| tabel | 2001-09-08 | 2 | dq-18 tabel: PL-resultat ens | cal-rng, engine-view |
| bestyrelse | 2002-01-26 | 1 | dq-21 bestyrelse: tabelpost +0x74/+0x75 (bedst/dårligst) | eco-board, staff-jobs |
| kontrakt | 2002-02-23 | 1 | dq-23 kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | eco-renew |
| økonomi | 2002-04-27 | 1 | dq-24 økonomi: sæsonpost fines ±5 % | eco-renew, eco-board |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3953/4866 første dag, spids 4885 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4710/4797 første dag, spids 4872 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2749/4781 første dag, spids 4593 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 486/5016 første dag, spids 4492 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4487 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4109/4455 første dag, spids 4109 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 42/5016 første dag, spids 3490 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3071 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3045 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2804 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2257/3480 første dag, spids 2737 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2278 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1986 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1753 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1072/2634 første dag, spids 1611 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1554 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 863/3312 første dag, spids 1509 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1253 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1235 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 698/1536 første dag, spids 1139 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1081 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1054 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5016 første dag, spids 920 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 381/1704 første dag, spids 850 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 168/5016 første dag, spids 609 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 435 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 211 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | 1/5016 første dag, spids 200 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 171 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 41/52 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 2/2 første dag, spids 90 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 38/49 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 89 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 43/49 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 83 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 81 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 75 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 40 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 8/5016 første dag, spids 28 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 52/55 første dag, spids 1050 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 40/43 første dag, spids 966 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 119/5022 første dag, spids 719 | kun 1/3 frø afviger; fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» inden for spredningen på 46/52 billeder |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 205 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/151 første dag, spids 149 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | kontrakt: findes | 10/5032 første dag, spids 98 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/26 første dag, spids 88 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 42/46 første dag, spids 86 | fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 46/51 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 31/32 første dag, spids 77 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 10/92 første dag, spids 64 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | transfers: køb med sum (England, siden spilstart) | 35/51 billeder | kun 1/3 frø afviger; uden for spredningen på 35/51 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 29/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 19/52 billeder | afgjort: ikke spilletid/udviklingskald; inden for ét orakelfrøs støj (notes/dq16-NOTES.md) |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 7/52 billeder | kun 1/3 frø afviger; inden for spredningen på 45/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 7/49 billeder | inden for spredningen på 42/49 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2/2 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | 27/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x20000 (‰) | 20/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | 9/51 billeder | inden for spredningen på 42/51 billeder |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | udvikling: CA Δ fra start 30+ | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 75/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 56/74 første dag, spids 75 | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 41/46 billeder | afgjort: støj – store begivenheder følger formændenes np, trukket pr. frø i begge (notes/dq23-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 19/23 første dag, spids 61 | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 31 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | spiller: lejeklub | 1/32 første dag, spids 29 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 66/90 første dag, spids 84 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 36 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-18 | transfers: leje (England, siden spilstart) | 45/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-18 | spiller: udlejede fra engelske klubber (antal) | 37/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-18 | nyheder: pr. dag | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 298 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | økonomi: sæsonpost prize ±5 % | 34/51 første dag, spids 88 | fordelingen «økonomi: sæsonpost prize (£)» inden for spredningen på 41/43 billeder |
| 2001-08-25 | tabel: PL-point ens | 14/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 38/46 billeder | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 22/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-09-22 | bestyrelse: andel klubber med en anden manager end ved spilstart | 42/52 billeder | afgjort: fyringer nov–dec = spredning (notes/dq36d-NOTES.md) |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5057 første dag, spids 125 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2001-11-17 | udvikling: CA Δ fra start 24-29 | 15/52 billeder | afgjort: støj – grupperet efter hver sides egen start-CA/PA er PA−CA/CA-niveau/kampe ens; klubbernes inddata dag 1 ens; parret 30/6 +0,25/−0,06/+0,29 (notes/dq21-NOTES.md) |
| 2001-11-17 | tabel: mesterens point | 15/46 billeder | afgjort (dq-18, 8/12): målefejl + støj – s2/s3 season.json uden holdnavne (lockstep rettet: navn fra klubtabellen); PL slut 1/2/4/10/17/20 vores 88/77/68/50/38/27 mod oraklets 90/82/70/51/36/26 (gns. 3 frø, mester 88/89/87 mod 91/92/88), hjemmesejr ,545/,562, uafgjort ,207/,188, mål 2,94/2,87 – inden for spredningen |
| 2001-12-01 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 32/40 billeder | kun 1/3 frø afviger; uden for spredningen på 32/40 billeder |
| 2001-12-01 | økonomi: sæsonpost interestIn (£) | 29/46 billeder | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 54 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-06-22 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 3/51 billeder | kun 1/3 frø afviger; inden for spredningen på 48/51 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 75/92 første dag, spids 75 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-29 | økonomi: sæsonpost sold (£) | 2/51 billeder | inden for spredningen på 49/51 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 42/107 første dag, spids 42 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 1 felter.
