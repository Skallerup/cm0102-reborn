# Divergenskø – dag for dag mod originalen

Genereret 2026-12-09 af `scripts/divergence-queue.ts` på origin/main 077572e9; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 9 opgaver, 122 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-07-21 | transfers: køb med sum <£100k (England, siden spilstart) | (alle) | 37/51 billeder; bias -13 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 37/51 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-07-21: 25.00 mod 31.00 |
| dq-02 | 2001-07-21 | transfers: køb med sum (England, siden spilstart) | (alle) | 33/51 billeder; bias -9 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 33/51 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-07-21: 38.00 mod 45.00 |
| dq-03 | 2001-07-21 | spiller: klubløse i hukommelsen (originalens personer) | (alle) | 24/52 billeder; bias -14 % (vores − orakel) | S | tr-pool:progress | 0x8c5880 TRANSFER_MANAGER-handlen; 0x7a59e0 PLAYER_REGEN | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 24/52 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-07-21: 273.00 mod 256.00 |
| dq-04 | 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 2001-07-20 | 1/1 første dag, spids 1 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-07-20: 2 (transfer.o.1) mod 0 () |
| dq-05 | 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | (alle) | 50/51 billeder; bias -23 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 50/51 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-07-28: 18.00 mod 29.00 |
| dq-06 | 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-03 0xfa8 transfer.o.N/transfer.o | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-03 0xfa8 transfer.o.N/transfer.oFree.N/cm.stm.N [7504,2429,45339,0]: mangler hos os mod findes |
| dq-07 | 2001-08-11 | transfers: art 5 (England, siden spilstart) | (alle) | 21/25 billeder; bias 10 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1,2!,3!] uden for spredningen på 21/25 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-08-11: 11.00 mod 16.00 |
| dq-08 | 2001-08-25 | økonomi: sæsonpost prize ±5 % | Barnsley | 42/55 første dag, spids 88; bias -17 % (vores − orakel) | L | eco-renew:done, eco-board:done | 0x59b9c0 FinanceTable::daily_update | src/game/cmCrowdSeason.ts · ~/cm0102-engine/notes/agent-notes/eco-small-NOTES.md | [frø 1!,2,3!] fordelingen «økonomi: sæsonpost prize (£)» uden for spredningen fra 2001-09-29 (36/43 billeder); samlet dom: konsistent afvigelse i alle frø. Barnsley: 3480 mod 3723 |
| dq-09 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Chelsea–West Ham United 3-0 m | 4/6 første dag, spids 84 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] 2001-09-08 Chelsea–West Ham United 3-0 mod 2-0 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| transfers | 2001-07-21 | 4 | dq-05 transfers: køb med sum div 9 (England, siden spilstart) | tr-target, tr-meas |
| spiller | 2001-07-21 | 1 | dq-03 spiller: klubløse i hukommelsen (originalens personer) | tr-pool |
| nyheder | 2001-07-21 | 2 | dq-06 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| økonomi | 2001-08-25 | 1 | dq-08 økonomi: sæsonpost prize ±5 % | eco-renew, eco-board |
| tabel | 2001-09-15 | 1 | dq-09 tabel: PL-resultat ens | cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3953/4866 første dag, spids 4892 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4710/4797 første dag, spids 4861 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2749/4781 første dag, spids 4590 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 486/5016 første dag, spids 4511 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4483 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4109/4455 første dag, spids 4109 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 42/5016 første dag, spids 3495 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3071 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3009 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2789 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2257/3480 første dag, spids 2743 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2274 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1981 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1753 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1072/2634 første dag, spids 1598 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1554 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 51/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 863/3312 første dag, spids 1530 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1253 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1243 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 698/1536 første dag, spids 1187 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1084 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1051 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5016 første dag, spids 884 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 381/1704 første dag, spids 852 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 168/5016 første dag, spids 604 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 439 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 212 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | 1/5016 første dag, spids 197 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 169 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | klub: omdømme (+0x80) | 2/92 første dag, spids 92 | fordelingen «klub: omdømme Δ fra start» inden for spredningen på 45/52 billeder |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 422499/342055/341693 mod oraklet 430870/330307/335818 (gns. pr. billede, frø 1/2/3) |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 2/2 første dag, spids 89 | samlet dom: gns. over frøene inden for spredningen (-4.5 %); vores 16529/16047/15565 mod oraklet 16742/16698/16983 (gns. pr. billede, frø 1/2/3) |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 89 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 43/49 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 85 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 82 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 75 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 44 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 8/5016 første dag, spids 27 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 52/55 første dag, spids 1050 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 39/42 første dag, spids 984 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 119/5021 første dag, spids 707 | kun 1/3 frø afviger; fordelingen «kontrakt: flag +0x45 bit 0x10, trupstatus 7 hos begge (andel)» uden for spredningen fra 2001-07-28 (15/52 billeder) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 207 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/152 første dag, spids 149 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | kontrakt: findes | 10/5031 første dag, spids 92 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 25/26 første dag, spids 86 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 41/45 første dag, spids 85 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 49/51 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 31/32 første dag, spids 77 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 10/92 første dag, spids 63 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | 37/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 67.1/60.0/80.5 mod oraklet 76.8/70.8/62.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 31/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | 22/51 billeder | samlet dom: Welch t=1.6 < 1.65 (13 %); vores 70.1/88.8/84.9 mod oraklet 67.8/75.0/72.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 19/52 billeder | samlet dom: Welch t=-1.5 < 1.65 (-18 %); vores 0.79/0.59/0.77 mod oraklet 1.03/0.73/0.88 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 19/52 billeder | kun 1/3 frø afviger; uden for spredningen på 19/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 8/49 billeder | inden for spredningen på 41/49 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2/2 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | 8/5030 første dag, spids 228 | afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md) |
| 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | 41/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 16.3/16.4/19.2 mod oraklet 20.6/15.9/20.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: klubløs skriver under div 9 (England, siden spilstart) | 36/51 billeder | samlet dom: Welch t=1.4 < 1.65 (19 %); vores 37.8/50.3/49.5 mod oraklet 33.8/44.5/37.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: køb med sum £500k–2M (England, siden spilstart) | 36/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 30.1/44.2/34.4 mod oraklet 34.5/38.4/31.1 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x20000 (‰) | 28/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-28 | transfers: køb med sum £100k–500k (England, siden spilstart) | 25/25 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 71.8/86.3/62.0 mod oraklet 72.2/72.6/66.9 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x100 (‰) | 23/52 billeder | samlet dom: Welch t=1.2 < 1.65 (134 %); vores 0.88/0.72/0.27 mod oraklet 0.75/0.00/0.05 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | økonomi: sæsonpost sold (£) | 2/25 billeder | inden for spredningen på 23/25 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 82 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 75/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 61/74 første dag, spids 77 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 39/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 41/46 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 1842292/2250466/1026648 mod oraklet 2794592/988632/3093132 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 18/24 første dag, spids 60 | samlet dom: gns. over frøene inden for spredningen (-2.9 %); vores 49681/146014/41808 mod oraklet 54806/146236/43620 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 35 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | spiller: lejeklub | 1/31 første dag, spids 31 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 67/90 første dag, spids 88 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | transfers: køb med sum div 3 (England, siden spilstart) | 47/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 69.4/63.0/46.8 mod oraklet 56.0/65.0/56.9 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | transfers: køb med sum div 2 (England, siden spilstart) | 32/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 88.0/111/84.5 mod oraklet 92.7/85.0/95.2 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 42 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 12/25 billeder | kun 1/3 frø afviger; uden for spredningen på 12/25 billeder |
| 2001-08-18 | nyheder: pr. dag | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 290 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | transfers: køb med sum div 1 (England, siden spilstart) | 23/25 billeder | samlet dom: Welch t=-1.2 < 1.65 (-11 %); vores 46.7/47.0/41.5 mod oraklet 48.0/58.6/44.8 (gns. pr. billede, frø 1/2/3) |
| 2001-08-25 | tabel: PL-point ens | 13/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | transfers: leje (England, siden spilstart) | 9/51 billeder | kun 1/3 frø afviger; inden for spredningen på 42/51 billeder |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 33/46 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 168644/204567/208776 mod oraklet 150249/225767/169093 (gns. pr. billede, frø 1/2/3) |
| 2001-09-15 | spiller: udlejede fra engelske klubber (antal) | 33/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 33/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5052 første dag, spids 139 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 51/52 billeder |
| 2001-10-20 | bestyrelse: andel klubber med en anden manager end ved spilstart | 15/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.19/0.21/0.14 mod oraklet 0.19/0.15/0.21 (gns. pr. billede, frø 1/2/3) |
| 2001-10-27 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2001-11-24 | udvikling: CA Δ fra start 24-29 | 23/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores -0.38/-0.44/-0.49 mod oraklet -0.54/-0.43/-0.66 (gns. pr. billede, frø 1/2/3) |
| 2001-12-01 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 32/40 billeder | kun 1/3 frø afviger; uden for spredningen på 32/40 billeder |
| 2001-12-01 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 27/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 15.1/23.7/15.6 mod oraklet 19.3/16.0/15.8 (gns. pr. billede, frø 1/2/3) |
| 2001-12-29 | transfers: køb med sum ≥£2M (England, siden spilstart) | 28/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 15.1/16.4/9.36 mod oraklet 8.29/9.68/9.60 (gns. pr. billede, frø 1/2/3) |
| 2001-12-29 | tabel: mesterens point | 9/23 billeder | samlet dom: gns. over frøene inden for spredningen (-2.1 %); vores 52.6/53.8/51.7 mod oraklet 53.9/54.4/53.2 (gns. pr. billede, frø 1/2/3) |
| 2002-01-12 | transfers: klubløs skriver under div 3 (England, siden spilstart) | 26/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 11.5/14.1/9.64 mod oraklet 7.71/9.24/10.2 (gns. pr. billede, frø 1/2/3) |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 58 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-02-02 | økonomi: sæsonpost interestIn (£) | 20/46 billeder | afgjort: støj – renter/investeringer følger saldoen og formændenes np (notes/dq23-NOTES.md, dq24-NOTES.md) |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-03-09 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 9/26 billeder | samlet dom: gns. over frøene inden for spredningen (100.2 %); vores 3.90/6.34/5.19 mod oraklet 2.15/3.42/2.13 (gns. pr. billede, frø 1/2/3) |
| 2002-04-27 | økonomi: sæsonpost fines ±5 % | 1/1 første dag, spids 3 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 10537/8280/20167 mod oraklet 19350/20094/5248 (gns. pr. billede, frø 1/2/3) |
| 2002-06-01 | kontrakt: clean sheetbonus (£) | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 81/92 første dag, spids 81 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 36/105 første dag, spids 36 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 3 felter.
