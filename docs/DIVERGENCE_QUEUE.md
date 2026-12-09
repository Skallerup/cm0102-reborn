# Divergenskø – dag for dag mod originalen

Genereret 2026-12-09 af `scripts/divergence-queue.ts` på origin/main 1b98ca2b; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 21 opgaver, 111 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-14 | økonomi: sæsonpost tv ±5 % | Aston Villa | 2/2 første dag, spids 90; bias 15 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1,2!,3!] fordelingen «økonomi: sæsonpost tv (£)» uden for spredningen fra 2001-07-14 (7/26 billeder). Aston Villa: 0 mod 62500 |
| dq-02 | 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | Aston Villa | 2/2 første dag, spids 89; bias 28 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1,2!,3!] fordelingen «økonomi: sæsonpost bonuses (£)» uden for spredningen fra 2001-07-14 (11/25 billeder). Aston Villa: 0 mod 1789 |
| dq-03 | 2001-07-21 | transfers: køb med sum <£100k (England, siden spilstart) | (alle) | 37/51 billeder; bias -13 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 37/51 billeder. 2001-07-21: 25.00 mod 31.00 |
| dq-04 | 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | (alle) | 37/51 billeder; bias -14 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 37/51 billeder. 2001-07-21: 3.00 mod 11.00 |
| dq-05 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 33/51 billeder; bias -10 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 33/51 billeder. 2001-07-21: 38.00 mod 45.00 |
| dq-06 | 2001-07-21 | spiller: klubløse i hukommelsen (originalens personer) | (alle) | 24/52 billeder; bias -12 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 24/52 billeder. 2001-07-21: 273.00 mod 256.00 |
| dq-07 | 2001-07-21 | transfers: køb med sum £100k–500k (England, siden spilstart) | (alle) | 16/51 billeder; bias 1 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 16/51 billeder. 2001-07-21: 3.00 mod 7.00 |
| dq-08 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-09 | 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | (alle) | 50/51 billeder; bias -22 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 50/51 billeder. 2001-07-28: 18.00 mod 29.00 |
| dq-10 | 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | (alle) | 46/51 billeder; bias -24 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2,3!] uden for spredningen på 46/51 billeder. 2001-07-28: 7.00 mod 14.00 |
| dq-11 | 2001-07-28 | transfers: køb med sum £500k–2M (England, siden spilstart) | (alle) | 36/51 billeder; bias 4 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 36/51 billeder. 2001-07-28: 7.00 mod 1.00 |
| dq-12 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-13 | 2001-08-11 | transfers: køb med sum div 3 (England, siden spilstart) | (alle) | 44/51 billeder; bias 26 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2,3!] uden for spredningen på 44/51 billeder. 2001-08-11: 23.00 mod 19.00 |
| dq-14 | 2001-08-11 | transfers: køb med sum div 2 (England, siden spilstart) | (alle) | 35/51 billeder; bias -7 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 35/51 billeder. 2001-08-11: 41.00 mod 32.00 |
| dq-15 | 2001-08-11 | transfers: art 5 (England, siden spilstart) | (alle) | 21/25 billeder; bias 11 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1,2!,3!] uden for spredningen på 21/25 billeder. 2001-08-11: 11.00 mod 16.00 |
| dq-16 | 2001-08-11 | transfers: køb med sum div 1 (England, siden spilstart) | (alle) | 15/51 billeder; bias -7 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 15/51 billeder. 2001-08-11: 17.00 mod 13.00 |
| dq-17 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 42/55 første dag, spids 88; bias -17 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2,3!] fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-09-29 (36/43 billeder). Barnsley: 3480 mod 3723 |
| dq-18 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Chelsea–West Ham United 3-0 m | 4/6 første dag, spids 81 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] 2001-09-08 Chelsea–West Ham United 3-0 mod 2-0 |
| dq-19 | 2001-12-01 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | (alle) | 18/51 billeder; bias -24 % (vores − orakel) | S | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 18/51 billeder. 2001-12-01: 9.00 mod 13.00 |
| dq-20 | 2001-12-29 | transfers: køb med sum ≥£2M (England, siden spilstart) | (alle) | 28/51 billeder; bias 107 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!] uden for spredningen på 28/51 billeder. 2001-12-29: 15.00 mod 9.00 |
| dq-21 | 2002-01-12 | transfers: klubløs skriver under div 3 (England, siden spilstart) | (alle) | 26/51 billeder; bias 64 % (vores − orakel) | M | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!] uden for spredningen på 26/51 billeder. 2002-01-12: 12.00 mod 8.00 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| økonomi | 2001-07-14 | 3 | dq-01 økonomi: sæsonpost tv ±5 % | eco-renew, eco-board |
| transfers | 2001-07-21 | 14 | dq-09 transfers: køb med sum div 9 (England, siden spilstart) | tr-target, tr-meas; tr-pool |
| spiller | 2001-07-21 | 1 | dq-06 spiller: klubløse i hukommelsen (originalens personer) | tr-pool |
| nyheder | 2001-07-21 | 2 | dq-12 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| tabel | 2001-09-15 | 1 | dq-18 tabel: PL-resultat ens | cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3953/4866 første dag, spids 4892 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4710/4797 første dag, spids 4862 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2749/4781 første dag, spids 4590 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 486/5016 første dag, spids 4511 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4483 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4109/4455 første dag, spids 4109 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 42/5016 første dag, spids 3495 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3072 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 2998 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2790 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2257/3480 første dag, spids 2712 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2275 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1982 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1753 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1072/2634 første dag, spids 1595 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1545 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 863/3312 første dag, spids 1519 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1255 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1250 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 698/1536 første dag, spids 1152 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1090 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1048 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5016 første dag, spids 904 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 381/1704 første dag, spids 848 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 168/5016 første dag, spids 604 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 437 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 212 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | 1/5016 første dag, spids 201 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 169 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | klub: omdømme (+0x80) | 2/92 første dag, spids 92 | fordelingen «klub: omdømme Δ fra start» inden for spredningen på 40/52 billeder |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 87 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 89 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 43/49 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 85 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 78 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 46 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 8/5016 første dag, spids 28 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 52/55 første dag, spids 1047 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 39/42 første dag, spids 975 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 119/5021 første dag, spids 727 | kun 1/3 frø afviger; fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» uden for spredningen fra 2001-07-28 (16/52 billeder) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 207 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/152 første dag, spids 146 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | kontrakt: findes | 10/5031 første dag, spids 99 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 41/45 første dag, spids 85 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/26 første dag, spids 85 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 31/32 første dag, spids 79 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 10/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 34/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | 24/51 billeder | afgjort (dq-07/10/21, 9/12): spredning – 23/2-02 alle vores 83/104/87 mod oraklets 73/84/84 (Welch t≈1,5), div 9 48/64/50 mod 37/50/45 (t≈1,6), div 2 5/10/7 mod 6/6/4 (s1 30/6: 3 mod 8); juli lavere hos os (s1 28/7 21/35). Managerens Judging (np+0x17/+0x18, 0x6e86d0) trækkes pr. spil, men gennemsnittet er ens (England ca<50: JA 7,38/7,58, JP 7,75/7,80; n=106). Tidligere runder dq-free4/dq05b–h fandt intet portled (notes/dq-free4-NOTES.md) |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 23/52 billeder | kun 1/3 frø afviger; uden for spredningen på 23/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 19/52 billeder | afgjort: ikke spilletid/udviklingskald; inden for ét orakelfrøs støj (notes/dq16-NOTES.md) |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 8/49 billeder | inden for spredningen på 41/49 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2/2 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | 8/5030 første dag, spids 240 | afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md) |
| 2001-07-28 | transfers: klubløs skriver under div 9 (England, siden spilstart) | 36/51 billeder | afgjort (dq-07/10/21, 9/12): spredning – 23/2-02 alle vores 83/104/87 mod oraklets 73/84/84 (Welch t≈1,5), div 9 48/64/50 mod 37/50/45 (t≈1,6), div 2 5/10/7 mod 6/6/4 (s1 30/6: 3 mod 8); juli lavere hos os (s1 28/7 21/35). Managerens Judging (np+0x17/+0x18, 0x6e86d0) trækkes pr. spil, men gennemsnittet er ens (England ca<50: JA 7,38/7,58, JP 7,75/7,80; n=106). Tidligere runder dq-free4/dq05b–h fandt intet portled (notes/dq-free4-NOTES.md) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x20000 (‰) | 32/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | 23/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 75/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 61/74 første dag, spids 77 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 39/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 41/46 billeder | afgjort: støj – store begivenheder følger formændenes np, trukket pr. frø i begge (notes/dq23-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 18/24 første dag, spids 60 | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 34 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | spiller: lejeklub | 1/31 første dag, spids 28 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 67/90 første dag, spids 85 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 45 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 12/25 billeder | kun 1/3 frø afviger; uden for spredningen på 12/25 billeder |
| 2001-08-18 | nyheder: pr. dag | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 292 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: PL-point ens | 13/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | transfers: leje (England, siden spilstart) | 11/51 billeder | kun 1/3 frø afviger; inden for spredningen på 40/51 billeder |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 33/46 billeder | afgjort: støj – renten 0x59c516 er 1:1, forskellen er saldoen ved månedsslut (notes/dq24-NOTES.md) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 34/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-09-15 | spiller: udlejede fra engelske klubber (antal) | 33/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5052 første dag, spids 132 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-10-20 | bestyrelse: andel klubber med en anden manager end ved spilstart | 15/52 billeder | afgjort: fyringer nov–dec = spredning (notes/dq36d-NOTES.md) |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2001-11-24 | udvikling: CA Δ fra start 24-29 | 25/52 billeder | afgjort: støj – grupperet efter hver sides egen start-CA/PA er PA−CA/CA-niveau/kampe ens; klubbernes inddata dag 1 ens; parret 30/6 +0,25/−0,06/+0,29 (notes/dq21-NOTES.md) |
| 2001-12-01 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 32/40 billeder | kun 1/3 frø afviger; uden for spredningen på 32/40 billeder |
| 2001-12-01 | tabel: mesterens point | 6/23 billeder | kun 1/3 frø afviger; uden for spredningen på 6/23 billeder |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 58 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-02-02 | økonomi: sæsonpost interestIn (£) | 20/46 billeder | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-02-09 | udvikling: interne egenskaber Σ Δ 24-29 | 4/26 billeder | inden for spredningen på 22/26 billeder |
| 2002-03-09 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 8/26 billeder | afgjort (dq-23, 9/12): støj – 0x20000 = hjemve (dq-40), 0x800 = mediekæden 0x755340 @0x75582b (oversat exe), 3–8 spillere pr. frø, frø 1 lig (divergence-queue.ts dq-23) |
| 2002-04-20 | økonomi: sæsonpost fines ±5 % | 1/1 første dag, spids 4 | afgjort (dq-24, 9/12): støj – sjældne begivenheder (1–2 bøder pr. frø; disciplinbøden 0x4a070f og dommerklagens £25.000 0x6a9e60 begge i brug hos os). 3 frø vores/oraklet 47.876/51.920, 25.000/29.227, 25.000/55.979 (measure 768d19adf1b8/9fd6ba60d76f/9e3fe12d99dc), oraklet indbyrdes 29–56k; kortpoint pr. klub frø 1 snit 32,4 mod 33,4 (CARDROWS ec00e9e4eb3c) |
| 2002-06-01 | kontrakt: clean sheetbonus (£) | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2002-06-22 | økonomi: sæsonpost sold (£) | 3/51 billeder | inden for spredningen på 48/51 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 77/92 første dag, spids 77 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 37/105 første dag, spids 37 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 3 felter.
