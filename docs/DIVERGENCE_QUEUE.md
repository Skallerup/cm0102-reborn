# Divergenskø – dag for dag mod originalen

Genereret 2026-12-09 af `scripts/divergence-queue.ts` på origin/main 68732131; 52 ugentlige billeder 2001-07-14 → 2002-06-30 (England, Arsenal, frø 1+2+3 mod hver sit orakelfrø, 3.9.60, CM_DBSIZE=2, ORACLE_KEEP = oraklets personsæt). 2 opgaver, 128 støj. Data: `scripts/data/divergence-queue.json`. Regenerér: `npx tsx scripts/divergence-queue.ts` (kørslen caches af measure.mjs).

Sortering: tidligste afvigelse (uge), derefter påvirkning (spids antal berørte × udholdenhed). Støj = tilfældige inddata, eller fordelingen (gns. vores/oraklet) er inden for ±6 % (tællinger ±3, andele ±0,02) på ≥ 75 % af billederne – en tilnærmelse til oraklets frøspredning. «Berørte» = afvigende/tjekkede første dag, spids = største antal en dag. Størrelse: XS ≤ 3 berørte, S < 20 eller < 2 %, M < 20 %, L ellers.

## Opgaver

| # | første dag | felt | ejer (klub/person) | berørte | str. | parity-punkt | exe-funktioner (skriver feltet) | kode/noter | bemærkning |
|---|---|---|---|---|---|---|---|---|---|
| dq-01 | 2001-08-11 | transfers: køb med sum £500k–2M (England, siden spilstart) | (alle) | 36/51 billeder; bias -11 % (vores − orakel) | M | tr-target:progress, tr-meas:open | 0x8c5880 TRANSFER_MANAGER-handlen; 0x83f3a0 målvalget | src/game/cmShortlistGame.ts · ~/cm0102-engine/notes/83cb40-squad-plan.md | [frø 1!,2!,3!] uden for spredningen på 36/51 billeder; samlet dom: konsistent afvigelse i alle frø. 2001-08-11: 10.00 mod 5.00 |
| dq-02 | 2001-09-15 | tabel: PL-resultat ens | 2001-09-08 Arsenal–Sunderland 2-0 mod 3- | 6/6 første dag, spids 75 | L | cal-rng:parked, engine-view:progress | 0x6b98c0 run_match_steps; 0x685640 kampprogrammet | src/game/cmReserves.ts · ~/cm0102-engine/notes/advantage-knock.md | [frø 1!,2!,3!] 2001-09-08 Arsenal–Sunderland 2-0 mod 3-0 |

## Pr. område

| område | første dag | opgaver | største | parity-punkter |
|---|---|---|---|---|
| transfers | 2001-08-11 | 1 | dq-01 transfers: køb med sum £500k–2M (England, siden spilstart) | tr-target, tr-meas |
| tabel | 2001-09-15 | 1 | dq-02 tabel: PL-resultat ens | cal-rng, engine-view |

## Støj (ikke opgaver)

