# Divergenskø – dag for dag mod originalen

Genereret 2026-12-11 af `scripts/divergence-queue.ts` på origin/main c88e2390; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 1 opgaver, 129 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-09-01 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 2001-08-31 0x1779 cmfe.h.* [1422,1116619 | 1/1 første dag, spids 2 | XS | news-scope:progress, news-freestaff:progress | 0x785d40 deliver_to_manager | src/game/cmIntlSquad.ts · ~/cm0102-engine/notes/news-list.md | [frø 1!,2!,3!] 2001-08-31 0x1779 cmfe.h.* [1422,11166195,5834605,2]: mangler hos os mod findes |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| nyheder | 2001-09-01 | 1 | dq-01 nyheder: originalens nyhed (kendt type) findes hos os samme dag | news-scope, news-freestaff |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3958/4867 første dag, spids 4898 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4706/4800 første dag, spids 4874 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: moral (+0x45) | 59/5019 første dag, spids 4534 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 478/5018 første dag, spids 4477 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2771/4784 første dag, spids 4468 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4053/4441 første dag, spids 4053 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 44/5019 første dag, spids 3546 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2589/3030 første dag, spids 3085 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3906 første dag, spids 3050 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2703/3086 første dag, spids 2812 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2247/3482 første dag, spids 2718 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2230/2244 første dag, spids 2279 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 49/1989 første dag, spids 1989 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1732/2023 første dag, spids 1755 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1054/2636 første dag, spids 1604 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1569 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 874/3313 første dag, spids 1520 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5019 første dag, spids 1304 | fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 48/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1209/1361 første dag, spids 1262 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 716/1536 første dag, spids 1163 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 3/2382 første dag, spids 1108 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 990/1113 første dag, spids 1050 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5018 første dag, spids 942 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 280/1705 første dag, spids 899 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 172/5019 første dag, spids 637 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 408/474 første dag, spids 436 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 196 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA | 162/2996 første dag, spids 170 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: findes | 1/5019 første dag, spids 109 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 89/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 77/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 83/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 83/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 87 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 87 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 43/52 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 86 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 2/2 første dag, spids 89 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 45/49 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 2/2 første dag, spids 88 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 46/49 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 81 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (gns.) | 39/52 billeder | kun 1/3 frø afviger; uden for spredningen på 39/52 billeder |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 41 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 7/5018 første dag, spids 32 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 53/55 første dag, spids 1077 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 49/51 første dag, spids 1063 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 118/5029 første dag, spids 686 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.46/0.43/0.46 mod oraklet 0.47/0.45/0.45 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 8/219 første dag, spids 206 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 50/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 10/150 første dag, spids 153 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | klub: omdømme (+0x80) | 63/92 første dag, spids 92 | samlet dom: gns. over frøene inden for spredningen (43.3 %); vores -9.05/-6.98/-3.90 mod oraklet -10.8/-12.5/-11.8 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 50/52 første dag, spids 88 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 29/29 første dag, spids 87 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 39/40 første dag, spids 81 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 81/92 første dag, spids 81 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 48/50 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: køb med sum div 3 (England, siden spilstart) | 50/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 71.5/51.0/54.4 mod oraklet 50.0/64.6/57.8 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | 44/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 77.6/69.0/76.8 mod oraklet 104/71.5/62.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 9/92 første dag, spids 62 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/50 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 34/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | 32/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 67.2/75.8/76.3 mod oraklet 72.3/75.0/72.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 22/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 0.93/0.55/0.91 mod oraklet 0.81/0.71/0.88 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum ≥£2M (England, siden spilstart) | 20/51 billeder | kun 1/3 frø afviger; uden for spredningen på 20/51 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 5/49 billeder | inden for spredningen på 44/49 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-07-21 | økonomi: sæsonpost sold (£) | 4/51 billeder | inden for spredningen på 47/51 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | kun 1/3 frø afviger; inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ ≤20 | 2/52 billeder | kun 1/3 frø afviger; inden for spredningen på 50/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 24-29 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | 9/5035 første dag, spids 259 | afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md) |
| 2001-07-28 | spiller: udlejet (række +4 ≥ 0) | 16/5050 første dag, spids 190 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | transfers: køb med sum £100k–500k (England, siden spilstart) | 50/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 87.5/65.0/68.5 mod oraklet 72.4/72.6/66.9 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | 47/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 14.4/19.9/24.4 mod oraklet 20.3/15.8/20.2 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | spiller: udlejede fra engelske klubber (antal) | 41/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-28 | transfers: køb med sum div 1 (England, siden spilstart) | 32/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 47.0/43.4/50.9 mod oraklet 51.5/58.7/44.3 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: leje (England, siden spilstart) | 22/50 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 156/141/164 mod oraklet 155/147/148 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: køb med sum (England, siden spilstart) | 14/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 412/346/376 mod oraklet 398/401/367 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | kontrakt: flag +0x45 bit 0x200 (‰) | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-28 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 5/26 billeder | inden for spredningen på 21/26 billeder |
| 2001-07-28 | transfers: klubløs skriver under div 3 (England, siden spilstart) | 2/51 billeder | inden for spredningen på 49/51 billeder |
| 2001-07-28 | udvikling: direkte egenskaber Σ Δ 24-29 | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | udvikling: interne egenskaber Σ Δ 30+ | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2001-07-28 | nyheder: antal på dagen (menneskemanageren) | 1/1 første dag, spids 1 | afgjort (dq-02/dq-03, 9/12): støj – 0xfa8-handlerne mellem andre klubber er de samme spillere på andre dage; Carson-ansættelsens dag = 0x84a697-lodtrækningen (divergence-queue.ts 9/12) |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 74/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 51/75 første dag, spids 79 | fordelingen «økonomi: sæsonpost interestIn uden managerens klub (£)» inden for spredningen på 39/46 billeder |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 74/92 første dag, spids 74 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 15/21 første dag, spids 62 | samlet dom: gns. over frøene inden for spredningen (-4.4 %); vores 84851/216268/40233 mod oraklet 91929/220304/44760 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 36/92 første dag, spids 61 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/46 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 26/46 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 1887415/1008870/1898650 mod oraklet 2138194/957209/3186251 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | spiller: lejeklub | 2/33 første dag, spids 36 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | kontrakt: flag +0x45 bit 0x100 (‰) | 21/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 0.46/0.79/0.49 mod oraklet 0.49/0.00/0.05 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 17/17 første dag, spids 31 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | transfers: køb med sum <£100k (England, siden spilstart) | 16/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 265/235/247 mod oraklet 266/261/243 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 1/1 første dag, spids 1 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 69/90 første dag, spids 84 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | transfers: klubløs skriver under div 9 (England, siden spilstart) | 44/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 41.5/41.6/35.2 mod oraklet 34.8/44.5/37.4 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | transfers: køb med sum div 9 (England, siden spilstart) | 40/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 103/81.7/92.3 mod oraklet 92.0/102/91.2 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 46 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | kontrakt: flag +0x45 bit 0x20000 (‰) | 22/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-08-11 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-18 | transfers: køb med sum div 2 (England, siden spilstart) | 36/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 94.8/88.6/85.8 mod oraklet 86.4/84.8/94.6 (gns. pr. billede, frø 1/2/3) |
| 2001-08-18 | nyheder: pr. dag | 6/52 billeder | inden for spredningen på 46/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 17/17 første dag, spids 284 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | økonomi: sæsonpost prize ±5 % | 44/57 første dag, spids 86 | fordelingen «økonomi: sæsonpost prize (£)» inden for spredningen på 36/43 billeder |
| 2001-08-25 | transfers: art 5 (England, siden spilstart) | 14/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 115/112/113 mod oraklet 116/107/97.0 (gns. pr. billede, frø 1/2/3) |
| 2001-08-25 | tabel: PL-point ens | 13/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 38/46 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 190385/231467/189413 mod oraklet 175168/232851/169676 (gns. pr. billede, frø 1/2/3) |
| 2001-09-01 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 17/50 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 19.5/19.9/16.1 mod oraklet 22.3/16.0/15.8 (gns. pr. billede, frø 1/2/3) |
| 2001-09-08 | transfers: køb med sum £500k–2M (England, siden spilstart) | 22/25 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 34.8/23.7/35.4 mod oraklet 35.5/38.4/31.1 (gns. pr. billede, frø 1/2/3) |
| 2001-09-15 | tabel: PL-resultat ens | 7/7 første dag, spids 87 | afgjort (dq-02, 11/12): støj – feltet sammenligner kun kampe med samme dato+hold begge sider (kampprogrammet afviger fra 18/8, cal-rng; rand-strømmen fra dag 1), så resultaterne kan ikke være ens; hel PL-sæson mål/kamp vores 2,94/2,81/2,82 mod oraklet 2,81/3,01/2,78 (3 frø, k7-goals measure c0dcc7191602/df4c4ccdce39/d05531e2fd49) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 38/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-09-22 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 57 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-09-29 | bestyrelse: andel klubber med en anden manager end ved spilstart | 38/52 billeder | samlet dom: Welch t=-1.2 < 1.65 (-13 %); vores 0.15/0.15/0.18 mod oraklet 0.18/0.15/0.21 (gns. pr. billede, frø 1/2/3) |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5050 første dag, spids 153 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-10-20 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-10-27 | tabel: mesterens point | 35/46 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 59.1/51.8/49.4 mod oraklet 53.1/54.4/53.2 (gns. pr. billede, frø 1/2/3) |
| 2001-11-24 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 4/51 billeder | kun 1/3 frø afviger; inden for spredningen på 47/51 billeder |
| 2001-12-01 | kontrakt: flag +0x45 bit 0x400000 (‰) | 32/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.16/1.69/0.29 mod oraklet 0.04/1.80/0.38 (gns. pr. billede, frø 1/2/3) |
| 2001-12-15 | økonomi: sæsonpost fines ±5 % | 1/1 første dag, spids 4 | afgjort (dq-24, 9/12): støj – sjældne begivenheder (1–2 bøder pr. frø; disciplinbøden 0x4a070f og dommerklagens £25.000 0x6a9e60 begge i brug hos os). 3 frø vores/oraklet 47.876/51.920, 25.000/29.227, 25.000/55.979 (measure 768d19adf1b8/9fd6ba60d76f/9e3fe12d99dc), oraklet indbyrdes 29–56k; kortpoint pr. klub frø 1 snit 32,4 mod 33,4 (CARDROWS ec00e9e4eb3c) |
| 2002-01-26 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 10/52 billeder | inden for spredningen på 42/52 billeder |
| 2002-02-23 | udvikling: CA Δ fra start 24-29 | 15/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores -0.42/-0.48/-0.45 mod oraklet -0.53/-0.42/-0.65 (gns. pr. billede, frø 1/2/3) |
| 2002-03-30 | spiller: klubløse i hukommelsen (originalens personer) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2002-05-04 | økonomi: sæsonpost interestIn (£) | 4/23 billeder | inden for spredningen på 19/23 billeder |
| 2002-06-08 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 3/40 billeder | inden for spredningen på 37/40 billeder |
| 2002-06-15 | kontrakt: clean sheetbonus (£) | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 79/92 første dag, spids 79 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 42/113 første dag, spids 42 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 3 felter.
