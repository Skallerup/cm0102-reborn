# Divergenskø – dag for dag mod originalen

Genereret 2026-12-11 af `scripts/divergence-queue.ts` på origin/main 23c60017; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 2 opgaver, 130 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-09-01 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-31 0x1779 cmfe.h.* [1422,1116619 | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-31 0x1779 cmfe.h.* [1422,11166195,5834605,2]: mangler hos os mod findes |
| dq-02 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Chelsea–West Ham United 3-0 m | 6/7 første dag, spids 89 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] 2001-09-08 Chelsea–West Ham United 3-0 mod 4-1 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| nyheder | 2001-09-01 | 1 | dq-01 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |
| tabel | 2001-09-15 | 1 | dq-02 tabel: PL-resultat ens | cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3958/4867 første dag, spids 4903 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4706/4800 første dag, spids 4880 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 58/5019 første dag, spids 4514 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 480/5018 første dag, spids 4481 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2771/4784 første dag, spids 4470 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4053/4441 første dag, spids 4053 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 44/5019 første dag, spids 3501 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2589/3030 første dag, spids 3085 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3906 første dag, spids 3072 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2703/3086 første dag, spids 2808 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2247/3482 første dag, spids 2681 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2230/2244 første dag, spids 2282 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 49/1989 første dag, spids 1986 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1732/2023 første dag, spids 1758 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1054/2636 første dag, spids 1598 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1551 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 875/3313 første dag, spids 1467 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5019 første dag, spids 1264 | fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 41/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1209/1361 første dag, spids 1259 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 717/1536 første dag, spids 1117 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 3/2382 første dag, spids 1066 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 990/1113 første dag, spids 1053 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5018 første dag, spids 947 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 280/1705 første dag, spids 906 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 172/5019 første dag, spids 594 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 408/474 første dag, spids 441 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 198 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 162/2996 første dag, spids 169 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: findes | 1/5019 første dag, spids 112 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 89/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 40/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 77/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 49/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 83/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 83/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 46/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 87 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 88 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 44/49 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 2/2 første dag, spids 87 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 16201/16797/15804 mod oraklet 17452/16701/16940 (gns. pr. billede, frø 1/2/3) |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 81 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 72 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 38 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 7/5018 første dag, spids 29 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (gns.) | 14/52 billeder | kun 1/3 frø afviger; uden for spredningen på 14/52 billeder |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 49/51 første dag, spids 1064 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 54/56 første dag, spids 1037 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 123/5029 første dag, spids 672 | samlet dom: gns. over frøene inden for spredningen (-1.1 %); vores 0.46/0.44/0.45 mod oraklet 0.46/0.45/0.45 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 8/219 første dag, spids 207 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 50/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 10/148 første dag, spids 147 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 51/52 billeder |
| 2001-07-21 | klub: omdømme (+0x80) | 66/92 første dag, spids 92 | kun 1/3 frø afviger; fordelingen «klub: omdømme Δ fra start» inden for spredningen på 42/52 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 50/52 første dag, spids 88 | fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 29/29 første dag, spids 86 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 81/92 første dag, spids 81 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 48/50 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: køb med sum div 3 (England, siden spilstart) | 51/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 66.8/48.4/59.0 mod oraklet 48.7/65.1/57.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | 49/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 67.6/74.4/63.3 mod oraklet 104/70.3/62.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum (England, siden spilstart) | 44/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 374/361/389 mod oraklet 398/401/367 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 9/92 første dag, spids 65 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/50 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 35/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.25/0.22/0.63 mod oraklet 0.67/0.32/0.50 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | 22/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 68.0/76.6/76.5 mod oraklet 72.3/75.0/72.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 20/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 0.85/0.56/0.92 mod oraklet 0.81/0.71/0.88 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | økonomi: sæsonpost sold (£) | 11/51 billeder | inden for spredningen på 40/51 billeder |
| 2001-07-21 | transfers: køb med sum ≥£2M (England, siden spilstart) | 9/51 billeder | inden for spredningen på 42/51 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 7/52 billeder | inden for spredningen på 45/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20 (‰) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 24-29 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | 11/5034 første dag, spids 233 | afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md) |
| 2001-07-28 | spiller: udlejet (række +4 ≥ 0) | 18/5051 første dag, spids 202 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | økonomi: sæsonpost bought ±5 % | 42/45 første dag, spids 76 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 1165230/1118782/1421159 mod oraklet 1179259/1513554/1161419 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | 48/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | transfers: køb med sum <£100k (England, siden spilstart) | 43/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 247/244/259 mod oraklet 266/261/243 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | 39/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 95.2/95.6/110 mod oraklet 92.4/102/91.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: køb med sum div 1 (England, siden spilstart) | 37/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 44.8/43.7/53.6 mod oraklet 51.7/59.0/45.0 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: leje (England, siden spilstart) | 37/50 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | 31/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 15.6/25.8/17.8 mod oraklet 20.3/16.0/20.1 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: klubløs skriver under div 3 (England, siden spilstart) | 16/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 7.24/10.3/13.3 mod oraklet 10.3/9.20/10.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: art 5 (England, siden spilstart) | 11/25 billeder | samlet dom: gns. over frøene inden for spredningen (6.3 %); vores 118/111/112 mod oraklet 116/107/97.0 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 8/26 billeder | kun 1/3 frø afviger; uden for spredningen på 8/26 billeder |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ ≤20 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 24-29 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | nyheder: antal på dagen (menneskemanageren) | 1/1 første dag, spids 1 | afgjort (dq-02/dq-03, 9/12): støj – 0xfa8-handlerne mellem andre klubber er de samme spillere på andre dage; Carson-ansættelsens dag = 0x84a697-lodtrækningen (divergence-queue.ts 9/12) |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 74/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 47/75 første dag, spids 80 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | kontrakt: flag +0x45 bit 0x100 (‰) | 46/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 72/92 første dag, spids 72 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 42/46 billeder | samlet dom: Welch t=-1.2 < 1.65 (-40 %); vores 1156820/794020/1862087 mod oraklet 2152032/1019668/3185404 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 16/21 første dag, spids 62 | samlet dom: gns. over frøene inden for spredningen (-4.1 %); vores 85796/201682/41489 mod oraklet 90838/205461/46779 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 35/92 første dag, spids 60 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 43/46 billeder |
| 2001-08-04 | spiller: lejeklub | 2/32 første dag, spids 34 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 17/17 første dag, spids 32 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 66/90 første dag, spids 81 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | transfers: køb med sum £500k–2M (England, siden spilstart) | 37/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 29.0/20.8/35.8 mod oraklet 35.5/38.4/31.1 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | transfers: klubløs skriver under div 9 (England, siden spilstart) | 27/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 38.7/36.3/39.9 mod oraklet 34.8/44.5/37.4 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 41 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | kontrakt: flag +0x45 bit 0x20000 (‰) | 25/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-08-11 | transfers: køb med sum div 2 (England, siden spilstart) | 16/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 84.5/86.8/88.4 mod oraklet 87.3/84.6/94.3 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-11 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 1/1 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-08-18 | nyheder: pr. dag | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 17/17 første dag, spids 285 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | økonomi: sæsonpost prize ±5 % | 46/58 første dag, spids 83 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 278993/312276/293638 mod oraklet 313006/306779/320022 (gns. pr. billede, frø 1/2/3) |
| 2001-08-25 | tabel: PL-point ens | 15/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | transfers: køb med sum £100k–500k (England, siden spilstart) | 9/25 billeder | samlet dom: gns. over frøene inden for spredningen (3.0 %); vores 74.5/74.7/69.1 mod oraklet 72.4/72.6/66.9 (gns. pr. billede, frø 1/2/3) |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 39/50 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 16.6/19.2/20.8 mod oraklet 22.3/16.0/15.8 (gns. pr. billede, frø 1/2/3) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 38/46 billeder | samlet dom: Welch t=1.0 < 1.65 (12 %); vores 220593/227186/182337 mod oraklet 170541/224796/169050 (gns. pr. billede, frø 1/2/3) |
| 2001-09-22 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 56 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-09-29 | tabel: mesterens point | 12/46 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 53.5/55.1/48.0 mod oraklet 53.1/54.4/53.2 (gns. pr. billede, frø 1/2/3) |
| 2001-10-06 | kontrakt: type (+0x35) | 3/5052 første dag, spids 151 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-10-20 | transfers: leje slut (England, siden spilstart) | 35/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-10-20 | bestyrelse: andel klubber med en anden manager end ved spilstart | 31/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.11/0.18/0.16 mod oraklet 0.18/0.15/0.21 (gns. pr. billede, frø 1/2/3) |
| 2001-11-03 | økonomi: sæsonpost interestIn (£) | 17/23 billeder | kun 1/3 frø afviger; uden for spredningen på 17/23 billeder |
| 2001-12-01 | udvikling: interne egenskaber Σ Δ ≤20 | 4/26 billeder | inden for spredningen på 22/26 billeder |
| 2001-12-15 | økonomi: sæsonpost fines ±5 % | 1/1 første dag, spids 3 | afgjort (dq-24, 9/12): støj – sjældne begivenheder (1–2 bøder pr. frø; disciplinbøden 0x4a070f og dommerklagens £25.000 0x6a9e60 begge i brug hos os). 3 frø vores/oraklet 47.876/51.920, 25.000/29.227, 25.000/55.979 (measure 768d19adf1b8/9fd6ba60d76f/9e3fe12d99dc), oraklet indbyrdes 29–56k; kortpoint pr. klub frø 1 snit 32,4 mod 33,4 (CARDROWS ec00e9e4eb3c) |
| 2001-12-29 | udvikling: CA Δ fra start 24-29 | 24/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores -0.37/-0.53/-0.44 mod oraklet -0.53/-0.42/-0.66 (gns. pr. billede, frø 1/2/3) |
| 2002-01-05 | kontrakt: flag +0x45 bit 0x400000 (‰) | 17/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.61/1.58/0.30 mod oraklet 0.04/1.80/0.38 (gns. pr. billede, frø 1/2/3) |
| 2002-01-26 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 10/52 billeder | inden for spredningen på 42/52 billeder |
| 2002-04-06 | udvikling: andel CA ned | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2002-04-27 | spiller: klubløse i hukommelsen (originalens personer) | 11/52 billeder | inden for spredningen på 41/52 billeder |
| 2002-06-01 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 2/25 billeder | inden for spredningen på 23/25 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 4/40 billeder | kun 1/3 frø afviger; inden for spredningen på 36/40 billeder |
| 2002-06-15 | kontrakt: målbonus (£) | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 75/92 første dag, spids 75 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 44/109 første dag, spids 44 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 3 felter.
