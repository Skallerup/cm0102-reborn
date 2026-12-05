# fnreplay – differentiel test funktion for funktion mod oraklet

Ejerens beslutning 4/12-2026: i stedet for "mål en sæson → gæt årsagen" spørger vi "svarer funktion X forkert ved kald N?".
Oraklet optager hvert kald af udvalgte exe-funktioner (argumenter, hukommelse, tilfældige tal, svar, skrivninger), og afspilleren
sammenligner med (a) den mekanisk oversatte funktion (`src/game/cmGen`) på oraklets egen hukommelse og (b) vores spils port på vores
GameState samme dag (samme frø og opsætning).

## 1. Byg sporbinæren (én gang; igen kun ved nye adresser uden for cmGen)

    python3 -I scripts/fntrace/build.py [adr …]        # ~/cm0102-engine/.bosman-fn/build/cm0102_recomp (+ .fns = optagelige adresser)

Kopi af `.bosman-ct` (dagsbillederne s1-3.9.60-e1's binær); `.bosman-ct`/`.bosman-repo` røres ikke. Alle funktioner i `cmGen/index.ts`
(GEN) omsluttes automatisk (`scripts/fntrace/fn_trace.c`); dem, sporkopien allerede omslutter, kobles på via `sn_wrapped`/`sn_ext`.
Ikke optagelige (omsluttet andetsteds i runtime'en) meldes af build.py – fx 0x84a020, 0x598800, 0x549f70.

## 2. Optag

    bash scripts/fntrace/record.sh <navn> <fns> <mem> <fra> <til> [dage] [frø]
    bash scripts/fntrace/record.sh hull0714 83f3a0,69d1b0,844780 83f3a0 2001-07-14 2001-07-14

→ `~/cm0102-engine/oracle/fntrace/<navn>.fnt`. Opsætning som oraklet (England, Arsenal, "Test Smoke", ferie, 3.9.60, frø 1); egen
brugermappe – aldrig ejerens gemte spil. Kører gennem `measure.mjs --oracle` (samme kommando kun én gang).
- `fns`: funktionerne, hvis kald optages (indgang: dato, kaldnummer pr. funktion, ecx, 8 stakargumenter, 32 stakbytes; udgang: eax, edx,
  st0, stakbytes; alle `random` 0x90cfc0 indeni med n og resultat; optagne kald indeni er børn).
- `mem`: delmængde, hvis hukommelse (.data + bunken) gemmes som forskel ved indgang og udgang (første gang hele billedet, ~90 MB).
  Hold den til de ydre funktioner (et memcmp af 90 MB pr. kald); børnene afkodes med forælderens hukommelse.
- Formatet står øverst i `fn_trace.c`; læseren er `scripts/fntrace/fnt.ts` (`readCalls`: kald for kald med kopi-på-skriv-hukommelse).

## 3. Afspil

    npx tsx scripts/fnreplay.ts <fil> list [--fn 83f3a0] [--grep Hull] [--n 20]   # oversigt + kald afkodet
    npx tsx scripts/fnreplay.ts <fil> gen  [--fn 83f3a0] [--grep Hull] [--max 500] # oversat funktion på oraklets hukommelse
    npx tsx scripts/fnreplay.ts <fil> ours [--fn 69d1b0] [--grep Hull] [--all]      # vores spil mod oraklet, række for række

- `gen --watch 83f5e0,83fee7 --wesp 28,14`: registrene (og stakord [esp+off]) hver gang en blokstart nås – også inde i kaldte oversatte
  funktioner (kun blokstarter: adresser i den oversatte funktions AD-tabel).
- `npx tsx scripts/fntrace/callers.ts <fil> <adr> [--grep tekst]`: kalderne (returadresser) pr. dato + de kald, hvis adapterrække matcher.
- `npx tsx scripts/fntrace/peek.ts <fil> <adr> <seq> 's16:a1+80' 'u32:a1+57*' 'tab:adadfc*,a1+57**'`: oraklets hukommelse ved indgangen.
- `gen` kræver intet adapter: GEN[adr] med GEN_N/GEN_THIS, oraklets tilfældige tal (n tjekkes), optagne underkald sammenlignes i
  rækkefølge (oversatte regnes, andre får oraklets svar), returværdi og skrevne bytes. Rapport: første afvigende kald pr. funktion.
- `ours` kører vores spil (world-dbs2-oraclekeep.json, samme frø) gennem dagene og sammenligner adapterrækker pr. (funktion, dato):
  `≠` samme nøgle, anden værdi; `o` kun i oraklet; `u` kun hos os.

## Ny funktion (få linjer)

1. Porten melder sit svar: `if (FNP.on) FNP.on(0xADR, { club: cid, staff: s.id, … })` (`src/game/fnProbe.ts`; ingen virkning uden lytter).
2. `scripts/fntrace/adapters.ts`: `oracle(c, m, post)` og `ours(g, d)` → `{ key, val }` med samme nøgle (navne, ikke indeks).
   Hjælpere: `oStaffName/oClubName/oStaffById` (oraklets hukommelse), `uStaffName/uClubName` (spillet).
3. Er funktionen ikke i cmGen: `build.py <adr>` og byg igen.

## Begrænsninger

- Kun funktioner omsluttet ved bygningen; kald, der forlades ved runtime'ens afvikling (rt_unwinding), lukkes ikke.
- Hukommelsen for et barn er forælderens ved indgangen (forælderens egne skrivninger før barnet mangler) – `memExact` siger hvilken.
- `ours` sammenligner kun det, porten melder; vores memo'er (fx `vMemo` i staffSearch) kan give færre kald end oraklet – rækkerne
  nummereres pr. nøgle, så brug nøgler, der er unikke pr. beslutning.
- `gen`: kaldte funktioner uden oversættelse/port svarer 0 og meldes ("ikke porterede kaldte", fx 0x944c9f, 0x4b02e0) – optag dem
  (build.py <adr>) eller giv dem i `base.call`. Børn med GEN_N = 0 (cdecl) sammenlignes på værdi + de 3 første stakord (justeret efter
  oraklets første argument).
- Læsning er sekventiel (hukommelsen genskabes fra filens start): en dag med 83f3a0+69d1b0+5407e0 (273 MB) tager ~4 min. Optag kun
  de funktioner, der skal bruges, og en kort periode.
- `ours` kræver, at porten melder (FNP). Pilot: 0x83f3a0 (stabspladserne), 0x69d1b0, 0x844780 i cmStaffMove.ts.

## Pilot 4/12 (Hull 14/7, frø 1)

`hull0714.fnt` (83f3a0, 69d1b0, 844780; mem 83f3a0) og `hull0714b.fnt` (+ 5407e0). `list`: oraklets Hull r8 plads2 = Steve Davis,
plads3 = David Leworthy (som staff-jobs r35). `gen` på oraklets hukommelse: den oversatte 0x83f3a0 for plads2 afviger allerede ved
første kandidat – oraklet kalder 0x69d1b0 for Jean Rousseau UDEN spejderprøven 0x5407e0 (genvejen (id + klub) % spejderviden = 0 /
samme land), vores afspilning kalder 0x5407e0 for ham (kald #979666) og derefter er rækkefølgen forskudt (José Altafini springes over).
Næste: prologen 0x83f3f6–0x83f5d8 (spejderviden [esp+0x28], flaget [esp+0x14]) og de ikke porterede kaldte i afspilningen.

`ours` (measure df9f3850eb8c): oraklet kalder 0x83f3a0 3.140 gange 14/7 (alle klubbers pladser; Hull 5 stabspladser), vores
staffSearch melder kun 29 kald 14/7 – ingen for Hull. Vores Hull-mål (McLeary, r35) sættes altså ikke af staffSearch/findStaffTarget
14/7, men ad en anden vej (eller dagen før spilstarten) – første sted at lede.

## Første brug 5/12 (Hull 14/7)

- `ours` lyttede først efter createGame – startens 0x83b6e0-gennemløb (alle 3.140 kald af 0x83f3a0 14/7 kommer fra 0x83babc) manglede; rettet
  (meldingerne under createGame gemmes og afkodes på startdagen). Med dem: Hull's stabspladser ligger på andre indeks/roller end oraklets.
- `gen`-køerne for børn matches i rækkefølge: når én kandidat afviger, ser alle senere børn forkerte ud ("argument 0 vi X, oraklet Y") – læs kun
  den første linje. Pilotens "Jean Rousseau uden spejderprøve" var en sådan forskydning: oraklet spejderprøvede ham (8000); den egentlige forskel er
  en tidligere kandidat (72ccf05a, genvejen (id + klub) % 14 = 0), som oraklet afviser før 0x83fed8 og vi ikke.

## Kontraktsvaret 0x4d49a0 (5/12)

Håndporten (answer_4d49a0) er erstattet af den oversatte `f_4d49a0` (x86lift) på kontraktmanagerens hukommelse; broen i cmContractManager.ts:
0x77bbe0/0x785790 (oversatte NewsItem-funktioner), 0x7861e0 (pladserne → spillets nyhed 0xbb8, kun menneske), 0x842180/0x8d1da0 (modtagerne:
menneskets ønskeliste = `g.shortlist`). Optagelse `ans0714.fnt` (4d49a0, 14/7–31/7):

    npx tsx scripts/fnreplay.ts ~/cm0102-engine/oracle/fntrace/ans0714.fnt gen --fn 4d49a0 --impl 77bbe0,785790 --all

rand(3) ens i 498/500 kald; de 2 andre går i fejlboksen, fordi [[0xde1f54]] (TRANSFER_MANAGER's budtabel) er 0 i optagelsen (+0x59 = 0).
Skrevne forskelle kun 0xde1f60 (alle kald), 0xae2470/74 og enkelte heapbytes fra den ikke optagne levering 0x7861e0 / 0x8d1da0.

## Lejebuddet 0x842740 (5/12, tr-loan)

Optagelser `loan0203.fnt` (+ `s2`/`s3`, frø 2/3) og `loan0303.fnt` (fns 842740,846920 mem 842740, marts; ~190 s hver). `scripts/k7-loan-willpair.ts`:
`oracle <fnt>` → par (spiller, køber, vilje 1/2, &ud-bits; den oversatte 0x846920 genregner 28/28), `ours <par.json>` (samme par i vores
hukommelse, snapshot SNAP) og `calls` (vores 0x842740-kald SNAP → TO: omslag med `registerImpl` + `pendingX86()` – i delt tilstand ligger
argumenterne over den falske returadresse og svaret i st0; `GEN[...]` at erstatte virker IKKE, 0x84a020 kalder gennem x86.ts' IMPL).
Fund: længdevalget (vilje ≥ 2,75) er som oraklet; vi laver flere lejebud (marts S1 118 mod 88, 3 frø).
tr-loan r5: `loan0303f.fnt` (+ `s2`/`s3`; fns 83f3a0 mem 83f3a0, 1–31/3-03, ~97 MB, 352 s hver) – `ALL=1 k7-loan-fill.ts` → `scripts/k7-loan-fillsum.py` (samme opgørelse på `k7-loan-fill-ours.ts`).