| første dag | felt | berørte | hvorfor |
|---|---|---|---|
| 2001-07-14 | spiller: direkte egenskaber ens [tilfældige inddata] | 3953/4866 første dag, spids 4893 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: 18 interne egenskaber ens [tilfældige inddata] | 4710/4797 første dag, spids 4870 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kondition: Fitness (Injury +8) [tilfældige inddata] | 2749/4781 første dag, spids 4591 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: tællere +0x44 (tilfredshed) | 486/5016 første dag, spids 4500 | afgjort: dag 1-punkt – spillerattributter trækkes ved indlæsningen (notes/dq01-NOTES.md) |
| 2001-07-14 | spiller: moral (+0x45) | 59/5016 første dag, spids 4494 | fordelingen «spiller: moral (+0x45)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: indkøringsbyte (række +0xa) | 4054/4443 første dag, spids 4054 | fordelingen «spiller: indkøringsbyte (række +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: kampkondition (Injury +0xa) | 44/5016 første dag, spids 3466 | fordelingen «kondition: kampkondition (Injury +0xa)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) [tilfældige inddata] | 2587/3029 første dag, spids 3079 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: CA | 10/3904 første dag, spids 3072 | fordelingen «spiller: CA» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: assistbonus (+0x14) | 2701/3086 første dag, spids 2798 | fordelingen «kontrakt: assistbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) [tilfældige inddata] | 2259/3480 første dag, spids 2716 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb [tilfældige inddata] | 2228/2242 første dag, spids 2275 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | spiller: omdømme (+9/+0xb/+0xd) | 53/1987 første dag, spids 1991 | fordelingen «spiller: omdømme aktuel (+0xb)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: PA [tilfældige inddata] | 1731/2022 første dag, spids 1754 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: ugeløn (£) [tilfældige inddata] | 1070/2634 første dag, spids 1590 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | kontrakt: udløb | 2/2774 første dag, spids 1550 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) | 856/3312 første dag, spids 1548 | fordelingen «kontrakt: trupstatus 7 (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: målbonus (+0x10) | 1208/1361 første dag, spids 1257 | fordelingen «kontrakt: målbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: klub (staff +0x39 = den nuværende, også lejeklubben) | 1/5016 første dag, spids 1246 | kun 1/3 frø afviger; fordelingen «spiller: klubløse i hukommelsen (alle)» inden for spredningen på 47/52 billeder |
| 2001-07-14 | spiller: værdi ±10 % (staff +0x52) | 696/1536 første dag, spids 1134 | fordelingen «spiller: værdi (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: ugeløn (£) | 2/2382 første dag, spids 1070 | fordelingen «kontrakt: ugeløn (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: CA [tilfældige inddata] | 989/1112 første dag, spids 1049 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | transferstatus: lejelistet (+0x4e bit 2) | 75/5016 første dag, spids 899 | afgjort som dag 1-punkt: oraklets 14/7-billede er efter startplanen med tilfældige inddata; lejelisten 26/1 428 mod 449 (notes/dq03-NOTES.md) |
| 2001-07-14 | kontrakt: trupstatus (+0x4f høj nibble) [klub uden for ligaerne] | 380/1704 første dag, spids 833 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | skade: skadet (Injury +0xe ≠ −1) | 157/5016 første dag, spids 610 | fordelingen «skade: andel skadede» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kontrakt: clean sheetbonus (+0x18) | 407/473 første dag, spids 436 | kun 1/3 frø afviger; fordelingen «kontrakt: clean sheetbonus (£, andel med)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | kondition: Fitness (Injury +8) | 7/235 første dag, spids 211 | fordelingen «kondition: Fitness (Injury +8)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | spiller: udlejet (række +4 ≥ 0) | 1/5016 første dag, spids 190 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-07-14 | spiller: PA | 162/2994 første dag, spids 168 | fordelingen «spiller: PA ≠ databasens (andel)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | klub: omdømme (+0x80) | 2/92 første dag, spids 92 | samlet dom: gns. over frøene inden for spredningen (43.2 %); vores -8.28/-7.30/-6.00 mod oraklet -13.7/-12.6/-11.7 (gns. pr. billede, frø 1/2/3) |
| 2001-07-14 | økonomi: saldo ±1 % | 72/92 første dag, spids 92 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | bestyrelse: w6 tillid (+0x6) | 86/92 første dag, spids 92 | fordelingen «bestyrelse: w6 tillid» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: w8 (+0x8) | 76/92 første dag, spids 92 | fordelingen «bestyrelse: w8» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wa (+0xa) | 84/92 første dag, spids 92 | fordelingen «bestyrelse: wa» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: wc (+0xc) | 82/92 første dag, spids 92 | fordelingen «bestyrelse: wc» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost tv ±5 % | 2/2 første dag, spids 89 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost tv (£)» inden for spredningen på 45/52 billeder |
| 2001-07-14 | økonomi: sæsonpost gate ±5 % | 1/2 første dag, spids 90 | fordelingen «økonomi: sæsonpost gate (£)» inden for spredningen på 45/49 billeder |
| 2001-07-14 | klub: truppens størrelse (staff +0x39) | 1/92 første dag, spids 85 | fordelingen «klub: truppens størrelse» inden for spredningen på 52/52 billeder |
| 2001-07-14 | økonomi: sæsonpost bonuses ±5 % | 2/2 første dag, spids 86 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost bonuses (£)» inden for spredningen på 37/49 billeder |
| 2001-07-14 | økonomi: ugens lønsum (fin +0xc) ±2 % | 44/92 første dag, spids 82 | fordelingen «økonomi: ugens lønsum (£)» inden for spredningen på 52/52 billeder |
| 2001-07-14 | bestyrelse: tabelpost +0x72 (udgangsplacering) [tilfældige inddata] | 48/92 første dag, spids 81 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2001-07-14 | stab: manager (club +0xcf) | 1/91 første dag, spids 46 | afgjort som dag 1-punkt: oraklets 14/7-billede har dagens kampe/ansættelser (notes/dq06-rep80-NOTES.md) |
| 2001-07-14 | transferstatus: transferlistet af klubben (+0x4e bit 1) | 8/5016 første dag, spids 28 | afgjort som dag 1-punkt: startplanen 0x83a1b0 → 0x83db75 (judge + rec +0xb/+0xf) på tilfældige indlæsningsværdier; 14/7 7 kun hos os / 3 kun i originalen, 9/10 uden CA/egenskaber i databasen, konstant ~10 til 28/7 (notes/dq0203-NOTES.md) |
| 2001-07-14 | spiller: interne egenskaber, gns. /forskel/ pr. egenskab | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-14 | kontrakt: tilfredshed +0x44 (andel ≠ 0) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | transfers: originalens handel findes hos os (spiller → klub, leje/køb) | 51/55 første dag, spids 1050 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: vores handel findes i originalen (spiller → klub) | 39/43 første dag, spids 978 | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | kontrakt: flag +0x45 | 123/5021 første dag, spids 736 | samlet dom: gns. over frøene inden for spredningen (-1.5 %); vores 0.45/0.44/0.47 mod oraklet 0.45/0.44/0.47 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | spiller: 18 interne egenskaber ens | 9/219 første dag, spids 207 | fordelingen «udvikling: andel med ændret intern egenskab» inden for spredningen på 50/52 billeder |
| 2001-07-21 | spiller: direkte egenskaber ens | 12/148 første dag, spids 152 | fordelingen «udvikling: andel med ændret direkte egenskab» inden for spredningen på 52/52 billeder |
| 2001-07-21 | kontrakt: findes | 9/5030 første dag, spids 106 | afgjort: støj – byttede klubløs-signeringer 19–20/7 (orig 4, vi 3, alle uden CA/egenskaber i databasen) + Palmer fritstillet 15/7 af planen; som dq-12 (notes/dq12-contract-exists.md, dq0203-NOTES.md) |
| 2001-07-21 | økonomi: sæsonpost sold ±5 % | 26/26 første dag, spids 89 | fordelingen «økonomi: sæsonpost sold uden managerens klub (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | økonomi: sæsonpost signOn ±5 % | 43/47 første dag, spids 83 | fordelingen «økonomi: sæsonpost signOn (£)» inden for spredningen på 48/51 billeder |
| 2001-07-21 | økonomi: sæsonpost bought ±5 % | 32/33 første dag, spids 81 | fordelingen «økonomi: sæsonpost bought (£)» inden for spredningen på 47/51 billeder |
| 2001-07-21 | økonomi: sæsonpost merch ±5 % | 79/92 første dag, spids 81 | fordelingen «økonomi: sæsonpost merch (£)» inden for spredningen på 47/50 billeder |
| 2001-07-21 | transfers: originalens handler (parret spiller) også hos os | 51/52 billeder | afgjort: støj – enkelthandler kan ikke matche, attributter trækkes med rand ved indlæsning; fordelingerne er inden for spredningen (notes/dq0607-NOTES.md) |
| 2001-07-21 | transfers: klubløs skriver under (England, siden spilstart) | 43/51 billeder | afgjort (dq-07/10/21, 9/12): spredning – 23/2-02 alle vores 83/104/87 mod oraklets 73/84/84 (Welch t≈1,5), div 9 48/64/50 mod 37/50/45 (t≈1,6), div 2 5/10/7 mod 6/6/4 (s1 30/6: 3 mod 8); juli lavere hos os (s1 28/7 21/35). Managerens Judging (np+0x17/+0x18, 0x6e86d0) trækkes pr. spil, men gennemsnittet er ens (England ca<50: JA 7,38/7,58, JP 7,75/7,80; n=106). Tidligere runder dq-free4/dq05b–h fandt intet portled (notes/dq-free4-NOTES.md) |
| 2001-07-21 | transfers: køb med sum <£100k (England, siden spilstart) | 41/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 232/258/254 mod oraklet 258/261/243 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum div 4 (England, siden spilstart) | 41/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 70.7/73.2/65.5 mod oraklet 77.6/70.5/62.4 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | økonomi: sæsonpost wages ±5 % | 10/92 første dag, spids 63 | fordelingen «økonomi: sæsonpost wages (£)» inden for spredningen på 50/51 billeder |
| 2001-07-21 | transfers: køb med sum £100k–500k (England, siden spilstart) | 39/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 68.9/83.2/56.2 mod oraklet 72.2/72.6/66.9 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | transfers: køb med sum (England, siden spilstart) | 34/51 billeder | kun 1/3 frø afviger; uden for spredningen på 34/51 billeder |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x100 (‰) | 21/52 billeder | samlet dom: Welch t=1.2 < 1.65 (132 %); vores 0.84/0.74/0.33 mod oraklet 0.77/0.00/0.05 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | kontrakt: flag +0x45 bit 0x20000000 (‰) | 19/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-07-21 | udvikling: CA Δ fra start 21-23 | 17/52 billeder | samlet dom: Welch t=-0.7 < 1.65 (-12 %); vores 0.94/0.57/0.82 mod oraklet 1.03/0.73/0.88 (gns. pr. billede, frø 1/2/3) |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 30+ | 15/52 billeder | kun 1/3 frø afviger; uden for spredningen på 15/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start ≤20 | 8/52 billeder | inden for spredningen på 44/52 billeder |
| 2001-07-21 | økonomi: saldo Δ fra start uden handler og begivenheder (£) | 7/49 billeder | inden for spredningen på 42/49 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ 30+ | 5/52 billeder | inden for spredningen på 47/52 billeder |
| 2001-07-21 | udvikling: direkte egenskaber Σ Δ ≤20 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: CA Δ fra start 30+ | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-07-21 | udvikling: interne egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-07-21 | nyheder: antal på dagen (menneskemanageren) | 1/1 første dag, spids 1 | afgjort (dq-02/dq-03, 9/12): støj – 0xfa8-handlerne mellem andre klubber er de samme spillere på andre dage; Carson-ansættelsens dag = 0x84a697-lodtrækningen (divergence-queue.ts 9/12) |
| 2001-07-21 | nyheder: vores nyhed (kendt type) findes i originalen samme dag | 2/2 første dag, spids 2 | afgjort: støj – følger udviklingen/handlerne (notes/dq16-NOTES.md) |
| 2001-07-28 | transferstatus: transferønske (+0x4e bit 8) | 7/5031 første dag, spids 236 | afgjort: støj – rand(20)-tidspunktet for 0x10 (R4) + lockstep én 0x5ce2d0-dag bagud; 0x4d8720-værdien porteret (notes/dq08c-NOTES.md) |
| 2001-07-28 | transfers: klubløs skriver under div 4 (England, siden spilstart) | 49/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 14.6/19.0/17.3 mod oraklet 20.5/16.0/20.1 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | transfers: køb med sum div 9 (England, siden spilstart) | 48/51 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 76.4/103/107 mod oraklet 99.3/102/91.2 (gns. pr. billede, frø 1/2/3) |
| 2001-07-28 | spiller: klubløse i hukommelsen (originalens personer) | 5/52 billeder | kun 1/3 frø afviger; inden for spredningen på 47/52 billeder |
| 2001-08-04 | økonomi: sæsonpost otherOut ±5 % | 82/92 første dag, spids 83 | fordelingen «økonomi: sæsonpost otherOut (£)» inden for spredningen på 41/46 billeder |
| 2001-08-04 | økonomi: sæsonpost interestIn ±5 % | 61/74 første dag, spids 80 | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 53140/54046/49963 mod oraklet 57128/53370/54440 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost otherIn ±5 % | 74/92 første dag, spids 80 | fordelingen «økonomi: sæsonpost otherIn (£)» inden for spredningen på 37/46 billeder |
| 2001-08-04 | økonomi: sæsonpost maintenance ±5 % | 51/92 første dag, spids 70 | fordelingen «økonomi: sæsonpost maintenance (£)» inden for spredningen på 42/49 billeder |
| 2001-08-04 | økonomi: sæsonpost investments (£) | 44/49 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 1203751/1732492/784597 mod oraklet 2641876/974007/3228387 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | økonomi: sæsonpost interestOut ±5 % | 14/22 første dag, spids 66 | samlet dom: gns. over frøene inden for spredningen (-3.9 %); vores 49740/144626/42076 mod oraklet 53792/146157/46105 (gns. pr. billede, frø 1/2/3) |
| 2001-08-04 | spiller: udlejede fra engelske klubber (antal) | 39/52 billeder | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-04 | kontrakt: flag +0x45 bit 0x20000 (‰) | 25/52 billeder | afgjort: dq-08 rettet; rest = bit-andele inden for oraklets spredning (notes/dq08) |
| 2001-08-04 | økonomi: sæsonpost investments ±5 % | 12/14 første dag, spids 34 | fordelingen «økonomi: sæsonpost investments uden klubber med begivenheder (£)» inden for spredningen på 46/46 billeder |
| 2001-08-04 | transfers: leje (England, siden spilstart) | 8/51 billeder | kun 1/3 frø afviger; inden for spredningen på 43/51 billeder |
| 2001-08-04 | bestyrelse: ledige managerjob (alle lande) | 4/52 billeder | inden for spredningen på 48/52 billeder |
| 2001-08-04 | kontrakt: flag +0x45 bit 0x200 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 24-29 | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2001-08-04 | udvikling: direkte egenskaber Σ Δ 21-23 | 2/52 billeder | inden for spredningen på 50/52 billeder |
| 2001-08-04 | nyheder: originalens nyhed (kendt type) findes hos os samme dag | 1/1 første dag, spids 2 | afgjort (dq-02/dq-03, 9/12): støj – 0xfa8-handlerne mellem andre klubber er de samme spillere på andre dage; Carson-ansættelsens dag = 0x84a697-lodtrækningen (divergence-queue.ts 9/12) |
| 2001-08-11 | bestyrelse: tabelpost +0x73 (placering nu) | 64/90 første dag, spids 81 | fordelingen «bestyrelse: tabelpost +0x73 (placering nu)» inden for spredningen på 52/52 billeder |
| 2001-08-11 | transfers: køb med sum div 2 (England, siden spilstart) | 36/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 83.0/102/76.6 mod oraklet 94.1/84.8/94.9 (gns. pr. billede, frø 1/2/3) |
| 2001-08-11 | bestyrelse: tabelpost kampe (+4) | 2/92 første dag, spids 42 | fordelingen «bestyrelse: tabelpost kampe (+4)» inden for spredningen på 51/52 billeder |
| 2001-08-11 | transfers: klubløs skriver under div 2 (England, siden spilstart) | 23/25 billeder | kun 1/3 frø afviger; uden for spredningen på 23/25 billeder |
| 2001-08-11 | spiller: lejeklub | 1/32 første dag, spids 26 | afgjort: status/udlån – støj + parkeret (notes/dq02c/d-NOTES.md, dq03b-NOTES.md) |
| 2001-08-18 | transfers: art 5 (England, siden spilstart) | 13/51 billeder | samlet dom: Welch t=1.1 < 1.65 (6 %); vores 116/118/102 mod oraklet 111/107/97.0 (gns. pr. billede, frø 1/2/3) |
| 2001-08-18 | kontrakt: flag +0x45 bit 0x40000000 (‰) | 11/52 billeder | inden for spredningen på 41/52 billeder |
| 2001-08-18 | nyheder: pr. dag | 9/52 billeder | inden for spredningen på 43/52 billeder |
| 2001-08-25 | tabel: PL-kamp på samme dato (kampprogram) | 18/18 første dag, spids 297 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | økonomi: sæsonpost prize ±5 % | 39/55 første dag, spids 86 | kun 1/3 frø afviger; fordelingen «økonomi: sæsonpost prize (£)» inden for spredningen på 34/43 billeder |
| 2001-08-25 | transfers: køb med sum div 1 (England, siden spilstart) | 24/51 billeder | samlet dom: Welch t=-1.5 < 1.65 (-14 %); vores 46.8/39.1/43.4 mod oraklet 47.8/58.6/44.3 (gns. pr. billede, frø 1/2/3) |
| 2001-08-25 | tabel: PL-point ens | 16/20 første dag, spids 20 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-08-25 | tabel: samme førerhold | 1/1 første dag, spids 1 | afgjort: målefejl i tabPost (64037555), rest = kampprogram/støj (notes/dq28-NOTES.md) |
| 2001-09-01 | transfers: køb med sum div 3 (England, siden spilstart) | 45/51 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 63.9/63.4/54.1 mod oraklet 53.8/65.2/57.5 (gns. pr. billede, frø 1/2/3) |
| 2001-09-01 | økonomi: sæsonpost interestOut (£) | 38/46 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 199698/204245/207926 mod oraklet 148227/224004/170795 (gns. pr. billede, frø 1/2/3) |
| 2001-09-08 | transfers: klubløs skriver under div 9 (England, siden spilstart) | 44/51 billeder | afgjort (dq-07/10/21, 9/12): spredning – 23/2-02 alle vores 83/104/87 mod oraklets 73/84/84 (Welch t≈1,5), div 9 48/64/50 mod 37/50/45 (t≈1,6), div 2 5/10/7 mod 6/6/4 (s1 30/6: 3 mod 8); juli lavere hos os (s1 28/7 21/35). Managerens Judging (np+0x17/+0x18, 0x6e86d0) trækkes pr. spil, men gennemsnittet er ens (England ca<50: JA 7,38/7,58, JP 7,75/7,80; n=106). Tidligere runder dq-free4/dq05b–h fandt intet portled (notes/dq-free4-NOTES.md) |
| 2001-09-15 | transfers: leje slut (England, siden spilstart) | 28/51 billeder | afgjort: lån parkeret (notes/dq02d-NOTES.md, dq03b-NOTES.md) |
| 2001-10-06 | kontrakt: type (+0x35) | 2/5055 første dag, spids 137 | fordelingen «kontrakt: andel fornyet siden start (samme klub)» inden for spredningen på 52/52 billeder |
| 2001-10-20 | bestyrelse: andel klubber med en anden manager end ved spilstart | 26/52 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 0.19/0.20/0.17 mod oraklet 0.19/0.15/0.21 (gns. pr. billede, frø 1/2/3) |
| 2001-11-03 | kontrakt: flag +0x45 bit 0x400000 (‰) | 4/52 billeder | kun 1/3 frø afviger; inden for spredningen på 48/52 billeder |
| 2001-11-17 | tabel: mesterens point | 17/23 billeder | afgjort (dq-18, 8/12): målefejl + støj – s2/s3 season.json uden holdnavne (lockstep rettet: navn fra klubtabellen); PL slut 1/2/4/10/17/20 vores 88/77/68/50/38/27 mod oraklets 90/82/70/51/36/26 (gns. 3 frø, mester 88/89/87 mod 91/92/88), hjemmesejr ,545/,562, uafgjort ,207/,188, mål 2,94/2,87 – inden for spredningen |
| 2001-11-24 | transfers: kontrakt udløbet (fri) (England, siden spilstart) | 5/51 billeder | kun 1/3 frø afviger; inden for spredningen på 46/51 billeder |
| 2001-12-01 | økonomi: sæsonpost interestIn (£) | 29/46 billeder | samlet dom: fortegnet skifter mellem frøene (1+/2−); vores 55180/63161/52459 mod oraklet 60771/60947/57668 (gns. pr. billede, frø 1/2/3) |
| 2001-12-08 | økonomi: sæsonpost sold (£) | 9/51 billeder | inden for spredningen på 42/51 billeder |
| 2001-12-29 | transfers: klubløs skriver under div 3 (England, siden spilstart) | 14/25 billeder | kun 1/3 frø afviger; uden for spredningen på 14/25 billeder |
| 2002-01-12 | kontrakt: findes, pensioneret i originalen [tilfældige inddata] | 1/1 første dag, spids 55 | tilfældige inddata: originalen trækker dem med rand ved indlæsningen |
| 2002-01-12 | udvikling: CA Δ fra start 24-29 | 14/52 billeder | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores -0.40/-0.45/-0.49 mod oraklet -0.54/-0.43/-0.66 (gns. pr. billede, frø 1/2/3) |
| 2002-02-02 | kontrakt: flag +0x45 bit 0x80000000 (‰) | 3/52 billeder | inden for spredningen på 49/52 billeder |
| 2002-03-16 | transfers: køb med sum ≥£2M (England, siden spilstart) | 17/51 billeder | kun 1/3 frø afviger; uden for spredningen på 17/51 billeder |
| 2002-04-06 | udvikling: andel CA ned | 2/26 billeder | inden for spredningen på 24/26 billeder |
| 2002-04-13 | økonomi: sæsonpost fines ±5 % | 1/1 første dag, spids 5 | samlet dom: fortegnet skifter mellem frøene (2+/1−); vores 14541/11373/18750 mod oraklet 9211/14005/6997 (gns. pr. billede, frø 1/2/3) |
| 2002-05-18 | kontrakt: +0x45 & 0x3f800 ved Prof < 10 (‰) | 3/26 billeder | kun 1/3 frø afviger; inden for spredningen på 23/26 billeder |
| 2002-06-15 | transfers: forkontrakt-skifte (art 4) (England, siden spilstart) | 3/40 billeder | kun 1/3 frø afviger; inden for spredningen på 37/40 billeder |
| 2002-06-29 | økonomi: sæsonpost seasonTickets ±5 % | 78/92 første dag, spids 78 | fordelingen «økonomi: sæsonpost seasonTickets (£)» inden for spredningen på 2/2 billeder |
| 2002-06-30 | tabel: antal PL-kampe pr. dato (hele sæsonen) | 41/107 første dag, spids 41 | afgjort (dq-24, 8/12): støj – datoerne pr. kamp trækkes pr. frø (cal-rng/tv-flytninger 0x685640): vores mod oraklet 40/107, 41/109, 39/106 afvigende datoer (frø 1–3) mod oraklet indbyrdes 44/105, 35/106, 41/104; ugedage vores lør 200/198/207 søn 86/87/81 ons 61/61/58 man 21/22/22 tir 12 mod oraklets 199–220/67–86/57–63/20–24/12 – inden for spredningen |

Ens hele vejen: 3 felter.
