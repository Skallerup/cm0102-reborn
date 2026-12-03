# Port af originalens kampmotor – plan og status

*2026-11-10. Ejeren har (som Bosman Editions forfatter) tilladelse til at bruge så meget af originalens motor som muligt.
Målet er en så præcis motor som muligt. Baggrund: `ORIGINAL-ENGINE-RESEARCH.md`, byggestenene: `GRID_ENGINE.md`.*

## 2026/27 i ægte tilstand – `cmLogic` (2026-11-17, MODERN_PARITY punkt 2)

- **Kontakten:** `cmLogic(g)` (cmPlayerData.ts) = CM-format + ægte tilstand uanset år; `cmActive` = cmLogic + 2001-verdenen (år < 2020). Udvidet
  tilstand beholder CM Reborns regler. `gridEngineOn` og newgame-standarden (`Options.engine = 'original'`) bruger cmLogic; 2026/27-spil uden valg
  (startet før 17/11) bliver på zonemotoren → **kræver et nyt spil**.
- **Data:** byggescriptet skriver 2026/27's `cmRaw` i `public/data/world-cm.json` (505 KB; world.json uændret, 8,9 MB < SW-grænsen 10 MB);
  `ui/world.ts` lægger den på. newgame (`cmRawLogic`) sætter kun kampmotorens inddata: cmClubRep/NationRep/CompRep/Crowd/Cities/Nation7e,
  p.cmRepMem (fillReputation), cmInt (shownFromStored), cmFree, cmNation2, cmJoined (databasens 2001-ur + 25 år), forholdene (cmRelNewGame) og
  create_game 0x829960. cmIntSync følger cmLogic (de viste af CA + de interne, som 2001 før 0x5ce2d0 blev porteret).
- **Efter kampen:** kun motorens omdømme (spillere +9/+0xb/+0xd, klub +0x80) og taktiklistens statistik 0x896290. Moral, managerens omdømme,
  PlayerStats/form, kontrakttællere 0x4ca6d0, konditionsmodulet, karantæner og landskampe i gittermotoren hører til de moduler, der stadig er
  cmActive (MODERN_PARITY punkt 5–12) – dér bruger motoren sine "uden"-grene (`AiPickCtx.cm` = cmActive).
- **Udskiftninger/bænk (exe):** fixture word +0x4d: lav nibble = navngivne udskiftere (0x6dbac0 → bænken idx 11..10+n), høj nibble = udskiftninger
  (hold+0x17 = min(høj, bænkens antal)). Basisklassen 0x48f2fa kopierer turneringens +0x49 (navngivne) og +0x4a (udskiftninger); værdierne er
  hårdkodet i turneringsklassernes konstruktører (subs = 3 ×57, navngivne 5 ×39 / 7 ×88), venskabskampe 0x5ea3d0 (0x37, mod w30 = 10: 0x77),
  finaler 0x5bb100. **Datafilerne har ingen regler** (October 2026 Data Update: kun .dat + euro.cfg/player_setup.cfg/weather.cfg) – en upatchet
  cm0102.exe ville give 3/5 også med 2026-dataene. Motoren selv har 20 MATCH_PLAYER pr. side (0x6e0d00) og bænkpladstabellen 0x6dd214 håndterer
  over 14 pladser, så 11 + 9 og 5 udskiftninger ligger inden for originalens motor. **Valg:** rules.ts' 5/9 (ejerens beslutning: 3/5 er
  2001-verden, "V" i MODERN_PARITY) – nu også for computerens bænk (`AiPickCtx.benchSize = benchSize()`; før altid 5). 2001: uændret 3/5.
- **Mål (scripts/grid-season-cm.ts, Premier League til 31/12):** 2001 frø 1 (measure 8dcf2308be99): 210 kampe, 2,93 mål (H/U/B 54/23/22), gule
  1,93, røde 0,12, skadet 0,60, indskiftede 4,16 pr. kamp, 2,2–2,7 s/dag. 2026 frø 1 til 20/8 (røgprøve, 20 kampe): 2,75 mål, gule 2,70, røde 0,20,
  skadet 0,60, indskiftede 8,35 (5 udskiftninger), 73 ms/dag, spilstart 0,9 s.
  Samlet gren med vilje/kontrakter (18/11), 190 kampe til 31/12 (Brentford): 2026 gittermotoren frø 1/2 (f60ab8e08aa0/83d5a7282484) 2,53/2,82 mål,
  H/U/B 48/25/27 og 56/16/28, gule 2,35/2,46, røde 0,23/0,18, skadet 0,46/0,53, indskiftede 8,07/8,20, ≈200 ms/dag; zonemotoren frø 1/2
  (f9eaaffccf1c/f5a99130fb03) 2,71/2,55 mål, gule 3,13/3,26, røde 0,13/0,16, skadet 0,32/0,27, indskiftede 4,25/4,19, ≈60 ms/dag. 2001 frø 2
  (26c966fadfc3, Wrexham, 209 kampe): 3,00 mål, H/U/B 50/22/27, gule 2,04, røde 0,19, skadet 0,67, indskiftede 4,22, 2,4 s/dag.
  2001 er bit for bit uændret (perf-fingerprint 2001-08-20 b5ecf86d561c0ba3 før/efter; efter rebase på 25533ecc 02ec66f5a29512d1 = main, measure
  b404b1d1755e/83cf66e2c067).
- **Spaniens klubber i minus (cm-econ-2026, Vejle, 1 → 6 af 20):** årsagen er Signing On Fee, ikke omregningen. 0x85fc50 +8 = 20 % af værdien
  0x4d0c60 (×0,25–0,9 efter omdømme/status, ×≤1,4 ved lønloftet), og i kontraktlaget (genCtx) er 0x4d0c60 den håndporterede formel
  (cmValue.ts `playerValue_4d0c60`) på databasens felter – originalens £, ikke spillets markedsværdi. €-beløbet = £ / køberens faktor
  (Spanien 0,1366), helt som lønnen. Målt (seed 3): signOn ≈ 0,43 × årslønnen i Spanien (0,3–0,4 i de andre store ligaer) og ≈ 0,5 × spillets
  værdi (Palmer til Real Madrid: €37 mio. ved værdi €52 mio.); de tre i minus (Racing −13,4m, Málaga, Alavés) betalte 11–14m i sign-on mod
  saldoer på 16–21m ved start. Den spanske saldo er spillets moderne (median 23m mod England 76m), og originalens formel ganget med en
  lønfaktor giver gebyrer, der er store i forhold til den. Ingen rettelse (1:1: formlen og faktoren er begge originalens/ejerens princip).
  Bemærk: `valueOf` (p.value × faktor) i cmContractGame/cmSlMem bruges kun i base-kaldet; gennem genCtx går 0x4d0c60 til formlen.

## Målefælder for mål/kamp (2026-11-17 – læs før sæsontallene nedenfor sammenlignes)
- **`grid-season.ts`' tal fra runde 9 til 13/11 måler IKKE gittermotoren i Premier League.** Indtil a898c948 (14/11) spillede `gridFixture()` (sim.ts)
  kun menneskets egen liga og hans kampe på gittermotoren; grid-season spiller Wrexham (Second Division), så alle PL-kampe gik på zonemotoren
  (kalibreret til ~3,0). Kontrol: a898c948^ PL 28 kampe/gitter 0, a898c948 PL 28/gitter 28 (measure 2207465d8d86/78f8ae4a54a4). Runde 9's 2,93–3,04
  og 13/11's 2,94–2,97 er derfor zonemotorens; gittermotorens eget PL-tal i en spillet sæson findes først fra a898c948.
- **`grid-stats.ts 380 1` kan ikke sammenlignes med oraklets sæson.** Den spiller alle 380 kampe fra spilstartens tilstand (datoen står på 14/7); efter
  33da7e8b (K8: Fitness ~8.500 ved spilstart for England, `cmFit.d` = i dag) er konditionen ved kampstart ~85 %, så tallet faldt 2,59 → 2,28 uden nogen
  ændring i motoren eller sæsonen. Brug den kun som fingeraftryk (før/efter samme commit), ikke som niveau mod 2,75/2,98.
- Det sammenlignelige tal er en spillet sæson (fx scratchpad-`gsm.mts`: Wrexham, `options.engine = 'original'`, PL pr. måned) mod `season-s1a/s2`.
  17/11 på main (2f8e7f99), halv sæson til 1/1: frø 1 2,77, frø 2 2,86 (measure 2e393d5e8853/76b60279ee7d) mod oraklets aug–dec 2,89/3,01.
- Kampstartens inddata midt i sæsonen: nye orakelspor `oracle/runs/lsOct/lsDec/lsMar.txt` (20/14/15 PL-kampe fra 20/10, 15/12, 2/3; match_trace.c
  `RECOMP_MATCH_TRACE_FROM=<år·1000+dag>`, `tools/ortrace.sh`). Spillets egne PL-kampe mod sporene: moral, motivation, form og kampfloats ens inden for
  ~0,5; konditionen +0x4d 98,2–98,5 % mod 99,2–99,7 % (flere trætte startere: 2–7 % under 90 % mod 0–1 %); rå CA for starterne voksede hos os
  (143,6 → 151,1 aug → mar) mod originalens 141,0 → 139,7.
- **Årsagen til CA-glidningen (porteret 17/11, `cmDevelop.ts` caRankFor/caRedistribute):** 0x5ce2d0 slutter med en CA-omfordeling
  (0x5d587a–0x5d58de). Ved den første udvikling efter programstart (byten 0x9cd236) gemmes alle spillerposters CA sorteret ([0xae2d20],
  0x5d393e–0x5d3a0c); efter hver dag med en udvikling med T ≠ 0 sorteres posterne efter (CA, PA) (0x5d6220) og får den gemte fordeling tilbage
  i rang, højst PA. Udviklingen flytter altså kun spillerne i rækken – fordelingen er spilstartens. En pensioneret spillers post bliver stående,
  til regen'en lægges i den (0x7abac0; `RegenSeed.fromId` → `Player.regenOf`). Dagsbillederne (dag-lockstep, dbs2): spillere med start-CA 120+
  136,6 → 134,4 hos os mod 136,7 → 134,4 i originalen over hele sæsonen (før: → 140,8 i marts); PL-starternes rå CA 141–142 hele sæsonen.
  Mål halv sæson (Wrexham, til 1/1): frø 1 2,77 → 3,03, frø 2 2,86 → 2,86 (measure d81b25ed1544/7e46338979c0) mod oraklets 2,89/3,01.

## Gittermotorens gæt, runde 17/11 (se ORIGINAL_PARITY.md punkt 22–23)
- **Porteret:** motivationen 0x6eb54b–0x6ebcb0 (gridMatch.ts `initMotivation` + `MotivationEnv`, gameInputs.ts `motivationEnvOf`), feriens manager
  0x600e90 (aiTeam.ts `holidayManager`), sub_5408c0/0x53d980 (gameInputs.ts `repView5408c0`, challenge.ts `carrierRep`), 0x6bdaf7 (straffe uden
  forlænget), engine+0x8ebb kun på kampskærmen (adapter.ts). Laboratoriet (uden spillets data) beholder de gamle forenklinger; lockstep uændret.

## Vejret (2026-11-17, kun original DB i ægte tilstand – `src/game/cmWeather.ts`)
- **Porteret:** Weather::load_config 0x922810 (klimaområderne fra weather.cfg 0x922c40/0x922d20 → `src/game/data/cmWeather.json`,
  `scripts/build-cm-weather.py`; byernes fire bytes), update_city_weather 0x922ee0 (forkørslens trin 'weather' og newDay – efter dagens kampe),
  get_match_weather 0x923010 (by: stadion → hovedstad, område: byens +0x34 → landets hovedstad → 0, perioden efter fixture+0x2a, frost → 6..9),
  get_temperature 0x9232c0 (aften fixture+0x3f = 2 koldere), get_pitch_condition 0x923970 (stadium +0x3c/+0x4c/+0x4d, fixturens hash),
  teksterne 0x9233a0/0x923b60. Kampens rekord gemmes på kampen (`Fixture.wx`) og går til gittermotoren som `ctx.weather` (engine+0x4756 vind/
  nedbør til skud, aflevering, skridtets kondition og kommentarens vejrvariant; engine+1 banen). Zonemotoren og 2D-banen får en grov afbildning.
- **Ikke porteret:** check_postponement 0x923630 (udsatte og afbrudte kampe, nyhederne 0x923cc0/0x924050, init_match's +0xf638); kampens eget
  stadion på neutral bane (*estimeret*: hjemmeholdets). Låsetrinet bruger fortsat sporets bytes (GRID_UNKNOWN).

## Priserne (2026-11-15, kun original DB i ægte tilstand – `src/game/cmAwards.ts`, `ui/screens/AwardsClassic.tsx`, noter `~/cm0102-engine/notes/awards.md`)

- **Porteret:** EnglandAwards 0x5788c0/0x579610/0x579900 (26 priser uden Conference), MONTH_RATINGS 0x767ee0/0x767fa0/0x768130 (snit, min 3→0
  kampe, de unge efter tre ældre), MONTH_AWARD (aug–maj), Staff_Records' managerpoint 0x868830 (+0xce/+0xba/+0x8e; nulstilling 0x86dda0/0x86d6e0),
  0x86f950/0x86fab0 (2/28 uger), årets spiller 0x768cf0 og hold 0x7698f0 (Comp_Stats type 0x11 0x4a33df, f 0,66 −0,1), TEAM_AWARD 0x8afa40/0x8afdc0,
  positionsmasken 0x5b7d20, omdømmet 0x412f00, nyhederne 0x767330/0x767580/0x9304f0/0x930880/0x8b0140/0x8b0370 med modtagerne. Databasens
  priser og tidligere vindere (staff_comp.dat/staff_comp_history.dat) i `src/game/data/cmAwards.json` (`scripts/build-cm-awards.py`).
- ***Estimeret*:** ligaens vigtighed (League::get_match_importance 0x68a3e0 – liga+0x51 kendes ikke → 10), Team of the Week-kaldet (0x769c70's
  kalder ikke fundet → mandag, kampene torsdag–søndag; ingen nyhed), valget af nyhedsvariant (staff-id/utils_random → spillets id/hash), positionsordet,
  at priserne afgøres ved næste dags start, at managerens sæsonpoint nulstilles 1/7.
- **Ikke porteret:** International 0x632e20 og European 0x5836a0 (YEAR_RATINGS 0x931d50 og AWARD_SHORTLIST-afstemningerne; 2001 springes over i
  originalen), Conference-priserne, Fans Player of the Year (0x44c650/0x86dc30) og Shortlist-kaldet i 0x412f00 (klubbens +1000 på bestyrelsens tillid porteret 3/12). Oraklets kørsler logger
  ikke priser, så vinderne er ikke kontrolleret mod originalen (kræver en ny orakelkørsel med nyhederne).

## Bestyrelsens tekster og nyheder (2026-11-13, kun original DB i ægte tilstand – `src/game/cmBoardText.ts`, `cmBoardGame.ts`)
- **Porteret:** forventningsnyheden 0x6a4a20/0x6a4ae0 (overskrift "Board want the title" …) + brødteksten 0x694440 (ordret fra exe'en; kun
  når spillets start ≤ i dag, så startens ekstra kopi forsvinder – én nyhed); tillidsteksten 0x690d80 med alle 504 blade
  (`src/game/data/cmBoardTexts.json`, `scripts/build-board-texts.py` fra notes-D-expect.md bilag A) i Board Confidence-skærmen 0x6b2080 og
  den månedlige "Board Confidence Update" 0x6a4c40/0x6a4d40; Board Request 0x6a8810 for stadion (1), træningsanlæg (2) og tid (5) med svaret
  0x6a9470 (nyhed "Board reaction to request …"); ansættelsen 0x6a3060 ("Man Utd appoint m m as manager" / "Manchester United have appointed
  m m as manager."); Bosman Editions turneringsnavne pr. sæson (Seasons/names.tsv → `src/i18n/data/cmCompNames.json`,
  `scripts/build-comp-names.py`: "English Premier Division" → "FA Premier League" 2001–06); datoboksens tidspunkt "14.7.01 AM"
  (`cmTimeOfDay`); hovedlandet [0xae2d08] = det først valgte land, forvalget efter sproget som 0x827d50, fravalg → første valgte i
  nøglelandstabellen (Start.tsx).
- **Målt:** Man Utd 14/7-2001 giver originalens fire nyheder. Board Confidence: koden 0x5986b0 giver med oraklets saldo (£30,59M på
  dag 0, `oracle/out/fin/d0.json`) formuebånd 2 → "…era under your management.\n\nThe club's financial status is excellent." – ejeren så
  kun første afsnit. Afklares (rul i tekstfeltet?) før noget ændres.
- **Ikke porteret:** formandens trupvurdering 0x693850 (tilføjes efter tillidsteksten), Ultimatum-knappen (news 0x1786 når svaret ≠ 0/6 og
  anmodningen ≠ tid → dialog 0x9064a0 → 0x6ad610 → 0x6aca50, 853 instruktioner), transferpenge/løn (3/4: get_transfer_budget 0x598800,
  adjust_max_wage) og bonus (6) – bruger spillets regler; bevillingernes byggeri ved sæsonslut (0x59cfa0); FA Request; de øvrige
  bestyrelsesnyheder (advarsler, ultimatum, fyring) har stadig spillets tekster; teksterne er engelske på alle sprog.

## Økonomi (2026-11-13, kun original DB i ægte tilstand – `src/game/cmFinance.ts`, noter `~/cm0102-engine/notes/finance.md`)
- **Porteret (identisk oversat):** Finance::init_for_club 0x5961d0 (startsaldo), get_wealth_band 0x5986b0, update_wage_bill 0x598370,
  FinanceTable::daily_update 0x59b9c0 (søndagens løn/merchandise 0x59b7e0/sæsonkort 0x599a20 + vinduet 0x59b4c0; månedens stadion,
  træningsanlæg, billet uden liga, renter, Other ud/ind, Investments, Ground Maintenance, blokkene), calc_gate_receipts 0x59af40,
  process_match_income 0x59a5d0, League::pay_prize_money 0x682e10/calc_prize_fund 0x682f70, pay_tv_rights 0x683010 (create_table-beløbene),
  end_season_for_nation 0x59cdd0 + udbyttet i 0x59cfa0 (på nøglelandets opdateringsdag, key_nation_build_table 0x667150: 20/6 i Europa),
  tilhængernes tillid fra init_club_board_records 0x68f130 (MANAGER_MANAGER +8). Klassisk View Finances viser originalens blokke
  (This/Last Month, This/Last Year). Hooks: sim.ts (cmFinanceDay, cmGate med crowd.ts' tilskuertal), finance.ts (præmie/udbytte/addPrize),
  season.ts (tv), competitions.ts (compHooks.leagueDone), newgame.ts (cmFinanceNewGame). World-filerne genbygget: `cmRaw.fin`
  (division, PLC, stadion +76/+77), `cmRaw.chair` (formandens ikke-spillerpost – udfyldt med cmStaffInit), `nation85`, `lowerDiv`.
- **Kontrol mod oraklet** (`scripts/cm-finance.ts`, oraklet `oracle/tools/fin_runs.sh` frø 1, 12 gemte spil 15/7-01…1/6-02): Man Utd
  sæson spillet/original – Ground Maintenance 3,03M/3,01M, Merchandising 19,4M/18,4M, Other 243k/242k og 269k/278k, Investments 140k/129k,
  Gate 23,4M/25,5M, TV 1,40M/1,77M, startsaldo 30,50M/30,59M, Bury 735k/694k, sæsonkort 1/8 38.192/37.896. Afvigelser: Prize 5,0M/17,7M
  (pokal/Europa ikke porteret), Wages +8–35 % (spillets kontrakter/stab), saldoen (spillets transfers, ingen bonusser/signing on her).
- **Ikke porteret:** transferbudgettet 0x598800 (spillets `transferBudget` er stadig estimeret), (process_club_finance_events 0x59ed70 porteret 16/11: cmFinEvents.ts, ORIGINAL_PARITY.md punkt 11),
  stadionarbejderne i 0x59cfa0, pokal-/Europapræmierne (0x522240 m.fl.), bonusserne 0x4ca6d0, fixture +0x40,
  B-hold, venskabskampenes billetindtægt (spillets venskabskampe går ikke gennem applyMatchResult), lejekontrakternes løn (spillets andel).

## Ønskelisterne – Shortlist_Manager på spillets data (2026-11-14; SLÅET TIL 16/11 – `src/game/cmShortlistGame.ts`, `SL_ON`; databasestørrelsen Maximum fra runde 9)
- **Slået til (16/11, ejerens beslutning):** `SL_ON` er sand i browseren og i Node (scripts) – under vitest falsk (testene ville tage minutter), `CM_SL=0/1`
  tvinger. Med cmShortlistOn er spillets egne computer-transfers slået fra: aiTransferTick (aiClubTurn), aiPursuits, weeklyRumours, aiBosman,
  aiReleaseClauses, aiFillSquads (også ved sæsonskiftet) og freeAgentDrift (kun regens); cmBidsForListed og startPursuit var det allerede.
  Reglen "kun valgte lande byder på menneskets spillere" (`inPlayedNation`) gælder kun uden ønskelisterne – de afgør selv, hvem der byder (0x84a020).
  Nyt spil-forløbets midlertidige verden kører ikke cmShortlistStart (spillet bygges igen ved Take Control). Rettet: refreshClub skrev kontrakten for
  en udskudt spiller, der havde mistet den samme dag (sæsonen gik ned 20/8).
- **Web Worker (ui/dayWorker.ts + ui/dayRunner.ts `runDays`, Shell's Continue Game/ferie og DEV `__cm.advance`):** hele runUntil kører i arbejderen
  (valg (a)): spillet sendes som struktureret kopi + indeksernes rækkefølge (`indexSnapshot/restoreIndexes` i state.ts – rebuildIndexes ville give
  spillerrækkefølgen i squad()), arbejderen sender datoen efter hver dag og dagens brøkdel fra klubløkken (`SL_PROGRESS`), og spillet tilbage ved
  stop. Valg (b) (kun ønskelisterne i arbejderen) blev fravalgt: dagen skriver i spillet midt i klubløkken (trupplanen 0x83cb40 fritstiller/sætter
  status, cmAiAiDue gennemfører handler på dagens hukommelse), så (b) kræver en kopi af spillet hver dag og en diff tilbage. Kun med cmShortlistOn,
  ikke fællesspil/nyt spil-forløbet; uden Worker eller ved fejl i hovedtråden (spillet er urørt, til arbejderen svarer). **Bit for bit:**
  `scripts/day-worker-check.ts` (CLONE=1: kopi via v8.serialize før hver dag) giver samme sha1 pr. dag som en kørsel i ét stræk (8 dage) – efter to
  rettelser af tilstand uden for spillet: cmFitnessGame's linkPlayerCtx holdt gårsdagens GameState (newDay's landskampe kører før cmFitDay – også en
  fejl efter indlæsning af et gemt spil), og international.ts' byNation-cache gjaldt kun datoen. Tilbage uden for spillet: cmFitness `staleSev`
  (sjælden gren) og aiTeam's `chosenTactic` (inden for én kamp). **Prisen:** kopien 64–68 MB; serialize 0,20–0,26 s (hovedtråden, ved start),
  deserialize 0,52–0,64 s (hovedtråden, ved stop) – i Node; pr. Continue Game, ikke pr. dag.
  **(17/11) Også lokalt spil mod AI-managere** (`g.localMp`, Ranking.tsx' "tilføj AI-manager"): `useDayWorker` kræver nu kun, at spillet ikke er et
  fællesspil online (`!g.humans?.length || g.localMp`) – managerpladserne følger med i kopien. `scripts/day-worker-check.ts BOTS=2` (Man Utd + 2
  AI-managere i Arsenal/Chelsea) med og uden CLONE=1: samme sha1 alle 5 dage.
- **Sæsonen (16/11, `scripts/sl-season.ts`, Maximum-world-filen, Arsenal, frø 1, England, 14/7-2001 → 30/6-2002, 352 dage, intet nedbrud):** England
  (køber eller sælger) 441 køb med sum (£155,3M), 162 lejeaftaler, 200 klubløse skriver under; originalen (K2, størrelse 2) 621 / 226 / 95 / 65 frigivne
  (vores frigivne står ikke i Player.moves – ikke talt). Uden ønskelisterne (CM_SL=0, samme kode): 363 køb (£545,9M), 0 leje, 12 klubløse. Bud på
  Arsenals spillere 65 (før 9). Computer → computer: 18.871 bud, 2.287 handler. Økonomien: de engelske ligaklubbers saldo £367M → £28M, i minus
  12 → 59 (uden: → £111M, 63 i minus) – ingen eksplosion, men pengene bruges. Trupper min/median/max 26/37/48 (uden 35/39/48), klubløse i alt 4.561.
  **Tid (tsx, belastet maskine):** 3,69 s pr. dag i snit (ønskelisterne 2,30 s), langsomste 9,7 s (lørdage med kampe); uden 1,46 s. Klubløse
  skriver for meget under (Maximum har ~1.600 engelske klubløse mod oraklets ~280) og leje/køb for lidt – næste K2-punkt.
- **Oversat (cmGen/, x86ts.py, 78 nye funktioner):** 0x83b6e0 allocate_transfer_budget, 0x83f3a0 fill_shortlist_slot, 0x840d80 value_player_for_club,
  0x4d1600 calc_asking_price (+0x4d42d0), 0x598800 get_transfer_budget, 0x84a020 make_club_bids, 0x8e5d60 build_bid, 0x842e10, 0x843800, 0x843e10,
  0x842180, 0x8423f0, 0x844540, 0x844660, 0x84af00, 0x84b180, 0x84b6f0, 0x842740, 0x8ce990, 0x8c7950 m.fl. De 121 ældre oversættelser er genereret
  igen (kun `ret N` → `R.ret(n)`, så de kan køre på delt processortilstand, `SHARED`). x86.ts har CRT'en: malloc/new 0x944e46/0x944cf1, realloc
  0x945667, qsort 0x945333 (sammenligningerne 0x83b670/0x83b690/0x83b6c0/0x757ea0/0x844740 i `QSORT_CMP`), pow 0x945ff0 på x87-stakken, __alldiv
  0x945e80, strstr 0x945a60, og `PC_HOOK` (en håndindsat genvej i f_83f3a0.ts ved 0x83fa25).
- **Håndporteret:** trupplanens hale 0x83e9bd–0x83ebe9 (cmSquadPlan.ts: +3 grænsen, +7 = 0, +0xb pladsens værdi efter gruppen – k = 2,5/2/1,8 med
  klubbens omdømme, 0,8, 0,5; r = 1,25 − v/max(grænse, 1000) i [0,5; 1]; målmanden uden indehaver ×3), +7 = 0 ved nulstillingen, de slupne mål
  (0x83d0ed → 0x843e10(mål, klub, 3, 0)), 0x5cccd0's port med 0x844540 (`dailyGate(e, rand, bud)`), 0x844300 og positionslisterne 0x839e60/0x83a780
  i TS, 0x842180's computerdel (`cmInterestedClubs`), og 0x83f3a0's frasortering af kandidaterne 0x83fa25–0x8400da i TS (samme rand-rækkefølge –
  slots og par bit for bit som de oversatte instruktioner alene, `CM_SL_FAST=0`; ~2,5× hurtigere).
- **Hukommelsen** (`buildSlMem`): buildWantMem med `full` (alle 1.714 klubber, de klubløse, staben på +0xd3/+0x19f/+0x1b3/+0x1cf, np +4/+6),
  pladserne (GameState.cmPlan, nu 12 tal pr. plads), parrene (GameState.cmSlPairs), spillets åbne bud som TRANSFER_MANAGER's tabel, CONTRACT_MANAGER's
  faste datoer. Adaptere: 0x6e6340 = planScore.ts, 0x8be300/0x8bed60 → spillets bud (transfers.ts `cmShortlistApply`), 0x62ed70 =
  konditionsmodulet, 0x8c7950 = rules2001 workPermitGranted, 0x8d0040 = loanBlocked, 0x4cda70 (sælgerens modtræk) = intet, 0x8d0590
  (lejeperioden efter køberlandets lejeregel – fra i dag til juni, højst kontraktens udløb, *estimeret*).
- **Runde 2 (14/11, stadig slået fra):** fundet med `scripts/cm-asking-diff.ts` (0x4d1600 på originalens hukommelse og spillets for de samme
  spillere, læselog pr. pc, `WHO=… GROUP=1`) og `scripts/cm-sl-reject.ts` (hvor 0x83f3a0 afviser kandidaterne, `FR_STATS` = fastRejects grunde):
  (a) **de faste .data-tabeller og id-globalerne manglede i al bygget hukommelse** (`src/game/cmKeyIds.ts` af `scripts/build-cm-keyids.ts` – fra
  øjebliksbilledet og cm0102.exe; skrives i buildWageMem `writeKeyIds`): 0x9a7f30 aldersprocenterne i værdiformlen 0x4d0c60 (alle 0 → værdien 0),
  0x9a7f48 udbudsprisens beløbsgrænser, 0x9cc270 = 1, alle 209 landes id-globaler [0x9cf200..0x9cf544] (før 24), turneringernes [0x9cf548..0x9cfa04],
  verdensdelene [0x9cfa08..0x9cfa1c] = 0..5 (og verdensdelsposternes +0 – Afrika og Europa havde begge id 0), klubbernes [0x9d0000..0x9d0524] og
  [0xb63c9c..0xb63d00] efter navnet (B-hold-parrene, Spaniens 23 klubber, Celtic/Rangers, MLS …), landenes nation.dat +0x7f fra originalen
  (1 = uden for EU, 2 = EU/EØS – erstatter EU-15-skønnet). (b) 0x4d1600 brugte sælgerens pladser (0x849ce0) – cmAskingPrice skriver nu sælgerens
  og køberens pladser. (c) **staff +0x52 = 0x4d0c60(staff, klub, 0, −1, flag)** som CONTRACT_MANAGER's daglige 0x4c7ec5 (`writeValues`; spillets
  Player.value er op til ×20 originalens for de små klubbers spillere), og 0x4d0c60 kører oversat (ikke spillets formel). (d) **0x846920,
  0x844780 og 0x8cca10 stod i ADAPTED** – buildWantMem's gren tager ikke this, så kaldt fra de oversatte funktioner (thiscall) blev argumenterne
  forskudt, og 0x846920 gav 0 for alle → aldrig et mål. Samme fejl i 0x4a4850's gren (klubben = sidste argument). (e) **Kandidaterne som
  originalens hukommelse** (`loadedFilter`, målt med `scripts/cm-loaded.ts`): originalen har kun de aktive landes spillere, alle med CA ≥ 150
  (378/378) og de aktive landes statsborgere; world-filens frie spillere er ikke i originalen (0/313) – positionslisterne gik fra ~37.000 til ~4.400.
- **Tal (spilstarten, frø 1, England):** udbudsprisen spil/original 10/50/90 % 0,00/0,06/0,40 → 0,43/1,00/2,04 (Beckham £90.500 → £32,26M, originalen
  £32,23M); +0x52 spil/original 0,58/0,97/1,63. 0x83b6e0 for 732 klubber: 0 par/0 mål → **200 par, 300 mål i 172 klubber, 1.924 åbne pladser med
  andel** (originalen 336/258/137/2.193; England 170 mål i 92 klubber, originalen 214 i 282 klubber inkl. de lavere ligaer, spillet har ikke dem).
  Målenes klub: fri 68 / udland 81 / samme land 151 (originalen 100/38/120). Ønskelønnen (cm-want-game.ts) uændret.
- **Hastighed – derfor stadig slået fra:** 0x83b6e0 for 732 klubber 222 s → ~42 s (positionslisterne, refreshClub pr. klub i stedet for alle
  spillere, playerRecord/aiPickCtx gemt pr. hukommelse); nyt spil i alt ~110 s i Node. Målet (≤ 15 s ekstra) kræver mere: profilen viser tiden i
  selve f_83f3a0/`shared` (de store switch-funktioner optimeres næppe af V8) og 0x840d80 (~1,1 mio. vurderinger ved spilstarten, ~85 µs stk.) –
  næste skridt: 0x83f3a0's vurderingsløkke 0x8400da–0x840a81 og 0x840d80 i TS (samme rand-rækkefølge), eller oversætteren deler de store
  funktioner. Sverige/Danmark/Norge koster mest (6,8/3,0/2,9 s). Den daglige kørsel: se scripts/cm-shortlist-days.ts.
- **Hastighed, runde 3 (14/11, stadig slået fra – dagen er for langsom):** spilstarten (cmShortlistStart) 39,7 s → 11,8 s i tsx / ~9,5 s i et
  esbuild-bundt (som browseren: uden tsx's keepNames/`__name`), dagen 1.055 → ~630 ms (+ buddenes udførelse 72 → 19 ms). **Bit for bit som før**
  (`scripts/cm-sl-bench.ts`: sha1 af g.cmPlan/cmSlPairs/offers/skifter efter spilstarten og hver af 21 dage – ens, 219 bud). Hvad der virkede:
  (1) `scripts/split-cmgen.py` deler alle 197 oversatte funktioner i stykker à ≤ 60 linjer med tætte bloknumre (V8 optimerede slet ikke 0x83f3a0/
  0x840d80 – bytekoden var over grænsen; `--trace-opt` viste dem aldrig) – alene 39,7 → 14,6 s; `f_X.shared` erstatter ensureCmp's
  `toString().includes('R.ret(')` (virkede ikke i den minificerede udgave – R omdøbes); (2) SparseMem: sidetabel i to niveauer i stedet for Map +
  énsides-cache, genbrugte sider (`release()`); (3) x87-stakken uden unshift/shift/`length =` (V8's langsomme veje); (4) frasorteringen 0x83fa25
  kører videre til næste kandidat selv (0x840a81/0x83fa1a i TS) og giver slCall-kaldene stak under 0x83f3a0's (`stackBelow` – før lå den ved `top`
  oven i 0x83f3a0's ramme og overskrev argumenterne/de gemte registre, uden følger); (5) positionslisterne sorteres på tal (samme MSVC-qsort);
  (6) isoDay/attr/playerRecordInto uden midlertidige arrays og Date.parse, intrinsicFromShown gemt også for ikke-heltallige; (7) newClubStatus af
  trupindekset (før `Object.values(g.players)` pr. kald); (8) 0x4d0c60 (+0x52) springes over for spillere uden for positionslisterne i klubber uden
  trupplan (de skjulte ligaer – `scripts/cm-sl-count.ts OFF=82`: dagens kode læser +0x52 hos 10–20 personer, alle i de aktive lande; `CM_SL_ALLVALUES=1`
  regner alle). **Tilbage pr. dag (~630 ms):** buildWantMem for alle 39.800 personer ~250 ms, 0x4d0c60 for ~30.000 ~135 ms, buddene 0x84a020/0x844540
  ~110 ms, positionslisterne ~60 ms. 0x4d0c60 læser datoen i 28.351 af 39.502 kald (kontraktens restløbetid) – en husket værdi pr. spiller kan ikke
  bruges; næste skridt: 0x4d0c60 (+ 0x6e86d0/0x8d0a70/0x5407e0, ~1.100 instruktioner) i TS, en billigere postbygger (Map'erne, ~6 µs pr. person),
  eller – som originalen (*estimeret*, se writeValues) – computerens værdier kun på ulige dage.
- **Hastighed, runde 4 (14/11, stadig slået fra – dagen er stadig for langsom):** dagen 626 → ~460–500 ms i et esbuild-bundt (45 dage frø 1:
  809 → 500 ms i snit, samme belastning; maskinen var hårdt belastet af andre processer, så tallene svinger ±50 ms). **Bit for bit:**
  `scripts/cm-sl-bench.ts` 45 dage (sha1 af pladser/par/bud/skifter hver dag) identisk med før. Hvad der er gjort:
  (1) **værdiformlen 0x4d0c60 håndporteret** (`src/game/cmValue.ts`: 0x4d0c60 + 0x5407e0, 0x5408c0, 0x53d980, 0x6e86d0, 0x544410, 0x8d0a70,
  0x544670 på hukommelsen, samme double/float32/ftol-semantik som oversætteren; de sjældne grene – uden klub (rand(3)), ikke-spiller 0x8d0780,
  0x53d980 for [0x9cf434] – kører de oversatte instruktioner). Kontrol: `scripts/cm-value-check.ts` (238.304 kald på spillets hukommelse, 0
  afvigelser, ~5× hurtigere) og tests/cmValue.test.ts. Registreret som 0x4d0c60 for de oversatte kaldere (0x4d1600 …; `CM_SL_GENVALUE=1` = den
  oversatte). (2) **hukommelsen** (`src/game/cmSlMem.ts buildSlWantMem`, erstatter buildWantMem(…, { full: true }) i buildSlMem): samme bytes,
  id'er og adresser som buildWageMem + buildWantMem, men spillernes poster (personposten, rækken, spillerposten, kontrakten, præferenceposten)
  ligger i en varig hukommelse pr. spil og skrives kun igen, når spillerens fingeraftryk (alle felter, posterne skrives af – moralen og værdien
  afrundet som de skrives; spillerposten playerRecordInto gemt pr. spiller) er ændret (~5.000 af 40.000 pr. dag; præferencepostens nummer alene:
  kun den post); dagens hukommelse er en kopi af den varige ved første brug af hver side (SparseMem `miss`), hvor klubberne, staben, landene
  og globalerne skrives som før. Kontrol: `scripts/cm-sl-memcheck.ts` (`CM_SL_MEMCHECK=1`: alle sider byte for byte mod de oprindelige byggere –
  45 dage, 715.344 sider, 0 afvigelser); `CM_SL_OLDMEM=1` = de oprindelige byggere, `CM_SL_INCR=0` = uden den varige del. (3) **udskudte
  værdier:** +0x52 for computerklubber med trupplan uden for de aktive lande (ikke indlæste, ikke i parrene) regnes først i refreshClub, når
  klubbens trupplan kører (før klubbens poster ændres) – ~22.000 af ~26.000 værdier pr. dag sparet; `scripts/cm-sl-valcheck.ts`: 21 dage, ingen
  læsninger af en udskudt +0x52, de udskudte = de straks regnede (`CM_SL_LAZYVALUES=0` slår det fra). (4) småting: SparseMem.w16 med ét
  sideopslag, positionslisternes land/kontrakt/0x867d30 én gang pr. person, sorteringen på én tal-nøgle (V·2^21 + N, kun uden int32-overløb),
  0x600a50 gemt pr. klub mens listerne bygges. **Tilbage pr. dag (profil, belastet):** fingeraftrykkene ~100 ms (40.000 spillere – læsningen af
  ~80 felter pr. spiller), resten af hukommelsen ~70 ms, 0x84a020 → 0x843e10 → 0x83f3a0's genudfyldning ~110 ms (heraf 0x840d80 ~37 ms),
  positionslisterne ~50 ms, writeValues' løkke ~35 ms. Næste skridt: kun de skjulte ligaers spillere, ingen læser (læsevagt som cm-sl-valcheck),
  0x840d80 (1.350 instruktioner) i TS, og writeValues/positionslisterne direkte på spillets data.
- **Hastighed, runde 5 (14/11, stadig slået fra – en hel sæson er for langsom):** i et esbuild-bundt, skiftevis med origin/staging's bundt
  under samme belastning: 45 dage 530–567 → 350–362 ms pr. dag (belastning 5–6; ~290–310 ms ved belastning 3–4), 120 dage 557 → 383 ms.
  **Bit for bit:** `scripts/cm-sl-bench.ts` 45 og 120 dage (sha1 af pladser/par/bud/skifter hver dag) identisk med origin/staging's;
  `scripts/cm-sl-memcheck.ts` 0 afvigelser. Hvad der er gjort: (1) **udskudte spillerposter** (`staleOk`, cmSlMem.ts `stale`/`refreshClub`,
  `touchClub`): udlandets ~32.000 spillere (ikke indlæst – loadedFilter –, ikke i parrene, ikke menneskets) beholder gårsdagens poster
  (fingeraftrykket regnes ikke), til klubbens trupplan kører (alle klubbens) eller dens bud 0x84a020 (kun klubbens mål og indehaverne af en plads
  med et andet mål – det eneste, 0x84a020 læser: kontraktens +0x3d/+0x44); writeValues springer dem over (touchClub sætter +0x4e |= 4 eller
  +0x52 = 0, lazyValues værdien). Kontrol: `scripts/cm-sl-stalecheck.ts` – en frisk skygge-hukommelse får dagens skrivninger, og hver læsning
  sammenlignes (30 dage, 625 mio. læsninger, 0 afvigende); `CM_SL_STALE=0` slår det fra; cmAiBid.ts bygger uden (`noStale`). (2) **Læsninger
  går igennem** til den varige hukommelse uden kopi (SparseMem `under`; kopierede sider 222.000 → 80.000 på 21 dage; `CM_SL_READTHRU=0`).
  (3) **Positionslisterne:** de ikke indlæste sorteres fra, før posten læses; 0x844300 for alle 16 positioner med spillerpostens bytes læst én
  gang; sorteringen med nøglerne flyttet sammen med indekserne (`sortKeyed`) og gårsdagens ombytninger genbrugt, når listen (id, land, værdi) er
  den samme (`SORT_MEMO`, `CM_SL_SORTMEMO=0`). (4) **Færre Maps:** spillets id → personpost i typede tabeller (`PidMap`), de varige
  fingeraftryk i arrays (`IdMap`), byMem som array, memOf af personposten, staffOfId/contracts/byStaff dovne, pid uden Map for databasens id'er,
  truppen direkte af squadIds. (5) **Frasorteringen 0x83fa25:** 0x544520/0x544590 (sic: klubben uden klub = [0xae23b4] + 580 · id,
  0x544551–0x544559) og 0x84b180 i TS, 0x53d980/0x5407e0 fra cmValue.ts (`CM_SL_FRPORT=0`: de oversatte); stackBelow én gang pr. løkke.
  (6) **0x6e6340-adapteren** (planValue): dagens, spillerens og klubbens faste dele (datoerne, alder, sprog, manageren, roleDataOf pr. klub og
  spiller) gemt for dagens hukommelse. **Derfor stadig slået fra:** en hel sæson (`CM_SL=1 scripts/ct-season-game.ts`, 14/7-2001 → 30/6-2002)
  koster 488 ms pr. dag – fra august kører trupplanerne (0x83a730 → 0x83b6e0 → 0x83f3a0) for mange klubber hver dag (`d.plan` ~210 ms pr. dag i
  150 dage). Profil (150 dage): 0x83f3a0 ~220 ms pr. dag, heraf 0x840d80 ~75 ms (mest 0x6e6340-adapteren/planScore) og frasorteringen ~45 ms;
  0x84a020 ~60 ms; hukommelsen ~125 ms. Næste skridt: 0x83f3a0's vurderingsløkke 0x8400da–0x840a81 og 0x840d80 i TS (samme rand-rækkefølge),
  frasorteringens hale (liste A er sorteret efter værdien: fra den første med værdi · 1,3 over pladsens +7 afvises alle uden stabspost – rj(9))
  i ét hug, og planScore uden de midlertidige objekter.
- **Sæsontal med ønskelisterne slået til** (`CM_SL=1 scripts/ct-season-game.ts` mod originalens `scripts/ct-season.ts` på
  `oracle/runs/xfer3-snap/post-180-2002.bin`, engelske købere 14/7-2001 → 30/6-2002): spillet 342 skifter i 82 klubber – 209 med sum (£74,1 mio.,
  snit £354.457, median £98.951, max £7,1 mio.), 133 lejeaftaler, 0 frie; originalen 1.182 i 180 klubber (inkl. Conference-klubber, spillet ikke
  har) – 583 art 0 (£245,2 mio., snit £420.664, median £32.247, max £12,9 mio.), 226 art 2, 96 frie (art 3), 134 art 4, 143 lejeaftaler (art 5,
  £5,0 mio.). Flest køb: spillet Darlington 12, Kidderminster 11, Bournemouth 10, Rushden & Diamonds 9, Bury 9; originalen Middlesbrough 28,
  West Ham 26, Coventry 21, Wimbledon 19, Port Vale/Watford/Cardiff 16 (Tottenham 14 for £25,7 mio.). Uden ønskelisterne (spillets eget system):
  147 transfers, £170,7 mio., median £172.000. Dvs. ønskelisterne giver ~⅓ af originalens skifter, ingen frie spillere og for få køb i de store
  klubber – undersøges, når dagen er hurtig nok.
- **Hastighed, runde 6 (14/11, stadig slået fra):** 150 dage (`scripts/cm-sl-bench.ts`, esbuild-bundt, samme belastning) 384 → 309 ms pr. dag,
  **bit for bit** (sha1 af pladser/par/bud/skifter hver dag ens med origin/staging's – med `CM_SL_DROP=0`, se nedenfor). Profilen viste, at
  frasorteringen sendte 13 mio. kandidater (stabens pladser, [esp+0x14] = 0 – alle med ikke-spillerpost) til de oversatte instruktioner
  (0x69fc60, 0x85fa00 og 0x84b180 for hver); nu i TS (`staffSlot`): 0x84b180's afvisning uden 0x8c7950 først (`permitFails` – 0x69fc60/0x85fa00/
  0x53d740 læser kun), så 0x83fbdf–0x83fcb5 og 0x83fd57–0x840058 for flag 0 (videre ved 0x8400da/0x840112). Spillernes stab med +0x3d ≠ 0xb
  afvises uden 0x69fc60. 0x5408c0, 0x5407e0, 0x544520 og 0x544590 kører i TS for de oversatte kaldere (som delte cdecl-funktioner, der læser
  argumenterne af stakken – oversætterens antal er ikke altid rigtigt, "544410=0"; `CM_SL_TSHELP=0` = de oversatte). 0x544410 og 0x53d980 i TS gav
  andre resultater i 0x840d80 (ikke fundet hvorfor) og bruges ikke. **Rettet:** 0x544520/0x544590's klub uden klub er `[0xae23b4] + 0x245 · id`
  (porten havde 580 · id – "sic" var en fejllæsning af 0x544551: `add edx, eax` før `lea`). Tilbage pr. dag (profil): hukommelsen ~135 ms
  (buildSlWantMem ~100), 0x83f3a0 ~105 (0x840d80 ~48, heraf 0x6e6340-adapteren ~24; frasorteringen ~36), 0x84a020 ~45. 0x840d80 og
  vurderingsløkken 0x8400da–0x840a81 er IKKE porteret – de egne instruktioner er kun ~15 ms pr. dag; resten er de kaldte funktioner.
- **Originalens transferliste læst rigtigt (14/11, `scripts/ct-season-club.ts`):** TRANSFER_MANAGER +0x862's +0x14 er EJEREN (art 0: sælgeren,
  art 2/4: moderklubben), +0x10 den anden klub (køberen/lejeklubben, art 3: −1) – målt på kendte spillere (Ehiogu Middlesbrough → Arsenal £7,3 mio.,
  Windass udlejet til Sheffield United). Art 0 = salg (+0x14 = −1: en klubløs skriver under), 2 = leje ud, 3 = kontrakten udløbet, 4 = lejen slut,
  5 = stab. Sæsontallene ovenfor ("Middlesbrough 28 …") var derfor de AFGIVENDE klubber. Rigtigt talt (`LIGA=1`: købere i spillets fire ligaer):
  432 køb med sum (£155,8 mio., median £66.576), 45 klubløse skrevet under (25 i juli), lejeaftaler ~116 inden for England; flest køb Crystal
  Palace 15, Swansea 15, Bradford 14, Bristol Rovers 14, WBA 13 – de store klubber køber heller ikke meget i originalen. Pr. måned (køb/leje)
  jul 67/9, aug 65/5, sep 48/13, okt 34/16, nov 41/20, dec 46/22, jan 30/14, feb 13/13, mar 12/4, jun 76/0. Originalens ønskelister (`scripts/
  cm-sl-targets-orig.ts`): ved start 216 engelske pladser med et mål uden for klubben (52 klubløse), 19/7 179 (135 med et åbent bud), 31/1 271.
- **Fundet og rettet: afviste bud låste pladsen** (`dropDeadBids`, `CM_SL_DROP=0` slår det fra): computer → computer-bud afgøres samme dag
  (cmAiAiAnswer) og står ikke i g.offers, så pladsens budmærke +0x17 blev stående efter et afslag, og 0x84a020 byder kun på pladser med +0x17 = −1 –
  efter spilstartens ~200 bud kom der næsten ingen nye (spillet 26/7: 67 pladser med eksternt mål i de klubber, der bød, 8 bud). Nu som
  reject_transfer_offer 0x8bf680's del for køberen: 0x84aeb0(køber, staff) og 0x849ce0 → 0x843e10(staff, køber, 1, rolle ≠ 0xb) for hvert bud,
  der ikke længere er åbent, og hvis mål ikke er kommet til klubben (også som lejespiller) – dagen efter (*estimeret*). Også rettet: computerens
  accept af et modbud sammenlignede maxFee i £ med modbuddet i € (`cmAiAiAnswer`).
- **Sæsontal nu** (`CM_SL=1 scripts/ct-season-game.ts`, købere = spillets engelske klubber): 560 skifter – 359 køb med sum (£137,6 mio., median
  £122.500, max £7,9 mio.), 201 lejeaftaler, 0 klubløse (før rettelsen 209 køb/£74,1 mio./133 lejeaftaler; originalen 432/£155,8 mio./~116 + 45
  klubløse). Ønskelisterne 413 ms pr. dag over sæsonen (flere genudfyldninger 0x843e10 → 0x83f3a0). **Klubløse:** originalens 277 klubløse ved
  start (179 engelske, mest født 1982 uden fornavn) findes ikke i spillet – 273/277 kan ikke parres (`scripts/cm-free-start.ts`); de er lavet før
  14/7 (forkørslen/ungdom), så spillet har ingen at skrive under med (verdensfilens 323 klubløse er ikke i originalen). Udestår: buddene lever
  dage i originalen (135 åbne 19/7), vores afgøres samme dag; lejesvaret (kun lejelistede, *estimeret*); stadig lidt for få køb og for dyre.
- **Runde 7 (14/11, stadig slået fra): buddene lever som i originalen.** Computer → computer-bud står nu i g.offers (`TransferOffer.cmAi`) til
  svaret: 0x8be300 (addBid) kalder den oversatte get_offer_response_delay 0x8cc5b0 (unge talenter 30 tidspunkter = 10 dage, ellers
  rand(status/10 + 12) tidspunkter; vinduet 0x8e8ed0 = 365 – landenes TRANSFER_RULES +0x8ac findes ikke i hukommelsen) + schedule_offer 0x8c6220's
  dagsdel; menneskets sælger 28 dage (spillets egen frist bruges). transfers.ts `cmAiAiDue` = process_due_offer 0x8c63a0, kørt sidst i
  cmShortlistDaily på dagens hukommelse: lejebud → 0x84af00 (oversat; 0 = ja), køb → 0x8c8090 (aiRespond) → accept 0x8c0080 (spillerens vilje
  0x846920 med køberens status 0x849f00 < 0,75 → nej 0x8d8310, ellers beslutningen efter min(rand(5) + 1, 0x8cc5b0) dage), modbud
  0x8be9d0 (computerkøberen svarer om 2 dage – 0x7875e0 = 0) → 0x8c0810 (aiReview mod 0x840d80's +7) → endeligt bud med ny svartid eller trukket;
  afslag 0x8bf680. writeOffers skriver tilstand 1 for et modbud. *Estimeret*: spillerens kontraktsvar 0x4ce4e0 = ja, lejespillerens beslutning
  0x4cc930 straks, svar på dag 0 kommer sidst på dagen (originalen: et senere tidspunkt). **Sæson** (`CM_SL=1 scripts/ct-season-game.ts`, frø 1):
  403 køb (£128,1 mio., median £83.030) – originalen 432/£155,8 mio. (−7 %/−18 %); lejeaftaler 236 (originalen ~116 – alle 236 lejebud siger
  0x84af00 ja til, fordi 0x84a020 kun byder, når samme forudsigelse er 0: forskellen ligger i antallet af lejebud); 0 klubløse (45); bud
  2.546 – 1.722 accepteret, 994 af dem siger spilleren nej til (0x846920 < 0,75), 701 afvist, 123 modbud (83 nye endelige bud); åbne i snit 16,5
  (originalen 135 den 19/7). **Hastigheden er værre:** 475 ms pr. dag (før 416) – afslagene og spillerens nej giver flere genudfyldninger
  (0x843e10 → 0x83f3a0); 30 dage 296 → 551 ms. Derfor stadig slået fra.
- **De klubløse (14/11, ikke porteret):** `scripts/cm-free-origin.ts` – originalens 277 klubløse den 14/7 var ALLE klubløse allerede 1/1 (før
  forkørslen; samme 8.904 personer) – de kommer fra indlæsningen, ikke fra forkørslen/frigivelser. Ca. 100 er databasens klubløse (staff.dat +57 = −1:
  Lee Allen, Andy Pearce, Sam Goodacre …), ~180 er født 1982 med lav CA (1–16, id 8.719–8.903 sidst i listen – Derek Wiseman, Barry Blake: ikke
  klubløse i databasen, formentlig spillere i klubber, indlæsningen/trimningen 0x524d70 ikke beholder). Spillet har dem ikke, fordi parseren
  (cm0102.ts `if (!club && ca < 120) continue`) dropper klubløse under CA 120. Databasen har 16.495 klubløse (1.448 engelske) – originalen beholder
  kun ~277, så reglen i 0x524d70 for klubløse og for klubber uden for de indlæste skal læses, før world-filerne bygges om.
- **Runde 8 (14/11, stadig slået fra): de klubløse og lejereglerne.** Oraklet kører med databasestørrelse 2 (game.cfg +4 & 7 = 2 – ejerens er 4,
  Maximum); 0x524d70 med [esp+0x17] = 1: klubløs med valgt nationalitet → rand(20) = 0, ellers kun de faste regler (Collin Samuel/Devon Mitchell,
  landstræner, CA/omdømme ≥ 150) og halen 0x525878–0x5259c5 (med [ebp]-fejlen: personen på pladsen "beholdt indtil nu"). Porteret i parseren
  (`trim2` i cm0102.ts, rand som fast hash – *estimeret*): England valgt → 8.391 beholdt (originalen 8.729), 90 + 35 klubløse (63 + 28).
  `CMRatings.tf` (1 / [nation] / 0 = spillets gamle CA 120+-regel, ikke i ægte tilstand), `CMWorld.cmTrim` (k0, kn, nat0). De ~180 "født 1982"
  er 0x52638a's reserveposter: trunc(2 % af de beholdte), nationaliteten fra en tilfældig beholdt person, CA 0/egenskaber 0, PA −2/−1/0 →
  newgame.ts `reserveRows` + sub_535a80's CA-mangler 0x536c72 (`missingCA`) og klubløses CA-fradrag 0x536e19 (`freeAgentCA`, kun ægte tilstand).
  Ny spil (England, Arsenal): 278 klubløse (originalen 277), 52 klubløse mål i ønskelisterne ved start (originalen 52). world-original.json
  17.858.773 → 18.159.675 bytes (+894 spillere; ellers byte for byte de samme poster). Årsagen til 0 klubløse skrevet under: adapteren 0x4cda70
  gav altid 0, så build_bid 0x8e5d60 opgav alle klubløse – nu `offerContract_4cda70` (cmContract.ts) når ud-kontrakten ≠ 0.
  **Lejebuddene:** 1/2-2002 havde originalen 41 lejede spillere i pladserne (bb nulstillet), vi 135 – vores leje løb til juni uden grænser. Porteret
  ENGLAND_RULES (Bosmans function-map england_rules.cpp): can_loan_player 0x579d60 (ikke inden for Premier League, højst 5 pr. sæson fra 20/6,
  højst 2 ad gangen, vinduet juni – sidste torsdag i marts) i 0x8d0040-adapteren, get_loan_period 0x579c70 (tre måneder fra næste måned; efter
  19/6 for under 24 år: sæsonen ud, *estimeret*) i 0x8d0590 og spillets `Loan.until`, og daglig afslutning (`endDueLoansDaily`) – kun med SL_ON.
  **Sæson** (`CM_SL=1 scripts/ct-season-game.ts`): køb 465 (432, +8 %), klubløse 30 (45), lejeaftaler 152 (~116, +31 %). Hastighed: 582 ms pr. dag
  over 150 dage – men origin/staging gav 664 ms pr. 60 dage på samme (belastede) maskine, så ændringerne koster ikke målbart; ≤ 300 ms er ikke
  nået (dropDeadBids → 0x843e10 → 0x83f3a0 ~210 ms, 0x84a020 ~150 ms, hukommelsen ~100 ms pr. dag). Derfor stadig slået fra.
- **Runde 9 (14/11, stadig slået fra): databasestørrelsen Maximum** (ejerens beslutning – som hans eget spil, game.cfg +4 & 7 = 4). 0x524d70 kaldes
  med argumentet 4: [esp+0x17] = 0, så topplisterne 0x524f55–0x525316 KØRES (10 bedste ikke-spillere/100 bedste spillere pr. nationalitet), og
  et valgt land (nationalitet +0x1a, anden +0x1e, klubbens land +0x39→+0x53) beholder personen UDEN terning (0x525498–0x525586); klubomdømme ≥ 7500,
  landskampe > 0 og landstræner uden landebetingelse; spillerpost/ikke-spillerpost +5/+7/+9/+0xb/+0xd over grænserne (grenen 0x5257cd, argumentet
  ≠ 2), og til sidst rand(30) = 0 (0x5259a5, fast hash – *estimeret*). Halen med nation +0x85 < 6/BIG8/rand(15)/rand(12) gælder kun størrelse 1/2.
  Reserveposterne 0x52638a: 1 % af de beholdte (0x524de1: double 0,01 – størrelse 1/2 har 0,02) – `CMTrim.pct`. CA-fradraget 0x536e19 og
  CA-mangleren 0x536c72 (sub_535a80) afhænger ikke af størrelsen. Porteret: `trimMemory` (cm0102.ts, nu med typerne 1/3 og 2/3, type 6 aldrig,
  de sidste 16 poster) bruges for ALLE personer – klubløse `CMRatings.tf` (1 eller de spilbare lande), spillere i klubber `CMRatings.tm = 1`
  (altid i hukommelsen) → `Player.cmMem` og `GameState.cmMaxMem`; ønskelisternes `loadedFilter` bruger cmMem i stedet for skønnet CA ≥ 150
  (`CM_SL_MAXMEM=0` = det gamle skøn). `CM_DBSIZE=2` bygger world-filen med oraklets størrelse 2 (trim2) til sammenligninger. Staff Search uændret
  (samme staffX byte for byte). world-original.json 18.159.675 → 23.594.785 bytes (37.810 → 54.236 spillerrækker: klubløse fra alle spilbare lande).
  **Ny spil (England, Arsenal):** 4.121 klubløse (før 278), heraf 1.593 engelske = 1.496 fra databasen (originalen 1.501) + 97 reserveposter; 330
  reserveposter i alt (før 167); 44.105 spillere (før 40.262); createGame 8,7 s (før 8,2 s) i tsx.
  **Sæson** (`CM_SL=1 scripts/ct-season-game.ts`, frø 1): 364 køb (£93,9 mio., median £87.420, max £3,4 mio.), 162 klubløse skrevet under,
  145 lejeaftaler, 9.890 bud (før størrelse 2: 465/30/152; originalen med STØRRELSE 2: 432/£155,8 mio./45/~116). Kun de klubløse (med det gamle
  loadedFilter-skøn): 410 køb (£129,1 mio.), 126 klubløse, 143 lejeaftaler. Vurdering: 5,4× så mange engelske klubløse (1.501 mod 277) forklarer
  de flere klubløse skrevet under (45 · 5,4 ≈ 240; vi 162) og de færre/billigere køb (pladserne fyldes af klubløse); udlandets cmMem-spillere
  (klubomdømme ≥ 7500, landsholdsspillere) gør buddene flere (5.871 → 9.890). Ikke lige sammenligning – oraklet skal køres med Maximum for at vide det.
  **Hastighed – derfor stadig slået fra:** Maximum gør dagen tungere: 30 dage (esbuild-bundt) 625 ms/dag med det gamle skøn → 827 ms/dag med cmMem;
  hel sæson 1.141 ms/dag i tsx (belastet maskine; runde 8: 582). Profil (30 dage): dropDeadBids → 0x843e10 → 0x83f3a0 ~460 ms/dag (heraf 0x840d80
  ~245, planValue ~110), 0x84a020 ~130, hukommelsen ~160; frasorteringen 1,2 mio. vurderinger 0x840d80 på 10 dage. Gjort (bit for bit,
  cm-sl-bench 60 dage ens): planValue's svar (0x6e6340-adapteren) gemt pr. (staff, maske, flag, klub, tærskel, kontraktens bytes, listet) fra
  buildSlMem til finishSl (`S.pv`, `CM_SL_PVMEMO=0`) – ~4 %. Prøvet og fjernet: halespring i frasorteringen (rj(9) rammer kun ~450 kandidater pr. dag).
  ≤ 300 ms kræver, at 0x83f3a0's vurderingsløkke 0x8400da–0x840a81 og 0x840d80 porteres til TS, eller færre genudfyldninger (dropDeadBids).
- **Hastighed, runde 10 (14/11, stadig slået fra – ≤ 0,3 s er ikke nået):** hel sæson (`CM_SL=1 scripts/ct-season-game.ts`, esbuild-bundt,
  belastning ~2, kørt lige efter hinanden): **721 → 583 ms pr. dag** (351 dage); 30 dage (cm-sl-bench) 986 → 837 ms under samme (højere)
  belastning. **Bit for bit:** cm-sl-bench 30 dage (sha1 hver dag) ens med origin/staging's, hele sæsonens tal ens med de gamle veje
  (`CM_SL_840TS=0 CM_SL_QSORT8=0`: 431 køb/£133,5 mio./176 klubløse/150 lejeaftaler/10.433 bud begge), cm-sl-stalecheck 15 dage 0 afvigende
  læsninger, tests/cmShortlist + cmAiBid grønne. Gjort: (1) **0x840d80 value_player_for_club håndporteret** (`src/game/cmSlEval.ts`
  `value_840d80`, registreret for de oversatte kaldere): samme kald i samme rækkefølge, doubles som x87 med 53 bit, _ftol, _CIpow = crtPow(ST1,
  ST0); 0x544410/0x53d980 fra cmValue.ts (rigtige i 840d80, når de kaldes med argumenterne – runde 6's afvigelse var kaldkonventionen);
  menneskets klub og en manager uden ikke-spillerpost (rand 0x840dd2) kører de oversatte. Kontrol `CM_SL_840CHECK=1` (hvert kald begge veje):
  1,55 mio. kald, 0 afvigende. Fundet undervejs: 0x841e16's magiske tal 0x10624dd3 med `sar 5` er /500 (ikke /1000). (2) **qsort af parrene**
  (8423f0 tilføjer ét par og sorterer begge lister): `qsort8` i x86.ts – er listen strengt sorteret uden −1, er rækkefølgen entydig, og parret
  sættes ind ved binær søgning (ellers MSVC-qsort'en på tallene i stedet for bytekopier); `CM_SL_QSORT8=0` slår det fra.
  **Tællinger** (`scripts/cm-sl-counts.ts`, første 20 dage): ~255.000 kandidater pr. dag i frasorteringen, ~46.000 vurderinger 0x840d80
  (planValue 46.000 kald, 87 % nye – nøglen uden tærsklen ville kun give 24 % genbrug), ~90–190 genudfyldninger efter afviste bud.
  **Genudfyldningerne er allerede som originalens:** 0x843e10(staff, klub, 1, flag) genudfylder kun de pladser, hvor +0xf = den afviste
  spiller (flag vælger rolle 0xb eller ej), og 0x83f3a0 kalder kun sig selv igen (lejeforsøget +0x24 |= 1, 0x840d46), når ingen kandidat
  fandtes – der er ikke færre pladser at nøjes med; antallet følger antallet af afslag (~10.400 bud på sæsonen). **Tilbage pr. dag** (profil,
  30 dage): dropDeadBids → 0x843e10 → 0x83f3a0 ~51 % (heraf 0x840d80 ~200 ms, mest planValue/0x6e6340 ~145 ms; frasorteringen ~115 ms,
  0x4d1600 ~80 ms), 0x84a020 ~140 ms, hukommelsen ~145 ms, cmAiAiDue ~60 ms. **Ikke porteret:** vurderingsløkken 0x8400da–0x840a81 – dens egne
  instruktioner er kun ~27 ms pr. dag (de kaldte 0x4d1600 ~37 ms og 0x846920 ~14 ms); en port sparer under 10 %. ≤ 0,3 s kræver, at
  planScore (0x6e6340) og frasorteringen bliver ~3× billigere eller færre vurderinger pr. genudfyldning (originalens kandidatliste er den samme).
- **Hastighed, runde 11 (14/11, stadig slået fra – ≤ 0,3 s er ikke nået):** 30 dage (cm-sl-bench, esbuild-bundt, skiftevis med origin/staging's
  bundt under samme belastning 2,7–3,5): **724 → 600 og 933 → 796 ms pr. dag (−15–17 %)**. Hel sæson (`CM_SL=1 scripts/ct-season-game.ts`, belastning
  ~3,7 – maskinen var delt): 678 ms pr. dag (runde 10's 583 blev målt ved belastning ~2; ikke målt skiftevis). **Bit for bit:** sha1 hver dag i 30 dage
  ens med origin/staging's, hele sæsonens tal ens (431 køb/£133,5 mio./176 klubløse/150 lejeaftaler/10.433 bud), `CM_SL_PVCHECK=1` (hvert planValue-kald
  også ad den gamle vej, 12 dage + start, 1,33 mio. kald) 0 afvigelser, tests/cmShortlist + cmAiBid grønne. Gjort: (1) **planValue (0x6e6340-adapteren)**:
  den gamle strengnøgle-memo (87 % nye nøgler – nøglen kostede mere end den sparede) er væk; spillerens faste dele (`playerBase`, pr. hukommelses-id i et
  array), klubbens (`clubBase`) og RoleData pr. kontekstvariant (`rdOf`, form/belastning/historik gemt, skaden først når planScore spørger) bygges én gang
  pr. dag og sættes ind i én genbrugt PlanInput med fast form; kun position/flag/tærskel, transferlisten og kontraktens bytes læses pr. kald
  (`CM_SL_PVPAIR=0`: den gamle vej). planScore.ts selv er uændret (den var allerede TS – det dyre var adapteren). (2) **Frasorteringen**: `fastReject1`
  med gennemløbets faste dele (`FrCtx`: klub, plads, 0x83f3a0's lokale, globalerne, menneskets klub, 0x54c8e0 første gang den behøves) og personpostens
  bytes direkte fra siden (`SparseMem.readPage`; poster over en sidegrænse: `fastReject1m`) – `CM_SL_FRHOIST=0`: fastReject0. (3) `cmAskingPrice`
  giver hukommelsens sider tilbage (`release`). **Målt, ikke gjort:** 0x4d1600: 60.400 kald i spilstarten + 7 dage, 66 % med unikke argumenter (pr. dag) – en memo sparer
  højst en tredjedel (og hukommelsen, den læser, ændres undervejs); de oversatte 0x4d1600 (~12 %), 0x846920 (~5 %) og 0x83f3a0's egne stykker er nu de
  største enkeltposter i 0x83f3a0 (~55 % af dagen); buildSlMem ~22 % (heraf ~37 ms buildSlWantMem's egne løkker: staleOk, `Object.values(g.players)`,
  scanOf), cmAiAiDue → cmAskingPrice → buildWantMem pr. bud ~8 %, GC ~8 %. Hukommelsen med dirty-markering (opgave 3) er ikke lavet: fingeraftrykkene
  (fpInto) koster ~13 ms pr. dag; det dyre er id-/løkkedelen og dagens kopi, ikke de ændrede poster. **Næste:** håndporter 0x4d1600 (5.170
  oversatte linjer, 23 kaldte funktioner) og 0x846920 med et `CHECK`-tjek som 840CHECK, og cmAskingPrice på en hukommelse pr. dag (efter applyHook).
- **Hastighed, runde 12 (16/11, stadig slået fra – ≤ 0,3 s er langt fra nået):** **Ny baseline:** world-filen fra ed7b9b0 (16/11) har igen `tm`
  (databasestørrelsen Maximum: 13.150 spillere i klubber uden for de valgte lande i hukommelsen – world-filen, runde 10 og 11 målte på, havde intet
  `tm`, så deres 583/600 ms/dag gjaldt kun de valgte landes spillere + de klubløse). Med `tm` (bisect: 12d22af 920 ms/dag → ed7b9b0 3.666 ms/dag
  i samme belastning; samme kode med 12d22af's world-fil 1.251 ms/dag) er dagen **~2,5–4,5 s** (30 dage, esbuild-bundt, belastning 3–5; 6.031
  bud på 30 dage mod ~2.000) – flere kandidater i positionslisterne, flere udenlandske bud og afslag → flere genudfyldninger. Profil (6 dage):
  0x83f3a0 ~67 % (dropDeadBids → 0x843e10 ~57 %, makeBids → 0x84a020 ~15 %), heraf frasorteringen ~22 %, 0x840d80 ~22 % (planValue ~11 %),
  oversatte 0x4d1600 ~10 %, 0x846920 ~4 %; cmAiAiDue ~8 % (cmAskingPrice ~6 %, deraf buildWantMem ~5 %), buildSlMem ~7 %, GC ~3 %.
  **Gjort (bit for bit: cm-sl-bench 30 dage sha1 hver dag ens med origin/staging's, cm-sl-stalecheck 5 dage 0 afvigende læsninger, tests/cmShortlist +
  cmAiBid + cmValue grønne):** (1) `frSkip` i fastRejectLoop – kandidater, der under alle omstændigheder afvises uden sidevirkninger (ungdomsplads og
  alder > 23 = rj 8, ikke-lejeplads med pladsens +7 < værdien · 1,3 = rj 9; ikke menneskets klub, flag ≠ 0), springes over med løkkens egne
  instruktioner for den sidste (8,3 mio. af ~29 mio. kandidater på spilstarten + 2 dage; `CM_SL_SKIP=0` slår det fra); (2) fastReject1 uden lukning pr.
  kald (`pg32`) og med getContract af gennemløbets faste dele; (3) 0x53d980's ti id-globaler gemt pr. hukommelse (cmValue.ts `keyIds`);
  (4) `FASTHOST` (x86.ts): 0x600a50 (336.000 kald på spilstarten + 1 dag), 0x5a0590 og 0x4b02e0 direkte i stedet for kæden genCtx → c.call →
  adapterens switch (`CM_SL_FASTHOST=0`). Gevinst kun ~5–13 % (forholdet ønskelisterne/resten af dagene 3,8 → 3,3; vægurets tal svinger mere end det).
  **Ikke gjort – og hvorfor:** 0x4d1600 kører i snit 1.114 instruktioner pr. kald (65.000 kald på spilstarten + 1 dag, 470 af 696 blokke, varm sti
  ~1.200–2.200 instruktioner, 23 kaldte funktioner), 0x846920 1.479 pr. kald (463 af 886 blokke); en fuld håndport af begge sparer højst ~12 % af
  dagen. cmAskingPrice på dagens hukommelse er ikke bit for bit (dagens hukommelse har dagens budmærker/slots, en frisk buildWantMem spillets tilstand
  efter applyHook) – ~5 %. **Hvad ≤ 0,3 s kræver (×8–15):** hele genudfyldningen 0x843e10 → 0x83f3a0 (frasortering + vurderingsløkken 0x8400da–0x840a81
  + 0x840d80/planScore + 0x4d1600 + 0x846920 + 0x849ce0) som én TS-funktion uden x86-emulering og uden SparseMem-opslag pr. felt (posterne som
  JS-objekter/typed arrays), og 0x84a020/0x8e5d60 ligeså – i alt ~15.000 instruktioner med samme rand-rækkefølge og x87-semantik. Alternativt et
  produktvalg: ønskelisterne i en Web Worker ved siden af spillet (dagen venter stadig ~3 s), eller kun de valgte landes klubber køres (ikke originalt).
- **Hastighed, runde 13 (16/11, stadig slået fra – ≤ 0,3 s er ikke nået; mellemrapport):** Maximum-world-filen, esbuild-bundt, maskinen
  meget belastet (load 3–13 – andre agenter; vægurets tal svinger ×2 mellem kørsler). Skiftevis A/B (5 dage, origin/main mod etape 4 af 9):
  **4,9/4,6 → 3,1/2,9 s pr. dag (−37 %)**, med alle 9 etaper (6 dage, load 6–10) **10,9/8,7 → 6,0/4,6 s pr. dag (−45–47 %)**; 30 dage (lige efter hinanden, load ~10–11): 5.986 → 4.059 ms pr. dag, CPU 5.874 → 4.544; ønskelisterne
  ved spilstarten 52,7 → 18,1 s. **Bit for bit:** cm-sl-bench 30 dage sha1 hver dag ens med origin/main; `CM_SL_SKIPCHECK=1` (hver sprunget kandidat
  også gennem fastReject1 – den skal afvise uden rand) 14,2 mio. + 10,8 mio. i listernes hale, 0 afvigelser; `CM_SL_53D740=check` 1,09 mio. og
  `CM_SL_53D980K9=check` 483.000 kald, 0 afvigelser; tests/cmShortlist + cmAiBid + cmValue grønne. **Profilen før** (5 dage): kandidater gennem
  fastReject1 990.000 pr. dag (rj 18 446.000, rj 21 132.000, rj 14 123.000), 186.000 vurderinger, heraf kun 7 % over 0x84013e's grænse.
  **Gjort** (`cmShortlistGame.ts`): (1) `frBits`/`FrDay` – personens faste afvisninger for dagens hukommelse (rj 2–5/7, rj 14 med 0x544520; rj 18/21's
  dele, landet, klubbens land), 0x53d980 pr. (land, person) (`frKnows`); `frSkip` springer også rj 14/18/21 over, når ingen sidevirkningsfuld vej kan
  nås imellem (leje → rz 103, 0x8cca10's flag → rz 104, [esp+0x84], id-prøven, indenlandsk → vurdering). (2) `skipRun`: listen er stigende i +8
  (0x83b670, tjekket én gang pr. liste og dag) → efter rj 9 er resten afvist (binær søgning til halen); klasser pr. (liste, land, pladsgruppe) for
  dagen (1 = altid afvist, 2 = rj 18/21 medmindre id-prøven/0x8cca10's flag rammer – tjekket hver gang). Kandidater gennem fastReject1: 990.000 →
  355.000 pr. dag. (3) `evalInLoop`: 0x8400e2–0x840153 (0x840d80 og grænserne [esp+0x68] / [esp+0x58] − 10000) i TS-løkken – de 93 % afviste
  vurderinger forlader ikke længere løkken (ingen frCtx, PC_HOOK, R.call pr. vurdering). **Fund: stakkens indhold under esp betyder noget** – uden de
  seks skubbede argumenter + den falske returadresse og med de kaldte funktioners rammer et andet sted (top) afveg dag 3 (en oversat funktion
  under 0x840d80 læser en ikke-initialiseret lokal variabel). evalInLoop skriver dem og kører med top = esp − 0x20 som X86.shared – en håndport af
  0x83f3a0/0x4d1600 skal gøre det samme (eller finde læsningen). (4) TS for de oversatte kaldere (registerImpl): 0x53d740 (`euCitizen_53d740`),
  0x53d980 – også Englands gren 0x53dab6 (0x53d740 + kontraktdatoen mod Date(1/1-1998), `k9`) – og 0x6e86d0 (eax's øverste halvdel som originalens
  `mov ax, …`: spillerpostens adresse eller 0x6666 – `JUDGE_HI`), 0x849ce0 find_slot (`findSlot_849ce0`). (5) process.env læst én gang (0x840d80's
  CM_SL_840TS pr. kald, shared(), writeValues pr. spiller). Slå fra: CM_SL_FRDAY/TAIL/NEXT/INLOOP/TSHELP2/849/53D740/53D980K9=0.
  **Tilbage pr. dag** (profil efter, andel af dagen): oversat 22 % (0x4d1600 6,8 % – heraf ~2 % fra cmAskingPrice –, 0x846920 4 %, 0x83f3a0 2,9 %,
  0x843e10 1,1 %), vurderingen i TS ~17 % (0x840d80 3,6, 0x5408c0 3,1, planValue 3,2, planScore 1,8, 0x4cf5f0 1,8, 0x53d980 1,6, judgeCur 1),
  kandidatløkken ~8 % (fastReject1 3,5, skipRun 3), cmAiAiDue → cmAskingPrice ~8 % (buildWantMem for to klubber pr. bud 5 %), buildSlMem ~9 %,
  GC 3 %. Profilen er flad: en håndport af 0x4d1600 (3.185 instruktioner i listingen) sparer ≤ 6 %, 0x846920 (3.881) ≤ 4 %, resten af 0x83f3a0 ≤ 3 %,
  0x843e10 ~1 %. **Næste:** ≤ 0,3 s (×10) kræver stadig den store omlægning (posterne som typed arrays pr. spiller/klub/plads i stedet for SparseMem,
  og vurderingen 0x840d80 + planScore uden PlanInput-objekter); de målrettede veje herfra: (a) cmAskingPrice uden en ny buildWantMem pr. bud (en
  hukommelse pr. dag med en ændringstæller – runde 12: ikke bit for bit på dagens), (b) 0x4d1600 håndporteret med CHECK (stakken!), (c) 0x5408c0
  pr. (vurderingsmand, land) for dagen, (d) en øvre grænse i 0x840d80 efter planValue (ageBlock ≤ ×1,46, aldersloftet ≤ 1) – vurderinger, der ikke
  kan nå [esp+0x68], kan stoppe der (kun fra evalInLoop).
- **Hastighed, runde 14 (16/11, stadig slået fra – ≤ 0,3 s er ikke nået; mellemrapport):** Maximum-world-filen, esbuild-bundt, maskinen delt
  med tre andre agenter (load 3–8; vægurets tal for SAMME bundt svinger 2,3–2,9 s pr. dag). **Ny målemetode:** `/usr/bin/time -l` "instructions
  retired" (svinger ~1 % mellem kørsler mod vægurets ±25 %): dagene = instruktioner(6 dage) − instruktioner(0 dage, kun spilstarten). **Resultat:**
  6 dage 257,8 → 231,0 mia. instruktioner (**−10 %**), spilstarten 295,3 → 274,1 mia. (−7 %); vægur ~2,3–2,9 → ~1,6–2,9 s pr. dag (ikke
  sammenligneligt under belastningen). **Bit for bit:** cm-sl-bench 30 dage sha1 hver dag ens med origin/main (5.900 bud), `CM_SL_ASSESS=check`
  10 dage 0 afvigelser, tests/cmShortlist + cmAiBid + cmValue + cmBoard* + cmContract* + cmWageGame grønne. **Gjort:** (1) 0x840ded–0x84115a
  (masken og den bedste vurderingsmand) som `assessFast` (cmSlEval.ts): klubbens vurderingsmænd (manageren + 7 trænere) gemt pr. hukommelse med
  deres viste Judging-egenskaber, klub, land og 0x53d980 pr. land (`ClubAsr`), kandidatens personpost læst én gang i stedet for 8 × 0x5408c0
  (`knowFast`); `CM_SL_KNOWFAST=0` = den gamle vej. Et memo pr. (klub, staff, gruppe) er der også (`CM_SL_ASSESS=1`), men kun 32 % genbrug, og
  opslaget koster mere end assessFast – slået fra. (2) skipRun: rækker af klasse 1 springes over i ét hop (`ListCls.nx`, `CM_SL_JUMP=0`).
  (3) 0x6e6340 direkte fra 0x840d80 til planValue (`PV_DIRECT`, uden kaldkæden c.call → genCtx → buildSlWantMem → buildSlMem's switch;
  `CM_SL_PVDIRECT=0`). (4) contractForClub_4cf5f0: 0x540a50 med flag 1 er 0 uden skrivning, når klubbens +0x244 = 0 – på ønskelisternes
  hukommelse uden kaldkæden (`fast540`, `CM_SL_FAST540=0`). (5) judgeCur og fastReject1's vej til vurderingen uden allokering pr. kald
  (`JIN`, `evalGo`). (6) boardEnv med `lazy` (kun cmContractGame/cmSlMem): rangeringen og klublisten først, når de bruges; writeKeyIds'
  klub-id'er gemt pr. spil (`KEY_CLUBS`). **Målt, ikke gjort:** (a) memo af hele 0x840d80-vurderingen pr. dag – kun 13,6 % af vurderingerne har
  samme (klub, staff, plads +1/+7/+0xb/+0x24, tærskel, ROWS +0xb, klubpost +5) samme dag (1,95 mio. vurderinger på spilstarten + 2 dage);
  (b) øvre grænse efter planValue (runde 13's forslag d): delen efter planValue (ageBlock, 0x83bd00, aldersloftet …) er < 2 % af dagen –
  planValue selv er det dyre, og en grænse FØR planValue kræver planScore; (c) cmAskingPrice uden ny buildWantMem: spillets tilstand ændres
  mellem buddene i cmAiAiDue (lejehandlerne gennemføres straks) – ikke bit for bit uden en ændringstæller for de to klubber.
  **Profilen nu** (6 dage, andel af hele dagen): dropDeadBids → 0x843e10 → 0x83f3a0 55 %, heraf kandidatløkken 36 % (vurderingen 24 %:
  planValue 14,5 – planScore 6,4, selv 3,5, playerBase 2,1 –, assessFast 2,4; frasorteringen fastReject1 5,8, skipRun 4,6), de oversatte
  0x4d1600 11,7 % og 0x846920 6,4 % (de accepterede kandidater), makeBids → 0x84a020 15 %, cmAiAiDue 8,6 % (cmAskingPrice 6,6 – buildWantMem 4,7),
  buildSlMem 8,3 %, GC 2,7 %. **Hvorfor ×10 ikke er inden for rækkevidde med målrettede ændringer:** ~280.000 planValue-kald (0x6e6340) pr. dag
  (dag 3–9; spilstarten 1,4 mio.), ~200 bud pr. dag (5.900 på 30 dage) med genudfyldningerne efter afslagene (som originalens – runde 10), og
  ingen enkelt post over 15 %. ≤ 0,3 s
  kræver ~0,3 µs pr. vurdering inkl. frasortering og de accepterede kandidaters 0x4d1600/0x846920 – dvs. hele 0x83f3a0 + 0x4d1600 + 0x846920 +
  0x84a020/0x8e5d60 som én TS-model på typed arrays (runde 12's plan, ~15.000 instruktioner, samme rand-rækkefølge og stakkens indhold – se
  runde 13's fund om ikke-initialiserede lokale variabler). Det er sandsynligvis også mere, end originalen selv bruger med Maximum (~10⁹
  instruktioner pr. dag i ønskelisterne, hvis en vurdering koster ~2.000 x86-instruktioner). **Produktvalg til ejeren:** (i) ønskelisterne i
  en Web Worker (dagen venter stadig ~1,5–2,5 s), (ii) databasestørrelsen 2 i stedet for Maximum for ønskelisterne (runde 9: ~0,6–0,8 s), eller
  (iii) kun de valgte landes klubber (ikke originalt). SL_ON står derfor stadig på false; K2-sammenligningen (lejeaftaler/klubløse/frigivne)
  er ikke kørt.
- **Hastighed, runde 15 (17/11, SL_ON slået til – < 1 s pr. dag er IKKE nået):** måling med hele spillet, ikke kun ønskelisterne: `scripts/day-worker-check.ts`
  (runUntil én dag ad gangen som Shell, autoPlay, sha1 af hele GameState hver dag; nyt: `CLUB=`, `PROF=fil PROF_FROM=n` – CPU-profil fra dag n, `BOTS=n`),
  Man Utd, frø 1, 30 dage 15/7–13/8 (maskinen delt, load 10–16). **Bit for bit:** sha1 af spiltilstanden ens alle 30 dage før/efter (og 37 dage med
  profil). **Instruktioner** (`/usr/bin/time -l`, minus spilstarten): **48,4 → ~39,3 mia. pr. dag (−19 %)**; vægur 13,7 → 6,6 s pr. dag (ikke
  sammenligneligt – load 16 mod 10). **Profilen** (tsx): juli – ønskelisterne 72 % (dropDeadBids → 0x843e10 → 0x83f3a0 45 %, makeBids 13 %, buildSlMem
  10 %), cmAiAiDue 6 %, landskampene 4 %, rygterne 3,6 % (en hel buildSlMem til cmDayWill), kontrakterne ~5 %; en kampuge i august (13–20/8) –
  ønskelisterne 38 %, baggrundskampene (cmResDaily → MatchSim) 14 %, dagens egne kampe (gittermotoren) 13 %, landskampene 7 % (byNation 4,5 %),
  hukommelsen 8 %. **Gjort:** (1) planScore/managerBlock (0x6e6340) uden lukninger og tabeller pr. kald (`recentJoin`, `daysAt`, `appearances`,
  `dribble`, `LANG_TAB` som modulfunktioner); (2) cmMem.ts `ftol` = `t | 0` i stedet for BigInt (ToInt32 = asIntN(32) for alle endelige heltal –
  kontrolleret på 1 mio. tilfældige tal og kanterne ±2³¹, 2⁵³, 2⁶³, ±∞, NaN); (3) cmFitnessGame `fitCtx`: kontekstens funktioner bygges én gang pr.
  (spil, dag) – talrækken er stadig ny pr. kontekst; (4) international.ts byNation: listerne uden fyldspillere genbruges i withFillers (udtagelserne
  lige før – ingen spillere ændret), fyldspillerne flettes stabilt ind (samme rækkefølge); aldersfiltret som tekstsammenligning af ISO-datoerne.
  (5) Dagens Worker også i lokalt spil mod AI-managere (se Web Worker ovenfor). **Hvad tsx alene koster:** tsx/esbuild's `keepNames` (`__name` +
  `set filename`/`set TextDecoder` i profilen – Object.defineProperty for hver indre funktion, hver gang den skabes) var ~8 % af dagen i juli – Vite
  bruger ikke keepNames, så browseren betaler det ikke; lukninger i varme stier koster stadig allokering. **Tilbage – og hvorfor < 1 s ikke er nået:**
  ønskelisterne er stadig 40–70 % (runde 14's konklusion står: ×10 kræver 0x83f3a0 + 0x4d1600 + 0x846920 + 0x84a020 som én TS-model på typed
  arrays); baggrundskampene er zonemotoren selv (step/buildZones/tickFatigue – ingen enkelt post over 2 %); landskampenes byNation bygges stadig én
  gang pr. landskamp (kampen kan skade spillere – listerne skal bygges igen); rygternes ekstra buildSlMem (noStale) og cmAskingPrice' buildWantMem
  pr. bud er ikke bit for bit med dagens hukommelse (runde 12/14).
- **Hastighed, runde 16 (17/11, målrapport – ingen kodeændring; ×10 / < 1 s pr. dag er IKKE nået):** målet var genudfyldningen (dropDeadBids/makeBids →
  0x843e10 → 0x83f3a0) og buddene som én håndskrevet TS-model. **Målt** (`scripts/day-worker-check.ts`, Man Utd og Arsenal, frø 1, 30 dage 15/7–13/8,
  `/usr/bin/time -l` på `node --import tsx` – NB: gennem `npx tsx` tæller time kun forældreprocessen –, dagene = instruktioner(30) − instruktioner(0)):
  main efter runde 15 (d554b5c) **40,2 mia. instruktioner pr. dag** (spilstarten 393 mia.), vægur 3,9–6,5 s pr. dag (load 5–11). **Profilen nu**
  (7 dage fra 15/7, tsx): newDay 89 %, heraf ønskelisterne 70 % (dropDeadBids 45,5, makeBids 10,8 – næsten alt 0x843e10 → 0x83f3a0 igen –, buildSlMem 6,6,
  rygterne cmDayWill 7,2), landskampene 3,8, kontrakterne 3,8. I 0x83f3a0: kandidatløkken 29,6 % (evalInLoop 20,2 – planValue 12,9: planScore 5,0, selv 3,1,
  playerBase 2,3, rdOf 1,4 –, fastReject1 4,6, skipRun 3,6), den accepterede kandidats oversatte 0x4d1600 8,9 % og 0x846920 5,3 %; oversat kode i alt
  ~21 % (f_*.ts selv 11,3 + x86.ts/cmMem under dem 9,5). **Tal, der afgør vejen:** ~350.000 vurderinger pr. dag (dag 3–4; spilstarten 1,47 mio.);
  samme (spiller, klub, plads, flag) gentages kun 25–30 % inden for dagen; de afviste vurderingers ud-værdi mod grænsen max([esp+0x68], bedste −
  10000): 28 % under 0 (planScore's tidlige udgang), 9 % < ¼, 19 % ¼–½, 21 % ½–¾, 14 % ¾–1, 8 % ≥ 1 – en billig øvre grænse før planValue kan ikke
  sortere mange fra. **Prøvet, bit for bit (sha1 af hele spiltilstanden ens alle 30 dage, begge klubber; memcheck/stalecheck som før), men IKKE
  taget med:** (1) planValue's svar gemt pr. dag pr. (spiller, klub, plads, flag, transferliste, kontraktens +0x3d/+0x3e/+0x3f/+0x44/+0x45/+0x4f) med
  tærsklen som planScore bruger den (et svar ≠ −10000 ved tærsklen t gælder for alle t' ≤ t, −10000 for alle t' ≥ t; kontrol mod planScore hvert kald:
  0 afvigelser); (2) 0x840d80's aldersblok og evalInLoop's stackBelow uden lukning pr. kald. På e0ca94a (før runde 15) −0,8/−0,9 % instruktioner, på
  d554b5c ±0 (+0,1 % Man Utd, +0,4 % Arsenal) – runde 15 gjorde planScore billigere, så opslaget koster det, det sparer. (3) SparseMem med den
  sidst læste side gemt (rp): +1,5 % instruktioner (de fleste læsninger skifter side). **Konklusion:** profilen er flad – ingen post over 10 % kan
  fjernes med målrettede ændringer, og ×10 kræver stadig hele modellen (runde 12/14): 0x83f3a0 (2.048 x86-instruktioner i listingen), 0x843e10 (374),
  0x4d1600 (3.185, 79 × _ftol), 0x846920 (3.881), 0x84a020 (906) og 0x8e5d60 (2.013) – ~12.400 instruktioner – som TS på spillets data, med
  originalens rand-rækkefølge (også fastReject1's rand(2000) i afvisningerne), x87-semantikken og [0xae1080]; vurderingen må højst koste ~1 µs alt
  medregnet (i dag ~4 µs alene i evalInLoop). Risiko ved hver delport: stakkens indhold under esp (runde 13 – en oversat funktion læser en
  ikke-initialiseret lokal variabel), så en håndport af 0x4d1600 midt i de oversatte kald skal kontrolleres med sha1 over mange dage.
  **Rækkefølge for næste runde:** 0x4d1600 (største oversatte post, ~9 %, også i cmAskingPrice og 0x8e5d60) med CHECK-tilstand mod den oversatte,
  så 0x846920 (~5 %), så 0x83f3a0's accepterede gren 0x840159–0x840a7e og efterløkken 0x840ab3–0x840d62 i TS, og til sidst posterne som typed arrays
  i stedet for SparseMem (fastReject1/skipRun/assessFast/0x840d80 læser i dag via m.u32 – cmMem.ts er 13 % af dagen).
- **Hastighed, runde 17 (17/11 – udbudsprisen og viljen i håndskrevet TS; < 1 s pr. dag er IKKE nået):** **0x4d1600 håndporteret og koblet ind**
  (`src/game/cmAskingPrice.ts`, `CM_SL_ASK=0`: den oversatte, `CM_SL_ASK=check`: begge på samme tilstand med samme tilfældige tal og sammenlignet –
  svar, &ud, x87-stakken, ebx/esi/edi/ebp/esp og 0x1100 bytes stak; `CM_SL_ASKDUMP=1` sammenligner desuden alle kald i alle dybder: argumenter,
  stakdybde og callee-saved registre). Porten kører på kalderens delte processortilstand (registreret som delt funktion), skubber de kaldte
  funktioners argumenter i samme dybde, sætter originalens ebx/esi/edi/ebp ved hvert kald og skriver rammens variable, hvor originalen gør (også
  0x4d3879's tal – NB 17/11: w bliver IKKE liggende på x87-stakken, 0x4d387e fstp st(0) fjerner det; porten skubbede det, og efter 8 kald i én
  0x83b6e0 stoppede bl.a. konverteringen med "x87-stakken over 8"); hjælpefunktionerne ligger i modulet (lukninger pr. kald kostede ~1,5 % af dagen under tsx).
  **Kontrol:** 127.064 kald (Arsenal, spilstart + 3 dage) og 125.739 (Man Utd) med 0 afvigelser, 0 afvigende kald i nogen dybde;
  `tests/cmAskingPrice.test.ts` (spillets hukommelse, 12 klubber × 0/2 købere × med/uden &ud: pris, ud-felt og 8 KiB stak ens); sha1 af hele
  spiltilstanden ens alle 30 dage for Man Utd og Arsenal (frø 1, 15/7–13/8) mod d554b5c+de39aa8 (f6dfa98). **Målt** (`/usr/bin/time -l node --import
  tsx scripts/day-worker-check.ts`, instruktioner(30) − instruktioner(0), maskinen delt med andre sessioner – støjen er ±2 %): Man Utd 40,0 → 39,6 mia.
  pr. dag (−1 %), Arsenal 41,3 → 39,4 mia. (−5 %); spilstarten 403/389 → 388/388 mia. Pr. kald (check-tilstanden): porten 26 µs mod den oversattes
  34 µs. **Fund:** 0x4d1600's egen kode var kun en mindre del – tiden ligger i de kaldte (0x4d0c60, 0x5431e0, 0x544520, 0x849ce0, 0x4b02e0,
  0x6e86d0, 0x8c7560, 0x600a50, 0x418f60 … – målt med `CM_SL_CALLPROF=1`) og i kaldmaskineriet (R.call: argumentlister, `top`, try/finally).
  **0x846920 håndporteret, men SLÅET FRA** (`src/game/cmPlayerWill.ts`, `CM_SL_WILL=1`/`check`/`CM_SL_WILLDUMP=1`): hvert kalds svar, ud-felt og
  efterladte stak er som den oversattes (42.953 kald, 0 afvigelser, også med 64 KiB stak), men spillet går en anden vej fra dag 2 (sha1 96dcccf45aa5
  mod 77aa182cd0ff for Man Utd 16/7): porten sætter ikke eax/ecx/edx som originalen ved de kaldte funktioner og ved retur, og de kaldte bruger dem –
  `CM_SL_WILLDUMP=1` viser 0x53b620 kaldt (dybde 1) med 0x60b i stedet for 0xb, fordi en kaldt funktion skubber eax; kalderne 0x8408d7/0x843753
  skubber også eax/edx med de øverste bit fra 0x846920's retur som næste kalds status. ecx ved retur (= 0 fra SEH-posten) er sat. Desuden kun ~10 %
  hurtigere pr. kald (de kaldte og kaldmaskineriet dominerer). **Næste skridt:** (1) for 0x846920: eax/ecx/edx som originalen ved hvert af de ~60
  kald og ved hver retur (inkl. ah fra den seneste fnstsw) – eller en skyggemodel af heltalsregistrene; (2) for at få reel fart: de kaldte
  håndportede funktioner (0x4d0c60, 0x849ce0, 0x544520, 0x6e86d0, 0x4cf5f0, 0x600a50) kaldt direkte med en `top`-hjælper i x86.ts i stedet for
  R.call, og de oversatte blade (0x5431e0, 0x8c7560, 0x418f60, 0x53ca90, 0x5444a0) i TS – først måle, om de kaldte efterlader registre, deres
  kaldere bruger.
- **Formændene** (koblet ind): sub_535a80's personlige egenskaber 0x535ea4– for alle personer – uden for 1..20: −1 → rand(16)+5, ellers to terninger:
  Ambition snittet, Loyalty den mindste (`cmStaffInit.ts personalFill_535a80`, cmFinance.ts' og cmBoardGame.ts' formand). Ønskelønnen
  (`scripts/cm-want-game.ts`): ens 1.142 → 1.148, inden for 2 % 1.470 → 1.483, inden for 10 % 1.852 → 1.848, 10/50/90 % 0,59/1,00/1,42 → 0,60/1,00/1,42.

## Computerens bud med klausuler – build_bid 0x8e5d60 (2026-11-14, `src/game/cmAiBid.ts`)
- 0x8e5d60 var allerede oversat (ønskelisternes 0x84a020 kalder den). Med ønskelisterne slået fra (`SL_ON`) laver `cmBidsForListed` (transfers.ts) budene på menneskets
  spillere; de kører nu `cmBuildBid(g, p, køber, værdi£)`: TRANSFER_OFFER-posten (this) bygges af 0x8e5d60 på ønskelisternes hukommelse (`buildSlMem`, én gang pr. dag) med
  en tilføjet plads (rolle 0xb, +7 = værdisætningen, +0xf = spilleren, +0x13/+0x17 = −1) → fee +0x1b, rater +0x40, videresalg +0x3f, ligakampe +0x35/+0x39, landskampe
  +0x3a/+0x3e, offentligt +0x2d → `TransferOffer.months/sellOn/lgFee/intFee/pub` (som `cmShortlistApply`). Budskærmen (`CmIncomingBidPanel`) og betalingerne
  (`completeTransfer`: rater, videresalg, `cmApps`) bruger felterne allerede. Værdisætningen 0x840d80 regner funktionen selv; pladsens +7 er *estimeret* (spillerens værdi).
- Tal: `scripts/cm-aibid.ts` (Arsenals trup × 40 købere: rater i 137 af 192 mulige bud (~12 % af alle forsøg), 0 videresalg/ligakampe/landskampe – de kommer kun ved
  køberens omdømmeforhold, 0x8c8fd0-grenene) mod originalens åbne bud (`scripts/cm-aibid-orig.ts`: 5–6 % har en klausul, mest rater 6/12 mdr., enkelte
  videresalg og 600.000 efter 20 ligakampe). Ikke porteret: computer → computer-bud uden ønskelister (aiClubTurn/aiPursuits er stadig kontante).

## CONTRACT_MANAGER::daily_update 0x4c7ac0 i spillet (2026-11-14, kun original DB i ægte tilstand – `src/game/cmContractManager.ts`)
- **Koblet ind:** porten i cmContract.ts (uændret, nu med `only` = personløkken for udvalgte poster) kører hver dag (sim.ts newDay efter
  0x5ce2d0's kontraktdel, og på startdagen i newgame.ts) for computerklubbernes spillere i de spilbare lande på buildWantMem's poster +
  planpladserne (GameState.cmPlan → 0x849ce0/0x849f00) og staff +0x52 = 0x4d0c60. CONTRACT_MANAGER's tilstand gemmes mellem dagene:
  `GameState.cmCm` (beslutningsdatoerne fra +0x18, tilbuddene 0x6f bytes, rækkernes +0xb), `Contract.cmType` (+0x35: 1 = udløbet),
  `cmB49` (+0x49 sat fri) og `cmStart` (+0x25). Underskriften 0x8c38b0 → spillets kontrakt (løn, udløb, bonusser, klausuler, Signing On Fee,
  newCmContract, moral +20); fri transfer 0x8c16b0/0x8c1af0 → klubløs. Slået fra for de samme spillere: aiRenewals og season.ts' udløb 1/7.
- **Fund:** [0xae233c] = 0 i originalen → 0x868210 svarer 1 → for kontrakter med mere end 182 dage tilbage stopper løkken dér (båndene 550/365
  nås aldrig). [0xae2330] = 31/8-2001 hele sæsonen (blok 0x4c81a3: tilbud 1/6, 22/6, 2/7, 20/7, 1/8, 24/8). I forkørslen er [0xdd711c] = 0
  (kun "udløber i dag → type 1"): pre-0-2001 og pre-194-2001 har samme kontrakter (3 ændrede) – ingen forkørsel nødvendig. Udløbne kontrakter
  (type 1) bliver i klubben; kun "vil væk"/sat fri går 31 dage efter. Originalens udløbsdatoer er spredt over juni (06-30 1.190, 06-01 476,
  07-01 402, 06-29 327, ~95 hver anden junidag) – allerede efter indlæsningen; databasen har mest 30/6 og 31/5, vores parser gør alle til 30/6
  (cm0102.ts) → spillets bånd faldt 30/12 og 31/3, så svarene kom i januar/april i stedet for december/marts. **Rettet 14/11:** parseren beholder databasens dato (kun `cmMem`-bygget), og `cmContractEnd.ts` (0x4c7560: manglende dato = år +1…+6, dag 1–28 i nationens måned; udløb < start + 8 dage → +364 dage) sætter udløbet ved nyt spil; målt mod pre-0-2001.bin: 1.962 af 2.084 ens, resten de for tidlige.
- *Estimeret:* [0xae2330]'s opdatering (31/8 i sæsonens startår), TRANSFER_MANAGER 0x8c5cf0/0x8c5e40/0x8c1870 = spillets åbne bud, 0x7a7eb0 =
  cmRetire, ingen nyheder/ønskelister, sign_contract 0x4cf720's øvrige felter.
- **Tal** (England, frø 1, 14/7-2001 → 30/6-2002; originalen `scripts/cm-contract-days.ts` på work-r3/snap-start/pre-194-2001.bin og
  oracle/runs/xfer3-snap/post-180-2002.bin, vores `scripts/cm-contract-days-game.ts`; originalen har 5.037 engelske kontrakter, vi 3.568):
  | | originalen | før (spillets eget) | nu |
  |---|---|---|---|
  | kontrakter med udløb senest 30/6-2002 | 1.334 | 1.144 | 1.144 |
  | – forlænget / fri / skiftet / udløbet og blevet | 59 / 8 / 25 / 8 % | 59 / 38 (1/7) / 3 / 0 % | 73 / 13 / 3 / 11 % |
  | forlængelser i samme klub i alt | 1.222 (24 %) | 670 (19 %) | 1.032 (29 %) |
  | forlængelser pr. måned jul/aug/dec/jan/mar/apr/jun | 307/48/356/67/211/60/21 | 0/0/0/339/89/41/0 | 297/16/59/244/19/266/75 |
  | type 1 (udløbet, i klubben) 30/6 efter dagen | 128 | 0 | 131 |
  "Skiftet" er transfermarkedet (ikke denne port). Hastighed: 27 ms pr. dag i snit (9,5 s pr. sæson; dage med mange tilbud ~0,5 s).
- Test: `tests/cmContractManager.test.ts`.

## Ønskekontrakten 0x85fc50 i spillet (2026-11-14, kun original DB i ægte tilstand – `src/game/cmContractGame.ts`)
- **Koblet ind:** computerklubbernes nye kontrakter (completeTransfer for en computerkøber og byttespillere, frie agenter i aiTransferTick,
  købsoptionen, aiRenewals, aiFillSquads, aiBosmans futureWage) = CONTRACT_MANAGER::offer_contract 0x4cda70 (faktor 1,0, ud-kontrakt) →
  0x85fc50; giver 0x4cda70 intet tilbud (løn > 1,4 × loftet, ikke længere end den nuværende …), spillerens krav 0x85fc50(staff, klub, −1, 0xff,
  0xb) kun i kontrolscripterne; i spillet gælder så spillets egen kontrakt (*estimeret* – spillets beslutning om handlen gælder stadig, og kravet kan være originalens spærre 250.000). Løn, udløb (Date +0x2d), bonusser +0x10/+0x14/+0x18, klausuler +0x1c..+0x21,
  deltid og Signing On Fee +8 (betales af klubben ved underskriften) skrives i spillets kontrakt. Menneskeklubber og andre databaser: uændret.
- **De kaldte funktioner:** den mekanisk oversatte `src/game/cmGen/` (fra transfer/kontrakt runde 2's worktree – 124 funktioner, 1,8 MB TS;
  `cmShortlist.ts`): 0x846920, 0x849f00, 0x8cca10, 0x4d0c60, 0x4d45f0, 0x669360, 0x7c6830 … via `genCtx`; 0x600a50 = humanClub_600a50 (spillets
  menneske), 0x4b02e0 = leagueClash, 0x4a4850 = tabelrækken (boardEnv), datoerne af transfertilbud/skadeposten/fejlboksene = 0.
- **Postbyggeren** (`buildWantMem` oven på cmWageGame.ts buildWageMem): fødselsdato, andet land, kontraktens datoer/type/bonusser/klausuler/
  tællere, spillerposten +0x16..+0x45 (playerRecord), præferenceposten (cmRel), managerens ikke-spillerpost (cmNp, CA) og [0xdd7120], klubbens
  tilskuertal/rivaler/stadion → by +0x33, bestyrelsesposterne [0xb67a44], [0xae2d14] = −1, turneringsobjekterne [0xadadfc] (op-/nedrykning),
  sæsontabellen 0xb63d60 (originalens 35 rækker fra pre-194-2001.bin, år forskudt), nation +0x71/+0x77/+0x8e/+0x11c, månedstabellerne 0x9b8448/0x9b8460.
  Nationsposterne i buildWageMem er nu 0x200 bytes (+0x11c).
- **Kontrol:** `scripts/cm-want-check.ts` – porten på originalens hukommelse 14/7-2001: **17/17** af dagens 0x85fc50-kald ens (fixturen
  `tests/fixtures/cm-want-194-2001.json.gz`). `scripts/cm-want-diff.ts` – 2.813 engelske spillere parret (klub + fødselsdato): med originalens
  værdier i spillerens/klubbens poster (COPY=staff,player,contract,finance,club,nation,division,boss) er ønskelønnen inden for 2 % hos
  **2.781/2.813**; de sidste 32 er mest ×1,05 og udløbsdagen (rand(0x1c) af spillets frø). Med spillets egne inddata (`scripts/cm-want-game.ts`):
  ens 1.142, inden for 2 % 1.470, inden for 10 % 1.852, forholdet 10/50/90 % 0,59/1,00/1,42 – afvigelserne kommer fra inddataene: trupstatus
  +0x4f (900 forskellige – trupplanen), den nuværende løn (459 forskellige), de udfyldte skjulte egenskaber, kontraktdatoerne (spillet har 30/6)
  og **formændenes Ambition/Loyalty: 0 hos 52 af 99 engelske klubber hos os (databasens 0), originalen fylder dem ud** (påvirker mål-omdømmet
  0x83bf40 og lønloftet 0x5968d0) – ikke porteret.
- *Estimeret:* trupstatussen hos en ny klub (0x849f00 – spillet har ingen ønskelister 0x83a730/0x84a020): pladsen efter CA i køberens trup
  (1 de 2 bedste, 2 til 11, 3 til 16, ellers 5/6 for unge og 4); personernes id'er (databasens), europæiske turneringer (−1), landsholdsjob staff +0x24/+0x28 (0), transfertilbuddenes datoer.

## Startkontrakterne 0x85e960 (2026-11-14, kun original DB i ægte tilstand – `src/game/cmContractInit.ts`)
- **Porteret (læst instruktion for instruktion, på spillets data – ikke skyggeverdenen):** STAFF_CONTRACT::generate_initial_contract 0x85e960
  som 0x4c7560 kalder den ved spilstarten (newgame.ts efter cmFinanceNewGame): databasens løn kun når ≤ 15 · omdømmet (ellers −1 → 0x862720),
  bonusserne +0x10/+0x14/+0x18 (trunc(w/20) − rand(trunc(w/40)) + 25 for angribere ≥ 15 / midtbane-, offensive midtbane- og angribere ≥ 15 /
  målmænd = 20), klausulerne Non Promotion (+0x1c), Non Playing (+0x1e), Relegation (+0x1f) med det fælles beløb +0x21 og Manager Job (+0x20),
  semiprofessionel → deltid (+0x35 bit 7), amatør → intet. Klausultyperne efter teksttabellen 0x85f940 (0 Non Promotion, 1 Minimum Fee,
  2 Non Playing, 3 Relegation, 4 Manager Job); bonustyperne 0x85f830 (0 mål, 1 assist, 2 clean sheet). Bonusserne betales efter kampen som
  CONTRACT_MANAGER::update_after_match 0x4ca6d0 (clauses.ts afterAppearance: mål × +0x10, resultatlinjens +0x27 × +0x14, clean sheet × +0x27 –
  sic; venskabskampe kun mod en klub med omdømme ≥ max(1,25·eget, eget + 1500), `cmBonusPaid`). Kampværdierne 0x6ec010 får +0x10/+0x14
  (`Contract.cmBonusGbp` → gameInputs.ts d10/d14 – før −1).
- **Målt** (`npx tsx scripts/cm-contract-init.ts`, originalen = `~/cm0102-engine/work-r3/snap-start/pre-194-2001.bin`, frø 1, England):
  | | originalen 14/7-2001 | vores spil |
  |---|---|---|
  | engelske spillere med kontrakt | 3.729 | 3.640 |
  | målbonus / assistbonus / clean sheet | 26,7 % / 60,4 % / 9,2 % | 27,0 % / 60,7 % / 9,1 % |
  | Non Promotion / Relegation / Manager Job | 93 / 282 / 38 | 72 / 277 / 37 |
  | deltid | 9,0 % | 7,8 % |
  | målbonus median | £55 | £57 (før lønporten £74) |
  | ugeløn 10/50/90 % | £148 / £665 / £8.146 | £148 / £703 / £8.593 (før lønporten £344 / £1.200 / £8.000) |
  | spillernes lønsum PL / Div1 / Div2 / Div3 | – | ×1,01 / ×1,02 / ×1,00 / ×1,01 af originalens (før ×1,19 / ×0,96 / ×0,86 / ×1,23) |
- **Lønnen for kontrakter uden løn (14/11-2026, `src/game/cmWageFill.ts` + `cmWageGame.ts`):** 1.788 af 3.640 engelske spillere har ingen løn i
  databasen (eller over 15 · omdømmet). Shortlist_Manager 0x83a1b0 (0x83a246–0x83a65d, efter trupplanen 0x83cb40) giver dem
  +0xc = ftol(0x862720(staff, klub, 1, kontraktens trupstatus +0x4f >> 4, 0xb, 0)) og udlændinge (staff +0x1a ≠ klubbens land) et blødt loft efter
  klubbens land (Sydkorea 1000/2500 · 0,5; Tyskland/Frankrig/Skotland/Holland 20000 · 0,25; Sverige 500/250 · 0,25; Wales/Finland/Irland/N-Irland
  200/100 · 0,15; Danmark/Norge 350/250 · 0,1; Belgien/Portugal gulv 5·L², 500/250 · 0,2; England/Italien/Spanien/Japan/USA intet; ellers 25000 · 0,25).
  0x862720 (cmWage.ts) kalder Finance::get_max_wage 0x5968d0 og recalc_wages 0x598370 (`cmMaxWage.ts`, fra den afbrudte agents worktree) og
  0x540a50/0x669bd0/0x53d7f0 (`cmClubLinks.ts`). Kontrol på originalens egen hukommelse (`npx tsx scripts/cm-wage-fill.ts`, øjebliksbilledet
  pre-194-2001.bin): **2.510 af 2.608** udfyldte engelske lønninger identiske (resten fik ny kontrakt/trupstatus i forkørslen); fixturen
  `tests/fixtures/cm-wage-fill-194-2001.json.gz` (628 spillere) i `tests/cmWageGame.test.ts`. På spillets data bygger `buildWageMem` originalens
  poster (person, spillerpost, klub = club.dat-posten, division +0x69 = turneringens omdømme, land +0x76/+0x7e/+0x85 – world-filen har nu
  `cmRaw.nation76`, finansposten med 0x598370 kørt to gange, kontrakterne, Shortlist-postens +5 = `cmTargetRep`) og kører portene uændret.
  Bonusserne for de samme spillere regnes nu af standardlønnen 0x864550(staff, klub, 0, −1, 0xb, 0) (0x85eca3) i stedet for spillets skøn
  (målbonus median £57 mod originalens £55, før £74). Regens: player_regen_sign_for_club 0x7a6f10 → set_default_wage 0x8626e0 =
  max(55, 0x862720(…, 1, −1, 0xb, 0)) (`cmRegenWage`, season.ts spawnRegen). 0x862720 har kun de to kaldere (0x83a2c3, 0x8626f6); computerens
  køb og forlængelser bruger ønskekontrakten 0x85fc50 (3 × 0x864550 + 0x846920/0x849f00/0x4d0c60/0x844780 m.fl.) – ikke koblet til spillet
  (spillets `wageDemand` gælder stadig dér).
  *Estimeret i lønporten:* personernes id = databasens id (id/[0xae2364] indgår i 0x862720 som ±4 på omdømmet – originalens hukommelse har egne
  id'er), ingen relationer +0x65 (formandens yndlingsspillere), lejede spillere i moderklubben, menneskets manager uden ikke-spillerpost,
  ferietjekket 0x5fe040 i 0x600a50, finansposten efter spillets saldo/lønsum (originalens efter forkørslens 194 dage).
- *Estimeret:* ligaens op-/nedrykningsflag (League +0xbe/+0xd9/+0xc1) = spillets regler (nederste række i et spilbart land: nedrykning);
  talrækken pr. spiller (cmRand) i stedet for den globale rækkefølge; kontraktens startdato +0x25 (0x85eba8–0x85ec92) bruges ikke.
- Ikke porteret (stadig – 0x4c7ac0 er koblet ind 14/11, se ovenfor): CONTRACT_MANAGER::daily_update 0x4c7ac0 i spillet (porten i cmContract.ts kørte kun på originalens hukommelse –
  kræver en hukommelse af spillets data med ~75 ikke-porterede kald), Shortlist_Manager 0x842e10/0x83b6e0/0x840d80/0x843e10/0x84a020 (3.932
  instr. + 0x846920's 3.881), udbudsprisen 0x4d1600 (3.185 instr., 24 kaldte funktioner), build_bid 0x8e5d60 (2.013).

## Næste skridt (overdragelse 2026-11-12, efter runde 10A – start her i en ny session)

**Status:** motoren er tal for tal identisk med originalen i låsetrin (20 PL-kampe, pokal, straffe – runde 7) og efter slutfløjt (runde 9c); kampstarten
bygges af spillets egne data (runde 8–9); **kalenderen er originalens for England** (runde 10A: spilstart 14/7-2001, de fire ligaers skemaer, tv-
flytningerne, FA Cup-datoerne) og moralen/staffState har fået originalens daglige skrivere. Mål: `npx tsx scripts/grid-season.ts <frø>` (en spillet
sæson), `ADVANCE=2001-08-17 npx tsx scripts/grid-input-check.ts` og `ADVANCE=2001-08-17 npx tsx scripts/grid-kickoff-diff.ts` (NB: kampstarten
18/8 = tilstanden efter 17/8 – ADVANCE=1 kører nu 18/8 med og måler EFTER første runde). Noterne: `~/cm0102-engine/notes/` (calendar-prerun.md,
staff-state.md, lockstep.md, 85cba0-crowd.md). Værktøj til rene funktioner: unicorn-harnessen `~/cm0102-engine/tools/sched/emu.py`.

Herfra (i rækkefølge):
1. **Kalenderen, resten:** de øvrige 26 nøglelandes skemaer (create_schedule pr. ligaklasse – harnessen kan køre dem; kræver kortet turnerings-id →
   klasse fra nøglelandsopsætningerne 0x830620–0x8386f0, fx England 0x833750), Liga Cup (EngCcCup::create_round_table 0x56c570 – turneringen findes
   ikke i spillet), Charity Shield, FA Cup's indledende runde/omkampe, FIXTURE_MANAGER's sammenstødsregel 0x5ad780/0x5adba0 og
   resolve_same_day_clash 0x5ae380 (i dag forenklet: en anden kamp for et af holdene dagen før/samme dag/dagen efter), tv-nyheden (0x77bbe0/0x7861e0),
   klubbens foretrukne ugedag club +0x72 (club.dat 114 – ingen virkning i England), Europas turneringer i originalens format og datoer.
2. **Forkørslen 0x5cc850, resten** (notes/calendar-prerun.md har hele listen): CONTRACT_MANAGER::daily_update 0x4c7ac0 (2.762 instr.: udløb,
   forlængelser, frigivelser – kontraktens +0x44-ligevægt og lønnen +0xc), FinanceTable 0x59b9c0, MANAGER_MANAGER 0x68f9c0, NationalTeams 0x76b100
   og forkørslens kampe (VM-kvalifikation, Copa América, Intertoto, CL-kvalifikation, U21), Discipline 0x556240.
3. **Moralen, resten:** 35 af 0x544710's 37 kaldesteder (Media 0x736c00/0x741020, sign_contract 0x4cf720, transferanmodningen 0x4d8610 (+12),
   auto_respond 0x784100, Staff_Records 0x868c50/0x869480/0x86a1c0/0x86a800 – mesterskab/oprykning/nedrykning/pokal), klubbens yndlings-/uønskede
   personer club +0x9b..+0xaf (±3 i 0x5cf4c8 – world-filen skal have dem). Kampstartens moral er nu 13,5/13,7 mod originalens 14,4/14,8.
4. **staffState, resten:** 0x548da0 (læst – men 0x5ce2d0's løkkevariabel M [esp+0x70] initialiseres aldrig og overskrives af udviklingsblokkens
   `fstp qword` 0x5d4a94, se notes/calendar-prerun.md), AWOL 0x41a360, Media 0x736c00, Fine 0x5a5980, landets +0x85 (ungdomsleddet).
5. **Styrken under kampen** i 0x6df460: managerens opfattede evne 0x6e86d0 (roleScore.ts judgeAbility) i stedet for CA (gridMatch.ts modeInput);
   tabelstimer mellem sæsoner (0x4aceb0) og 0x684cd0's flag +0xe6.
6. **Fixture-koderne** for spillets egne turneringsformater (`fixtureCodesOf`) og rivalerne i 0x6df460/MATCH_PLAYER::init (`ctx.derby`).
7. **Kontrakten og forholdene:** +0x44's startværdi, lønnen/bonusserne +0xc/+0x10/+0x14 (0x85e960, 0x864550), forholdene staff+0x65
   (game_update_squad_relationships 0x5d6d10 ugentligt + ~20 hændelsessystemer), managerpostens omregning.
8. **Efter slutfløjtet:** spillets overførsel 0x6b5f00 – 0x6b6cc0 (resultatposten 0x729ff0) og 0x6b74a0 ([0xb67dc8] → kontraktens flag 0x867700).
9. **Tabelrækken 0x4a4850:** navnene på +0x19/+0x2d/+0x41/+0x55 og datoerne +0x4d/+0x61, rækkefølgen før første kamp (kræver et spor med posterne).
10. **Hastigheden** (~24 ms pr. kamp bundtet efter runde 13, før ~34 – låsetrinet skal bestå bit for bit). Profilen er flad; næste skridt: tilfældige tal (~8 %, tilstanden i et typed array kræver en ændring af Rng), passOptions (~6 %), runTarget (~4 %), situationens lukninger.
11. Ikke dækket af sporene: golden goal, MLS-straffe, to-benede opgør med udebanemål, 0x6ce9c0's dødboldsskytte-tal.

(Tidligere overdragelser efter runde 8 og 9: se Log-posterne "Runde 8", "Runde 9", "Runde 9b", "Runde 9c" nederst – deres punkter er samlet ovenfor.)

### Tidligere overdragelse (2026-11-12, efter låsetrinets syvende runde)

**Låsetrinet (syvende runde): alle 20 Premier League-kampe i `~/cm0102-engine/oracle/runs/ls20.txt`, pokalkampen (`cup4.txt` kamp 42) og en
kamp med forlænget spilletid OG straffesparkskonkurrence (`pen1.txt` kamp 17, turnering 352, 1311–574) kører identisk med originalen hele kampen –
alle motorens tal er brugt; originalens næste tal er kamprapportens sub_6d26b0 efter slutfløjtet** (`npx tsx scripts/grid-lockstep.ts <spor> <kamp>`
viser det som "originalens næste tal 3@6d30b5"). Testen `tests/gridLockstep.test.ts` kører 9 af dem som hele kampe (fixturer pl2/3/6/7/14/16/19,
cup, pen).

Herfra (i rækkefølge):
1. **Spillets egne inddata (opgave 3, ikke begyndt i syvende runde).** Låsetrinet beviser motoren med originalens inddata; sæsontallene
   (`npx tsx scripts/grid-stats.ts 380 <frø>`: 2,17–2,44 mål, 45–52 % hjemmesejre mod originalens 2,75–2,98 / 51–53 %) afgøres nu af inddataene:
   (a) kampstartens kampværdier – limens egen sub_6ec010-udgave i `makeGP` (gridMatch.ts ~l. 780: workRate/versatility m.fl. er skøn) skal
   erstattes af `matchValues6ec010` med en `MatchValuesEnv` bygget af spillets tilstand (kontrakt 0x4cf5f0 → `cmPlayerData`/`Contract`, klub,
   anfører 0x897590, forhold RP → `Player`-data, `staffState` [0xae2d0c], manager np+0xe/0x544410) – og samme env sendes som
   `ctx.matchValuesEnv`, så genberegningerne i kampen sker (i dag kun i låsetrinet); (b) 0x6e2f20-værdierne i genvalget (LOCKF viser forskellen);
   (c) tabelrækkerne 0x4a4850 (`teamRuns`, aiMode's `league`) og 0x48f150 af spillets tabel/kampprogram; (d) pick_teams rotation (hold+0x16/+0x1a);
   (e) `fixtureInfo` (ny i ctx: liga/europæisk turnering pr. side, word +0x30, første ben, +0x38) fra spillets fixture i `adapter.ts` – i dag
   ligakamp-standarden; (f) computerens taktik (grid-stats bruger `aiTactic`, originalen 0x6e0230/0x6ddab0).
2. **Efter slutfløjtet:** kamprapporten sub_6d26b0 (0x6d26b0–0x6d360f, første tal 0x6d30b5/0x6d317f), 0x6d0f80 (kampens spiller) og 0x6d1cc0 – de
   bruger kampens tilfældige tal efter 0x6ce460 og bestemmer karakterer/kampens spiller i spillet.
3. **Ikke dækket af sporene:** golden goal (+0x1a8, 0x6bdfed), MLS-straffe (mode 4, fixture+0x38 & 0x20), to-benede opgør med udebanemål i
   0x6bd930 (`needsWinner` i låsetrinet er kun "lige ved stillingen + første ben"), 0x6ce9c0's dødboldsskytte-tal (0x897990 → rand(1000)/rand(500)).
   Lav et spor med en to-benet pokalrunde (turnering 352's 2. runde eller Europa) og et med golden goal, hvis spillet har det.
4. Integrationen (se den tidligere overdragelse nedenfor, punkt 2–3).

### Tidligere overdragelse (2026-11-11)

**Status:** kampens kerne er porteret i gittermotoren (`src/game/engine/grid/`), ikke koblet ind i spillet. 380 kampe frø 1:
2,87 mål · 50/19/31 · skud 19,5 · på mål 9,0 · hjørner 4,3 · begåede frispark 6,1 (orakel 8,7) · offside 1,1 (orakel ~6) ·
gule 1,40 (orakel ~1,7). Mål: `npx tsx scripts/grid-stats.ts 380 1` (viser porten mod orakel frø 1/2 og ejerens Man Utd-sæson;
NB kolonnen "frisp." sammenligner vores begåede med oraklets tildelte – oraklets begåede er 8,7).

**Rammen i spillet er på plads (ingen adfærdsændring):** `src/game/engine/liveSim.ts` (`LiveSim`-interfacet, som `MatchSim` opfylder,
og `setGridFactory`), `makeMatch`/`makeQuickMatch` i sim.ts (createLiveMatch, simulateFixture, quickPlayUserMatch, quickReport),
`gridEngineOn(g)` = original database + ægte tilstand + (`g.options.engine === 'original'` eller localStorage `cm0102.engine`).

**Rækkefølgen herfra:**
1. Motoren: optøjer (test), genstarten sub_6c54a0 (AI-taktik og -udskiftninger), behandling af skadede 0x6d0b60, hvorfor
   forsvarslinjen står så dybt (offside), tærsklen for "dårlig dag", kommentarens rand (sub_6d6f70: ét rand kun ved > 1 variant,
   sub_6d60b0 kombinationer) – tabellen id → begivenhed: `~/cm0102-engine/notes/commentary-ids.json/.md`.
2. Integration (plan fra kortlægningen 11/11): (a) trinvis kerne `createGridMatch` med `tick()` (runGridMatch som indpakning,
   samme tal), dbg kun ved DEBUG; (b) hændelseskrog uden rand (mål/assist/kort/skade/skud/hjørne/offside, spillertællere);
   (c) `GridSim` i `grid/adapter.ts` med LiveSim-fladen – step ≈ 240 øjeblikke, minute = floor(clock/11)+1, pitch() i zonemotorens
   15 zoner og ax/ay, lister der kun vokser, `teams[i].stats`/`all[].line` = samme genstande som i report(), `opts.aiSubs` læses
   løbende, kommentar med zonemotorens `k`-typer (+ `orig:<EVENT>`), `report().engine = 'original'`; registreres med
   `setGridFactory`; (d) setTactic/substitute/applyTalk midt i kampen; (e) forlænget spilletid og straffe; (f) ydelse – i dag
   ~60 ms pr. kamp mod MatchSims 3,6 ms (mål ≤ 10 ms; ellers kun menneskets kampe og liga på gittermotoren – ejerens beslutning).
3. Udgivelseskrav: tsc, vitest, `npm run build`, `npm run e2e` (også med `cm0102.engine` = original), `scripts/soak.ts`/`features.ts`
   med MODE=authentic, `node scripts/e2e-soak.mjs original klassisk 5`, sæsontal inden for oraklets – derefter staging til ejerens
   godkendelse, først så main.

**Oraklet:** `~/cm0102-engine/oracle/` (README). Kør det kun med ejerens viden, med sandkassen slået fra og altid med egen
`RECOMP_USER_DIR`/`HOME` – aldrig mod `~/Library/Application Support/cm0102` (ejerens gemte spil; backup i `~/cm0102-engine/backup/`).

## Transfer/kontrakt (2026-11-12/13, første runde)

**Porteret instruktion for instruktion (oven på `src/game/cmMem.ts` – originalens hukommelse på originalens adresser, kald via `c.call`):**
- `src/game/cmContract.ts`: CONTRACT_MANAGER::daily_update **0x4c7ac0** (faste datoer ved tidspunkt 0; tidspunkt 2: forhandlingslisten +0x28,
  personløkken – værdien staff +0x52, lejeslut, forlængelsestilbud på udløbsbåndene, udløbne kontrakter, fritstillinger, Bosman-ønskelister –
  beslutningslisten +0xc), **0x4cda70** offer_contract, **0x4ce4e0** resolve_contract_offers, 0x4cd9c0/0x4cd230/0x4cd6d0 (beslutningsdatoer),
  0x4cc490 (tilbudslisten +0x34), listerne 0x68cfc0/0x68d020/0x68d040/0x68d0d0/0x68d1f0, Date 0x54c5b0/0x54c8e0/0x54cdb0/0x53ab90.
- `src/game/cmContractWant.ts`: **0x85fc50** set_to_desired_contract (spillerens krav: løn, længde, bonusser, klausuler), 0x866620, 0x866830,
  0x4ce450, 0x85e590, 0x85e410, 0x867d30, 0x867b50, 0x85f7a0–0x85f800, 0x4ca470, 0x4cf5f0; League-vtabellens 0x684790/0x6847b0 (`vcall`).
- `src/game/cmWage.ts`: **0x864550** default_staff_contract, **0x862720** (ikke en kopi – en ældre spillerformel, se filen), 0x8626e0,
  0x5a0590, 0x549e50, 0x547770.

**Kontrol mod oraklet** (separat sporbinær, `sn_trace.c`: øjebliksbillede af hukommelsen før/efter 0x4c7ac0 + alle rand og ~75 omsluttede kald;
frø 1, 3.9.60; `scripts/ct-daily-check.ts <mappe> <dag> <år>` og `scripts/ct-replay.ts`): porten kører på originalens hukommelse, og ALLE tal og
kald kommer i originalens rækkefølge med originalens argumenter:
| dag | kald i samme rækkefølge | rand (portens egne / i alt inkl. ikke-porterede kald) | 0x85fc50 | 0x864550 | kontrakter ens | +0x52 ens |
|---|---|---|---|---|---|---|
| 20/7-2001 (200) | 40.991 | 1.483 / 2.952 | 798/798 | 798/798 | 0/1 ¹ | 1.357/1.357 |
| 1/2-2002 (31) | 26.603 | 15 / 948 | 9/9 | 9/9 | 0/3 ¹ | 5.099/5.099 |
| 30/6-2002 (180, udløbsdagen) | 18.209 | 13 / 6.416 | 10/10 | 10/10 | 67/67 | 1.239/1.273 ¹ |

¹ resten skrives af ikke-porterede kald (sign_contract 0x4cf720 via 0x8c38b0 skriver +0x8; free_transfer_staff 0x8c1af0 m.fl.).
Fejl fundet undervejs: 0x10624dd3 med `sar 5` er /500 (ikke /1000) i 0x85fc50's niveau L17; 0x540a50 tager (klub, &ud, 1).
Test: `tests/cmContract.test.ts` (fixturerne `tests/fixtures/cm-contract-180-2002.json.gz`/`-200-2001.json.gz` fra `scripts/ct-fixture.ts`:
de bytes porten læser, svarene på tal/kald, originalens bytes efter dagen). Unicorn på et øjebliksbillede (`snapemu.py` i noten) kører en
enkelt originalfunktion på originalens tilstand – sådan blev /500-fejlen fundet.

**Sæsontal** (14/7-2001 → 30/6-2002, engelske købere; originalen `scripts/ct-season.ts` på post-180-2002.bin, vores `scripts/ct-season-game.ts`):
se tabellen i `~/cm0102-engine/notes/contract-manager.md`. Originalen: 583 transfers med sum (£245,2 mio., median £32.247, største £12,9 mio.),
226 art 2, 96 art 3 (fritstillinger), 134 art 4, 143 art 5 (lån, £5,0 mio.); ugeløn i engelske klubber median £478, 90 % £7.600, 99 % £32.511. Vores spil (dets eget system): 147 transfers med sum (£170,7 mio.,
median £172.000), ugeløn median £1.161, 90 % £7.353, 99 % £25.000.

**Ikke koblet ind i spillet endnu** – spillets egne systemer (transfers.ts wageDemand/renewContract/aiRenewals/aiTransferTick …) kører stadig
for alle databaser. Det mangler, i rækkefølge:
1. De kaldte funktioner, porten i dag får svar på fra loggen: Shortlist_Manager 0x846920 (hvor gerne klubben vil have ham – lønkravets 3,5/r;
   3.881 instr.), 0x844780 (ikke-spillere), 0x849f00, 0x842c00, 0x849ce0; Finance::get_max_wage 0x5968d0 (1.446) og 0x597db0, 0x598370;
   0x540a50 (B-hold, 1.080), 0x669bd0/0x669360/0x4d45f0, 0x544520/0x5477d0/0x547840/0x544670/0x5444a0; TRANSFER_MANAGER 0x8c16b0/0x8c1af0/
   0x8c1870/0x8c5cf0/0x8c5e40/0x8cca10/0x8c38b0→0x4cf720 sign_contract/0x8c2180/0x8c28c0/0x8cf0e0/0x8cf470/0x8d0a70/0x868210/0x866f60
   (porteret i cmPlayerData.ts som wantsToLeave – skal sluttes til), nyhederne 0x4d6790/0x4da590/0x4d49a0/0x4d6d70, 0x4d0c60 (= originalValue.ts
   formulaValueGbp), 0x7a7eb0, 0x600a50/0x7875e0.
2. `cmMemGame.ts`: en CmMem over spiltilstanden (staff 0x6e, spillerpost 0x46 – `aiTeam.ts playerRecord`, klub 0x245, nation, division,
   kontrakten 80 bytes + rækken 79, finansposten 0x167, CONTRACT_MANAGER-listerne gemt i GameState) – felterne står i filhovederne.
3. Kroge (kun `cmActive`): wageDemand/preferredYears → 0x85fc50, negotiate/renewContract → 0x866830/0x4ce4e0, aiRenewals → 0x4c7ac0.
4. Computerens transfermarked: 0x5cccd0's morgenløkke (0x83a730 update_club_shortlist → 0x84a020 make_club_bids), TRANSFER_MANAGER::daily_update
   0x8c5880 (0x8c63a0 process_due_offer: 0x8c8090 ai_respond_to_bid, 0x4d1600 asking price 3.131 instr., 0x8e5d60 build_bid, 0x8c0810,
   0x8c9390 finalise, 0x8c9720 move_player_to_club) – sammenligningen med `ct-season.ts`.
5. 0x85e960 generate_initial_contract (spilstartens kontrakter) og 0x83a1b0's 0x862720-udfyldning af manglende lønninger.

## Metode

1. **Kilde:** ejerens egen `cm0102.exe` (3.9.68, matcher Bosmans manifest) rekompileret med Bosmans `tools/recomp/recomp.py`
   til register-niveau C. Ligger lokalt i `~/cm0102-engine/` (`out-match/gen/*.c`, én funktion pr. fil i `hooks/<adr>.c`,
   læsning i `notes/`). **Committes ikke** – kun porten (TypeScript) og denne dokumentation er i repoet.
2. **Afkodning:** hver funktion læses blok for blok til pseudokode (signatur, offsets, konstanter, alle `rand(n)`-kald i
   rækkefølge) – `~/cm0102-engine/notes/<adr>-*.md`. Offsets samles i `notes/offsets.md`.
3. **Port:** gittermotoren (`src/game/engine/grid/`) er vehiklet. De *estimerede* kroge i `GRID_UNKNOWN` (gridMatch.ts)
   erstattes én ad gangen af præcise porte. Hver port: unit-test på kendte input, `scripts/grid-stats.ts` før/efter.
4. **Orakel:** Bosman headless på ejerens maskine (`/Applications/CM 01-02 Bosman Edition.app`) med fast frø, når
   binæren understøtter det (`RECOMP_*`-kontakter – se status). Ingen påstand om 1:1 uden reproducerbare tests.
5. **Indkobling** i spillet sker først, når sæsontallene matcher originalens (mål 2,87, H/U/B 51/23/26, skud 17,2,
   på mål 10,3, hjørner 5,0, offside 7,4, kort 1,70/0,14) og oraklet – bag et flag, moderne og klassisk uændret indtil da.

## Funktionerne (originalens adresser, størrelse i instruktioner)

| Krog i `GRID_UNKNOWN` | Original | Instr. | Status |
|---|---|---|---|
| `tacticalCell` | 0x6c2be0 + 0x715f50 + 0x6c2a40 | 359 + 136 + 112 | afkodet (notes/6c2be0-tactical-cell.md) – pladserne er et tabelopslag `TBL[side][plads][med/uden bold][bx][by]` i taktikken (+0x5eb/+0xf33, 2376 bytes), bygget af 0x5b7160 fra taktikfilens grove gitter (+0x164) – afkodes sammen med de 40 `.pct`-filer |
| `runTarget` | 0x6bce80 | 566 | ✓ porteret 11/11 |
| `zonalPick` | 0x6bc030 | 910 | ✓ porteret 11/11 (`grid/zonal.ts`) |
| markering: runden, følg-testen, mandsopdækningen | 0x6ba140 (i 0x6b98c0), 0x6bce20 + 0x6f4600, 0x7160f0 | 130 + 23 + 70 | ✓ porteret 11/11 (`loop.ts` assignMarking/canFollow/manMarkTarget) |
| skridtet uden bold: markers_follow, synstesten, kondition, vending | 0x6f09f0 (0x6f0a62–0x6f0cbd, 0x6f3a67–0x6f42b6), 0x6fa140, 0x6f56c0(−1) | – | ✓ porteret 11/11 (`offBallMove` i gridMatch.ts) |
| holdflag, individuelle instruktioner, taktikbytes | 0x5b27c0, 0x5b50d0, 0x5b5290, 0x5b5d10, 0x6db8a2 | – | ✓ porteret 11/11 (`tacticTable.ts` teamFlagsOf/instrOf; forudindstillingernes værdier i presetTactics.ts) – vores trin → originalens valg er *estimeret* |
| spillerbytes: agitation, +0xff, boldhændelsen +0x8eb1 | 0x6eaea0, 0x6f4aa0, 0x6f55c0, 0x716450, 0x6c2ca5 | – | ✓ porteret 11/11 (motivationen +0x100 og +0x31's start ikke – 0) |
| holdebolden | 0x70ec80 | 1.792 | ✓ porteret 11/11 (`holdBall`) |
| fordelsreglen | 0x6bb9a0, 0x6bab90, 0x6bac40, 0x6bba80, 0x6b9cb1 | – | ✓ porteret 11/11 (alle 12 kaldere; kommentarer udeladt) |
| knock/skade | 0x6cfe10, 0x6d0980 | – | ✓ porteret 11/11 (ingen skadedatabase; behandlingen 0x6d0b60 kun som rydning af +0x1d) |
| pladsernes gitter | 0x5b7e60, 0x5b2ba0 | – | ✓ porteret 11/11 (`canon`/`canonGrid`/`mapTactic`: forudindstilling ved præcis samme masker, ellers kanonisk) |
| `canSee`/lane | 0x6f9f90 + 0x6cbc00 | 137 + 371 | ✓ porteret 11/11 |
| `spaceAhead`, `freeRun` | 0x6cbad0, 0x6cb780 | 89, 135 | afkodet – `freeRun` giver aldrig 1 for markspillere (egen løkke tæller spilleren selv) |
| offside-udvalg/linjevogter | 0x6cfd70 → 0x6ea760 | 11 + 184 | afkodet – rækkereglerne = `offsideFlag`; også ved skud (skytten som `excl`) |
| `challenge` (duel/dribling/forseelse) | 0x6f09f0 | 4.489 | ✓ porteret 11/11 – boldholderens del (`carrierMove` i gridMatch.ts); knock-tjek og skridtets konditionstab med fra 11/11, kommentarer og banens byte ikke |
| `preShot` → udfordringen | 0x6c87e0 + 0x70d690 + 0x6eecb0 (evnerne) | 1.390 + … | ✓ porteret 11/11 (`grid/challenge.ts`); kaldt fra skridtet (0xf/0x11/0x12), skuddet (0x6d) og afleveringens kilde (0x6c) |
| `passResult`/`contestP` (afleveringen) | 0x6fad40 + 0x6ccb60/0x6cd330 + 0x6f5c30 | 6.876 + 400 + 1.197 | ✓ porteret 11/11 (`grid/pass.ts`: fejlled, grundtal S, V, præcision, højde/fart, opsnapning på vejen, rejsetid) |
| indlæg: landing, blokering, loftet, modtagelse, løs bold | 0x6c9cd0, 0x70dfd0 (+0x6cc540/0x6cd3d0), 0x6fa490, 0x6f6c00, 0x6cd770 | 1.872, 986, 678, 4.036, 220 | ✓ porteret 11/11 (`grid/pass.ts`) – afbøjning findes ikke i 3.9.68 |
| `pickTaker` | 0x6ceb90 | 832 | ✓ porteret 11/11 (én taktik-skytte pr. kategori; alder/omdømme "?") |
| dommer: tackling, kort | 0x6e9820, 0x6ea4e0 | 941, 184 | ✓ porteret 11/11 (`judgeTackle`/`decideFoulPunishment` i cm0102-original-rules.ts); gulvet `FOUL_FK_FLOOR` og `cardFor(professional)` rettet |
| taktikkens positionstabel | 0x5b5d10 (loader) + 0x5b7160 | 862 + 173 | ✓ porteret 11/11 (`tacticTable.ts`); tabellerne for de 40 `.pct`-filer i `notes/pct-tables.json` |
| skud (sikker, allerede porteret) | 0x702050, 0x700bd0, 0x700420 | 10.263, 1.572, 539 | ✓ |
| boldholderens valg, afleveringsmuligheder, kampværdier, rul | 0x7109f0, 0x6c6a30, 0x6ec010, 0x6f44a0 | ✓ (GRID_ENGINE.md) |
| tik-løkke, rækkefølge | 0x6b98c0, 0x6bd760 | 1.375, 61 | ✓ delvist – gennemgås mod C'en |

## Sæsontal (380 kampe, Premier League 3.9.60, pr. kamp for begge hold)

| | Mål | H/U/B | Skud | På mål | Hjørner | Frispark | Offside | Gule/røde |
|---|---|---|---|---|---|---|---|---|
| Originalen | 2,87 | 51/23/26 | 17,2 | 10,3 | 5,0 | ~16 | 7,4 | 1,70/0,14 |
| Gittermotoren før porten (10/11, frø 1) | 3,74 | 50/16/34 | 14,9 | 7,0 | 4,1 | 17,6 | 4,5 | 1,19/0,05 |
| + syn/bane/plads/frit løb/offside/retning/afstand (11/11) | 2,63 | 45/27/27 | 9,6 | 5,3 | 2,6 | 18,1 | 0,3 | 1,22/0,06 |
| + taktisk felt fra originalens positionstabeller (11/11) | 2,68 | 49/26/24 | 8,8 | 5,1 | 2,4 | 24,8 | 0,7 | 1,74/0,12 |
| + løbemål 0x6bce80 (11/11) | 2,79 | 46/25/29 | 8,7 | 5,3 | 2,5 | 21,3 | 0,7 | 1,45/0,08 |
| + udfordringen 0x6f09f0/0x6c87e0 og dommeren 0x6e9820/0x6ea4e0 (11/11) | 6,58 | 59/13/28 | 44,2 | 25,2 | 15,3 | 0,7 | 0,9 | 0,23/0,01 |
| + afleveringen 0x6fad40, opsnapning, modtagelse 0x6f6c00, landing 0x6c9cd0, blokering 0x70dfd0, løs bold 0x6cd770, evnetabellens efterbehandling (11/11) | 7,29 | 54/11/34 | 40,9 | 23,9 | 10,0 | 2,7 | 2,9 | 0,40/0,01 |
| + zonevalget 0x6bc030 (11/11) | 6,70 | 54/12/35 | 40,5 | 22,3 | 10,4 | 2,9 | 2,5 | 0,49/0,02 |
| + markeringen: markers_follow i skridtet, følg-testen 0x6bce20, runden 0x6ba140, mandsopdækning 0x7160f0, skridtets kondition/vending (11/11) | 3,55 | 63/16/22 | 21,7 | 11,1 | 5,3 | 3,0 | 1,0 | 0,44/0,02 |
| + holdflag +0x584, instruktioner +0x188b, taktikbytes +0x5b4 (11/11) | 3,01 | 54/20/26 | 19,7 | 9,6 | 4,8 | 3,0 | 0,8 | 0,52/0,01 |
| + agitation/+0xff og boldhændelsen +0x8eb1 (11/11) | 3,05 | 56/19/24 | 20,3 | 10,1 | 5,0 | 5,3 | 0,8 | 1,17/0,05 |
| + holdebolden 0x70ec80, fordelsreglen, knock 0x6cfe10/0x6d0980 (11/11) | 3,30 | 58/17/25 | 20,1 | 10,3 | 4,8 | 5,1 | 1,5 | 1,22/0,03 |
| + kanonisk gitter 0x5b7e60/0x5b2ba0 for vilkårlige pladser (11/11; frø 2: 2,62 · 53/24/23) | 2,87 | 55/18/27 | 19,1 | 9,1 | 4,5 | 5,0 | 0,9 | 1,15/0,06 |
| + hjemmebanen: publikums-bytene 0x6b871a, nervøsiteten 0x6ec4cd, dommerens holdbyte (11/11; frø 2: 2,80 · 47/21/31) | 2,81 | 50/19/31 | 19,3 | 8,9 | 4,4 | 5,3 | 1,1 | 1,19/0,08 |
| + offside ved skud 0x7038a2, dommerpostens +0x29 (11/11) | 2,81 | 52/20/27 | 19,3 | 8,8 | 4,2 | 5,1 | 1,1 | 1,03/0,07 |
| + motivationen 0x6eb502, +0x31 (derby), advantage_foul 0x716c90 / sub_6eab60, dommerbytes fra officials.dat, optøjer ved død bold 0x6d1210/0x716630 (11/11, i gang; frø 2 uden optøjerne: 2,76 · 52/22/26) | 2,87 | 50/19/31 | 19,5 | 9,0 | 4,3 | 6,1 | 1,1 | 1,40/0,08 |
| + spillets egne inddata (runde 8: gameInputs.ts, sub_6ec010 med spillets data, club +0x80 rå; frø 1/2/3: 2,21/2,18/2,26 · 44/47/46 % H; før 2,32/2,44/2,17 · 52/48/45) | 2,21 | 44/25/31 | 14,3 | 7,5 | 3,9 | 6,9 | 4,6 | 1,52/0,09 |
| Orakel frø 1 / frø 2 / ejerens Man Utd-sæson (grid-stats-tabellen) | 2,75 / 2,98 / 2,86 | 53/25 · 53/21 · 52/22 (H/U) | 17,0 / 17,8 / 17,0 | 9,9 / 10,5 / 10,0 | 4,9 / 5,3 / 5,1 | 14,5 / 15,3 / 14,3 | 6,1 / 6,9 / 6,0 | 1,79/0,12 · 1,66/0,14 · 1,66/0,17 |

## Log

- 2026-11-14 – **Runde 13: gittermotoren ~29 % hurtigere (resultatneutralt) – målet ≤ 25 ms er nået.** Målt i ÉN proces med basen og den nye kode
  skiftevis (samme belastning; 30 PL-kampe pr. omgang, 20 omgange, median): 33,4 → 23,9 ms pr. kamp (×0,715; ved højere belastning 35–37 → 25–27,
  forholdet 0,71–0,74). **Ændret** (samme rand-kald i samme rækkefølge, samme float32): `Rng.state` (rng.ts) erklæres med en talværdi – klassefeltet
  uden værdi startede som `undefined`, så V8 holdt feltet "tagged", og HVERT træk lagde et HeapNumber på hoben (~600.000 pr. kamp; alene ~8 %);
  rullene sub_6f44a0 trækker af et Int32Array-register (loop.ts `rollTickRng`/`drawReg`, kun når tilstanden er et helt uint32) og
  `floor((u/2³²)·k)` = `(u·k)/2³² | 0` (eksakt: u·k < 2⁴⁸); offsidelinjerne efter hver tur holdes ved lige af `setPos` (`olMoved`: en markspiller
  kan kun skubbe den yderste række udad, ellers regnes forfra) og de aktive spillere i en liste (`activeOf`, GP's `active` er en accessor, der
  tæller `ACTIVE.epoch` op); `markers.length = 0` kun på ikke-tomme lister (et dyrt kald); passOptions uden objekter/lukninger pr. kandidat
  (bedste valg i lokale variabler, `nearestOppOf`, `POW3` = crtPow(k, 3), rækkernes optælling, laneBlockers' forsvarer-gitter fastholdt under
  hele valget `H.lanePin`, `footOnly`, fladt `DIST_F64`), afleveringshjælperne `ph`/`toOption` én gang pr. kamp, `canSee`'s svar i ét
  genbrugt objekt, situationens anden sync kun for boldholderen, når ingen har skiftet felt (`MOVES.n`/`ACTIVE.epoch`), inaktive visninger friskes
  kun op én gang; zonevalget uden lukninger og med et feltgitter til støtten; handlingsrækkefølgens qsort med én nøgle pr. plads
  (`orderQsort`, samme algoritme og sammenligninger); fordelingens ScoreFn husket i en tabel (`memoScore`, subs.ts/pickTeam.ts); computerens
  taktikvalg uden en ny liste pr. plads (`SEC_MASK`); tabelcellerne uden lister (`tableCellTo`); `dist`/`cellDist` fra den flade tabel.
  **Bevis:** fingeraftrykket (60 kampe + 10 sete, scratchpad fp.mts) ens efter hvert trin: HEAD `a0350db9…`, og på runde 12's kode (aa11589 +
  dens world-fil) `e1516ac2…` med og uden ændringerne (runde 12's `2f2c062f…` kunne ikke genskabes med aa11589 – heller ikke uden ændringerne);
  `grid-stats.ts 100 1` byte for byte ens; spillets fingeraftryk (alle kampresultater, spillere, klubøkonomi, stab, bestyrelse – også øjebliksbilleder
  den 1./8./15./22.) ens for England/Wrexham til 15/10 og for fem lande/Man Utd til 24/9; tests/gridLockstep 15/15.

- 2026-11-14 – **Runde 12: gittermotoren på alle kampe i de valgte lande; Continue Game hurtigere (resultatneutralt) – motorens mål ≤ 25 ms er
  IKKE nået.** `gridFixture` (sim.ts): menneskets kampe + alle hjemlige kampe (liga, pokal, play-off) i `g.activeNations` – før kun lande med en
  menneskeklub, så en fyret/arbejdsløs manager fik zonemotoren på resten af sæsonen (grid-season frø 1: Wrexham-manageren er uden job fra april →
  2,44 → 2,41 mål; med den nye regel alene er alle 45 fingeraftryk 15/7–20/5 ens før/efter). **Målt** (fem lande: Man Utd + Spanien, Italien,
  Tyskland, Frankrig, frø 11, alle hjemlige kampe på gittermotoren, bundtet, belastning 2–3): lørdage 11/8–22/9 (36–69 kampe) 2,8–4,9 s → 2,6–4,0 s,
  søndage 5,5–9,3 s → 1,1–2,7 s; torsdage med europæiske kampe (zonemotoren, 41–48 kampe) tager stadig 4,2–4,5 s (ikke undersøgt). **I spillet
  (ikke motoren):** søndagens update_wage_bill (cmFinance.ts) løb `Object.values(g.players)` + `g.staff` for HVER klub (~3,5 s pr. søndag) – nu ét
  indeks (`wageIdx`); efter kampen byggede `boardEnv().manager()` ALLE personer (sorteret stab, ~0,4 s pr. lørdag) i `postHooks.managerRep` og
  `cmBoardAfterMatch` – nu `managerPerson` (samme Person-felter og samme `cmRep ??= [1, 1, 1]`). Ikke rørt: nyt spil tager ~31 s i node, heraf
  `updateWageBill` uden indeks i cmWageGame.ts:271 (kontraktdelen – kan få `wageIdx(g)`) og cmVirtual's `templates`. **Motoren** (grid-speed 380
  kampe 36,5 → 35,3 ms; fingeraftrykket 60+10 kampe bedst af 4–6: 34,6 → 32,4–33,5 ms): `randOfRng` (mulberry32 skrevet ind i rand, adapteren
  bruger den for spillets Rng), forsvarernes optællingsgitter i laneBlockers/blockersOnLine (før lister + filter pr. felt), runTarget tæller
  modstanderne én gang (3×3-felterne og markspillernes felter), freeRun uden destrukturering, zonevalget med sidelisten, sync genbruger
  markørlisten, markeringsrunden tømmer listerne i stedet for nye, rollTick uden lukning, sub_6ec010's stakramme genbruges. Profilen er stadig
  flad (rand 12 %, passOptions 6 %, runTarget 4 %, offsideLines 3,5 %, …); ≤ 25 ms kræver stadig omskrivningen fra runde 11B. **Bevis:**
  fingeraftrykket (60 kampe + 10 sete) `2f2c062f…` uændret efter hvert trin, `grid-stats.ts 100 1` byte for byte ens, spillets fingeraftryk
  (kampresultater, spillere, klubbernes økonomi, stab, bestyrelse) ens for fem lande til 23/9 og for England/Wrexham hele sæsonen (mod HEAD +
  den nye gridFixture); tests/grid* 19 filer (heraf lockstep 15/15), engineFlag (+1 test), cmFinance, cmBoard, engine, tacticsGrid grønne.
- 2026-11-13 – Transfer/kontrakt, første runde: 0x4c7ac0/0x4cda70/0x4ce4e0/0x85fc50/0x864550/0x862720 porteret og kontrolleret kald for kald på tre dage (se "Transfer/kontrakt" ovenfor); ikke koblet ind i spillet.
- 2026-11-10 – exe'en verificeret, rekompileret (36 indgange, 1.307 funktioner fulgt, 32 MB C), funktionerne klippet ud,
  offset-ordbog samlet, fire afkodere sat på tacticalCell, runTarget/zonalPick, syn/plads/offside og challenge/preShot.
- 2026-11-11 – **Porteret (sikker):** `canSee` (0x6f9f90 + banen 0x6cbc00 = `H.laneBlockers`), `facingGoal` (0x6f4650), `spaceAhead`
  (0x6cbad0), `freeRun` (0x6cb780 – giver aldrig 1 for markspillere), offside ved afleveringer via `L.passWrapper` → `offsidePlayer`
  (0x6cfd70 → 0x6ea760; fordelsreglen 0x6bab90 er ikke modelleret), retningen `H.bearing` (tabellen 0xb67c30, ftol) og afstanden
  `H.cellDist` = originalens tabel. tests/gridVision.test.ts. Sæsontallene faldt (skud 9,6, offside 0,3): de præcise porte møder
  stadig estimerede løbemål og taktiske felter, så angriberne står sjældent forbi linjen – tallene vurderes først, når
  tacticalCell (tabellerne er nu fundet) og runTarget er porteret. Afkodet samme dag: tabeludvidelsen 0x5b7160, indlæg/blokering/
  modtagelse, dommer og skytter.
- 2026-11-11 – **Porteret (sikker):** det taktiske felt `tacticalCell` (0x6c2be0) og opstillingen ved død bold `formationCell`
  (0x6c2a40) slår op i taktikkens positionstabel; søjledriften 0x715f50 køres efter hvert opslag. Tabellen bygges som 0x5b7160 af
  de 17 forudindstillede taktikfilers grove gitre (`grid/presetTactics.ts`, genereret af `~/cm0102-engine/tools/gen_presets_ts.py`;
  TS-udvidelsen = afkoderens Python-tabeller for alle 17 × 2 sider). *Estimeret:* spillets taktik kortlægges til nærmeste
  forudindstilling (rolle/side, så placering; ungarsk tildeling i `grid/tacticTable.ts`) – originalen genberegner gitteret for
  flyttede pladser (0x5b3560/0x5b7e60, ikke afkodet); boldhændelsen +0x8eb1 er ikke modelleret. tests/tacticTable.test.ts.
  Næste: runTarget (0x6bce80) – angribernes løb forbi linjen mangler (skud 8,8, offside 0,7), og udfordringen (0x6f09f0;
  frispark 24,8).
- 2026-11-11 – **Porteret (sikker):** løbemålet `runTarget` (0x6bce80) med alle fire flag og originalens tre kaldere (uden bold
  mode 4/12 med formationsfeltet som io, afleveringsvalget flags 0, boldholderen flags 2 med det taktiske felt; boldholder-bit 1
  fra [esp+0x68] er ikke afkodet → 0). Måling af offside-kæden (60 kampe): 261 vurderinger/kamp, 126 er ikke fremad, 121 når ikke
  linjen, 14 når linjen, 3,6 flages, 0,75 dømmes; kun 1,4 gange pr. kamp står en angriber forbi linjen. Linjen (0x6c3aa0) og
  rækkereglerne er originalens – det, der mangler, er afleveringens udførelse/modtagelse (0x6fad40/0x6f6c00) og udfordringen.
- 2026-11-11 – **Porteret (sikker):** udfordringen – `grid/challenge.ts`: handlingsevnerne +0x11a (0x6eecb0), `getOppositionChallenge`
  (0x6c87e0: kun modstandere i boldens felt, multiplikator, gå-ind-rul pr. handling, klar chance, styrkerul, typevalg), værdien og
  ventetiderne (0x70d690), konditionstabet (0x6f56c0) og moralen (0x7172d0); boldholderens skridt `carrierMove` (0x6f09f0 fra 0x6f0ccf:
  V_c mod V_d, KEEPS/LOST/WIN, momentum, karakterer, FOUL-grenen) og skuddets udfordring (0x702050 0x70244e–: handling 0x6d, dommeren når
  V_d ≥ momentum, udfordreren vinder når S ≤ V_d) samt afleveringens kildeduel (0x6fad40 §5, handling 0x6c). Dommeren `judgeTackle`
  (0x6e9820) og `decideFoulPunishment` (0x6ea4e0) helt efter noten; `foulGiven` har nu gulvet 50/100, `cardFor(professional)` er rettet
  (MatchSim kalder den ikke professionelt – uændret), `cardSeverity` er MatchSims forenklede form og er ikke ændret. `pickTaker` (0x6ceb90).
  Udgået: `challenge`/`tackleP`/`foulP`/`runChallengeP`/`preShotP`/`preShotReach`/`cardShare` og duellen, når en forsvarer går ind i
  boldholderens felt (findes ikke i originalen). Rettelse til noten: boks-kommentaren ved WIN kræver hård type, hurt eller rand(w31) < −10
  (0x6f1f39 – noten havde ≥). *Estimeret/udeladt:* holdebolden 0x10 (0x70ec80 ikke læst – afgøres som move_to uden skridt), den løse bold
  0x6cd770 (bliver i feltet), afleveringens værdi V i kildeduellen, knock-tjekket 0x6cfe10, fordelsreglen 0x6bb9a0, kommentarernes rand,
  ukendte bytes (+0xff, +0x1d, +0x31, agitation) = 0, dommerens bytes +0x24/+0x27/+0x28 = 10. Fundet: 0x6f55c0 lader kun +0xff falde mod
  (b100/2 + Dirtiness + 10)/4 pr. minut – startværdien er ukendt. tests/gridChallenge.test.ts.
  Tallene (380 kampe, frø 1) faldt langt væk fra originalen: 6,58 mål, 44 skud, 0,7 frispark. Den præcise udfordring går næsten kun ind
  nær mål (D > 5 → ×0,05 – bekræftet i exe'en), så boldtab på midtbanen må komme fra afleveringens rejse/opsnapning og modtagelsen
  (0x6fad40/0x6ccb60/0x6f5c30/0x6f6c00), som stadig er skøn; den estimerede nabo-duel og skud-stopperen holdt før tallene nede.
  Frispark kræver opbygget +0xff/agitation (startværdier ukendte). Næste: afleveringen 0x6fad40 og modtagelsen 0x6f6c00.
- 2026-11-11 – **Porteret (sikker):** `grid/pass.ts` – afleveringen sub_6fad40 (fejlled R1–R4, grundtal S pr. type, V = momentum − rand(træthed)
  + rand(S) + plads, kildeduellen med den rigtige V, dyk-grenen, moralrullet, præcisionen `passScatter` (målet flyttes), karaktererne,
  højde/fart, retning/berøring, io_flag), banevandringen 0x6ccb60/0x6cd330 (Bresenham fra afleverens felt inkl. til målfeltet ekskl., rand(2)
  for siden pr. felt) og `try_intercept` 0x6f5c30 (helt: arbejdsvilje-filter, T-tabellen og keeper i feltet, holdkammerat 1/(T+100), hands,
  kontrolleret/løs med grænsen max(160, 1500 − 100d² + 100s)), rejsetiden ftol(2D / max(1, s + 0,2) + 0,5) i SPILLERTURE (tælles ned efter
  hver tur i tik-løkken 0x6ba427 – nu i loop.ts), modtagelsen 0x6f6c00, landingen 0x6c9cd0, den løftede bold 0x6fa490, skudlinjen
  0x6cc540/0x6cd3d0 og blokeringen 0x70dfd0, den løse bold 0x6cd770, vendingen 0x6f4920, dommerens hands 0x6e9540/0x6e9630, take_ball 0x6f0630
  (afleverens karakter, keeperen i feltet holder bolden ved −1 uden egen aflevering i luften, boldhøjden ændres ikke), opsamlingen efter skridtet
  (0x6f3f7d) og hjælperne 0x6bd5b0/0x6c41b0/0x70d630/0x6fa1e0. Udgået: `passK`, `interceptP`, `passResult`, `contestP`, `crossWin`,
  `crossCornerP`, `blockCornerP`, `blockP`, `deflectP`, `lofted`, `b8eaa` og `arrive`/`ceil(D/4)`.
  **Rettelser til noterne (kontrolleret i asm):** 0x6f6c00 vælger 0x2e (bryst) når rand(n) > rand(70 + 80·gule + 1500·felt) (vendt – med
  noten blev næsten hver høj bold en frispark-type: 11 frispark/kamp fra modtageren), nedtagningens evne + 2·(agility-rul − 20) (ikke 10·), R's
  forseelse tjekkes når R er FORAN (Rscore > Cscore) eller rand(5) = 0, et overset C-frispark springer R's tjek over, C's kommentargren kræver
  også rand(w31) < −10; 0x6fad40 hjørne/frispark er høje (h = 4) når rand(40) ≠ 0 (vendt), karakterfradraget −110/−100 gælder afleveringer i
  EGEN halvdel, dyk-grenens agitation er max(…); 0x6f5c30 giver ikke-keepere kode 0x24 (keeperen 1/0x29), og T for radius 5 er et ord
  (rand(500000) + 200 slår om); 0x70dfd0 bruger d = afstanden fra skytten (ikke skudtypen) og hands-evnen ×2; 0x6cc540 prøver begge sider i
  tilfældig rækkefølge (ikke forsvarerne først) og tager skyttens og målets felt med; 0x6e9540: forseelse kun ved rand(155) = 0 og boldhøjde > 1
  (hands 0x25: medmindre rand(20) = 0); 0x6cd770 spreder over sidelinjen når keep = 0 (ikke spread = 0); 0x70d630 = afstand til EGET mål.
  **Fejl fundet i tidligere porte:** evnetabellen sub_6eecb0 manglede efterbehandlingen 0x6f0426–0x6f05ac (alle 63 koder: fx 5(f+45) + 0,5v,
  2,1v + 2,5f + 75, 3,5v) – nu `rawActionSkills` + `postSkill` i challenge.ts, også for udfordringen; offside i `passWrapper` er rand(2d²)
  (0x6fa2ec), ikke rand(d²); limens `ballOut` lagde bolden ind på banen FØR sub_6cd490, så der aldrig kom indkast (nu 11,8/kamp).
  *Estimeret/udeladt:* sub_70a910/sub_70c040 (bolden i mål fra en aflevering/løs bold) → bolden går over linjen (ingen mål ad den vej),
  vejret 3 (som skuddet), match+1 = 0, sub_600a50 (indlæggets nationstillæg) = nej, individuel instruktion bit 4 = 0, sub_6f0970 = kun
  boldholderen slippes, knock-tjekket 0x6cfe10, fordelsreglen 0x6bb9a0, sub_716e10/sub_6bb8d0 og alle kommentar-rand. Limen bruger nu
  skudtypen fra sub_700bd0 (hovedstød ved boldhøjde 4) i stedet for altid lavt skud. tests/gridPass.test.ts.
  Tallene (380 kampe, frø 1/2): 7,29/7,19 mål, 54/11/34, 40,9 skud, 23,9 på mål, 10,0 hjørner, 2,7 frispark, 2,9 offside, 0,40/0,01 kort.
  **Hvor boldtabene mangler (instrumenteret, 60 kampe):** 355 modtagelser/kamp, men 77 % har ingen modstander i modtagerens felt og kun
  11 % får en udfordrer (sub_6c87e0 kræver samme felt) – 23 vundne af forsvaret. Opsnapning på linjen 19/kamp (5 kontrollerede, 14 løse), 85
  upræcise afleveringer, 25 af 31 løftede bolde lander uden nogen i feltet, 193 besiddelsesskift i alt. 69 % af skuddene tages fra D = 1.
  Forsvarerne står altså sjældent i angribernes felter: det peger på det, der stadig er skøn i positioneringen – zonevalget 0x6bc030
  (`zonalPick`, afkodet, ikke porteret), mandsopdækningen (`manMarkTarget` = null), markørens følg-test 0x6bce20 (`canFollow`), holdebolden
  0x70ec80 og kortlægningen af vores taktik til forudindstillingerne. Næste: zonalPick og canFollow.
- 2026-11-11 – **Porteret (sikker): markeringen og forsvarernes bevægelse.** Instrumenteret (scratch-kopi af grid-stats): kun 12 % af
  angriberne havde en markør, markørerne stod i snit 1,49 felter fra deres mand, og opfølgningen kom kun fra boldholderens skridt. Årsagen var
  limen, ikke tik-løkken: `moveTo` (sub_6f09f0 for spillere uden bold) kaldte ikke markers_follow (0x6f3bf9) – markørerne springer deres egen
  tur over (0x6ba37c), så de stod stille, når deres mand løb. Rettet sammen med følg-testen 0x6bce20 (ingen afstandsgrænse; markeringsrullet,
  eller positioneringsrullet med taktikbyte bit 2 – sub_6f4600), markeringsrunden (zonevalget for alle, når BOLDEN er i eget felt – ikke
  spilleren; +0x1aa sættes også, når manden har 3 markører), mandsopdækningen 0x7160f0, synstesten 0x6fa140 (samme felt → nej), skridtets
  konditionstab 0x6f3c88 (bane/vejr/position/instruktion, sub_6f56c0 med −1: ×12/10/8/6 / 11) og vendingen 0x6f4143 (en tredjedel af vejen
  mellem bold, spiller og mål). Efter: 20 % markeret, 1,08 felter, 30 % i samme felt; kondition ved slutfløjt 80/76 % (hjemme/ude).
  Tik-løkkens rækkefølge (0x6ba100–0x6ba6a7) er gennemgået i asm og passer (kontraflaget kommer EFTER 0x6bd760 – team-flags.md §6 sagde før).
  **Holdflag og instruktioner:** standardtaktikken 0x5b27c0 (0x22a91, 0x15552221/0xa, taktikbyte 0x12 – bit 2 = følg med positioneringsrul,
  bit 0x10), forudindstillingernes værdier læst af .pct-filerne med loaderens efterbehandling (gamle filer: høj dword 0xa; 0x2000 uden 0x4000;
  0x20000 under 0x98ec5d). Angriberne i forudindstillingerne har taktikbyte 0x11 (ingen zonemarkering). Grupperne fra 0x5b50d0/0x5b5290;
  vores trin → bits er *estimeret* (tacticTable.ts). Situationens runWithBall/holdUp/longShots/crossBall læses nu af instruktionerne.
  **Rettelse til team-flags.md:** mentaliteten læses i kampen – sub_6c2be0 tester 0x10000/0x8000 i samme register (0x6c2e5b/0x6c2e92).
  **Spillerbytes:** agitation = gulvet 2·(25 − Temperament), ×0,85 pr. tik; +0xff = trunc((Dirtiness + 10)/4) (motivationen 0 – *estimeret*),
  henfald i 0x6f55c0; dommerens ophidselse af offeret var min(…) – nu max(ag·f, gulv) som noten. Boldhændelsen +0x8eb1 (3 hjørne, 7/−1 frispark,
  6 skud, 0 når bolden tages på egen halvdel) styrer det taktiske felts "bliv stående"-gren.
  **Holdebolden, fordelen, knock:** sub_70ec80 helt (uden kommentarer); den ventende hændelse lægges af alle 12 kaldere af 0x6bb9a0 (også
  overset offside, 8), dommeren/linjevogteren/hands dømmer intet, mens den venter (0x6bab90), 1/7 pr. tik i spil og 1/5 ved død bold for at
  dømme (0x6bac40, tikket slutter), skuddet 0x6bba80 og målet rydder den. Knock 0x6cfe10/0x6d0980 i skridtet, boldholderens duel og holdebolden
  (8,5 knocks/kamp; ingen skadedatabase – kun rand-tabellerne). Ikke porteret: behandlingen/udskiftningen 0x6d0b60 (kun rydningen af +0x1d,
  *estimeret*), advantage_foul 0x716c90, afleveringens knock-kald.
  **Pladsernes gitter:** spillets plads → nærmeste af de 31 masker (taktikskærmens tilstand 1), kanonisk gitter 0x5b7e60/0x5b2ba0; præcis samme
  masker som en forudindstilling → dens fil (navnet afgør ved ens masker, fx 4-4-2/4-4-2 Attacking). Positionsordene er nu pladsens masker
  (sub_6c38f0 = masks2 "?"). tests/gridMarking, gridTeamFlags, gridPlayerState, gridAdvantage og tacticTable.
  **Stadig væk fra originalen:** frispark 5 (orig 14–15), offside ~1 (6–7), gule 1,15 (1,7), røde 0,06 (0,15); skud 19 (17). Frisparkene kræver
  sandsynligvis motivationen +0x100 (→ +0xff) og +0x31's start (yndling/had/derby), som vi sætter til 0, samt kommentarernes rand (sub_6d6f70
  bruger ét tal pr. kommentar – rækkefølgen af tilfældige tal er derfor ikke originalens). Offside: sub_6cfd70's udvalg og den løftede bolds
  offside er stadig skøn (`offsideReach`). Hjemmebanen (`homeAdv`, ganger også Stamina-floaten) er *estimeret* og forstærkes nu af
  skridtets konditionstab (hjemme 2,0 mål mod ude 1,1 i frø 1).
- 2026-11-11 (eftermiddag, afbrudt – ejeren slukkede) – **Porteret:** hjemmebanen (`crowdBytes` = init_match 0x6b871a–0x6b882f:
  engine+0x1ad/+0x1ae af tilskuertallet; `nervesOf` = sub_6ec010 0x6ec4cd–0x6ec647, trækkes fra kamp-CA'en; holdbyten i judge_tackle's F).
  Skønnet `homeAdv` er væk; tilskuertallet (sub_85cba0, uden for motoren) er input i `GridMatchCtx.crowd` – standard = oraklets snit 35.428 med
  8 % udebanefans (*estimeret*), comp+0x69 = 18 (club_comp.dat). Fyldt stadion: hjemmeholdet 0, udeholdet 5 → nervøsitet ≈ 35 CA-point.
  Hjemme/ude-mål 1,71/1,09 (orakel 1,71/1,04). Kondition ved slutfløjt 75/75 % (før 80/76 – homeAdv gangede Stamina; målet ~80 for begge
  er ikke nået). Offside ved skud (0x7038a2–0x703a28: skytten som excl, rand(500) = overset → fordel og param 2). `sub_6cfd70` er kun en thunk
  til sub_6ea760 – `offsideReach` brugtes ikke og er fjernet; +0x29 læses af dommerposten ([official+4]), median 0. Offside tælles nu på den
  rigtige side (før fik side 0 næsten alle). Motivationen +0x100 (`initMotivation`, 0x6eb502–0x6ebcda; formRoll/dårlig dag-rullene trækkes, men
  dårlig dag-tærsklen er ikke porteret) → +0xff og kamp-CA'en; +0x31 = −10 i derby (`ctx.derby`, yndling/had findes ikke i data). `cardWithoutVictim`
  (sub_6eab60) og `advantageFoul` (sub_716c90) i move_to's tabte bold. Dommerbytes = medianen af de 21 engelske dommere (D 11, +0x24 0, +0x27 0,
  +0x28 19). Optøjer ved død bold (run_match_steps 0x6b9aea–0x6b9cab → sub_6d1210/sub_716630/temperCheck 0x7164b0, afgørelsen med sub_6ea4e0) er
  porteret, men **ikke testet og ikke målt færdigt** (0,0 pr. kamp i den første måling – forventet sjældent, ag ≈ 30 giver ~0,3 % pr. modstander).
  **Rettelse til grid-stats:** kolonnen "frisp." sammenligner vores begåede frispark med oraklets *tildelte* (`free_kicks` = modstanderens
  frispark + offside). Oraklets begåede (`fouls`) er 8,7 (3,9 hjemme/4,8 ude); vi har 6,1 (2,9/3,2). Gule 1,40 (orakel 0,74/1,05).
  **Hvor frisparkene mangler (instrumenteret, CH=1 i en scratch-kopi):** ~194 udfordringer/kamp går ind, ~11 vælger en frisparktype, ~5 bliver
  udfordreren; sub_6c87e0's afstandsled (D > 5 → ×0,05, verificeret i asm) holder dem væk fra midtbanen. Alle kaldere af judge_tackle er porteret.
  **Offside-kæden:** 395 vurderinger/kamp, kun 13 er afleveringer til rækker ≥ linjen; forsvarets bageste markspiller står på række 10–12 (målt
  mod det angrebne mål) i 64 % af tikkene med bold, og en angriber er forbi linjen i 1,5 % af dem – positioneringen (markering/taktisk felt)
  holder linjen for dybt. **Næste:** test af optøjerne og måling; sub_6c54a0 (genstartens AI-skift/udskiftninger, læser også +0x1ad);
  behandlingen 0x6d0b60; kommentar-rand (sub_6d6f70 trækker rand(sum af vægte) kun ved > 1 variant, og sub_6d60b0 kan omskrive/sluge kommentarer
  med egne rand – vægtene står i events_eng.cfg); hvorfor forsvarslinjen står så dybt; dårlig dag-tærsklen (sub_53ce90, mentalleddet bl).
- 2026-11-11 (den første Mac – overtaget her; `~/cm0102-engine` klonet, `regen.sh` kørt: 55 funktioner i hooks/) – **Offside-sporet indkredset
  (ingen ændring i motoren):** grundlinjen gengivet (380 kampe frø 1: 2,87 mål, offside 1,09). (1) Originalens positionstabel er *ikke* for dyb:
  442_default uden bold med bolden på række 6–8 stiller forsvarerne (plads 1–4) på række 3, og angriberne (plads 8–9) står med bold på række 10 –
  tabellen lægger op til offsidestillinger. (2) Tælling i `defendOffBall` (60 kampe): når modstanderen har bolden, går forsvarerne efter deres
  mand (`p.marks` fra `zonalPick`) i 45 % og til zonen i 53 % – en følger står altid på målsiden af manden, så han kan aldrig blive offside.
  Kun offsidefælden (holdflag 0x400) får følgeren til at holde linjen (`hold`, 0x7153f9). (3) **Med fælden tvunget til for begge hold
  stiger offside 1,29 → 5,10 pr. kamp (120 kampe; orakel 6,1–6,9)**, mål 2,99 → 3,38, skud 19,7 → 20,7, på mål 9,1 → 10,9. (4) Vores
  computerhold spiller aldrig med fælden (`aitactics.ts`/`tactics.ts`: `offside: false`), og kun 1 af originalens 40 .pct-forudindstillinger
  har 0x400 (343_default). (5) Computerens skift ved genstart `sub_6c54a0` sætter via 0x5b50d0 kun 0x20000/0x8000 (mentalitet), 0x800/0x1000
  (kontra) og 0x2000/0x4000 (mænd bag bolden) – aldrig 0x400/0x200.
  **Computerens taktik før kampen = sub_6ddab0** (eneste sted, der sætter 0x400 via 0x5b50d0; `edi+0x2b` taktikken, `+0x2f`/`+0x33` egen/modstanderens
  klub, `+0x1f` = **managerens ikke-spillerpost** (21 egenskaber alfabetisk fra +14, jf. staff-noten): +0x0e Attacking (faktor
  `1 − (v − 10)·(1/30)` på mentaliteten), +0x13 Directness (≤ 8 → 0x2, ≤ 14 → 0x1, ≤ 18 → 0x4, ≤ 20 → 0x8), +0x1f Pressing (≥ 15 → 0x100,
  ≤ 5 → 0x80), +0x1c **Offside: fælden 0x400, når Offside > 19 − 0,0003·klubbens omdømme (club.dat +0x80, 0–10000)** og taktikkens
  +0x187b ikke har bit 8 (0x6ddc2a–0x6ddc6b; konstanterne 0x96d4f0 = 19,0, 0x96d4f8 = 0,0003 læst i exe'en). Også 0x20 ved 0x6ddb9e
  (klubbernes omdømmeforskel mod rand(2000) + rand(−4000): ukendt flag). **Men** ingen af de 20 Premier League-managere i 3.9.60 når grænsen
  (højeste Offside: Wenger 15 mod 16,3; Ferguson 4) – oraklets 6–7 offside pr. kamp kommer altså ikke fra fælden. (3) viser kun, at fælden
  er én vej til offside. **Næste:** hvorfor angriberne aldrig står forbi følgerne – sammenlign `zonalPick`-kandidaterne (3×3 om markørens
  taktiske felt) og følge-reglen (0x715499–0x71546a) med C'en; angribernes løb (runTarget) i forhold til følgernes skridt; porter
  sub_6ddab0's flag (Directness/Pressing/Attacking/Offside) til computerens taktik, når gittermotoren kobles ind (kræver managerens
  +14/+19/+28/+31 i world-filen).
- 2026-11-11 – **Kontrolleret mod C'en (sikre):** forsvarets følgeregel og fælde-hold 0x7153cf–0x71558d (holdflag-byte +0x9767 & 4 = 0x400;
  `[esp+0x14]`/`[esp+0x20]` = boldens række/søjle), "step up" 0x714e87, dødbold → opstillingsfeltet 0x714e43, offside-linjerne sub_6c3aa0
  (bageste markspiller + 1, målmand og udskiftede udenfor), angribernes fremadløb/træk-tilbage/tilbage-onside 0x714643–0x71497d.
  **Rettet:** N i fremadløbet 0x714643 er 0 (ikke 16) for pladser med 0x200 uden 0x8/0x4 – byten nulstilles ved 0x71464a lige efter
  `push esi`. Målt (380 kampe frø 1): 2,78 mål · 49/22/29 · skud 19,5 · på mål 8,8 · offside 1,13.
  **Linjens højde (40 kampe):** den bageste forsvarers *tabelmål* (min over forsvarerne) med bolden på egen række 3–5 / 6–8 / 9–11 er
  1,3 / 2,35 / 3,4, og han står 0,4 dybere (0,9 / 2,1 / 3,0–3,9); 59–63 % af forsvarerne har en markering med bolden på række 3–5. Linjen
  står altså, hvor taktiktabellen sætter den – afvigelsen fra oraklets offside skal findes i angribernes løb/afleveringer (runTarget-mål
  er linjen selv, d = 0 → offsidestilling) eller i linjevogterens udvalg, ikke i forsvarets placering.
- 2026-11-11 – **Integration (trin 2a–c, f) – gittermotoren spiller nu i spillet bag flaget:** (a) `createGridMatch` (tik for tik, `{ m, tick(),
  result() }`) med `runGridMatch` som indpakning – byte-identiske sæsontal (100 kampe frø 3); fejlsøgningstællerne kun med `setGridDebug(true)`
  (grid-stats DEBUG=1, gridAdvantage-testen). (b) `GridListener` (`ctx.on`: mål med assist/straffe, skud, kort 2–6, knock, hjørne, offside,
  halvleg) uden rand – tallene uændrede. (c) `grid/adapter.ts` `GridSim implements LiveSim` (step = ét tik, minut = floor(tik/11)+1 og 0 før
  kampstart, pitch() i zonemotorens 15 zoner/ax·ay 0–100, rapporten med `engine: 'original'`), registreret i sim.ts (`setGridFactory`).
  *estimeret*: assisten = den sidste medspiller, der afleverede (+0x478a ikke afkodet); skade i rapporten = knock med +0x1c sat og kondition
  < 50 % (0,43/kamp mod zonemotorens 0,30); straffesparkskonkurrence 75 % pr. spark, når en kamp skal have en vinder (sub_6be710 ikke porteret);
  ingen udskiftninger (`substitute` giver false), ingen holdsnak. (f) **Ydelse:** 38–40 ms pr. kamp bundtet (zonemotoren ~4 ms) – fordelt over
  hele motoren, intet enkelt varmt punkt; derfor `gridFixture` i sim.ts: gittermotoren spiller kun menneskets kampe og kampene i
  menneskets egen liga, resten zonemotoren. Soak 2 sæsoner (MODE=authentic ENGINE=original): 0 fejl, ~58 s/sæson. e2e: `E2E_ENGINE=original
  node scripts/e2e.mjs klassisk` (original DB, Arsenal, cm0102.engine = original; spoler til første kamp) – alle trin grønne.
  **Mangler til "klar":** udskiftninger og AI-taktik i kampen (sub_6c54a0/sub_6d0b60), setTactic/holdsnak midt i kampen, forlænget
  spilletid/straffe som originalen, kommentar fra originalens tekster (sub_6d6f70), og sæsontallene (offside 1,1, frispark 6 mod oraklets 6–7/8,7).
- 2026-11-11 – **Facit pr. tik fra originalen.** (1) Match Stats-felterne bekræftet på originalens skærm (ejerens karriere, Ipswich–Man Utd
  1-1: offside 9/2 = H+0x11, indkast 8/7 = H+0x0F) – oraklets offside 6–7 pr. kamp er rigtigt. (2) **Instrumenteret original:** Bosman-værktøjet
  bygget lokalt (`~/cm0102-engine/tools/build_trace.sh`; cmake + sdl2 + venv med capstone) med `tools/match_trace.c` (RT_WRAP af offside-linjerne
  0x6c3aa0, kun kaldet fra tikkets top 0x6ba01e/retur 0x6ba023): `RECOMP_MATCH_TRACE=<fil>` skriver pr. tik bold, besiddelse, linjer, boldholder og
  for hver spiller side/plads/x/y/rul +0x107/+0x10a/+0x37/handling +0x198/markering +0x1aa. NB: sub_6b98c0 er HELE kampen (løkken indeni), ikke ét
  tik. `oracle/tools/trace_stats.py` = gittermotorens `line:L`/`line:max`. Første spor (40 dage, frø 1, 60 kampe, 50.664 tik):
  * angribernes afstand til linjen (−1/0/+1): orig 43,6/12,0/1,8 %, porten 46,7/10,0/1,6 % – ens;
  * markering pr. boldbånd (forsvarende markspillere med +0x1aa): orig 46/24/12/10 %, porten 44/23/12/9 % – ens; "følg manden" 39/21/10/8 mod 40/22/11/7;
  * rullet +0x107: jævnt 0..~14 (P(0) 7 %); +0x37 er 0 (71 %) eller negativ – som porten (`form = min(0, positionFit)`);
  * **forsvarslinjen står for dybt i porten:** linjen på række 12 (bageste på mållinjen, ingen kan være offside) i 33,6 % af tikkene mod 18,5 %;
    bageste markspiller med bolden på egen række 4/5/7/8: orig 1,46/1,71/2,75/2,90, porten 0,92/0,93/2,09/2,21 (originalen rykker også frem
    *inden for* et tabelbånd – porten står fladt).
  (3) Over halvdelen af vores computerholds taktikker ender på det **kanoniske** gitter (3-4-3, 4-2-3-1, 4-3-3, 3-5-2, 5-3-2); originalens hold
  bruger forudindstillinger. Med alle på originalens 4-4-2 (`FORCE_FORMATION=4-4-2 scripts/grid-stats.ts`): offside 1,1 → 3,94, men mål 5,44 og
  skud 30 – forudindstillingernes instruktioner/flag afslører en anden afvigelse. **Næste:** spor med plads → x/y pr. tik sammen med
  tabelfeltet (TBL fra taktikken i hukommelsen, engine+0xf56e) for at se, hvor positionerne afviger; computerens taktikvalg før kampen (sub_6ddab0).
- 2026-11-11 – **Hvorfor forudindstillingerne giver for mange mål, og hvad computeren gør før kampen.** (1) Sporets tabeller (P) er alle .pct-
  forudindstillinger (120 af 120; mest 442_v1/442_default/532-varianter) – og *samme klub skifter forudindstilling fra kamp til kamp* → valget sker
  pr. kamp i computerens holdudtagelse **0x6dbb80** (2.343 instr.: formationsordet af masker 0xca0ca/0x20100/0x100 ud fra klubbernes omdømme
  +0x80 og rand(2000)/rand(−4000)/rand(3000); spilleropstillingen 0x896a90, anføreren 0x897760; så sub_6ddab0). (2) Afstanden række − tabelmål
  for forsvarere: orig −1/0/+1..+4 = 15,7/35,6/40,1 %; porten med vores AI-taktik (mest kanonisk) 30,9/29,9/30,3; med 4-4-2-forudindstilling
  9,2/44,2/40,6 → det kanoniske gitter holder forsvaret en række for dybt; forudindstillingerne ligner originalen. (3) Med forudindstilling: kun
  tabellen → 3,83 mål/offside 3,01; + forudindstillingens instruktioner → 5,44 mål; holdflagene ingen forskel (`PRESET_ONLY=table|noflags`, midlertidigt).
  (4) **Originalens instruktioner i hukommelsen ≠ .pct-filens** (`scripts/grid-trace-instr.ts` mod sporets I-linjer): lo afviger i 333/451
  pladser, hi i 180/451, taktikbytes 0, holdflag i 41/41 – fx 4-4-2 backs 0x55984221 → 0x55584221 (0x800000 → 0x400000), hi 0xa → 0x5.
  **sub_6ddab0 omskriver hver spillers instruktioner** (via 0x5b5290/0x5b50d0) ud fra managerens egenskaber og spillerne. **Næste:** port sub_6ddab0
  helt (holdflag + individuelle instruktioner) og test den mod sporets I-linjer (facit pr. plads); derefter forudindstillingsvalget i 0x6dbb80.
- 2026-11-11 – **sub_6c54a0's justering ved dødbold porteret (§5 i notes/team-flags.md):** `aiRetune` i gridMatch.ts (via `restartTick`) – kun
  computerstyrede hold (`ctx.ai`, adapteren sender `opts.aiSubs`); ved skift eller i første minut: mentalitet normal, kontra nej, MBB nej og
  instruktionen 0x400000 for alle spillere (fremadløbet 0x800000 slås fra – som kampsporets I-linjer viser). *estimeret*: tilstanden er altid 2
  (0x6df460 ikke afkodet), managerens Attacking/Directness ikke med (world-filen har dem ikke endnu). 380 kampe frø 1: **2,96 mål · 52/23/26
  (orig 51/23/26) · skud 19,9 · på mål 9,8 · hjørner 4,9 · offside 1,95** · gule 1,43/røde 0,07. Med 4-4-2-forudindstilling: 3,73 mål.
  **Næste:** sub_6ddab0's ændringer af hi-ordet pr. spiller (0xa → 0x5/0x6/0x9 m.m.; 15 kald af 0x5b5290 ud fra spilleregenskaber 0x5431e0),
  computerens forudindstillingsvalg 0x6e0230 (forsvaret står en række for dybt med det kanoniske gitter), 0x6df460 (tilstand 1–5), offside.
- 2026-11-11 – **sub_6ddab0 porteret (aiPrematch.ts, underagent):** computerens holdflag, individuelle instruktioner og masker pr. plads før
  kampen; testet mod kampsporets I-linjer (trace4, 41 hold): lo 449/451 (99,6 %), hi 448/451 (99,3 %), holdflag 39/41 – noten
  `~/cm0102-engine/notes/6ddab0-ai-prematch.md`. NB: oraklet kører den almindelige 3.9.60 (ikke Swedish_fixed), og spillet omnummererer klubber
  og stab i hukommelsen. Koblet ind i `createGridMatch` for computerhold (efter hvert holds opstilling, før side 1 – originalens rand-rækkefølge):
  *estimeret* ingen manager (world-filen mangler managerens egenskaber), omdømme fra `ctx.rep` (standard 5000), `compType` fra ctx. 380 kampe
  frø 1: 3,22 mål · 52/21/27 · skud 19,9 · på mål 9,9 · hjørner 4,9 · offside 1,81. Mangler: taktikvalget 0x6e0230 (mange hold er stadig på det
  kanoniske gitter), managerdata i world-filen.
- 2026-11-11 – **0x6df460 porteret (aiMode.ts, underagent):** computerens tilstand og r – 249.606 af 249.607 kald som originalen (tre spor,
  `~/cm0102-engine/tools/aimode_trace.c`, noten `notes/6df460-ai-mode.md`). **Ikke koblet ind endnu:** et første forsøg (styrke = CA, ingen
  ligatabel/manager, kamptype 33, publikumsbytene fra crowdBytes) gav udeholdet tilstand 4 i 45 % af tikkene (orig 15 %) og 64 % hjemmesejre –
  mistanke: publikumsbytene (r ×(1 − 0,07·crowd[side])) eller styrken. Næste: sammenlign inputtene med aimode-sporene, så kobles den ind
  (opskriften står i agentens rapport: begge sider ved hver dødbold, tidsspild i 3/4, tilstandsreglerne for computerhold).
  Stadig i gang ved afbrydelsen: taktikvalget 0x6e0230 (aiTacticChoice.ts) og udskiftningerne (subs.ts) – ikke committet.
- 2026-11-11 – **0x6df460 koblet ind bag `GRID_UNKNOWN.aiMode` (fra):** begge sider ved hver dødbold, før-kamp-kaldet, tidsspild i 3/4,
  "uden mgr"-reglerne. Publikumsbytene: adapteren sender intet tilskuertal, så standarden blev 17 % udebanetilhængere (byte 2–3 som sporene;
  før 8 % → byte 5, og udeholdet stod i tilstand 3–4). Med tilstanden: 58/22/20 (orig 51/23/26) – porten får bolden for sjældent ind i
  hjemmeholdets tredjedel (række ≤ 3: 18,5 % af tikkene mod originalens 27,2 %; 4–7: 59,1/50,2; ≥ 8: 22,5/22,6), og tilstanden forstærker det
  gennem territoriet Q. Uden tilstanden (standard): 2,98 mål · 50/21/29. **Næste:** find hvorfor udeholdet sjældent når hjemmeholdets tredjedel
  (hjemmebanens bytes, motivationen, passOptions?) med sporet.
- 2026-11-11 – **Udskiftninger porteret (subs.ts, underagent):** 0x6c54a0's port, genvalget 0x6e1090 (MSVC-qsort), 0x6e2000, omrokeringen
  0x6e1aa0, 0x6d0b60 (skadede), 0x6cdd50, 0x6cda20 (rødt kort) – styringen som originalen i alle sporets kald (subs2, 160 kampe); spillerens
  øjebliksværdi 0x6e2f20 delvist (*estimeret* `estimatedQuality`, samme indskiftning i 77 %). Noten `notes/6d0b60-substitutions.md` har
  koblingsopskriften (bænken som GP'er i createGridMatch, dødboldskrogen, treatInjured, rødt kort). **Ikke koblet ind endnu.**
- 2026-11-11 – **0x6e0230 porteret (aiTacticChoice.ts, underagent):** 109/157 (69 %) præcist, 137/157 top 3 mod sporet. Originalen vælger
  mellem 45 forudindstillinger (17 + 28 CM3_TACTICS); de 28 mangler i presetTactics.ts; managerens yndlingsformation (stab +0x43) m.fl. mangler i
  world-filen. **Ikke koblet ind endnu.**
- 2026-11-11 – **Premier League-spor:** `RECOMP_MATCH_TRACE_COMP=7` (fixture+0 = turneringen; 7 = Premier League) – `oracle/runs/tpl.txt`, 364
  PL-kampe (frø 1, hele sæsonen). Boldens række (når nogen har bolden), orig → porten: 0: 5,3 → **0,0** · 1: 4,9 → 3,2 · 2: 6,3 → 4,2 ·
  3: 9,7 → 7,8 · 4: 11,1 → 12,4 · 5: 11,9 → 15,7 · 6: 12,8 → **22,2** · 7: 12,2 → 14,0 · 8: 10,4 → 8,5 · 9: 6,1 → 4,7 · 10: 4,7 → 3,7 ·
  11: 4,6 → 3,6 (%). Tredjedele 26,2/48,0/25,7 mod 18,5/59,1/22,5. Fund: **målmændene holder bolden for kort** (orig har hjemme-/udemålmanden
  bolden i 2,90/2,28 % af tikkene, porten ~0,4/0,65 %), og bolden hænger ved afsparkspladsen (række 6). Målmændenes rækker: orig side 0 på
  række 0/1/2 i 75/20/5 %, porten 57/33/10 (side 1 som originalen). Linje-statistik i PL: line:L 7–12 = 8,7/12,6/20,2/23,8/16,2/18,5 %,
  line:max −1/0/+1 = 50,1/14,9/2,8 %. **Næste:** målmanden med bolden i hænderne (boldhøjde −1: hvor længe venter han, sub_7109f0's GK-gren
  0x711aba/0x70ec80) og afsparket; derefter territoriet igen og så GRID_UNKNOWN.aiMode til.

- 2026-11-11 – **Dødboldenes opstilling, målmandsflaget, boldholderens løb og rand (underagent; noten `notes/6c54a0-restarts.md`).**
  Sporet `oracle/runs/tpl2.txt` (364 PL-kampe; match_trace.c udvidet bagudkompatibelt: state i A-tokenet, facing/busy/momentum pr. spiller)
  og `scripts/grid-trace-port.ts` (porten i samme format, læst samme sted i tikket – `ctx.onTop` efter 0x6ba01e; boldholderen som
  `pslot`). NB: de tidligere porttal (række 0 = 0,0, målmand 0,4/0,65 %) var målt efter tikket, hvor målsparkets opstilling og spark
  allerede er sket. Målmanden holder IKKE bolden for kort (1–2 tik som originalen) – han får den for sjældent. Fund og rettelser:
  (1) **sub_6c54a0's nulstilling og opstillingerne** var ikke porteret: boldhøjden er 0 ved genstart (porten −1 → alle blev teleporteret
  til formationsfeltet), og 0x6c4290 indkast, 0x6c4470 hjørne, 0x6c4ec0 målspark (bolden i (4, 0)/(4, 11), alle i tabelfeltet for (4, 6),
  målmanden tager bolden), 0x6c50d0 straffe, 0x6c4820 frispark og 0x6c51e0 afspark (tabelfeltet for (4, 2)/(4, 10), sparkeren = nærmeste,
  retningen fra den sidst placerede spiller, sic – 364/364) er porteret; i de første 150 tik står 100 % af spillerne som originalen.
  (2) **sub_6c3010** (målmanden er jager, +0x8eac/+0x8ead) blev aldrig sat; nu som originalen, og jagerne regnes kun igen, når bolden har
  flyttet sig (0x6ba5a5). sub_6f5b80 (tilbage onside) i løkken er et skridt, ikke en teleport. (3) **Boldholderens løb**: uden løbemål
  skriver sub_6bce80 −1, −1 → målet (0, 0) (0x7139f1 – side 0 løber skråt tilbage, side 1 skråt frem: sporet 17/20 % af løbene, porten
  16/17 %; før løb porten på stedet – 101 løb pr. kamp på egen række 6, 87 % uden skridt, nu 29 og 3 %, orig 19 og 4 %); vendingen før løbet
  (0x713a89) og "vend og løb" på eget felt (0x713941) manglede; skridtet ændrer ikke boldholderens retning; 0x7134d8's tredjedel var vendt;
  kun PASS uden modtager sætter handling 9; skytten får 0x6d (0x70388a). (4) **rand = sub_90cfc0**: n < 0 giver n+1..0 (0x90d026), ikke 0 –
  `randOf` rettet (rammer bl.a. 0x7110f5's plads under pres, zonevalget, tempo-rullet, skudvalget). (5) **Pausen** (sub_6bd930): ikke under
  et ventende straffe, uret FORBI 495/990 + tillægstid, uret sættes til 495, afsparket til +0x8eb6 (init_match 0x6b974d: rand(2) ≠ 0 → side 0
  starter), og tikket slutter. **Tal** (samme arbejdstræ uden → med mine ændringer, orig): boldens række 0–11 = 3,7/4,1/4,5/8,0/11,8/15,6/
  19,3/11,9/8,3/4,8/4,2/3,7 → 5,6/4,4/5,3/9,3/10,7/13,0/13,7/12,2/10,4/6,1/5,3/3,8 (5,3/4,9/6,3/9,7/11,1/11,9/12,8/12,2/10,4/6,1/4,7/4,6);
  tredjedele 20,3/58,6/21,1 → 24,7/49,6/25,7 (26,2/48,0/25,7); målmand med bolden 1,00/0,92 → 2,08/1,53 % (2,90/2,28), hans rækker 0/1/2
  side 0 42/55/1 → 67/25/7 (64/28/7), side 1 51/47/1 → 70/22/6 (74/23/3); målmanden får bolden 13,0 → 22,5 gange pr. kamp (30,8; målspark
  7,6 → 8,3, orig 10,2). 380 kampe frø 1: 3,14 → 2,91 mål, H/U/B 48/22/30 → 39/22/39, skud 19,8 → 19,2, på mål 9,9 → 9,0, offside 1,97 → 2,57;
  med `aiMode`: 2,74 → 2,71 mål, 55/24/21 → 46/24/30 (orig 51/23/26; før rand-rettelsen 49/25/27), tredjedele 22,3/49,6/28,1, besiddelse
  57,9/42,1 (orig 54,4/45,6). Hjemmebanefordelen uden tilstanden hvilede på løbene på stedet. **Mangler:** målspark 8,3 mod 10,2 – skud går
  for sjældent forbi og blokeres for ofte (skud → målspark 2,6/5,2, → modstander 3,2/2,0; skudpositionerne passer), målmandens afleveringer
  med modtager 3,3 mod 8,1; boldholderen HOLDER for meget på egen halvdel (række 3–5: 0x10 i 26–31 % af turene mod 7–12 %; også før) og LØBER
  for meget på modstanderens (række 9–11: 27/20/17 løb pr. kamp mod 12/7/4) – sub_7109f0's input; pausens restitution sub_6f5810 og
  +0x1a7-karakteren/returbolden 0x713aed er ikke porteret. Værktøjer: `~/cm0102-engine/tools/{rows,rows_own,gk_stats,gk_how,gk_next,
  run_stall,run_dir,shot_out,shot_pos,setup_check,setpiece_check}.py`.
- 2026-11-11 – **Computerens holdopsætning koblet ind (`GRID_UNKNOWN.aiTeam`, til) og tilstanden slået til (`GRID_UNKNOWN.aiMode`, til):** computerhold
  vælger en af de 45 faste taktikker (0x6e0230; tilstanden før kampen fra 0x6df460; managerens Staff.tac fra world-filen) og fordeler truppen
  (uden skadede/udelukkede/reserver) på dens pladser (0x6e2000); motoren får taktikkens masker, flag, instruktioner og tabel direkte
  (`maskSlot` laver kun målmand/grundposition). 380 kampe frø 1: **3,32 mål · 51/23/26 (= originalen) · skud 24,3 (17,2) · på mål 10,6 (10,3) ·
  hjørner 5,5 (5,0) · frispark (begåede) 6,0 (8,7) · offside 3,9 (6–7) · gule 1,56/røde 0,08 (1,70/0,14) · afleveringer 71 % (72 %)**.
  Næste: for mange skud/mål, frisparkene, offside; udskiftningerne; forlænget spilletid/straffe.

- 2026-11-11 – **Udskiftninger, forlænget spilletid, straffe og menneskets taktik midt i kampen koblet ind (underagent).**
  (1) **Udskiftningerne** (`grid/matchSubs.ts` om subs.ts): bænken er GP'er (plads −1, MATCH_PLAYER::init for alle 20 – samme motivation/rand,
  lige efter starterne; computerens bænk *estimeret*: taktikkens + de ubrugte startere), hold+0x17 = min(ctx.subs, bænken) (0x6dbac0; adapteren
  giver `opts.subs`, standard 3). `restartTick`: menneskets kø/taktik → rand(6) efter minut 60 (0x6c55ce – manglede) → aiRetune → genvalget
  0x6c581f (rand(50) pr. computerhold, 0x6e1090 + 0x6e1aa0) → opstillingen. `treatInjured` = 0x6d0b60 side for side; alle fem udvisninger
  går gennem 0x6cda20 (plads −3, 0x6cdd50 – en markspiller i mål, genvalg med keeperOut). Pladsens masker/instruktioner/tabelplads følger
  pladsen; den indskiftede står på (8, 6) (0x6cdd00). Menneskets hold skifter aldrig selv. 60 PL-kampe: 1,9 skift pr. hold (orig 2,3 – den
  estimerede kvalitet s), median minut 62, båret ud 0,37/kamp. (2) **Forlænget spilletid** (0x6bd930, noten `notes/6bd930-6be710-extra-time-
  shootout.md`): +0x8ed4 = 495/990/1155/1320 (`m.periodEnd`), uret sættes til 990/1155, afsparket skifter, retur 2/3 afslutter tikket (loop.ts);
  `ctx.needsWinner` står for fixture+0x38 (& 2 forlænget, & 1 straffe). (3) **Straffesparkskonkurrencen** (`grid/shootout.ts`, 0x6be520 +
  0x6be710 mode 3): siden = rand(2), skytterne (menneskets liste / 0x6ceb90 med "har sparket", ryddes efter 10), presset v = 2·(200 −
  rand(One on Ones)·(tilbage + 4)) (+rand(2,25v) skal score / +rand(0,75v) kan vinde), S = 0x700bd0(0x33) − rand(v) → 0x702050(…, 3), sudden
  death, slutreglen. **Kontrolleret** mod den instrumenterede original (`match_trace.c` + E-linjen ved 0x6bd930's retur; `oracle/runs/tcup1.txt`,
  88 Liga Cup-kampe frø 1): fixture+0x38 = 0x0403/0x0203/0x0003 (forlænget + straffe), alle 14 konkurrencer med +0x8eb3 = 4 (mode 3, param 3,
  type 0x33), første side 8/6; 21 forlængede, 14 straffe; K i snit 152 (porten 151), S 627 (porten 814 med PL-hold), mål ~69 % (porten 73 %).
  (4) **Menneskets taktik** (`GridMatch.setTactic`, ved næste dødbold *estimeret*): mapTactic → positionstabel, masker, instruktioner,
  taktikbyte og holdflag +0x584 som ved kampstart; 0x6eecb0 for hver. Adapteren: `substitute()` (grænser, kø), `live()` med bænk/subsLeft/gone,
  'sub'/'injury'-begivenheder, minutter for udskiftede, `et`, `pens`, `shootout`. Holdsnak findes ikke i originalen (applyTalk gør intet).
  380 kampe frø 1: 3,46 mål · 53/23/24 · skud 23,9 · på mål 11,0 · hjørner 5,6 · offside 4,25 · gule 1,48/røde 0,11. Soak 2 sæsoner og
  `E2E_ENGINE=original node scripts/e2e.mjs klassisk` grønne. **Mangler:** 0x6e2f20's kvalitet s (resten), 0x6bbb60/0x6bbf60 efter et skift,
  0x6e0230 i omrokeringen, computerens bænkvalg 0x6dbb80, mode 4 (MLS' spillede straffe), golden goal, kommentarerne.
- **2026-11-11 – Kommentaren som originalen (Match_Events).** `grid/matchEvents.ts`: add_event 0x6d6f70, combine_with_previous_event
  0x6d60b0, pick_weather_variant 0x6d5d80, add_event_at_front 0x6d5d00 og opfølgerne (8639/8640/8675) linje for linje – køen på 12
  poster, loggen, tilbagerulningen, flagtabellen engine+0x21e. Tabellen `grid/eventTable.ts` (prioritet, follow-on, report count,
  no rollback, varianternes eff-vægte og navne) genereres af `scripts/build-grid-events.py` fra events_eng.cfg. **Kommentaren er en del af
  kampens tilfældige tal:** hvert kald trækker 0–1 tal i kombinationen, rand(3) for vejret og rand(S) for varianten (> 1 variant) –
  oraklet kalder add_event ≈ 1.430 gange og trækker ≈ 2.850 tal pr. kamp (også i kampe, ingen ser). Verificeret: sporet `cmt2`
  (match_trace.c's nye c/z/C-linjer) afspillet med originalens tal (`scripts/grid-comment-replay.ts`): 51.454 kald, 102.421 tal – alle
  rand(n), indlejrede kald og køens tilstand ens; `tests/gridCommentary.test.ts` (500 kald + motoren). Kaldsteder porteret i motoren
  (`Hooks.comment(id, p1, side1, p2, side2, extra)`): kampstart/afspark 0x6b9b64 (+0x1ca), indkast/målspark/hjørne 0x6cd490, offside
  0x6fa3db, opsamling 0x715a59 og målmandens, "knackered" 0x6c55ce, tillægstid 0x6c587d (mellem holdenes udskiftningsporte –
  `subs.gate(entry, between)`), pausefløjt 0x6bd9c9, 90 minutter 0x6bdc67, slutfløjt 0x6be4cd, +0x8d4c/+0x8d4e i skuddet. GridSim
  (`adapter.ts`) læser køen efter hvert tik (`events.drain()`, passivt – skærmens get_next_event 0x6d78b0 kaldes ikke, som i kampe man
  ikke ser) og laver linjer med `CommentaryLine.ev/v/t2/x`; `ui/matchTexts.ts` viser præcis den variant (ingen egen vælger, `<d>/<N>` =
  extra, `<t2>` = side2/modstanderen). Spil-for-spil (`k: 'pl-o'`) kun med playByPlay (klassisk live-kamp). **Mangler (261 kaldsteder i
  alt, liste med hyppighed: `~/cm0102-engine/notes/6d6f70-commentary-sites.txt`):** afleveringens begivenhed 0x6ffabc (36 % af kaldene) og
  resten af pass/move_to/receive/hold/intercept, skuddet (skudtypen fra 0x700bd0, udfaldet, mål 0x70750b/0x707213 og historierne
  0x717470 i 0x704xxx–0x70axxx, der selv trækker tal), frispark og kort, udskiftninger 0x6e170a/0x6e18be, holdstilen 0x6c5c1c–0x6c6206,
  straffesparkskonkurrencen – de får stadig adapterens *estimerede* linjer (MAP). Vejrets dword engine+0x4756 er `GRID_UNKNOWN.weatherWord`
  = 0 (*estimeret*; oraklets ligakampe har 0 i de to lave bytes). Noter: `~/cm0102-engine/notes/6d6f70-commentary.md`.
- 2026-11-11 – **Skud, blokeringer, boldholderens værdier (underagent; noten `~/cm0102-engine/notes/702050-shot.md`).** match_trace.c har fået
  linjerne H (indgangen til sub_702050), K (keeperværdien 0x700420), B (skudlinjen 0x6cc540 + blokeren +0xf5ae), L (hvert blokeringsforsøg
  0x70dfd0; `RECOMP_MATCH_TRACE_BLOCKRAND=1` giver rand-kaldene indeni som Z-linjer), Q (boldholderens P/R/H/S efter støjen, 0x7133bd via
  rand-krogen) og O (afleveringsmuligheden 0x6c6a30 fra 0x7109f0); `scripts/grid-trace-port.ts` skriver de samme (`ctx.onShot`) og nu også
  facing/busy/momentum pr. spiller. Spor: `oracle/runs/tshot4.txt` (H/B/K/L), `tshot9.txt` (+Q), `tshot10.txt` (+O, 200 kampe).
  Værktøjer: `~/cm0102-engine/tools/{shot_s,shot_line,block_l,shot_rate,carrier_q,passopt,mom_trans,carrier_changes,shot_stop,shot_facing}.py`.
  Fejl fundet og rettet: (1) **blokeringen 0x70e2e2**: `[esp+0x18]` læses, mens rand-argumentet ligger på stakken, så der trækkes
  `r = rand(n)/(d+1)` fra (ikke handlingskoden) – bekræftet med rand-sporet; blokeringer pr. forsøg 34 % → 17 % (orig 22 %), pr. afstand
  0/1/2: 12/19/32 % (orig 13/22/37). (2) **momentum ved driblingen 0x6f29a9**: `fld 0,0; fcomp; je` = min(x, 0) – momentum kan kun falde
  (porten havde max(0, …)): boldholdere med momentum 200 36 % → 13 % af tikkene (orig 16 %), Δ-fordelingen som originalen. (3) **W i
  afleveringsmulighederne 0x6c6eb2**: (kondition + **karakteren +0x35** − 15000)·0,25 – visningens `w35` var 0, så alle vægte var ~1.600
  for lave (median med modtager række 3–5: 333–543 → 1.633–1.952, orig 1.836–2.054; modtager fundet 75–81 % → 79–85 %, orig 83–87 %).
  (4) **den forkerte fod 0x7021d5–0x702258** (sub_713e90, S −= rand(12·(20 − fod))) manglede, og highFlag rulles nu før keeperværdien
  (0x7023a6). (5) **w29 i skudscoren**: sub_700bd0 bruger boldholderens +0x29, som sub_7109f0 lige har skrevet (kan være negativ:
  rand(w29) i 0x7016fc); limen sendte max(0, skøn) – nu boldholderens `space` (q10 for 0x16 48 → −101, orig −54). Tal (380 kampe frø 1,
  før → efter): **mål 3,32 → 2,67 · skud 24,3 → 17,3 · på mål 10,6 → 8,7 · hjørner 5,5 → 4,65 · offside 3,9 → 4,5 · gule 1,56 → 1,19 ·
  H/U/B 51/23/26 → 56/20/23**; frø 2/3: 2,57/2,61 mål, 17,1/17,3 skud, 8,6/8,5 på mål, 56/22/22 og 52/24/23. Spor (200 kampe): skud (H)
  29,2 → 21,5 (orig 21,8), blokeret 10,2 → 4,2 (3,9), S ved skudlinjen snit 325 → 286 (288), boldholderskift til medspiller/modstander
  267/171 (277/186). Tilbage: på mål 8,6 mod 10,3 (porten stopper flere skud i udfordringen 0x6c87e0: 2,1 mod 1,6 pr. kamp; færre
  hovedstød/volleys 0x3/0x18: 4,2/1,6 mod 4,8/2,1), boldholderens P i feltet (række 0 centralt median 519 mod 2.097) og R (−8.190 mod
  −11.951), hjemmebanen (56/20/23).

- 2026-11-11 – **Computerens holdudtagelse som originalen (underagent):** udvælgelsesværdien **0x6e2f20 hele** for klubkampenes flag
  (`grid/roleScore.ts`: omdømme med ankomstfaktor, den opfattede evne/potentiale **0x6e86d0** med spillets frø [0xdd7120] = GameState.seed,
  formen 0x7c1950, kampkaraktererne 0x7c1e30, moral, instruktionerne (første gruppe tester holdflagene, ikke taktikbyten), kondition/skade,
  anfører, dødboldsskytter, trupstatus, genererede spillere, egen klub), **pick_team 0x6dbc50** (`grid/pickTeam.ts`: flagene og deres rand,
  anføreren 0x6e1940/0x6e1cf0, dødboldsskytterne, bænkpladserne med rand(10) og målmanden på plads 12, **0x6e2000 med bænken** – rekursionen
  for de ubrugte, n < k-grenen og ombytningerne med bænken) og `aiTeam.ts` (vores Player → spillerpost/opslag). createGridMatch bruger
  computerens bænk fra udtagelsen og trækker flagenes rand også for menneskets hold (pick_team(…, 1)); adapteren giver dato/frø/managerens
  viste Judging Ability/Potential (Staff.ca fra databasen). Udskiftningernes genvalg/omrokering (matchSubs.ts) bruger nu samme 0x6e2f20
  (`aiTeam.ts` matchRoleScore med kampspilleren, anfører og skytter) i stedet for `estimatedQuality`. **Kontrolleret** mod den instrumenterede original (`match_trace.c`: RECOMP_PICK_TRACE;
  `scripts/pick-trace-eval.ts`, `pick-trace-check.ts`, `tests/roleScore.test.ts`; 400 PL-udtagelser frø 1): 0x6e2f20 **1.415.898/1.415.898**
  kald ens, 0x6e0230 **400/400** samme taktik, de 11 **400/400** og bænken 399/400 ens af originalens egne værdier. Med vores *estimerede*
  opslag (kampstatistik pr. kategori, træningsbelastning 0x62c3d0, kontraktens +0x44/+0x45/+0x3e/+0x3f, 0x8c7260) på originalens spillerposter:
  samme 11 kun 137/400 – de systemer findes ikke i vores spil og afgør meget. 380 kampe frø 1 (med de andre agenters samtidige ændringer):
  2,56 mål · 57/22/21 · skud 17,1 (frø 2 før skiftet: 52/28/21 – H/U/B svinger ±4 mellem frø). **Mangler:** 0x6e1aa0's 0x6e0230 (computeren vælger taktik igen efter hvert skift med 11 på banen og kopierer
  den – også positionstabellen – + 0x6ddab0; 0x6e0230 returnerer altid 0, så kommentaren 0x2007 vises aldrig), 0x6bbb60/0x6bbf60 efter et skift,
  rotationen før vigtigere kampe (+0x1a ≠ 3), 0x8cf880 (udtagelsesregler), omdømmets omregning ved spilstart (*estimeret* ×50), 1:1-parring af
  vores spillere med oraklets. Noten: `~/cm0102-engine/notes/6dbc50-pick-team.md`.
- 2026-11-11 – **Keeperens udfordringstype, Work Rate-floaten, dommer/offside-spor (underagent, fortsat).** Nye linjer i match_trace.c:
  J (dommeren 0x6cfc60 → 0x6e9820 med kalderen), G (straffen 0x6cfcd0), D (udfordringen 0x6c87e0: handling, modstandere i boldens felt,
  fundet/værdi/type), N (offside 0x6cfd70 med kalderen: 0x6fa2b6 aflevering, 0x6fab89 sub_6fa490, 0x7038cd skud); porten skriver dem
  med `ctx.onShot` (kalderen som 0/2/1). Spor `oracle/runs/tfoul1.txt` (J/G), `tfoul2.txt` (+D), `toff1.txt` (+N), `tq2.txt` (Q med
  blokerere og +0x29). Værktøjer `~/cm0102-engine/tools/{judge_j,duel_d,offside_n}.py`. Rettet: (6) **sub_70d690 0x70d9be**: keeperen i
  eget felt får type **1 ved boldhøjde 4, ellers 0x29** (porten og noten havde det vendt; sporet: type 41 ved 0xd/0xc, 1 ved 0x15) –
  testen i tests/gridChallenge.test.ts rettet. (7) **Work Rate-floaten +0xf5 (sub_6ec010 0x6ee1ca–0x6ee231)** = Work Rate + motivationen
  +0x100 − dårlig dag-fradraget/(trunc(Professionalism/2) + 10) + 0,5·X (X = anfører-/trænerleddet, `GRID_UNKNOWN.workRateX` 4,5
  *estimeret* fra R-linjerne); porten brugte den rå værdi, så workRate-loftet +0x116 var ~10 for lavt (median 14 → 25, orig 23); rullet
  bruges i udfordringen (pw), blokeringen og løbene. Gangene 0,9/0,95/1,1 (0x6ee065–0x6ee491) og 0,75 fra 36 år er ikke med.
  **Tal** (380 kampe, frø 1/2/3): mål 2,52/2,63/2,66 · skud 17,1/17,0/17,1 · på mål 8,6/8,6/8,5 · hjørner 4,6/4,4/4,7 · frispark
  (begåede) 6,7/6,8/6,6 · offside 4,5/4,6/4,7 · gule 1,36/1,35/1,32 · røde 0,11/0,10/0,08 · H/U/B 53/24/23, 53/26/21, 57/23/20;
  hjemme/ude-mål 1,56/0,96 (orig frø 1: 1,71/1,04); **afleveringer 692/kamp (orig 688), 74 % rigtige (71 %)** – før W-rettelsen 490.
  **Hvad der mangler:** (a) *på mål* 8,6 mod 9,9–10,5: porten tager lidt færre skud (H) og udfordringen før skuddet stopper flere
  (2,0 mod 1,6 pr. kamp) – skytterne står i tættere felter (3+ modstandere i feltet 33 % mod 16 % ved 0x6d); (b) *frispark* 6,7 mod 8,7:
  dommeren vurderer 100 gange pr. kamp mod 131 – næsten alt i modtagelsen (0x6f7974/0x6f7acc): ved 0xd (bold på jorden) står der en
  modstander i modtagerens felt i 22 % af kaldene mod 33 %, og udfordreren går ind i 18 % mod 24 % (positioner uden bold; konditionen i
  laboratoriet er 10000 mod oraklets ~8400); (c) *offside* 4,5 mod 6–7: linjevogteren dømmer som originalen pr. afleveringer forbi linjen
  (26–27 %), men porten afleverer sjældnere forbi linjen (9,2 mod 16,2 pr. kamp ved almindelige afleveringer, sub_6fa490 15,1 mod 21,1) –
  forsvarslinjen står 0,15–0,25 række dybere ved samme boldrække; (d) *kort* følger frisparkene (gule pr. frispark 0,20 som originalen);
  (e) boldholderens P i feltet er stadig lavere (afleveringsvægt med modtager række 0 centralt 426 mod 1.021, modtager fundet 73 % mod 79 %).
- 2026-11-11 – **Udtagelsens input fra spiltilstanden + omrokeringens taktikvalg (underagent; noten `~/cm0102-engine/notes/cm-player-data.md`).**
  `src/game/cmPlayerData.ts` (kun original DB i ægte tilstand, egen deterministisk talrække – spillets rng og zonemotoren røres ikke) holder
  originalens data, som 0x6e2f20 læser: **PlayerStats 0x7c0d70** (kategori 1–6 pr. spiller: venskab/liga/pokal/Europa/landskamp/klub i alt,
  32-bytes posterne som `Player.cmStats`, formens fem nibbles `Player.cmForm`, spillets karaktersnit `GameState.cmRatingAvg` fra 680/100),
  snittene **0x7c2150/0x7c1e30** (karakter trukket mod standarden under 20 kampe, point pr. kamp), arkiv/nulstilling **0x7c5fe0** ved klubskifte
  (state.ts setClub) og sæsonslut (season.ts); **kontraktens tællere 0x4ca6d0** (+0x3d, +0x3e/+0x3f kampe i træk uden/med tilfredsstillende
  spilletid med originalens rand(30)·2, +0x44 via 0x4cb0a0/0x4cb250 og ±3 med rand(21 − Ambition); `Player.cmContract`, ny kontrakt 0x4cf720);
  **spilstartens omdømme sub_535a80 0x536270–0x536ec6** (manglende omdømme udfyldes, ×50 – bekræftet, `Player.cmRepMem`); Free Role fra databasen
  (`CMRatings.fr` → `Player.cmFree`, spillerpost +0x1a; positionerne beholder 1 som i originalens spor); klubbernes/landenes rå omdømme
  (`world.cmRaw`, alle tre world-filer genbygget, +58 KB); Loyalty/Professionalism i anførervalget; **taktiklistens statistik 0x896290**
  (`GameState.aiTacticStats`, efter gittermotorens kampe mellem to computerhold, springes over med et menneske; listen bruges af 0x6e0230).
  Matchsubs: **0x6e1aa0** med 11 på banen vælger computeren taktik igen (0x6e0230, flag 0x8c1, uden kampspiller), kopierer den (masker,
  instruktioner, taktikbyte, holdflag, positionstabel) og kører 0x6ddab0 før 0x6e2000; **0x6bbb60** (samspillet engine+0x1ce med originalens
  rand(20)/rand(7000)/rand(6)/rand(Professionalism), 0x6ebd70 = `captainBase`) og **0x6bbf60** (mandsopdækningens mål) efter genvalget, udvisningen
  og behandlingen. **Kontrol** mod den instrumenterede original (match_trace.c: `RECOMP_PD_TRACE=1` → PW/PS/PF/PX/PR-linjer; kørsel
  `oracle/runs/pd2-pick.txt`; `scripts/pd-trace-check.ts`): posterne efter 0x7c0d70 **103.692/103.696** ens, udvælgelsens opslag 0x7c1e30
  **3.712.901/3.728.313** (resten: arkiveringer, sporet ikke viser), formen 0x7c1950 **1.242.771/1.242.771**, kontraktens +0x3d/+0x3e/+0x3f for
  dem, der spillede, **145.088/152.312** (resten: venskabskampenes omdømmespring 0x4ca7bc og kamptruppen uden for de 50) og for de øvrige
  135.341/146.522. **Udtagelsen** (pick4, 400 PL-udtagelser, `EST_KEEP` i pick-trace-check.ts): med de estimerede input 137 samme 11 →
  med statistikken som originalen **199** → + kontraktens tællere **240**; tilbage er træningsbelastningen/skaden (med dem: 334), kontraktens
  flag/+0x44 og arbejdstilladelsen (kun belastningen estimeret: 282; kun historikken: 382, alt ens 375). **Mangler:** fitness-modulet
  0x62c3d0/0x62c590/0x62ed70 (31-bytes post, dagligt, 0x62c680), kontraktflagene +0x45 og +0x44's startværdi (0x5ce2d0 m.fl.), trupstatus for
  computerens spillere, −2-kampene (reserver, kategori 2/3 med rand(9)), landskampenes statistik (international.ts går ikke gennem applyMatchResult),
  0x8c7260; samspillet bruges endnu ikke af kamp-CA'en 0x6ec010, og init_match kalder ikke 0x6bbb60/0x6bbf60 i porten.
- 2026-11-11 – **Kommentarkøens kaldsteder (sub_6d6f70) koblet til motoren.** Før 11 af 261 kaldsteder (≈ 800 kald/1.550 køtal pr. kamp),
  nu ≈ 1.376 kald og 2.747 køtal pr. kamp mod originalens 1.428/2.841 (40 PL-kampe, frø 1; `npx tsx scripts/grid-comment-freq.ts 40 1
  <udtræk.json>` med `~/cm0102-engine/tools/cmt_extract.py` på et nyt spor `oracle/runs/cmt3.txt` – identisk med cmt2, oraklet er
  reproducerbart). Koblet med originalens argumenter og på originalens sted i kontrolflowet (og de tilfældige tal, der kun vælger kommentar):
  afleveringen sub_6fad40 §5.7–5.9 (0x6fce73–0x6ffae3: "i venstre forsvar …" med rand(20)/rand(3)/rand(2), retningsflagene, typens begivenhed
  for alle 16 typer i springtabellen 0x700250, rand(4) for 9/0x5b, E+0x54 = 0x211f) og buh 0x6fca63; boldholderens løb sub_6f09f0 (området
  0x6f0e7a, TAKE_ON 0x6f1291, hele 0xf/0x11/0x12-træet 0x6f2ba2–0x6f39aa med rand(dribling)/rand(30)/rand(3)/rand(2), tabt bold 0x6f3a27,
  opsamlingen 0x6f402e/0x6f40d9 med engine+0x1cd, buh 0x6f2912), forseelsen i løbet (0x6f145d–0x6f1e21: kortenes tabel 0x6f4354, straffeappel,
  skytte/frisparkschance, offerets reaktion) og sub_716e10 react_to_foul_decision (temperCheck 5/4/2/2/1, kort uden offer) + sub_716c90;
  udfordreren vinder i løbet/afleveringen/skuddet med hver sin kopi (feltappel rand(50) i tre tabeller, typens begivenhed med rand(6) i
  afleveringen/skuddet, "flot forsvarsspil" rand(20) i løb/aflevering/modtagelse/holdebold/opsnapning, BALL_GOES_LOOSE rand(7)); modtagelsen
  sub_6f6c00 (C vinder, hovedstødsduellen efter Jumping +0x2e, brystet, MOVE_ONTO_PASS m.fl., +0x1a7 "første gang", buh); holdebolden
  sub_70ec80 (WAIT/HOLD_OFF/hjørneflaget, buh); opsnapningen sub_6f5c30 (SCATTER/GOOD_INTERCEPT/GOALIE_CATCH/KEEPER_PUNCHES/SEMI_INTERCEPT/
  HEAD_IT); GREAT_FIRST_TOUCH 0x713acd; computerens udskiftninger sub_6e1090 0x6e1691–0x6e18be; holdstilen sub_6c54a0 0x6c5b71–0x6c6212 (med
  engine+0x1d2/+0x1d4); fordelen 0x6b9da1/0x6bad01/0x6bad31. Rettet på vejen: +0x198 sættes efter løbet (0x713961), sub_6f09f0 får arg4 =
  frit løb og arg5 (0x713b67), sub_6cb650 i pass.ts stod vendt (= {0x25, 0x2a–0x32, 0x60, 0x61}), +7/+8/+9 (hovedstødsdueller) tælles,
  ×0,85/+300-bonussen kun i løbet, afleveringens udgave kun +6. Adapteren: kort fra de koblede steder og computerens udskiftninger har ikke
  længere den *estimerede* linje (YELLOW_CARD/…/SUBSTITUTION står i køen). **Sæsontal** (380 kampe frø 1/2/3, før → efter): mål 2,52/2,63/2,66 →
  2,60/2,52/2,61 · H/U/B 53/24/23, 53/26/21, 57/23/20 → 52/26/22, 50/25/24, 51/26/23 · skud 17,1 → 17,5 · på mål 8,6 → 8,7 · hjørner 4,6 → 4,8 ·
  frispark 6,7 → 7,1 · offside 4,6 → 4,3 · gule 1,34 → 1,47. Rækkefølgen pr. tik mod originalen (SEQ=<kamp>, samme hold): kickoffens
  START_MATCH/START_GAME_* er ens, derefter skilles kampene ved første beslutning (originalen TURN, porten et løb/en aflevering) – en
  tilstandsforskel, ikke kommentarens. **Mangler:** skuddet sub_702050 (skudtypen 0x700bd0's begivenhed [esp+0x6a0], udfald, mål, redninger,
  0x717470-historierne – ≈ 45 kald/kamp), straffesparkskonkurrencen, forseelserne i afleveringen/modtagelsen/skuddet/holdebolden/opsnapningen
  og resten af sub_6bac40 (fodret som 'other' uden kommentar), hands-grenene, 0x2168-appellerne og buh/klapsalver ved udskiftning (kræver
  engine+0x8ebb ≠ 0), dykindberetningen og "10 yards"-reglen. Ydelse: ~180 ms pr. kamp mod ~100 ms (alle ændringer i arbejdsmappen).
- 2026-11-11 – **Originalens konditionsmodul injury.cpp porteret (underagent; noten `~/cm0102-engine/notes/cm-fitness.md`).** `src/game/cmFitness.ts`
  (funktionerne) og `cmFitnessGame.ts` (koblingen) – kun original DB i ægte tilstand, egen deterministisk talrække (spillets rng og zonemotoren
  uændrede). Posten pr. spiller `Player.cmFit` (31 bytes: dato, Fitness +8, kampkondition +0xa, træthed +0xc, skaden 48 bytes, tilbagevendende
  type/niveau, seneste type, træningsbelastning), `GameState.cmFitStart`/`cmOutbreaks`. Porteret: **0x62c680** (dagens opdatering, doven: skadet/
  genoptræning/fuld træning/sommerpause med ferie og genoptræning efter landets sæsondatoer 0x669bd0 – tabellen 0xb63d60 målt i oraklet, blødt
  loft over 7000/9000/9850, kampkonditionen +500/dag dæmpet af trætheden), aflæsningerne **0x62c590/0x62c510/0x62c400/0x62c3d0/0x62ed70**,
  **0x62c2f0** (trætheden −13/−rand(13) om dagen, 0x5ce2d0), **0x62bd10/0x62c080** (efter kampen: kampkonditionen = slutkonditionen, trætheden +
  (10000 − kondition)/100 + minutter, ½ i venskabskampe, ·1,25/·2 efter alderen; de ubrugte udskiftere med), **0x62be00** (kampens knocks –
  gittermotorens 0x6d0980 kalder `globalThis.cmKnockHook`, én linje i gridMatch.ts), **0x62d140/0x62d250/0x62e500/0x62e700/0x62e820/0x62e9e0**
  (skadetypen af 82 typer, længden efter fysioterapeut/alder/Injury Proneness, tilbagevendende skader og deres behandling, karrierens slut,
  sygdomsudbrud), **0x62b7b0** (dagligt: træningsskader på hverdage for max(10, spillere/150) tilfældige, med tab af Acceleration/Pace/Agility),
  spilstarten **0x62cf70 → 0x5cc850 (fra databasens 1/1) → 0x62a920**. Spillets egen kondition (+9 + NF/2 om dagen) og skader (sim.ts injure,
  landskampe, venskabskampe) bruges ikke længere i de spil: `Player.condition`/`Player.injury` (nøglen `cm<type>`, i18n `injury.cm0..81` på en/da)
  sættes af posten (0x62c590/0x62c400) før kampene, efter kampene og dagligt for menneskets og de skadede. Computerens udtagelse (aiTeam.ts
  roleDataOf) læser 0x62c590/0x62c3d0/0x62ed70 af posten. **Kontrol** (`scripts/fit-trace-check.ts` mod `oracle/runs/fit1.txt`, ny
  `RECOMP_FIT_TRACE` i match_trace.c, frø 1, 330 dage): 0x62c680 **1.255.873/1.255.873** (+ skadede 83.002/83.002, landsholdsspillere i sæsonen
  306.824/306.824, i sommerpausen 42.853/46.903 – landsholdsopholdet staff +0x24 er ikke porteret), 0x62c2f0 **2.230.772/2.230.772**, 0x62bd10
  **220.372/220.372**, 0x62c080's tillæg **217.226/217.226**, 0x62be00 **23.211/23.211**, 0x62d140 6.620/6.698, skadens længde 6.886/6.890.
  **Udtagelsen** (pick4, 400 PL-udtagelser, samme 11): de estimerede input 137 → statistikken 199 → kontraktens tællere 240 → **trætheden og skaden
  som originalen 334** (bænken 257, alt ens 237); tilbage er kontraktens +0x44/+0x45 (med dem 382, alene estimeret: 290) og 0x8c7260 (343 med
  historikken, 400 med begge). Langtidstest 2 sæsoner (original, ægte): ingen fejl. **Mangler:** landsholdsopholdet (+0x24 → 0x76e040), club
  +0x1db, menneskets træningsskemaer (standard 68/48), byten 0xae2d0c +0xa; gittermotoren starter stadig med `100·max(60, Player.condition)`
  (originalen 0x62c590 rå i MATCH_PLAYER::setup 0x6eb026 – motorens fil), adapterens slutkondition er i hele procent; zonemotorens kampe har
  ingen knockliste (en skadet får en *estimeret* knock). Kontraktflagene +0x45/+0x44's start (0x5ce2d0), trupstatus for computerens spillere,
  reservekampe og 0x8c7260 er ikke lavet.
- 2026-11-11 – **Skuddet sub_702050 hele vejen (takeShot.ts + shotParts/R2–R7, story.ts), forseelserne uden for løbet, straffesparkskonkurrencen,
  den sete kamp (engine+0x8ebb) og adapterens sidste *estimerede* linjer.** Noten `~/cm0102-engine/notes/702050-shot-commentary.md` (+ fouls-outside-run.md,
  4782-4786-counters.md, 717470-stories-block.md, 6be710-8ebb-tenyards.md). **Skuddet** er oversat instruktion for instruktion fra 0x702050 til 0x70a5a8
  (prologen, den forkerte fod, keeperen 0x700420, udfordringen 0x6c87e0 med flag9 = keeperens tilstand, knock-tjekket 0x6cfe10, skuddets egen
  forseelseskopi 0x7026c2–0x702f1a, FINDS_A_GAP/IN_CENTRAL_ATTACK 0x70354d, skudtypens kommentar med fod-/keepervarianterne 0x70362d–0x703883,
  offside på en anden angriber – **rand(500) = 0 giver straks offside, ellers venter hændelse 8 (porten havde det vendt)**, skudlinjen med
  blokeringens kommentarer 0x70dfd0 (BLOCK_SHOT/RICHOCHET/WALL/CLEARED_OFF_LINE …), resultatkoden, karaktererne og tællerne +0xa/+0xb/+0xd,
  langskuddets spillerture 0x7103e0, keeperen ude af position, spændingen engine+0x4786, afbrænderne med pres-/historiekæderne, målet med
  GOAL_SCORED/GOAL_ONE/SCORED_PENALTY/WINNING/EQUALISER …, ILLEGAL_*/GOAL_DISALLOWED (mål med param 2 annulleres), stillingen +0xf5bd tælles i
  skuddet 0x708a31, holdhistorierne 0x6d4b70, SILENT_* (klub +0x53 → land +0x77 = 8: de engelsktalende lande), redningerne PARRY/TIPPED/HELD
  med keeperens busy og RESTART_CORNER, omspark param 5/6). sub_700bd0 giver nu skudtypens begivenhed (a3) og frisparkets rand(3). sub_717470
  (bytetabellen 0x717c4c) og 0x6d4b70: mediehistorikken spørges med nyhedstypen −1 og er altid tom – tallene trækkes stadig. **Limen:**
  +0x198 sættes ikke før skuddet, GREAT_FIRST_TOUCH før skudscoren (0x713bf9), param = sub_6bba80 (1/2), a5/a6 = sub_6bcbd0's to største
  pressere; engine+0x1a7 nulstilles efter boldholderens valg (0x71065f) og i sub_6f0970 – **GREAT_FIRST_TOUCH 32 → 9,3 (orig 8,8)**;
  engine+0x4782/+0x4786 og +0xf5aa/+0xf5a6 i alle skrivere (take_ball, løbet, opsnapningen, modtagelsen, afleveringen, sub_6c54a0, konkurrencen).
  **Forseelserne** ('pass', 'receive', 'receiveR', 'hold', 'shot' i foul(), handsFoul for modtagelsen/opsnapningen/blokeringen, sub_6bac40
  som originalen med *_PAST_TENSE, sub_6bb8d0 agitateTeam overalt; TICKING_OFF bruger sværheden, ikke arten), avisens udvisningshistorie
  0x6f17c2/0x6fb8bd (ingen kommentar), **"10 yards"** 0x717144 (engelske turneringer). **Straffesparkskonkurrencen**: 0x2005/0x2006/0x2004,
  køens +0 gemt i engine+0x8ea4, skuddet via takeShot med param 3. **Den sete kamp** (engine+0x8ebb = ctx.watched, adapteren: menneskets kamp med
  kommentar): straffeappellen 0x2168 på seks steder, buh/klapsalver ved udskiftning (+0x33), BOO_OFF_PITCH/SILENT_WON_MATCH ved slutfløjt,
  territoriet ved poss −1; usete kampe er bit-identiske med før. **Adapteren**: mål-, rednings-, afbrænder-, blokerings- og straffesparkslinjerne
  kommer fra køen (SEM: goal/save/wide/shot-blocked/shootout-end), ingen *estimerede* oveni. **Kampstart**: samspillet 0x6bbb60(0/1) og
  mandsopdækningen 0x6bbf60 (init_match 0x6b8bc5–0x6b8bd5, matchSubs.ts kickoffSetup) og konditionen fra 0x62c590 (cmFitness.ts), når spillet har
  konditionsmodulet. Limens rand(8) i tillægstid efter mål er væk (skuddet skriver ikke +0x8eb7). **Ydelse** (samme resultater): buildOrder slår
  pladserne op én gang, zonevalget bygger feltlisten én gang – 100 kampe 14 s → 12–13 s (tsx). **Kommentaren** (40 PL-kampe frø 1): 1.383 kald/2.763
  tal pr. kamp (orig 1.428/2.841); skudtypens kommentarer 15,6 (20,1), GOAL_SCORED 2,7 (2,9), GOAL_ONE 1,6 (1,9), SHOT_HEADER 4,2 (4,8), RICHOCHET 2,5 (3,3),
  FINDS_A_GAP 1,5 (2,9), GOOD_SAVE_NOT_HELD 1,9 (2,6), PARRY 1,9 (2,0), HELD 0,9 (0,9), TIPPED 0,7 (0,9), HAND_BALL 1,8 (1,7), YELLOW_CARD 1,8 (1,6),
  RESTART_FREEKICK 6,7 (7,5), RESTART_CORNER 4,2 (5,3). **Sæsontal** (380 kampe frø 1/2/3, før → efter): mål 2,60/2,52/2,61 → 2,78/2,69/2,76 · skud
  17,5/17,4/17,5 → 17,3/17,4/17,5 · på mål 8,7/8,6/8,7 → 9,7/9,5/9,8 · hjørner 4,9/4,8/4,7 → 4,7/4,9/4,8 · frispark 7,2/7,0/7,1 → 7,1/6,9/6,7 · offside
  4,3/4,4/4,3 → 3,8/3,9/3,6 · gule 1,44/1,52/1,46 → 1,47/1,41/1,41 · H/U/B 52/26/22, 50/25/24, 51/26/23 → 51/25/24, 52/22/26, 52/22/27. **Mangler:**
  målenes tællere +0x3d…+0x45/debut +0x30 fra PlayerStats (MATCH_PLAYER::init 0x6eb1b4–0x6eb41a; nu −1000/0), +0x1/+0x2, klubtype-kommentaren 0x20f5
  i forseelserne, Comp_Stats-løbene (8619–8623), tilskuernes sange 0x6c6279 (klub-id'er/regioner), samspillets læsning i kamp-CA'en 0x6ec010
  (0x6ec3c1 ganger kaptajnsleddet [esp+0x18] – det led findes ikke i portens matchCa), landingens tre forseelsesblokke sub_6c9cd0 (stadig 'other'),
  straffepletten (originalen lader bolden ligge på forseelsens felt), WINS_BLOCK_TACKLE 13 (20) og PICK_UP_FREE_BALL 131 (148) er tilstandsforskelle.
- 2026-11-12 – **Kontraktens klager/tilfredshed og arbejdstilladelsens historik (underagent; noten `~/cm0102-engine/notes/cm-permit-contract.md`).**
  Nyt spor `RECOMP_CT_TRACE` i match_trace.c (kontrakterne før/efter 0x5ce2d0, 0x867700/0x8674e0/0x867520 med kaldested, rand i kontraktdelen,
  historikken, 0x4cb250's input og resultat), kørsler `oracle/runs/ct1–ct3`. **0x4cb250 porteret helt** (`unhappyCore`, flagene 4/0x10 og alle
  udgange): **152.131/152.131 kald ens** (`scripts/ct-trace-check.ts`); fejl rettet i både 0x4cb250 og 0x4cb0a0 – `fdivp st(1)` efter `fxch` giver
  (+0x3e + 4)/G og (+0x3f + 5)/x, ikke omvendt. 0x867700/0x8674e0 (`cmFlagSet/Clear`, uden transferønsket). 0x5ce2d0's kontraktdel: +5 om dagen
  for professionelle uden klager (R1 – forsæsonens hop til 100), skade > 14 dage, status 7 → −50 og 0x10, rydningen efter +0x3f, klubtabellen
  [0xae2d14]+5 ugentligt (`cmContractDaily`, sim.ts newDay). **Arbejdstilladelsen 0x8c7260** (`src/game/cmPermit.ts`): 0x8c7560/0x53d740 (britiske
  lande, EU = nation.dat +0x7f = 2 + Schweiz [0x9cf4ac]), spilstarten 0x8c6e60 (89 poster i oraklet, 83 hos os), kampene 0x8c39f0, klubskifte
  0x8c7e20 (setClub), naturalisering 0x8c7330 → roleScore's historik (aiTeam.ts). World-filerne (3.9.60/65/68) har nu staff +0x1e (`n2`, anden
  nationalitet) og +0x3e (`j`, kom til klubben) → `Player.cmNation2/cmJoined`. **Udtagelsen** (pick4, originalens input, `EST_KEEP`): 334 →
  historik 343 → kontrakt 382 → begge 400 (uændret; de nye porte er kontrolleret funktion for funktion). Med originalens input men én ting ændret:
  trupstatus = 2 for alle 154/400, +0x45 = 0 343, +0x44 = 0 361. **Mangler (størst først):** trupstatus for computerens spillere 0x83cb40
  (Shortlist_Manager – 40 pladser, 0x6e2000, transferlistning; vi bruger Player.squadStatus), resten af 0x5ce2d0's klager (kontraktforlængelse,
  løn, medier, relationer, stemningen +4), transferønsket 0x4d8610, historikkens ældre sæsoner, reservekampe (−2) i historikken. Opgave 3's
  konditionsdele (landsholdsopholdet +0x24, club +0x1db, fysioterapeutens tre pladser, menneskets træningsskemaer, 14/7) er ikke nået.
- 2026-11-12 – **Låsetrin (lockstep) mod den instrumenterede original + 23 oversættelsesfejl rettet.** Værktøjet: `match_trace.c` har fået nye
  linjer (kun tilføjelser): `RECOMP_MATCH_TRACE_RAND=1` → hvert `rand` 0x90cfc0 i en sporet kamp som `r <n> <returadresse> = <resultat>`, ved
  M-dumpet `EN` (hele motoren, 0xf700 bytes), `RS`/`RN` (staffpost + land), `KN` (landene i 0x6c6a60), `RL` (playmaker/target man via
  sub_897dc0), `OF` (dommerposten [engine+0xf5b6]), `FX`/`CP`/`CL` (kamp, turnering, klubber); `RECOMP_MATCH_TRACE_FULL=<K>` → `XE` (hele
  motoren efter T-linjen i de første K tik); `RECOMP_MATCH_TRACE_PO=1` → `PO` (afleveringsmulighedens W/kort/lang + rammen ved 0x6c82c2). Kørsler
  `oracle/runs/ls1…ls7.txt` (frø 1, 45 dage, de første 4–8 PL-kampe; samme tal med og uden instrumentering). `scripts/lockstep.ts` (+ CLI
  `scripts/grid-lockstep.ts <spor> [kamp] [tik]`): bygger spillerne af originalens poster (`playerOf`, postbytes = Player.attrs, `recRaw`), sætter
  hele MATCH_PLAYER-tilstanden, taktiktabellerne (P/I), mandsopdækningens mål (+0x5bf), holdflag, motorens felter, dommer, vejr (engine+0x4756),
  banen (engine+1), turneringens omdømme, roller og lande ind i toppen af tik 0 (`ctx.expose` giver limens lokale tilstand) og fodrer originalens
  tal: hvert kald skal have originalens n (rand(|n| > 0xffff) med det indre kald 0x90d073 forbrugt), alle tikkets tal skal bruges, T-linjen
  og (LOCKXE=1) alle spillerfelter mod XE-dumpet sammenlignes efter hvert tik, PO-linjerne pr. kandidat. Ved afvigelsen: originalens
  kaldsted, portens stak (LOCKHIST=n) og forskellene. `tests/gridLockstep.test.ts` med `tests/fixtures/lockstep-pl1.txt.gz` (53 KB, kampen
  299–1873, tik 0–10). **Rettet (adresse):** rand(|n| > 0xffff) med det indre kald (0x90d00d–0x90d09c, randOf); markeringens "egen halvdel"
  er BOLDENS (0x6ba28e sub_714d00); zonen: k-testen før det taktiske felt (0x71558d–0x715873); rul-loftet ftol(kond·float32 0,0025)
  (0x6f44a7); hele sub_6f4aa0 (busy < 0 → 0, karakterens vedligehold med rand(1500)/rand(75)/rand(500)/rand(1000)/rand(150)/keeperens –
  før kun busy og agitation); søjledriften læste en gammel visning (sub_715f50, +0x10a); afleveringsfejlen D⁴ (0x6fadf3, før D³); knock-tjekket
  ved afleveringens kilde altid (0x6fb512) og ved modtagelsen (0x6f72fe, med `face` som kode, sic); udfordringens multiplikator i float32
  (0x6c8964–0x6c8b3c) og D (0x6c88ae); sub_6f4600's taktikbit 2 i presset (sub_6bcbd0, visningen var altid false); boldholderens +0x29
  skrives af sub_7109f0 selv (0x711150/0x7111e9, limens udgave uden mellem-ftol/rand og ved dødbolde fjernet); +0x1 = afleveringer forsøgt
  (0x6fcac5, −1 ved offside 0x6fa42c; sub_6f55c0's "> 50" læser den – ikke en skade), +0x2 nåede frem (0x6f06dc), +0x13 offside (0x6fa424),
  engine+0x1a4 i take_ball (0x6f0690); sub_6f55c0's grundværdi med aktuel motivation og Dirtiness; float32-felterne +0x4d/+0x59/+0x1a2
  (alle skrivninger afrundes) og afstandstabellen 0xa15e44 som float32; konditionsdrænets konstanter 6/11, 4,2/11, 1,8/11 (0x6f5756–0x6f57b7);
  modtageren vender sig ikke ved boldhøjde ≥ 4 (0x6f6e22); afleveringsmulighederne: turneringens omdømme (0x6c6fc6, før null), K i float32 og
  efter staffpostens land (0x6c6a54, før holdets), keeperleddet −2000 − 5000·d (0x6c79a2, før 25000·d), modtagerens busy > 1: −50·(cr+4)·b²
  (0x6c821f, før et aldrig sat felt og 10·), playmaker/target man (0x6c7032, ctx.roles); de dovne situationsfelter (freeRun, facingGoal,
  runTarget trækker tal først, når sub_7109f0 bruger dem); udfordringens ord [esp+0x70] klemmes til 0 (0x711162); spillerpostens interne
  egenskaber med fortegn (sub_6bce80 0x6bd188: rand(dribling) kan være negativ – recByte giver den interne værdi, i spillet *estimeret* af den
  viste); den angribende stå-eller-løb-regel (0x7149a1–0x7149f5, var vendt); "længst fremme" +0xf596/+0xf59a (sub_6cd660 i toppen af tikket,
  kun opad ved skridt 0x6f3b8f) i forsvarets step-up (før de aktuelle positioner); randS kalder rand med det negative n. **Låsetrin:** kamp 0
  (299–1873) er identisk i **9 tik / 7.147 tal** (tilstand, T-linjer, XE-dump og afleveringsmuligheder), kamp 1 3 tik; kamp 2–7 skilles i tik 0
  efter 80–500 tal. **Tilbage (første afvigelser):** kamp 0 tik 9: step-up'ens "længst fremme"-angriber står i originalen på række ≥ 10
  (en positionsforskel uden tal-forskel tidligere i tikket); kamp 3/7: knock-tjekket 0x6cfeb8 slår spillerens aktuelle skade op i
  konditionsmodulet (0x62ed70 → K = 6, 0x62ec00, rand(25) fordobler sværheden) – ikke i porten; kamp 2/4/5/6 ikke undersøgt. Spillets data
  (ikke motorens): vejret engine+0x4756 er 0 i de fleste af oraklets kampe (GRID_UNKNOWN.weather = 3), de interne postværdier, roller og
  spillernes lande findes ikke præcist i spillet. Testene gridChallenge (randS' yderpunkt), gridMarking (boldens halvdel) og gridVision
  (float32-tabel) rettet, fordi de kodede de gamle regler.
  **Sæsontal** (380 kampe frø 1/2/3; mine motorrettelser alene oven på 0ef596e, uden den anden agents spilændringer): mål 2,78/2,69/2,76 →
  2,14/2,10/2,21 · skud 17,3/17,4/17,5 → 14,8/14,6/14,5 · på mål 9,7/9,5/9,8 → 7,7/7,6/7,7 · hjørner 4,7/4,9/4,8 → 4,5/4,3/4,3 · frispark
  7,1/6,9/6,7 → 7,0/6,5/6,5 · offside 3,8/3,9/3,6 → 3,9/3,8/3,7 · H/U/B 51/25/24, 52/22/26, 52/22/27 → 52/25/22, 47/25/28, 46/27/27. Rettelserne
  er verificeret mod originalens tal, men laboratoriets input er stadig skøn – de interne postværdier alene tager 0,26 mål (med den viste
  værdi 2,40); vejret (3 mod oraklets typiske 0), roller, lande og skaderne i knock-tjekket er de næste kandidater, før tallene kan vurderes.
- 2026-11-12 – **Computerens trupplan 0x83cb40 (trupstatus), 0x6e6340, managerblokken 0x1000, konditionens sidste dele og de interne værdier
  (noterne `~/cm0102-engine/notes/83cb40-squad-plan.md`, `6e6340-plan-score.md`, `cm-fitness.md`, `cm-internal-attrs.md`).** **0x83cb40 porteret**
  (`src/game/cmSquadPlan.ts`: pladserne 0x83c090 – 40 pr. klub, maskerne pr. formation 1..9 – grupperne, truppens filtre, 0x6e2000 for gruppe A/B/C
  med 0x6e2f20, de øvriges lån/salg/fritstilling, nøglespilleren af 0x6e6340 mod de andre, pladsernes indehavere og vurderingen; 0x7bca90
  styrkemålet, 0x5986b0 økonomien, 0x5cccd0's daglige port) med `cmSquadPlanGame.ts` (spilstarten 0x83a1b0 for alle klubber i aktive ligaer,
  dagligt efter datoskiftet, managerskiftet 0x84abe0 i board.ts). Trupstatus står nu i kontraktens +0x4f (`Player.cmContract.b4f`, som
  roleScore/0x4cb250/0x5ce2d0 læser via `statusCode`) og i `Player.squadStatus` for computerens klubber; menneskets valg skriver også +0x4f.
  World-filerne har `cmRaw.clubStat` (club.dat +100 status, +119) og `cmRaw.compRep` (club_comp.dat +105) – kun tilføjet, resten byte-ens.
  **0x6e6340** (`engine/grid/planScore.ts`, underagent) 75.752/75.752 og 400.000/400.000 kald; **0x6e2f20's managerblok 0x1000** (`roleScore.ts`)
  – planlæggerens 0x6e2f20 379.124/379.124 for computerens klubber. Nyt spor `RECOMP_SQ_TRACE` (match_trace.c, SA/SP/SV/SJ/SR/SB/SQ/SZ) og
  `RECOMP_PS_TRACE`; **0x83cb40: 4.472/4.474 kald helt ens** (sq4, 60 dage; trupstatus 23.213/23.234) af originalens input (`scripts/sq-trace-check.ts`);
  de to er menneskets klub i overtagelsens kald. **Udtagelsen** (pick4, 400 PL-udtagelser, `scripts/pick-trace-check.ts`, alt andet fra originalen,
  én ting estimeret): trupstatus 154/400 (= 2 for alle; med porten lig originalens → 400), +0x44 361, +0x45 343, historikken 382, kontraktens tællere
  330, kampstatistikken 213, belastningen/skaden 282; alt fra originalen 400/400 (bænk 399). **Konditionen** (underagent): landsholdsopholdet
  staff +0x24 (= landsholdets *klub*; slutdatoen fra 0x76e040's række, sat af 0x76bab0 – `onIntlDuty` i international.ts) → sommerpausen
  46.903/46.903; club +0x1db = Europa-turneringen (326 CL, 328 UEFA, 330 Inter-Toto; −1 ingen – `cmClubEuro`); fysioterapeuten = bedste af club
  +0x1cf's tre; træningsbelastningen 0x8b4f60 (skema → 68/80/48/0; computerens 50). **Player.cmInt** (underagent): originalens 18 interne
  egenskaber (s8, spillerpostens rækkefølge +0x1e … +0x43, `CM_INT_OFFSETS`) – præcist ved spilstarten (163/163 spillere mod sporet); i sæsonen
  holdes de faste og de viste regnes af dem (`cmIntSync`) – originalens træning (TRAINING_MANAGER 0x8b1750/0x8b2be0) og udvikling (0x5ce2d0
  0x5d38f9–0x5d578d) er ikke porteret; playerRecord (aiTeam.ts) bruger cmInt. **Mangler (størst først):** transferlistningen fra planen (0x842320
  skriver kun +0x4e; transfers.ts' egen AI-listning `aiClubTurn`/sæsonslutningens udsalg skal slås fra i ægte tilstand med den originale database,
  og +0x4e bit 1/2 skal drive Player.listed/loanListed – men will.ts' transferønsker bruger også Player.listed, så de skal skilles ad først),
  reserve/førsteholdet 0x4cc0b0/0x4cc0f0 (staff +0x5e → Player.reserves; originalens pick_team udelukker ikke reserverne), B-holdene 0x540a50,
  ønskelisten/målene (+0xf/+0x17, 0x844540, 0x83b6e0, halen 0x83e9bd–0x83f32b), managerens ikke-spillerpost i hukommelsen (afviger fra databasens
  rå værdier – staff-initialiseringen ikke porteret), 0x7c6830 (sproget), reservekampene 0x84be20 (fixture −2 i gittermotoren; statistik/
  kontrakt/kondition/arbejdstilladelse). **Opgave 2 (0x5ce2d0's øvrige klager) ikke nået** – afkodet til videre arbejde: R2 0x5cf923 (+0x44 + 5 når
  klubbens stemning [0xae2d14]+4 > 2 og Loyalty > 10), stemningen 0x5cd61d–0x5cd75f (ligatabellens række 0x4a4850: +4 kampe > 8, (+0x72 −
  +0x73)·22/hold, ganget med ((omd − 500·liga+0x69) + (omd − 5000))·0,0002 + 1)^1,5 for store klubber, −1-loftet for bunden), begivenhederne +0x40
  (0x8676f0/0x8676d0/0x867560), transferønsket 0x867700 → 0x866f60 → 0x4d8610 (ikke manager/assistent, +0x44 ≥ 0, +0x49 = 0, ingen bud, ikke
  listet/ønsket (+0x4e & 9), ikke i 0x8c1870, over 20 år eller nuv. omdømme > 4250; menneskets manager +0x59 −1 ved rand(5) = 0, flag & 0x16288),
  kontraktforlængelsen 0x5d11aa/0x5d1448 (flag 1/2), lønnen 0x5d0e47 (flag 8), relationerne 0x5d24e7.
- 2026-11-12 – **Originalens spillerudvikling og træning, klubbens stemning, transferønsket og trupplanens listning i spillet (noten
  `~/cm0102-engine/notes/cm-development.md`).** Nyt spor `RECOMP_DV_TRACE` i match_trace.c (D0/Dh/Dr/D1/D2 for udviklingsblokken, T0/Ts/Tc/Tt/Tr/T1 for
  0x8b1750, DA for stemningen; indsat ét kald i sub_rand_hook, pick_trace_fit/injury/avg og aimode_trace_row), kørsler `oracle/runs/dv1` (75 dage) og
  `dv2` (125 dage). **Udviklingsblokken 0x5d38f9–0x5d5777 porteret** (`src/game/cmDevelop.ts` developCore: personligheden, toppen, omdømmet, spilletid
  og karakterer → tabellen 0x9cd21c, trætheden, skaden, klub/trænere/division ganger T, Professionalism og alderen, CA += rand(T) med divisionens
  loft og PA, fysikken/de mentale efter toppen, før toppen og i midten, aldringen 30–32/33–34/35–37/38+) med **0x538bc0 + 0x8b3640** omkring
  (`cmTraining.ts` normaliseRec, `playerInit.ts` normaliseInternals): **6.970/6.970 udviklinger helt ens** (alle tal, hele spillerposten og
  personligheden; dv1 4.188/4.188), **0x538bc0 6.970/6.970**. To fejl fundet undervejs: D = (karakteren − snittet)·4,5 skrives oven i A ([esp+0x60],
  push 0xa forskyder stakken), og rand(3L) deles med 10 (0x66666667 + sar 2), ikke 5. **TRAINING_MANAGER porteret** (trainCore 0x8b1750 uden
  menneskets skemavalg/positionstræning, applyTraining 0x8b2be0, posten på 6 bytes `Player.cmTrain`, ugetælleren `GameState.cmTrainWeek` 0x8b1730):
  **89.990/89.990 træninger ens** (effekterne, posten og egenskaberne). I spillet (kun original DB i ægte tilstand): `cmDevDaily` efter
  kontraktdelen (sim.ts newDay; training.ts develop() kører ikke), træningen ved kampopsætningen (prepareMatch → `cmTrainSquads`, begge
  kamptrupper) og ved nye skader (cmFitness.ts addInjury → FitCtx.train); de viste egenskaber regnes af de interne (cmIntSync). Spillere uden cmInt
  får dem skønnet af de viste (playerInit.ts intrinsicOf, *estimeret*). **Klubbens stemning +4 (0x5cd61d–0x5cd75f)**: formlen 1.648/1.648 uger
  af oraklets input (`moodValue`); +0x72 = udgangsrækkefølgen af club.dat +0x5b/+0x5f (world-filerne har nu `cmRaw.clubStat[id][2..3]`, kun
  tilføjet; sæsonslut skriver den afsluttede tabel – season.ts) og R2 0x5cf923 (+5 ved stemning > 2 og Loyalty > 10). **Transferønsket**:
  0x867700 → 0x866f60 (`wantsToLeave`, helt) → 0x4d8610 (`handleTransferRequest`: computerens klub giver lov – +0x4e bit 8 – eller afslår med
  flag 0x10000 og +0x44 += s8(5·Loyalty + 56); menneskets klub får en henvendelse via will.ts). **Trupplanens listning** (0x842320 → +0x4e):
  computerens klubber sætter kun spillere til salg/leje efter +0x4e bit 1/2 (cmSquadPlanGame.ts); transfers.ts' egen AI-listning (aiClubTurn,
  initialTransferList), nedrykningens udsalg (season.ts) er slået fra med den originale database i ægte tilstand, will.ts' anmodninger bliver +0x4e
  bit 8 (ikke Player.listed), 0x544520 = Player.listed eller +0x4e & 9; 0x4cc0b0/0x4cc0f0 → `Player.cmPlace` (staff +0x5e – ikke Player.reserves,
  originalens udtagelse udelukker ikke reserverne); 0x8c16b0 → fritstilling straks (*estimeret* – køen +0x92c er ikke afkodet). Planens "aktive liga" kræver nu, at ligaen spilles (g.comps) – lande uden simulerede ligaer blev planlagt og listet som aktive, og deres trupper kunne tømmes, før activateNation spillede de forpassede kampe (soak: MatchSim uden spillere).
  **Fejl i spillets talrække rettet:** cmRand gav 0 for negative grænser – originalens 0x90cfc0 giver −(0..|n|−1) (udviklingens rand(T)/rand(L) for
  ældre spillere; påvirker også kontrakt-/konditions-/plankoden, hvis de trak med negativt n). **Målt i spillet** (`scripts/dev-cal.ts` frø 11, 31/8-01 →
  31/8-02, CA ≥ 100, median (p10, p90)): ≤18 +10 (0, 22) · 19–20 +6 (0, 18) · 21–23 +5 (0, 15) · 24–28 +4 (0, 12) · 29–31 0 (−7, 7) · 32+ −11 (−20, −4)
  (de gemte spil: +7/+2,5/+2/0/−3/−9); CA150+ 552 → 1.113 (gemte spil 495 → 495). Pr. udviklingsdag (14/7–22/10, CA ≥ 100) spillet/oraklet: 24–28
  +1,97/+4,67, 29–31 +0,54/+2,87, 32+ −4,11/−3,43 – oraklets egen sæsonstart vokser altså hurtigere end de gemte spils år; forskellen mellem år og
  dage (noget andet i originalen sænker CA, eller populationerne – oraklet har ~6.800 spillere, vi 39.863) er ikke undersøgt.
  **Mangler / *estimeret*:** trænernes Coaching GK/Man Management/Youngsters og ikke-spillerpostens værdier i hukommelsen (hos os de interne, der vises
  som databasens 1–20), menneskets
  trænerfaktor 0x8b41d0/0x8b2880 (læser en uinitialiseret stakplads ved fem områder – oraklet: Arsenal 80/102/91/97/91; hos os 100) og
  skemavalg, positionstræningen, træningen fra skærmene, træningsnyheden 0x5d499a, relationerne 0x547d90/0x547f50/0x547f90, prisen 0x4d1600 i
  0x4d8610 (vores udbudspris), managerens forhold i 0x867700, rækkefølgen for oprykkede i +0x72, ligaernes virtuelle 0x98 (hos os: under øverste
  niveau), 0x5ce2d0's lønklage 0x5d0e47 (flag 8), kontraktforlængelsen 0x5d11aa/0x5d1448 (flag 1/2), mediehistorierne 0x5d0041 og begivenhederne +0x40.
- 2026-11-12 – **Låsetrin, anden runde: 31 oversættelsesfejl rettet; kamp 0 identisk i 22 tik (16.890 tal), kamp 2/3 i 14–16 tik.** Nye linjer i
  `match_trace.c` (kun tilføjet): `RF` (konditionsmodulets post 31 b + skaden 48 b), `HU <side> <0x600a50(klub,0,fx+0x40,0,0)> <0x600a50(klub,0,1,0,0)>`,
  `TU`/`TV` (indgang/udgang af hver tur sub_7103e0: side plads x y [handling]). Kørsler `oracle/runs/ls8…ls12` (ls12 + `ls12-aimode.txt` fra
  RECOMP_AIMODE_TRACE i samme kørsel). **Værktøjet** (`scripts/lockstep.ts`): turene sammenlignes én for én, gittercellerne engine+0x215e
  injiceres og sammenlignes med XE, holdflag og instruktioner sammenlignes med XE, 0x6df460's spildata (styrke 0x6e86d0, tabelrækker, manager,
  kamptype) tages fra `<spor>-aimode.txt`, mens motorens egne felter (ur, mål, publikum, territorium, tilstand, r) sammenlignes; `LOCKWATCH=side,idx,felt`
  viser hver ændring af et felt med stak; arrays injiceres på stedet (limens lukninger beholder dem). **Rettet (adresse):** knock-tjekket
  0x6cfe10 med spillerens skade (0x62ed70 → f = 6, kropsdelen 0x62ec00 = INJ_TYPES-kategorien, sværheden ×2 medmindre rand(25) = 0, 0x62ece0's
  ×min(s/2 + 1,5, 3), float32-f, byte-sværheder, kropsdelens returgrene, faktorerne 5/9 og 10/21) og 0x6d0980 med 0x62be00's flettede sværhed
  (`GP.inj` fra konditionsmodulet via cmFitRead.update + Player.cmFit); handlingsrækkefølgen sub_6bd760 (spillerblokkens INDEKS + plads ≥ 0,
  CRT-qsort 0x945333/0x945487 – ustabil, `msvcQsort` i loop.ts); **gittercellernes lister** (`cells.ts`: indsættelsesorden, "byt med den sidste"
  ved udtagning – 0x6f46b0, skridtet 0x6f3a67, 0x6cdd50, indskiftningen 0x6cdd00) brugt i 0x6c87e0, opsnapningen/skudlinjen (pass.ts),
  0x716630, presset og zonevalget; 0x6f0cff (arg4 ≠ 0 → momentum + ftol(finishing + 20)), 0x6f0d4c (+0x13c også for 0x10), banen engine+1 i
  boldholderens skridt (0x6f0d90, tabellen 0x6f42d4); Free Role = spillerpost +0x1a (0x714286, før 1); egen tredjedel i markeringen 0x714830/0x7154e9
  (sub_6cb930(side == 0) – før modstanderens); 0x6d42a0 ("hold føringen", før altid nej); sub_5407e0/0x5408c0 (boldholderens omdømme set fra
  udfordreren, 0x6c95df – før 0); sub_6cd660/0x6cd5f0 (bageste mand registreres i toppen af tikket, før de aktuelle positioner);
  **CRT-pow** (`engine/crtMath.ts`: 0x945ff0 = 2^(y·log2 x) via frndint/f2xm1/fscale – 9^1,5 = 26,999…, 13^3 = 2196,99…; brugt alle 27 steder
  motoren kalder pow); +0x39 skrives ikke ved skudscorens fejl/straffe (0x701fbe/0x700d20); 0x6cd770 slipper bolden med hele sub_6f0970
  (momentum/+0x29 = 0); bolden følger boldholderens skridt EFTER markørerne og drænet (0x6f3f83/0x6f40f9); sub_6cb700 tæller ikke boldholderen;
  indlæggets instruktionsbit er det HØJE ord (0x6fb260) og "på mållinjen" giver altid +0x19 (0x6fb33c); afleveringsmulighederne regnes, før +0x29
  får sine 70 (0x711296/0x711309 før 0x711342), og ikke i tilstand 4; det taktiske felt slås først op i det åbne spil (0x710f8b, efter
  dødboldenes gren) og [esp+0x90] er tabelafstanden til feltet (før rækkerne); sub_6bcbd0 kun ved boldhøjde ≠ −1 (0x711102 – presset ellers 0);
  sub_6cb6c0 i samme felt = boldens retning +0x8ed8 (footForTarget); optøjer ved død bold vælger INDEKSET i blokken (0x6b9c13) med temperCheck
  på bænkens egen agitation og ftol(pow(ag, 2)); rand(D < 2 ? 100 : 10) i hovedduellen (0x6c8c0a, var vendt); territoriet tælles i tikket
  (0x6b9fd3) også ved dødbold. Glemt minuteOn i indskiftningen (min fejl undervejs) rettet. Coordinatorens `Player.cmInt` bruges nu i
  spillerpostens interne værdier (recByte) og kampværdierne (sub_6ec010), når de findes. **Test:** `tests/gridLockstep.test.ts` med fire fixturer
  (lockstep-pl1 11 tik, pl0 19, pl2 14, pl3 14; uden XE-dumpene, *-aimode.txt ved siden af). **Sæsontal** (380 kampe frø 1/2/3 – NB oven i andre
  agenters spilændringer siden sidste måling): mål 2,14/2,10/2,21 → 2,16/2,02/2,19 · skud 14,8/14,6/14,5 → 13,8/14,0/13,9 · på mål 7,7/7,6/7,7 →
  7,6/7,5/7,4 · hjørner 4,5/4,3/4,3 → 4,1/4,0/4,1 · frispark 7,0/6,5/6,5 → 7,1/7,4/7,3 · offside 3,9/3,8/3,7 → 4,2/4,3/4,1 · gule 1,59/1,64/1,63 ·
  H/U 52/25, 47/25, 46/27 → 41/33, 46/26, 44/27. **Tilbage (første afvigelser i ls12):** kamp 0 tik 22 og kamp 3 tik 14 (sub_6bce80's løbemål
  vælger et andet felt – samme tal, så en deterministisk forskel i feltscoren), kamp 1 tik 10 (0x7014a4), kamp 2/5/6 (modtagelsen 0x6f6c00:
  boldhøjden [esp+0x10] er 2/3 i originalen, 0/1 i porten – og grenen for højde 2/3 0x6f7123–0x6f71db er forenklet i porten), kamp 4 tik 11
  (0x6c8c89 rand(28)/30 = 30 − beslutningsrul), kamp 7 tik 10 (0x700dd0 – skuddets "must score"), PO-forskelle i W (kamp 1/3/7: (kondition +
  karakter)-leddet målt på et andet tidspunkt i tikket).
- 2026-11-12 – **Låsetrin, tredje runde: 14 oversættelsesfejl rettet; identiske tik (ls12) kamp 0 22→51, 1 10→10, 2 16→86, 3 14→26, 4 11→27,
  5 13→36, 6 10→65, 7 10→101 (kamp 2 og 7 med mål, afspark efter mål og landingens domme).** **Rettet (adresse):** modtagelsen 0x6f6ff0
  (brystet: skill + 10·(agility − 20), før 2·) og 0x6f9aed (efter CONTROL_BALL_WITH_CHEST springes momentum over; momentum lægges til i
  16 bit, 0x6f9c07); 0x6f91be/0x6f9275/0x6f9290 (løs bold/vending efter den AKTUELLE boldhøjde efter sub_6f0630 – −1 ved keepergreb – og
  side 0 med højde −1 vender mod y − 3, sic); hovedduellen 0x6c8c70 (+0xad = Jumping, før Heading); sub_6bce80 (scoren på FPU-stakken i
  double fra 0x6bd2e2 til fcom/fstp mod det bedste float, Teamwork-floaten +0xe1); `inBoxAt` = sub_6cb960 (y afgrænset, så et mål bag
  mållinjen ikke er i feltet – afleveringskommentarens bit 0x10, 0x6fd3fe); afleveringsmuligheden 0x6c8167/0x6c819e (sub_6bd5b0 med
  MODTAGERENS eget felt, før boldholderens); **landingen sub_6c9cd0 helt efter koden** (knock-tjekket 0x6c9e72, overset forseelse som
  ventende hændelse, hands for begge og alene, de tre egne straffekopier 0x6ca18a/0x6ca839/0x6cad5d med kommentartabellerne 0x6cb4c0/
  0x6cb4f0/0x6cb5f0, 0x20f5 uden klubtype, ingen skytte, +0x16, sub_6bb8d0/sub_716e10; hovedstødsduellens kommentar 0x2164/0x214f/0x1f5d
  og +7/+8/+9; `landFoul` i gridMatch); +0x1ae[0] er en gammel peger (tælleren +0x101 nulstilles, pegerne ikke – 0x6f37eb/0x6f30e5 læser
  den uden tæller: `marker0`); **sub_6eecb0 trækker rullene sub_6f44a0** (0x6f05b9) – `recompute` (evner, lofter, rul) ved alle 32
  kaldsteder, også det ubetingede 0x703f32 og de manglende 0x6fcaa2/0x6fcb08/0x6f974e/0x6f9a7c/0x6f231c/0x6f27de/0x6f2b77/0x6f3a62/0x70d5ee;
  0x6c5564 (aiR = −1000 ved afsparket); 0x6c569b–0x6c57af (tidsspildet også ved straffe, modstanderne i tilstand 1 ophidses r/9 + 1) og
  holdflag/stilkommentar FØRST efter udskiftningsportene (0x6c5a1c); skudtypen 0x711596/0x713c64 (begge kald deler [esp+0x88], så det sidste
  kald får det førstes type som forvalg, 0x700f58). Værktøj: LOCKMWATCH=felt (motorfelt), LOCKC=1 (portens 0x6d6f70-kald). **Test:**
  fixturerne pl0 51 tik, pl2 85, pl3 25 og ny pl7 101 (uden XE, aimode klippet). **Sæsontal** (380 kampe frø 1/2/3): mål 2,16/2,02/2,19 →
  2,10/2,07/2,33 · skud 13,8/14,0/13,9 → 13,9/14,3/14,1 · på mål 7,6/7,5/7,4 → 7,4/7,6/7,5 · hjørner 4,1/4,0/4,1 → 3,9/4,0/3,8 · frispark
  7,1/7,4/7,3 → 7,5/7,4/7,3 · offside 4,2/4,3/4,1 → 4,1/4,2/4,3 · gule 1,65/1,69/1,65 · H/U 41/33, 46/26, 44/27 → 44/27, 45/28, 49/22.
  **Afvigelse tilbage i recompute:** kampværdierne sub_6ec010 regnes ikke igen (limens 6ec010 er ufuldstændig; moralen indgår i kamp-CA'en
  0x6ec890 og har 3 betingede rand-kald 0x6ee2e8/0x6ee59e/0x6ee6af). **Tilbage (første afvigelser):** kamp 1 tik 10 sub_70c040 (bolden mod
  eget mål, ikke porteret – limens intoGoal er en stub; også sub_70a910), kamp 0 tik 51/7 tik 101/4 tik 27 (turens slutfelt – et skridt i
  0x6f09f0), kamp 5 tik 36 (sub_713fc0: porten står i sit taktiske felt, originalen ikke – 0x6c2be0/0x715f50/0x6c4180), kamp 2 tik 85/6 tik 64
  (en spillers +0x2b efter tikket), kamp 3 tik 25 (boldholder/linje efter tikket).
- 2026-11-12 – **Låsetrin, fjerde runde: sub_70a910/sub_70c040, sub_6ec010 og 15 oversættelsesfejl; identiske tik (ls16, 20 PL-kampe – 1. og 2. spillerunde)
  kamp 0 51→158, 1 10→186, 2 86→193, 3 26→39, 4 27→108, 5 36→116, 6 65→196, 7 101→158, 8 25→98, 9 24→155, 10 46→101, 11 13→44, 12 31→79,
  13 14→36, 14 35→80, 15 25→164, 16 2→236, 17 30→175, 18 105→251, 19 39→119.** **Nyt:** `grid/intoGoal.ts` = sub_70a910 (bolden mod modstandernes
  mål fra en løs bold/aflevering: skudscoren (rand(1000) − rand(2000))·(fart + 1)/afstand, keeperværdien, resultatkoden, mål med debut/jubilæum/
  hattrick-kommentarer, annulleret mål, stillingskommentarerne, redning/parade/hjørne/grebet) og sub_70c040 (mod eget mål: selvmål – `GridListener.ownGoal`,
  adapteren). `grid/matchValues.ts` (underagent) = hele sub_6ec010 (kamp-CA +0x3b og de 34 kampfloats; 28.905/28.905 kald bit for bit mod oraklet,
  `scripts/mv-check.ts`, tests/matchValues.test.ts), kaldt først i limens recompute (sub_6eecb0 0x6eecb9) med spillets data fra
  `GridMatchCtx.matchValuesEnv` og motorens dynamiske felter (publikumsbyten, samspillet engine+0x1ce, taktikkens positionsord, anføreren) –
  *uden env (spillet i dag) regnes kampværdierne ikke igen i kampen*. **Rettet (adresse):** keeperværdien 0x700420 helt (grundværdien = handlingsevnen
  +0x168/+0x16a, afstanden til BOLDEN 0x70045e – flad tabel med bytes efter tabellen for bolden uden for banen, mål imod = keeperens +0xf 0x700a5d,
  ftol-overløb); vejrets skudled 0x701911–0x70195a (det store rul først); skud tæller ikke +0x2b op (0x713cc0); +0x8eb1 = 6 kun ved direkte frispark
  (0x710e9d – før alle skud, så det taktiske felt 0x6c2ca5 lod spillere "blive stående"); sub_7172d0 (moralen: delta 0 med karakter > 7500, hele delta
  når rullet fejler 0x717373); sub_6eecb0 trækker ALTID rullene (argumentet bruges ikke) – også i holdets samspil 0x6bbb60 og omrokeringen 0x6e1aa0
  (hver fordelt spiller); samspillets klub/kontrakt 0x4cf5a0/0x4cf5f0 (klubposten = [0xae23b4] + 581·[r+4]) og anføreren 0x897590; genvalgets
  ligagren 0x6e1312 (hold+0x1a = 3); sub_6c54a0 0x6c5a1c–0x6c6258 (computerens holdflag pr. tilstand 1–5 med managerens Attacking +0xe/Directness
  +0x13, publikumsbyten, aiR og taktiknavnet; tilstand 1 → sub_6d10a0 fremadløbet 0x800000 ved > 8500, ellers 0x400000 kun for pladserne på banen;
  stilkommentaren med sub_6ce310's svar); sub_6bd6b0 (kontraflaget fra cellelisterne); pick_taker 0x6ceb90 (indlægsfrisparket ved d < 6,1 – noten
  havde ≥; keeperen kun med BOLDEN i eget felt 0x6cec81); boldholderens moral (+0x17, før 10), +0x11 og modstanderne med gult kort i feltet (0x713058,
  før 0); +0x1a8 er ÉN byte (golden goal = loop.ts paused). **Sporet** (`match_trace.c`, kun nye linjer): DT (dato, fixture), MG (managerblokken
  +0x904b/+0x904d/+0x9051/+0x905d), CP/RC (anfører, klub/kontrakt/0x6ebd70 pr. spiller), ZP/ZR (zonevalget og dets kandidater), MV/MVr/MVO
  (sub_6ec010's indgange og udgange – underagenten). Låsetrinet sammenligner ZP og MVO (LOCKZP=1/LOCKMV=1 viser dem), injicerer samspillet
  engine+0x1ce. **Test:** fixturerne pl0 158 tik, pl2 193, pl7 158 og ny pl16 236 (2. spillerunde: rødt kort og omrokering). **Sæsontal** (380 kampe
  frø 1/2/3): mål 2,10/2,07/2,33 → 2,15/2,17/2,33 · skud 13,9/14,3/14,1 → 15,7/15,0/15,2 · på mål 7,4/7,6/7,5 → 8,1/7,7/7,9 · hjørner 3,9/4,0/3,8 →
  4,2/4,0/3,9 · frispark 7,5/7,4/7,3 → 7,5/7,0/7,3 · offside 4,1/4,2/4,3 → 4,3/4,3/4,4 · gule 1,65/1,69/1,65 → 1,72/1,51/1,68 · H/U 44/27, 45/28, 49/22 →
  46/27, 45/27, 46/26. **Pokalkamp** med forlænget spilletid (spor `oracle/runs/cup1.txt`, turnering 72, kamp 42 = 11–1873, 1.615 tik): afviger i tik 0
  (knock-tjekket 0x6cfe10/0x6d0125 for en spiller med skadepost type −1 – 0x62ec00 læser 0x9e7ad9 − 13 = 65; låsetrinet sætter kategorien, men
  porten tager stadig rand(25)-vejen). **Tilbage (første afvigelser):** genvalget 0x6e1090 (porten skifter ud, hvor originalen ikke gør – kamp 1/2/4/8/9/15;
  spillerværdierne 0x6e2f20 i låsetrinet er spillets skøn), omrokeringen efter rødt kort (kamp 13: pladsen og taktikkens ord – 0x6cdd50/0x6e1aa0), det
  taktiske felt for forsvareren (kamp 10/11 tik 101/44: porten flytter, originalen bliver – 0x6c2be0), kommentarens kombination (kamp 3/5/14: rand(370)
  ≠ rand(270) 0x6d71be, 0x6d5d8f), zonevalget (kamp 17 tik 175), kampværdierne efter omrokering (kamp 0/18: rullenes lofter 0x6f4506).
- 2026-11-12 – **Låsetrin, femte runde: genvalget med originalens 0x6e2f20-værdier, pausen, hvile og 24 oversættelsesfejl; identiske tik (ls19, samme
  20 PL-kampe) kamp 0 158→218, 1 145→233, 2 193→458, 3 39→195, 4 108→514, 5 116→121, 6 196→435, 7 158→232, 8 98→120, 9 155→529, 10 101→263,
  11 44→115, 12 79→79, 13 36→59, 14 80→181, 15 164→271, 16 236→468, 17 165→175, 18 251→489, 19 119→190 (i alt 2.641 → 5.345 tik); pokalkampen
  (cup3, venskabsturnering 72, kamp 42) 0→382.** **Sporet** (`match_trace.c`, kun tilføjelser): `TK` (klubbernes dødboldsskytter sub_897990 – alle 0
  for computerens klubber), `SC` ([0xae2364]: id ≥ = genereret spiller), `FS`/`FT` (holdet og taktiklistens statistik ved genvalg/omrokering), `FG`/`Fh`
  (0x6e2f20's spiller og opslag inde i genvalget/omrokeringen – som pick-sporets g/h), F-linjerne også i omrokeringen uden for genvalget, `WB`
  (RECOMP_MATCH_TRACE_WATCH=side,idx,off[,n]: et kampspillerfelt ændret siden sidste rand), `RECOMP_MATCH_TRACE_FULL_FROM` (XE-vindue); begge nye
  miljøvariabler står i run_season.py's liste. **Værktøjet:** F-linjernes 0x6e2f20-værdi injiceres i genvalget, omrokeringen og 0x6e1aa0's taktikvalg
  (`GridMatchCtx.subScore`; LOCKF=1 viser portens egne afvigelser, LOCKF=port bruger portens), hold+0x16/+0x17/+0x1a fra motorens dump (rotationen
  pick_team 0x6dbdc4–0x6dc59f er ikke porteret), klubbernes omdømme/+0x53 fra CL, managerens CA (ikke-spillerpost +4), udtagelsens anfører/skytter fra
  FS, regens fra SC, skadeposter der er helet til i dag (0x62ed70 → 0x62c680), træthed (+0xc) fra RF, 0x6df460-kald over flere M-blokke, turen ved
  afvigelsen i meddelelsen. **Rettet (adresse):** engine+1 er banens byte, ikke turneringstypen (0x706cfc: +2 til redningsforholdet kun ved banetype
  2/8); float-konstanter (x87 regner med floatens værdi): indlæggets 0,1f 0x96afc4 (0x6c7b0d), 1,05f 0x96d3b8 i agitationen (0x6f2899/0x6f9d2f/
  0x6fc9ea/0x710055) og i skridtets vejrled (0x6f3d0a, 1,1f 0x6f3cfe), −0,2f 0x7130f3; sub_716450's faktor er et float-argument (også 0x6ea3c5's
  sev·0,2 + 1); keeperens greb 0x70d430 (GOALKEEPER_CATCHES 0x1fe2 / FUMBLES 0x1fe3 / 0x216f – kommentarerne manglede, signeret ord-sammenligning);
  behandlingen 0x6d0b60 (0x1f56/0x1f57/0x1f58/0x20f6 pr. spiller mellem rand(4)-kaldene); afleveringens fordel 0x6fb662 → 0x6fc0e5 (udfordreren vinder
  bolden, afleveringen fortsætter ikke) og [esp+0x2c] 0x6fc0dd; pick_taker 0x6ceb90 (skytterne fra taktiklisten k·2+j, alder staff+0x18, omdømme
  post+0xb, post+0x29, signeret ord-score, første kandidat altid); tilstand 5's motivation 0x711721 (rand manglede); målmandsdækningen 0x71590f kræver
  også målet i eget felt; **hvilen 0x710408: rand(10) + kondition·0,0078125 ≤ rand(65)** (siderne var byttet – trætte spillere hvilede aldrig);
  **pausen 0x6bd930**: 0x6ce460(990) (karakterbyten +0x1b og holdblokken) og 0x6f5810(0) for alle 40 (restitution (12·NF + 325)·k / (NF + 15)·10·k,
  k = 1,4 − 0,0004·træthed > 1000 – før ikke porteret); genvalgets flag 0x6e1312/0x6e1359 (hold+0x1a/+0x16); 0x6e0230 kalder selv 0x6df460 (0x6e025d);
  0x6ddab0's J bruger spillerpostens id (+0) og managerens CA, egenskaberne er de viste (sub_5431e0); rand(−4000) direkte (0x6ddb7a – testen krævede
  −rand(4000)); zonevalgets omdømme 0x6bc539 sammenligner klubbernes +0x53. Spillet (uden for motoren, minimalt): aiTeam.ts/adapter.ts giver
  managerens CA (Staff.ca) i stedet for omdømme·2. **Test:** fixturerne pl16 468 tik, nye pl9 529, pl10 263, cup 382 (uden XE/PO/Q/FG). **Sæsontal**
  (380 kampe frø 1/2/3): mål 2,15/2,17/2,33 → 2,41/2,31/2,38 · skud 15,7/15,0/15,2 → 15,5/15,7/15,3 · på mål 8,1/7,7/7,9 → 8,0/8,1/8,0 · hjørner
  4,2/4,0/3,9 → 4,1/4,1/4,1 · frispark 7,5/7,0/7,3 → 7,2/7,2/7,2 · offside 4,3/4,3/4,4 → 4,3/4,3/4,3 · gule 1,72/1,51/1,68 → 1,74/1,62/1,56 · H/U
  46/27, 45/27, 46/26 → 48/26, 47/25, 47/26. **Tilbage (første afvigelser, ls19):** 0x712ef1 (kamp 4/7/9: boldholderens trick-score, P eller +0x29
  ±2), 0x711b8c (kamp 10/19), afleveringsmulighedens værdier efter en udskiftning (PO-forskel kamp 19 tik 122), 0x6d5d8f/0x6d5887 (kommentaren,
  kamp 0/1/2), 0x6f49ac (kamp 3), 0x6bc838 (zonevalget, kamp 8/17), tilstanden efter tik (kamp 5/6/11/12/15), 0x6fae18 (kamp 13), 0x6ba6b9 (kamp 14),
  0x6f4975 (kamp 16), 0x6c8262 (kamp 18), pokalkampen tik 382 0x716578. I spillet: kampværdierne sub_6ec010 regnes stadig ikke igen i kampen (env'en
  mangler – kontrakt/klub/anfører fra cmPlayerData), pick_teams rotation (+0x16/+0x1a) og 0x48f150 er ikke porteret, og spillerpostens id kendes
  ikke (0x6ddab0's J bruger stab-id'et).
- 2026-11-12 – **Låsetrin, sjette runde: 14 af 20 PL-kampe er identiske HELE kampen (tal for tal, tik for tik); identiske tik (ls19 → ls20, samme 20
  kampe) kamp 0 218→753 (hele), 1 233→756 (hele), 2 458→655, 3 195→601, 4 514→829 (hele), 5 121→801 (hele), 6 435→552, 7 232→820 (hele),
  8 120→777 (hele), 9 529→793 (hele), 10 263→840 (hele), 11 115→822 (hele), 12 79→795 (hele), 13 59→769 (hele), 14 181→530, 15 271→796 (hele),
  16 468→468, 17 175→778 (hele), 18 489→772 (hele), 19 190→790 (i alt 5.345 → 14.697 tik); pokalkampen (venskabsturnering 72, 11–1873) 382→582.**
  **Sporet** (`match_trace.c`, kun tilføjelser): `RP` (spillerens forhold staff+0x65 → +0x1c..+0x30: 3 yndlingspersoner/3 uvenner som staff-id'er),
  `CN` (klubbernes lands sprog club+0x53 → nation +0x77), `CB` (dommerens turneringsbias sub_5c6710). Nye spor `oracle/runs/ls20.txt` (frø 1, 45 dage,
  XE for tik 420–859, + ls20-aimode.txt) og `oracle/runs/cup4.txt` (RECOMP_MATCH_TRACE_COMP=72, N=60, kamp 42 = 11–1873, uden XE; cup3 slettet).
  **Værktøjet:** RP → GP.favoured/disliked, CN → ctx.clubLang, CB → ctx.compBias, nationens sprog fra 3.9.60's nation.dat (indbygget id-liste uden
  den lokale database); anføreren under kampen (sub_6ec010's anførerdata og 0x6e1cf0 for en vilkårlig spiller af RC/rec/staff); kampstartens
  MV-blok kun den sidste før kampen (med COMP-filteret står andre kampes blokke i sporet). **Rettet (adresse):** kampfloats i visningen efter
  sub_6ec010 (afleveringsmulighederne 0x6c70f7 læste kampstartens Creativity hele kampen – kamp 4/7/9 0x712ef1); holdhistoriernes tabelrække
  sub_6d4b70 0x6d4c5f (0x4a4850 – stimerne +0x19/+0x2d/+0x41/+0x55, `teamRuns`); gengældelsen sub_716630: kommentaren 0x716a98 (0x20e3/0x2108/0x20e4/
  0x20e1/0x20e5/0x20e2/0x210b, 0x210c), holdets ophidselse sub_6bb950 (×2,25/2,5/2,0/1,15f) og modstanderens ag·(4 − 0,16·T) i double (ikke
  sub_716450's float-faktor), engelsk land → rand(1000) (nation +0x77 == 8, `nationLanguage.ts`); optøjernes afgørelse sub_6d1210 helt
  (0x2109/0x20f5/kortlinjerne, tabellen 0x6d1724, rand(9)/0x20df/0x20e0/0x20d9, sub_6bb8d0 med F, sub_716e10(d, 0/1), udvisningen venter (0x6cdb85:
  engine+0x1a3 ≠ 0 → ingen omrokering), udvist keeper → genvalg 0x6d1591); sub_716e10 kalder sub_6bb8d0(d, 0,75/0,85f/0,5/0,95f) (0x71704c) og
  sender flaget til 0x6cfd40, modstanderklubbens engelske land → 0x20f5 (0x7170bd); 0x6bac40's kortlinje 0x20f5 ved rand(sværhed) > rand(20)
  (manglede); landingens TICKING_OFF sammenligner sværheden (0x6ca333/0x6ca9de/0x6cadf8: [esp+0x24] med push 7 ventende = [esp+0x20]), og
  ophidselsen/protesten kun ved bløde koder (tabellerne 0x6cb50c/0x6cb5b0/0x6cb60c); offsidehændelsen tæller spillerens +0x13 (0x6bad63);
  frisparket dybt på egen halvdel flytter modstandere ud af boldens felt (0x6c4905); 6cdd50 regner ikke +0x37/handlingsevnerne for den, der
  overtager pladsen (0x6ce0a5); pladsens taktik gemmes, før pladsen tømmes (instruktionerne ændres i kampen af 0x6c54a0); engine+0xaf+side
  (0x6eecb0(p, 1) 0x6ef33e–0x6ef4d4: angrebsposition AM +1 / F +2 med side) – mandsopdækningen 0x7161f5 slipper manden; genvalget vælger ny anfører
  (0x6e18d0–0x6e1927: 0x6e1cf0 over de 20, 0x897760) – både samspillet og sub_6ec010 bruger klubbens aktuelle; spillemageren 0x6df346–0x6df432
  (0x6ddab0 nulstiller rollerne 0x6ddc83/0x6ddc9b og sætter rolle 0 = en dødboldsskytte med Creativity + Flair + Passing > 30·J + omdømme/500 –
  afleveringsmulighederne 0x6c6a30 læser den, så computerens nye taktik flytter rollen); skudscoren ganger med 1/3 som double (0x71163c – 182²/3
  gav 5008 mod originalens 5007; også 0x7019f1 og 0x6b8748/0x6b87d9), longRange ×1/6 (0x6c8396); afleveringens busy-fradrag før afleveringen (et
  knock sætter busy absolut 0x7160e0); boldholderen springer knock/vending over i 0x6f09f0 (0x6f0afd/0x6f0b17); målstregsdækningen 0x71590f
  tester BOLDENS felt ([esp+0x20]/[esp+0x14] = 0x714e2a), ikke målet; dommerens turneringsbias (−1, 0x6e9bb0). Spillet: selvmål giver nu en
  målbegivenhed i rapporten (adapter.ts `ownGoal` – manglede; gridSim-testen fangede det). **Test:** fixturerne pl7 820 tik (HELE kampen), nye
  pl1 300, pl12 520, pl18 700, cup 582 (cup4) – mkfix: scratchpad/mkfix.py-mønsteret (kampstartblokken + M-blokken til tik N+1 uden
  XE/ZR/FG/Fh/WB/PO/Q/O/D/N/J/c/C/z/H/L/B/K; aimode over alle M-blokke for parret). **Sæsontal** (380 kampe frø 1/2/3): mål 2,41/2,31/2,38 →
  2,29/2,27/2,33 · skud 15,5/15,7/15,3 → 15,3/15,6/15,7 · på mål 8,0/8,1/8,0 → 7,9/8,2/8,0 · hjørner 4,1 → 4,1/4,2/4,0 · frispark 7,2 → 7,4/7,2/7,3
  · offside 4,3 → 4,2/4,5/4,5 · gule 1,74/1,62/1,56 → 1,67/1,57/1,65 · H/U 48/26, 47/25, 47/26 → 44/29, 46/31, 46/25 (originalen 2,75–2,98 mål,
  52–53 % hjemmesejre – spillets egne kampe: holdene, 0x6e2f20-skønnet, forholdene og tabelrækkerne mangler stadig uden for låsetrinet). **Tilbage
  (første afvigelser, ls20):** kamp 2 tik 655 0x717929 (rand(3)/rand(25)), kamp 3 tik 601 0x71189b, kamp 6 tik 552 (tur: keeperen 0,0 → (3,3)
  handling 0x103 mod portens (4,1) 0x71), kamp 14 tik 530 (tur 1,9 → (3,2) mod (2,2)), kamp 16 tik 468 (gensidig markering: 0,6 ↔ 1,2 – originalens
  tredje vending har nul-retning, rand(360) 0x6f4975; portens markersFollow-rækkefølge i 0x6f3bf9 er ikke den samme), kamp 19 tik 790 0x6c8c9d,
  pokalkampen tik 582 0x6f4506 (rullenes loft efter en genberegning). Uden for låsetrinet: spillets 0x6e2f20 (genvalgets værdier) er stadig et skøn
  langt fra originalens (LOCKF), forholdene/tabelrækkerne/turneringsbias findes ikke i spillets data (tomme/0), og sub_6ec010 regnes ikke i kampen
  i spillet.

- 2026-11-12 – **Låsetrin, syvende runde: ALLE 20 PL-kampe (ls20) er identiske hele kampen – før 14; de seks resterende kamp 2 655→781, 3 601→768,
  6 552→762, 14 530→790, 16 468→748, 19 790→806 (i alt 14.697 → 15.734 identiske tik); pokalkampen (cup4, 72) 582→775 (hele); ny kamp med forlænget
  spilletid og straffesparkskonkurrence (pen1, turnering 352, 1311–574, 1-1 efter 120 min., 9 spark) identisk hele vejen (1.078 tik + konkurrencen,
  847.438 tal).** Alle motorens tal bruges – efter slutfløjtet er originalens næste tal kamprapportens sub_6d26b0 (0x6d30b5/0x6d317f) i alle 22.
  **Rettet (adresse):** slutvendingen 0x6f4143 sigter mod skridtets felt (lokalerne [esp+0x14]/[esp+0x12] = nx/ny), ikke den nuværende plads (gensidig
  markering flytter spilleren igen – kamp 16); boldholderens løbemål 0x6bce80 får flag 2 + (frit løb sub_6cb780 ≠ 0) (0x7122a2 – kamp 14);
  keeperens "nærmeste modstander" sub_6c3950 scannede eget hold (krogen filtrerede `side !==` – kamp 6); skuddets presserliste (sub_6bcbd0 →
  0x68d0d0/0x68cfc0) er KOPIER af spillerblokkene, så 0x705c86 "cmp edi, ebx" er aldrig sand – UNABLE_TO_SHAKE_MARKER 0x21c6 sendes aldrig (kamp 2);
  alene med keeperen trækker rand(Finishing·10) før rand(Dribbling·10) (0x711884 – kamp 3); keeperens hovedstødsdyst-grænse er 16 bit (0x6c8c8e
  movsx ecx, di – rand(−24902), kamp 19); positionstilpasningen 0x6eecb0 bruger Free Role +0x1a (posR.free var altid 1; 0x6ef00e – pokal);
  klubbens land til publikumshistorien 0x708e1f (ctx.clubLang, ikke spillernes navneliste – pokal); momentum klemmes som word (0x6f2333/
  0x6fc515/0x70a890); skuddets udfordring bruger rammens S efter 0x70224d (S − r), ikke indgangens (0x7032ec); forlænget spilletid: sub_6ce460(990)
  ved 90 min. (0x6bdc8f), HALF_TIME_EXTRA_TIME 0x20f3 ved 1155, ved 1320 sub_6ce460(1) og – med straffe – ingen FINAL_WHISTLE, uret rundet ned til
  30 tik og PENALTY_SHOOT_OUT 0x2002 (0x6ba9af–0x6baa0b); sub_6ce460(0/1) ved enhver slutfløjt (rand(7)+3, rand(7)+3, rand(5)+mål → +0xf628/+0xf62c/
  +0xf630, `endRolls`); straffekonkurrencens pres bruger spillerpostens One on Ones +0x35 (movsx – kan være negativ, 0x6be9dd).
  **Værktøjet:** `match_trace.c` glemmer fixturen ved slutfløjt uden ventende konkurrence (turneringer med genbrugte fixture-poster, fx 407, fik
  ingen M-blok); `lockstep.ts` giver `fixtureInfo` (DT/CL: fixture+0x14, club+0x57/+0x1db, +0x30, +0x4b/+0x4c, +0x38) og `needsWinner` (+0x38 & 3),
  og rapporterer originalens første ubrugte tal efter slutfløjtet. Nyt spor `pen1.txt` (+ `pen1-aimode.txt`; RECOMP_MATCH_TRACE_COMP=352, N=18, 40 dage,
  uden XE, 0,9 GB; fundet med en 40-dages skanning uden RAND – den første konkurrence er turnering 352's 18. kamp). **Spillet:** `GridMatchCtx.fixtureInfo`
  (adapteren sætter den ikke endnu). **Test:** hele kampe pl2/3/6/14/16/19 (ls20), cup (775), pen (forlænget + straffe), og for hele kampe tjekkes
  det, at originalens næste tal ligger i sub_6d26b0. **Sæsontal** (380 kampe, `grid-stats.ts`): frø 1 2,32 mål · 52/24/24 · skud 15,2 · på mål 7,9;
  frø 2 2,17 · 45/28/27; frø 3 2,44 · 48/26/27 (før 2,27–2,33 / 44–46 %; originalen 2,75–2,98 / 51–53 %) – resten er spillets inddata (Næste skridt 1).

- 2026-11-12 – **Runde 8: spillets egne inddata.** Låsetrinet beviste motoren med originalens inddata; nu bygges kampstarten af SPILLETS data.
  **Nyt:** `src/game/engine/grid/gameInputs.ts` – spillerposten [+0x6d] (`recordBytes` = aiTeam.ts' playerRecord + id på +0), staffposten [+0x69]
  (`staffBytes`: +0x18 alder, +0x3e/+0x40 ankomst, +0x56..+0x5d de skjulte egenskaber), sub_6ec010's omgivelser `matchValuesEnvOf` (fixture +0x3a/
  +0x40, comp +0x69 af `GameState.cmCompRep`, hjemmeholdets liga, klub +0x80 = databasens rå omdømme `cmClubRep`, kontrakten +0x44/+0x45 af
  `Player.cmContract`, **0x53ce90 porteret** (= kontrakt +0x4f & 0xf − 10 med egen klub, ellers 0), managerens np+0xe og 0x544410(np, np+0x21),
  [staff+0x61] +0x44/+0xb/+0xd, nationen og nøglerne USA/Canada/Mexico), anførerens data (0x6ebd70 af spillets data, +5/+0x39/+0x44, alder,
  Loyalty, Professionalism, dage i klubben) og `gameInputsCtx` (GridMatchCtx-delen: `gameRecords`, `matchValuesEnv`, `captainEnvOf`, `compType`
  = fixture+0x3a, `compRep`, `rep` = club +0x80, `league`, `fixtureInfo` for pokalkampe). `createGridMatch` giver med `ctx.gameRecords` hver
  kampspiller posterne, så **sub_6ec010 kører i spillets kampe ved kampstart (0x6bbb60 → 0x6eecb0(p, 1)) og ved hver genberegning – før brugte
  limen sit eget skøn (makePlayer) hele kampen**; menneskets anfører = Tactic.captain (0x897590). Adapteren (`GridSim`) og `grid-stats.ts` bruger
  det (OLD_INPUTS=1 = det gamle skøn). Ankomstdatoen staff +0x3e = `Player.joined ?? Player.cmJoined` overalt (`joinedOf` i aiTeam.ts – før gav
  manglende `joined` 1.000 dage/1990 i anførervalget og 0x6e2f20; cmPlayerData/cmSquadPlanGame tog databasens dato før et skifte i spillet).
  **Kampens spiller sub_6d0f80 porteret** (`manOfTheMatch6d0f80`: 11 + bænken pr. side, ubrugte udskiftere uden; scoren = karakter + 250·mål +
  125·+0x10 + 50·assists + 35·+6, afløser kun ved større score OG mindst samme ftol(karakter·0,001)) → `report().mom`; karaktererne i
  rapporten er den viste +0x1b (trunc((+0x35 + 500)/1000), 1..10 – originalens Player Ratings og 0x6d26b0's karakter), ikke længere decimaler.
  **Inddatakontrollen** `scripts/grid-input-check.ts` (ls20, 20 kampe, spillet kørt frem til 2001-08-18 med ADVANCE=1, 396 af 462 kampspillere fundet
  på klub + fødselsdag/CA): ens i alle – fixture +0x40/+0x3a, comp +0x69, hjemmeholdets liga, kontrakt findes, i databasen, menneske, nationen,
  nøglerne, alderen; anføreren s18 387/387, s5b 371/387, s59 349/387, days 345/387, r44 336/387. **Afviger** (og hvorfor): klub +0x80 22/396 ens
  (originalen ændrer omdømmet dagligt – 8999 mod databasens 9000; 7000 mod 7035), kontrakt +0x44 54/396 (spillets tilfredshed 100, originalens 80
  efter forsæsonen), +0x45 373/396, løn +0xc 226/396 og +0x10/+0x14 160/396 (kontraktens oprettelse 0x85e960 ikke porteret – vi har databasens
  estimerede løn og ingen bonusser), 0x53ce90 335/396 (+0x4f's lave nibble skrives ikke hos os), **staffState 181/396 (originalen 0–15, spillet 0)**,
  manager np 101/396 (hukommelsens ikke-spillerpost er omregnet ved spilstart – se Næste skridt 3), forholdene 0x547xxx (sat af spillets systemer),
  [staff+0x61] omdømme 30/396 (dagligt omdømme), spillerpostens interne egenskaber 1.726/7.128 (spilstartens tilfældige udfyldning sub_535a80 med
  spillets egne tal – forventeligt; systematisk: markspillernes One on Ones +3,0 og Reflexes +2,5, keepernes Long Shots −7,1/Passing +4,1 i snit),
  rå egenskaber 6.980/9.504, positionerne 4.568/4.752 (+0x1a Free Role: originalen 0, vi 1), CA/PA 1.276/1.584 (spilstartens capCA). **Betydning**
  (sub_6ec010 regnet med originalens spillerblok og spillets omgivelser/poster, 396 kald): alt fra spillet kamp-CA +3,0 i snit (|3,7|), kampfloats
  |1,2| i snit; kun spillerposten |CA| 1,5 / floats 1,04, kun staffState CA +2,97 (alle), forholdene/manager/kontrakt < 0,06 i floats, staffposten og
  klub-omdømmet 0. **Diagnose (ikke indført):** med sporets publikums-byte (side 1 ≈ 5) giver 380 kampe 50–51 % hjemmesejre (2,04–2,19 mål).
  **Sæsontal** (380 kampe, `grid-stats.ts`, nu med spillets inddata): frø 1 2,21 mål · 44/25/31 · skud 14,3 · på mål 7,5; frø 2 2,18 · 47/25/28;
  frø 3 2,26 · 46/27/27 (før runde 8: 2,32 · 52/24/24, 2,44 · 48/26/27, 2,17 · 45/28/27; originalen 2,75–2,98 / 51–53 %). **Hastighed**
  (`scripts/grid-speed.ts`, bundtet, 380 kampe): gittermotoren 91 ms pr. kamp, zonemotoren 1,5 ms (×59); anførerværdierne 0x6ebd70/0x6e1cf0 gemmes
  nu pr. spiller i kampen (doCohesion/genvalget kaldte captainInputOf → roleDataOf/playerRecord ved hver ændring) – samme tal (grid-stats 100 kampe
  bit for bit ens før/efter). **Standarden:** `GRID_ENGINE_DEFAULT` (engine/liveSim.ts, sat til true): createGame sætter Options.engine =
  'original' i ægte tilstand med den originale database; gamle spil uden feltet beholder zonemotoren; localStorage `cm0102.engine` = 'zone' slår
  den fra. **Test:** tests/gridGameInputs.test.ts (sub_6d0f80's regel, posterne, omgivelserne, en kamp med spillets inddata), engineFlag.test.ts
  (standarden), gridLockstep.test.ts uændret grøn.

- 2026-11-12 – **Runde 9: målunderskuddet, tilskuertallet sub_85cba0, staffState.** **Målunderskuddet:** `scripts/grid-free.ts` starter hver
  kamp i et spor med originalens præcise kampstart (som låsetrinet) og spiller den færdig med egne tal – snittet er det, originalen giver for de
  samme kampe og inddata. ls20 (20 PL-kampe × 50): med portens egne 0x6df460-indgange 2,52 mål · 53/28/19, med sporets faste indgange 2,90 ·
  52/22/26. Bisektion (`FREE_AIM_FIELDS`): **kamptypen fixture +0x30** alene 2,79 (de øvrige: ligatabellen/manageren/styrken ±0,1) – limen havde
  33 i alle ligakampe (b14 tændt: 0x4b0850 v%10 = 3 = første ben), originalen 0 (ls20-aimode.txt: alle PL-kald; crowd1.txt: x3 = første ben uden
  +0x4b, x4 = andet ben med +0x4b/+0x38 & 3). Nu `ctx.fixtureInfo` (kickoff + kampen) og managerens Attacking også i kampen (før null).
  Originalens RNG er ensartet (rand(n) for n = 2…50000 i ls20: middel 0,50, nul/top = 1/n) – ingen skævhed at porte.
  **Tilskuertallet sub_85cba0 + 0x85d8a0 porteret** (`src/game/engine/grid/crowd.ts`, ~1.100 instr., notes/85cba0-crowd.md): match_trace.c
  RECOMP_CROWD_TRACE (K/Kr/KO-linjer, nyt oraklespor `oracle/runs/crowd1.txt`, 330 dage, frø 1, 123 MB) – **3.689/3.689 kald ens** (alle
  turneringstyper, tabelrækker, tilfældige byer, kapacitetens tilbageskrivning); `tests/crowd.test.ts` (86 kald). +0x6d = 0x8298fd (0 for navne
  "Bright…"/"Wimble…"); 0x7e6f20's turneringer efter navn (0x60f9xx); Comp_Stats-rækken afkodet (+4 kampe, stimerne med datoblokke, +0x72
  udgangsplaceringen, +0x73 nu, +0x74/+0x75 bedst/dårligst mulige = 0x684ef7–0x6850dc, porteret i `grid/gameTable.ts`). Spillets data:
  parseren (`src/game/data/cm0102.ts`) giver `cmRaw.crowd` (club.dat 115/119/123/105/179–187, stadium.dat +56/+60), `cmRaw.cities` (city.dat
  +0x23/+0x2b) og `cmRaw.nation7e`; **alle tre originale world-filer genbygget** (kun de nye felter – resten identisk); `GameState.cmCrowd/cmCities/
  cmNation7e`. `gameInputs.ts`: `fixtureCodesOf` (fixture +0x30/+0x32/+0x34/+0x3a/+0x3c, første ben, +0x38, tabelposten – originalens koder fra
  crowd1.txt, spillets turneringer afbildet på dem), `gameCrowd` (sub_85cba0 med kampens rand ved kampstart: `ctx.crowdFn`) og `gameAiLeague`
  (0x6df460's ligadel: +0x72 = udgangsplaceringen, som aimode-sporet viser – ikke placeringen nu). For de første PL-kampe giver spillets data
  originalens publikum (fx Arsenal–West Ham 32.657/5.763, bytes 0/3). MATCH_PLAYER +0x17 (moralen) = spillerpostens +0x45 (0x6eaf46–0x6eaf64; før
  altid 10). **staffState [0xae2d0c]+79·id+0xa porteret** (fork, notes/staff-state.md: 0x828110 spilstart, 0x5ce2d0 dagligt, 0x62c680 feriedage,
  0x62d250 skadedage → `Player.cmStaffState`, læst af sub_6ec010; `tests/staffState.test.ts`, `scripts/ss-trace-check.ts`).
  **Inddatakontrollen** (grid-input-check, ls20): ved spilstart kamp-CA −2,85 (staffState −2,74 – byten er høj ved start), efter ADVANCE=1 +1,10
  (staffState +0,89; før runde 9 +3,0); resten som runde 8 (kontrakt/forhold/manager – andre agenter). Kampstarten (grid-kickoff-diff, ADVANCE=1):
  kamp-CA hjemme 151,4/152,7, ude 136,1/136,0; moralen 14,4–14,8 mod 12,6–12,8; konditionen 99,4 % mod 93 % (spillet har spillet to runder 11/8 og
  18/8). **Sæsontal:** `grid-stats.ts` (380 kampe, spilstartens tilstand for alle kampe): frø 1/2/3 2,54 · 50/21/29, 2,53 · 53/21/26, 2,56 · 52/21/27
  (før: 2,21 · 44/25/31, 2,18 · 47/25/28, 2,26 · 46/27/27); ADVANCE=2001-08-10: 2,42 · 52/23/25, 2,54 · 54/22/24, 2,46 · 54/22/24. **En hel sæson i
  spillet** (`scripts/grid-season.ts`, Options.engine = 'original', 370 PL-kampe til 20/5): frø 1/2/3 2,94 · 51/23/26, 3,04 · 49/26/26, 2,93 ·
  55/21/24 (før runde 9, commit 03df874: 2,94 · 55/25/21, 3,14 · 49/25/25, 3,11 · 48/25/27; originalen 2,75 · 53/25/22, 2,98 · 53/21/26, ejerens
  2,86 · 52/22/26). NB: grid-stats' "2,2 mål" var et mål af spilstartens tilstand – i en spillet sæson lå porten allerede omkring 3 mål.
  **Hastighed:** 98 ms pr. kamp (bundtet, under last; 0x6df460's ligadel regnes én gang pr. side og kamp). **Test:** tests/crowd.test.ts,
  tests/staffState.test.ts nye; gridLockstep, gridGameInputs, originalVersions, originalEconomy, dbStaff, engineFlag, gridEngine grønne.
- 2026-11-12 – **Runde 9b: managerposten, kontraktens sprognibble, forholdene (undersøgt).** Kræver at world-filen genbygges (parseren: staff[11],
  Nation.lang, CMRatings.lg – se nedenfor); uden de felter opfører spillet sig som før (grid-input-check med den nuværende world-original.json:
  alle tal uændrede).
  **(1) Ikke-spillerposten ved spilstarten – porteret (`src/game/cmStaffInit.ts`):** sub_535a80's stab-afsnit 0x537d59–0x5388cf (CA/PA uden for
  1..200, Directness 0 for de britiske øer/Norge [0x9cf2dc…0x9cf510], managerreglerne for job 5 i klubber med omdømme > 6250 (Italien [0x9cf360]) –
  skrevet i posten, men overskrevet af den gamle liste i 0x53a980, så de kun påvirker skabelonvalget og talrækken, skabelonen = den mest lignende af
  250 tilfældige (ftol(|ΔCA|·2,5) + 100 pr. manglende + 16·|Δ|), udfyldningen (skabelon + (CA − CA′)/10 + rand(6) − 3, ellers rand(6)/rand(7) +
  CA/10 − 3), jobreglerne for spejdere/trænere/fysioterapeuter (rand(100) ≠ 0), navnelisten 0x5386fd (0x84b8b0 = strcmp af 0x53dba0's
  "fornavn efternavn"/kaldenavn: "Alex Ferguson" → +0x43 3, Directness 7, Attacking 17; Graham/Kinnear/"Arsene Wenger"/Gullit → 3; Gregory/
  Redknapp/B. Robson/W. Smith/J. Smith → 2; Hoddle → 6; ellers +0x43 0 eller ≥ 10 → rand(26)-tabellen 0x538ba0/0x538b7c) og jobkoden for jobløse),
  slutløkkens omregning 0x538a70 (de 8 fra 0x53a8b0's indeks 13: +0x11 +0x10 +0x17 +0x18 +0x19 +0x1b +0x1e +0x21 → trunc(clamp(10v − CA, ±200)/2))
  og afbalanceringen **0x539490** (to gennemløb: gruppen inden for ±40 (+10 til mindst 6) flyttes til snit −5, klemt ±125, Physiotherapy uden for
  tærsklen undtaget; første gennemløb trækker (Σpositive − 28)/antal fra de øvrige positive; fysioterapeuter: andre ≤ −80, Physiotherapy ≥ 0).
  **Kontrol:** de to Premier League-managere med alle 21 i databasen (Ranieri, Walter Smith) er bit for bit som originalens hukommelse i ls20
  (tests/cmStaffInit.test.ts); de øvrige har manglende egenskaber (udfyldt med spillets egen talrække – skabelonpuljen er world-filens 2.451 stab,
  originalens er hele ikke-spillertabellen: *afvigelse i puljen*). Arsenals "manager" i oraklet er menneskets (ferie) – ikke Wenger (født 17/4-1949,
  CA 180 = den fejl, runde 8 tolkede som en omregning). **Spillet:** `Staff.cmNp` (de 21 bytes + +0x43) og `Staff.cmPa`, sat i newgame.ts addDbStaff
  (egen talrække cmRand(frø, staff-id, 537)); `gridTacOf` (adapter.ts' GridManager.tac og aiTeam.ts' AiPickCtx.manager.tac i hukommelsens form – som
  låsetrinet, +0x21 intern; før fik gittermotoren databasens rå Tactics, hvor aiPrematch regner shown(CA + 2·intern)), `npShown` (0x544410 af de
  interne: managerens Tactics i gameInputs.ts managerOf, Judging Ability/Potential i aiPickCtx, Physiotherapy i cmFitness.ts physio).
  **(2) Kontraktens +0x4f lave nibble – porteret (`src/game/cmLanguage.ts`):** = sproget: 0x85e960/0x866ee0 sætter den til min(10, 0x7c6830(spiller,
  klub, klubbens sprog +0x77, 0)); 0x7c6830 = 10 når klubbens land og spillerens land/anden nationalitet har samme sprog, eller sproget er hans lands,
  ellers PlayerStats' sprogtabel. Tabellen ved spilstarten (PlayerStats::PlayerStats 0x7bfd50, create_game 0x828ebb): de indfødte point 0x7c6930
  (+0x78 500, +0x79 300, Sverige/Norge/Danmark 500 for nabosprogene, Belgien 1000 for hollandsk; anden nationalitet 300/300/100/500) over tærsklen
  (20 − Adaptability)·10 → min(10, (p − t)/50), og karrierehistorikken (staff_history: 2·(3·(kampe + 30) + år − 2001) dage pr. post i et land med et
  andet sprog; den nuværende klub mindst 0,7 × dagene siden ankomsten ved 1/1 og dagene til startdatoen 14/7 [0xdd6ec8]) – lagt til eller som ny post.
  Den daglige indlæring 0x5ce2d0 0x5d2fb3: rand(ftol(100 − 3,5·Adaptability)) = 0 → nibble + 1 (+ add/improve_language). **Forkørslen** 1/1–14/7
  (0x5cc850 – originalen spiller hele spillet fra databasens 1/1) er undersøgt: uden indlæring i forkørslen passer bedst (se nedenfor); formentlig kører
  0x5ce2d0 kun dagligt for klubber med en divisionstabel [0xadadfc] (0x5ce46d), og 2001/02's oprettes først ved sæsonstart (*antaget*).
  **Spillet:** `Nation.lang` ([+0x77, +0x78, +0x79], parseren), `CMRatings.lg` (historikkens dage pr. sprog; parseren grupperer posterne pr. person i
  årsrækkefølge – *antaget*, filen er ikke grupperet), `Player.cmLang` (newgame.ts, kun de poster 0x7c6830 kan læse), cmContractOf sætter `b4f`
  (status << 4 | sprog) ved en ny kontrakt, contractDayPlayer lærer dagligt. 0x53ce90 i gameInputs.ts er uændret (= nibble − 10).
  **(3) Ikke porteret – kontraktens +0x44, lønnen +0xc og bonusserne +0x10/+0x14:** +0x44 starter i 0 (0x85e960 og 0x866ee0); originalens 18/8-værdier
  (0 ×84, 7 ×25, 10 ×39, 100 ×142 …) er forkørslens og 0x5ce2d0's/0x4cb250's ligevægt – kræver forkørslen. Lønnen: 0x85e960 bruger databasens løn
  (+0x4e), når den er sat og ≤ 15·omdømme og funktionen får en værdi; ellers (værdi −1 → 0x4d0c60) STAFF_CONTRACT::default_staff_contract 0x864550
  (2.294 instr.) – og forlængelser/lønkrav i forkørslen (0x5d11aa/0x5d0e47). Bonusserne +0x10/+0x14 sættes i 0x85f174–0x85f23a (rand). Ikke gjort.
  **(4) Forholdene staff+0x65 – undersøgt, ikke porteret:** yndlings-/uvenner sættes ikke ved spilstarten, men af spillets systemer:
  game_update_squad_relationships 0x5d6d10 (fra 0x5cccd0's ugentlige klubtabel: 10 forsøg pr. kald – rand(klubber), to tilfældige af klubbens 50
  pladser +0xd7, rand(Professionalism) = 0 → fjern uven / rand(3) = 0 uven / rand(3) = 0 yndling / ellers fjern yndling), kampens hændelser 0x6b74a0,
  medierne (0x72c1f0, 0x735870, 0x736c00, 0x741020, 0x744240, 0x755340, 0x75a340), skader 0x630ee0, bøder 0x5a5980, transfers (0x842320, 0x8c1290,
  0x8c18c0, 0x8c9720), AWOL 0x419840, tvister 0x569ed0/0x56a100, kontrakter 0x4ce4e0 og regens 0x7abac0 – og forkørslen. 0x548da0 (den bedste
  holdkammerat) i 0x5ce2d0 bruges kun i staffState-delen (0x5ce80c/0x5ceb04/0x5cee5e). Næste: port 0x5d6d10 + 0x547840/0x547a10/0x547af0/0x547c10/
  0x547c50 og 0x547f90 (falmningen 0x5d5778) med en Player-liste af forhold.
  **Inddatakontrollen** (ls20, 20 kampe, ADVANCE=1, scratch-world med de nye felter – `WORLD=<fil>` i grid-input-check.ts, `EX=<n>` flere eksempler):
  manager np+0xe/0x544410 **101 → 204/396** (resten: Arsenal = menneskets manager i oraklet + udfyldningens tilfældige tal, der flytter
  afbalanceringen; "kun manager" i kampfloats 0,051 → 0,018), 0x53ce90 **335 → 351/396** (Σ(spil − orig) +21; med indlæring i forkørslen fra 1/1
  342/396, +180; fra ankomstdatoen 348, +58; uden historikken 325), kontrakt +0x44 54/396, løn 225/396, +0x10/+0x14 162/396, forholdene 307/396
  (uændret – ikke porteret), staffState 179/396 (den anden agents). Spillerpostens felter flytter sig ±1 % (ADVANCE-kampene får andre managerværdier).
  **Test:** tests/cmStaffInit.test.ts (Ranieri/W. Smith bit for bit, gridTacOf/npShown, udfyldning, 0x539490, sprogpointene, indlæringen).
  **World-filerne skal genbygges** (parseren cm0102.ts + build-cm-data.mts: staff[11] = [PA, de 21 rå, jobkoden], Nation.lang, CMRatings.lg).
- 2026-11-12 – **Runde 9c: kamprapporten efter slutfløjt** (0x6b98c0 ved 0x6ba94d: 0x6d0f80 → fixture +0x4b/+0x4c → 0x896290 → uden ventende
  straffe 0x6d1cc0 (0x6baa20) → 0x896fe0 → 0x6d4a20). Porteret i `src/game/engine/grid/postMatch.ts` (originalens felter, pegere som nøgler):
  **0x6d1cc0** (prøvespillerlisten engine+0x478e → [0xb67dc8]: type 0x82 videre, 0x1e efter resultatet og managerens 0x544410-vurdering, ellers
  spillerens kamp – rand(moral)/to gule/rødt; for hver af de 20 med staff i databasen 0x6d26b0, begivenhed 0xa (skiftet ud, ikke skadet:
  rand(agitation +0x1a2) > rand(100), rand(Temperament) < rand(10), rand(1500)+7500 < kondition, Professionalism < 6 og rand(Ambition) >
  rand(Professionalism)) og 0xb (−w31 ±10/±20 for rival/klubbens yndlinge/spillerens klubber, rand(100·(Pressure·Prof·Temp + 20)) < rand(+50));
  minutterne, holdets snit (−0,1 på hjemmebanen fixture +0x18 = club +0x69, ellers +0,2), 0x6d3610, 0x6d3de0), **0x6d26b0** (turneringens vægt
  cr ≤ 20 – 15 for de store landsholdsturneringer –, dæmpning af karakterer ≥ 8 (float32), vægtene 22/21-grænserne for +9/+0xb/+0xd, lofterne
  L14/L18/L1c for landshold og finaler, afvigelsen fra [0xb74350]'s snit (negativ → −d²), 250·cr·karakter/snit-gulvet, glidende snit, moralen
  rand(klem(…, ±20)) med rand(3)/rand(Determination) – **begge grene går gennem 0x6d3119**, så en positiv start med negativ ændring også deles –,
  T = 300·cr + 4000, CA-båndet 50·CA −3750/+2500 (verden −10000/+1250), ±(2 − v/10000)·250/300/375/500/100·cr, unge i store klubber efter
  trupstatus (alder/19)³/2 og loftet 10000/L14..), **0x7172d0** (moral: mod 10 med rand(21)/rand(11), karakter ≥ 7500 → mindst
  trunc(0,004·k − 20,5), 1..20), **0x6d3610** (managerens +8/+0xa/+0xc: holdets snit ·1,3, uden kvadrering, lofterne 400·cr/L24/L20 med
  5000/3000-gulve), **0x6d3de0** (klubbens +0x80: ±5·cr·(2 − rep/10000) som float32) og **0x6d4a20** (dommerens ord engine+0xf5ba/1000 −2/−1/+1
  efter de røde (Σ +0x23), ±1 efter de gule (Σ +0x24); < 4 → rand(500) ≠ 0 → 4, > 8 → rand(25) ≠ 0 → 8). Fund: engine+0xf5ba er portens
  `official.mood` + `linesmanMark` (samme ord, 16 bit); holdblokkens +0xf er Σ +0x23 (sub_6ce460 0x6ce5c6 – gridMatch.ts' watchedStats nulstiller
  den uden at summere, *afvigelse* uden betydning i kampen – postMatchInputs.ts regner den af spillerne); [0xb74350] +0x10/+0x18 =
  GameState.cmRatingAvg (0x7c0d70 lægger kampen til EFTER rapporten). **Kontrol:** en egen orakelbinær (kopi af .bosman-repo, match_trace.c +
  `~/cm0102-engine/tools/post_trace.c`, `RECOMP_MATCH_TRACE_WATCH=-9,0,0,1`; PM-linjerne: inddata ved 0x6d1cc0/0x6d26b0/0x6d3610/0x6d3de0/0x6d4a20,
  kontrakterne 0x4cf5f0, resultaterne og listen 0x68d0d0) for ls20 (20 PL-kampe) og pen1 (18 kampe i turnering 352) → `tests/fixtures/
  post-ls20.txt.gz`/`post-pen1.txt.gz`. `npx tsx scripts/lockstep-post.ts <post> [kamp]`: rapporten af oraklets inddata – **alle 38 kampe ens,
  hvert tal (77–112 pr. kamp) og alle resultater** (moral og +0x47/+0x49/+0x4b for 24–28 spillere, managerens +0/+2/+4, klubbens +0x1d6,
  holdenes snit, [0xb67dc8], dommerens post). `… <post> <kamp> <spor>`: HELE kampen i låsetrin og rapporten af portens slutfløjt (GP →
  MATCH_PLAYER, `postMatchInputs.ts`, felt for felt mod oraklets dump): **alle 20 ls20-kampe og pen1-kampen 1311–574 (straffe) ens** – det næste
  tal er spillets (30000@0x90db27). Uret: med ventende straffe runder 0x6ba9cf det ned til hele 30 (1329 → 1320). **Spillet:**
  `postMatchGame.ts` bygger strukturerne af spillets data (adapter.ts `end()` → `MatchReport.cmPost`), `cmPlayerData.ts cmApplyPost` overfører
  moral (Player.morale = spillerposten +0x45), omdømmet (cmRepMem = +9/+0xb/+0xd /50, `repMemOf` så playerRecord's ·50 giver værdien igen) og
  klubbens omdømme (cmClubRep) før 0x4ca6d0/0x7c0d70 (originalens 0x6b5f00 kalder 0x6b6cc0 først). Ikke i spillet (dokumenteret i postMatchGame.ts):
  staff +0x65's klubber, klubbens rivaler/personer, club +0xcf, landshold, rundekoderne +0x30/+0x32, prøvespillerlisten, managerens ikke-spillerpost.
  Ikke dækket af sporene: landsholdsgrenene, finalerne (fixture +0x3a = 8), begivenhederne 0xa/0xb og prøvespillerne, der lægges i listen (0 i de
  38 kampe – betingelserne og deres tal er kontrolleret). Test: tests/gridPostMatch.test.ts.

- 2026-11-12 – **Runde 10C: kampstatistikken på kampskærmene og e2e-fejlen "reading 'x'".** **Statistikken** (GridSim, `grid/adapter.ts`):
  spillerlinjerne er originalens MATCH_PLAYER-tællere – `passes`/`passesOk` = +0x1/+0x2 (c01/c02: forsøgt 0x6fcac5, nået en medspiller
  0x6f06dc), `tckA`/`tackles` = +0x4/+0x5 (tacklesTried/tacklesWon), `hea`/`heaW` = +0x7/+0x8 (b7/b8, luftduellerne i 0x6f6c00/0x6c9cd0) – og
  holdets tal er summen af spillernes som originalens sub_6ce460 (0x6ce4b3–0x6ce5ed: holdblokken +0xf5e2/+0xf5e4/+0xf5e6/+0xf5e8/+0xf5ea/+0xf5ec
  = Σ +1/+2/+4/+5/+7/+8 over de 20; +0xf5ee = Σ +9, +0xf5f0 = Σ +0x12, +0xf5c0/+0xf5c1/+0xf5c2 = Σ +0xd/+0xe/+0xf). Fundet med en
  read-modify-write-skanner over 0x6b7f00–0x720000 (alle +0x1…+0x12-skrivninger) – tællerne fandtes allerede i porten (upkeep/praise læser
  dem), kun adapteren viste 0. Nyt i motoren: `GridSideStats.throwIns` (+0xf5c8 ++ i sub_6c4290 0x6c42c3 – en ren tæller). Originalen har ingen
  tæller for besiddelse, varmekort, zonekontrol eller momentum: de er *visning* af motorens tilstand efter hvert tik (holdet med bolden – det
  sidste ved −1 – og boldens felt i zonemotorens 15 zoner): `GridSim.heat`/`possLog`, rapportens `heat`/`zoneControl`/`momentum` (+0,6/+0,25
  i de to sidste bånd ·240/990, +0,3/0,6/1,2 pr. skud/redning/mål, *estimeret* skala som zonemotoren) og besiddelsen = andelen af tik (før
  andelen af afleveringer). Live: Match.tsx læser `sim.heat`/`possLog` for gittermotoren (Action Zones, Match Overview's sidste 5 min = 55 tik)
  i stedet for én stikprøve pr. kommentarlinje. En kamp (Man Utd–Everton, frø 1): afleveringer 361/270, tacklinger 13 af 18, hovedstød 23 af 40,
  indkast 12, besiddelse 63/37. **Fejlen:** skuddet (takeShot 0x702311 → `keeper(s)`) slog keeperen op som "aktiv spiller med keeperposition";
  er menneskets keeper udvist/båret ud uden udskiftning, gav det null, keeper700420 svarede tilstand 3, og R2's 0x703f4e læste `k.x` →
  `Cannot read properties of null (reading 'x')` (e2e 1 af 5; `scripts/grid-fuzz.ts` med tilfældige indgreb fandt den i kamp 2 med frø 3).
  Originalens sub_6ce110 tager da den første spiller på banen (0x6ce1be–0x6ce1df) – porteret i `keeper` (pladsbyttet 0x6ce1d2–0x6ce1fa ikke).
  Uændret, når keeperen er på banen: låsetrinstestene bit for bit ens. Test: tests/gridStats.test.ts (summer, besiddelse, varmekort, momentum,
  kamp uden keeper), e2e-soak kontrollerer gitterrapporternes statistik.

- 2026-11-12 – **Runde 10A: originalens kalender (England), forkørslen, moralen og staffState-resten** (noten `~/cm0102-engine/notes/calendar-prerun.md`).
  **Nyt værktøj:** unicorn-harnessen `~/cm0102-engine/tools/sched/` (emu.py kalder én funktion i cm0102.exe isoleret – rene funktioner giver
  originalens tal direkte; pip3 install --user unicorn). **Kalenderen** (`src/game/cmCalendar.ts`, kun original DB i ægte tilstand): spilstarten
  0x830520 + 0x828480 (hovedlandets +0x2a, Europa > 1/9-2001 → 1/9, −4 uger; England 14/7-2001 – før 1/7 beholdes 1/7, da sæsonskiftet ligger 1/7);
  ligaskemaerne EngPrm/EngFirst/EngSecond/EngThird::create_schedule (0x573660/0x571980/0x5757a0/0x5770e0 → `data/cmSchedules.ts`, genereret af
  harnessen; juleblokken pr. ugedag for 17/12) – **2001–2016 ens med originalens kode for alle fire ligaer** (tests/cmCalendar.test.ts mod
  tests/fixtures/cm-schedules.json); League::create_fixtures' rundedatoer og tidspunkter (Fixture.slot), add_fixture 0x5aa680 + find_new_fixture_date
  0x5ab510 (søgerækkefølgen, vinduet; sammenstødsreglen forenklet – 0x5ad780/0x5adba0 ikke porteret) – PL-runde 26 (skemaet har 2/2-2002 to gange)
  flyttes til onsdag 6/2 som i oraklet; tv-flytningerne League::move_fixtures_for_tv 0x685640 (i dag + 4 uger, rand(ude +0x80 + 1500) + rand(hjemme
  +0x80), 0 ved en kamp 2–5 dage før/efter); FA Cup-datoerne EngFaCup::create_round_table 0x56f320 (talt fra finalen). **Før/efter:** spilstart
  1/7 → 14/7, PL 11/8 → 18/8 (sidste runde 25/5 → søndag 19/5), First–Third Division 11/8 (som før, nu originalens 46 runder til 5/5), FA Cup's
  første runde i spillet 26/9 (onsdag) → 8/12 (lørdag), finalen → 11/5. **Forkørslen 0x5cc850 analyseret** (alle kald – noten); hos os kørte
  0x62b7b0 + 0x828110 allerede fra 1/1 – nu til 14/7. **Moralen:** sub_535a80 0x536285 (+0x45 = 10 ved spilstarten), staff_adjust_morale 0x544710,
  0x5ce2d0's daglige blok 0x5cf4c8 (rand(10) = 0 → halvvejs mod 10 + rand(10 − kampe)) og 0x5ce0b0 (truppens moral efter Influence og
  kontrakternes +0x44) – erstatter spillets glidning mod 13 i ægte tilstand (cmPlayerData.ts cmAdjustMorale/moraleDay/cmSquadMoraleDaily).
  **staffState:** klubskiftet 0x8c9720 (0x8ca549–0x8ca618, inkl. klubbernes +0x80 ± verdensomdømme/100 ved skiftet – cmStaffStateMove fra setClub);
  0x548da0 læst, men ikke porteret (løkkevariablen M er uinitialiseret – noten). **Kampstarten** (ADVANCE=2001-08-17 – tilstanden før 18/8's kampe;
  grid-kickoff-diff, 20 PL-kampe, hjemme/ude): moral 12,8/12,7 → 13,5/13,7 (orig 14,4/14,8), kondition 99,6/99,8 % (før: efter 11/8-runden;
  orig 99,4/99,5), kamp-CA 152,7/136,5 → 153,3/137,5 (orig 151,4/136,1). **Inddatakontrollen** (grid-input-check, ADVANCE=2001-08-17): kamp-CA
  "alt fra spillet" +1,01 → +0,13 (|CA| 2,61 → 2,59), "kun staffState" +0,88 → +0,08, kontrakt +0x44 132/399 → 172/395 ens, staffState 152/399 →
  139/395 ens (bias væk, enkeltværdier tilfældige). **Sæson** (grid-season.ts, frø 1/2/3, nu alle 380 kampe til 20/5): 2,94 · 57/24/19, 2,97 · 55/21/23,
  2,90 · 48/27/24 (før: 370 kampe 3,00 · 51/26/23, 2,95 · 54/24/22, 3,05 · 50/25/25; originalen 2,75–2,98 · 51–53 %). **Nyt spil:** 7,2–8,4 s → 9,0–9,1 s.
  **Test:** vitest 81 filer/379 grønne, e2e klassisk med E2E_ENGINE=original grøn.
- 2026-11-13 – **Runde 11B: gittermotoren lidt hurtigere (resultatneutralt) – målet ≤ 25 ms er IKKE nået.** Maskinen havde belastning 9–26
  hele runden (andre agenter), så tallene er usikre: skiftevis kørt (fingeraftrykkets 60 kampe, vægur, bedste af 4) ce7f46a 159 ms → 146 ms
  pr. kamp (~8 %). Ændringer (samme rand-kald i samme rækkefølge, samme float32/ftol): knock-tjekket 0x6cfe10 uden arrays/lukninger i
  skridt-grenen og Injury Proneness' indeks fast (før `ATTRS.indexOf` ×3 pr. kald); karaktervedligeholdet sub_6f4aa0 (`upkeep`) uden 5 lukninger pr.
  spiller og tik (`upkeepRating` returnerer w); handlingsrækkefølgen sub_6bd760 regner sorteringsnøglerne én gang og sorterer indeks (samme
  sammenligninger → samme MSVC-qsort-rækkefølge); `sidesOf`/zonevalgets verden med et sidste-opslag foran WeakMap'en; runTarget uden kopi af
  modstanderne og uden lukning; ownKeeper/nearestOppDist uden filter/map (sitLists' visninger); passOptions uden filter/destrukturering/inB-lukning,
  nationsfaktoren som Set; matchSubs' `sideOf` gemt (filter+sort var den samme liste hver gang), `slotWord` uden objekt pr. opslag, A_KEYS i
  stedet for Object.keys; kommentarkøens vejrtabeller og dødboldslisten som konstanter. Prøvet og droppet: mulberry32 skrevet ind i rand
  (`randOfRng`, samme tal) – ikke målbart hurtigere. **Bevis:** fingeraftryk (sha1 af GridResult + trupper + næste rand for 60 kampe + 10 sete
  kampe med kommentarkøen og needsWinner) identisk efter hvert trin (`2d662fab…`); `grid-stats.ts 100 1` og `grid-season.ts` (frø 1) samme tal
  som før; tests/grid* 19 filer/114 tests grønne (lockstep, postMatch). Profilen er stadig flad (rand ~9 %, passOptions ~11 % inkl., situationen
  ~5 %, zonevalget ~4 %, matchValues/genvalget ~4 %). ≤ 25 ms kræver en omskrivning af datamodellen (typed arrays for positioner/rul, ingen
  visninger/`sync` – passOptions/situationen læser GP direkte, offsideLines/jagerne inkrementelt) – og en ubelastet maskine at måle på.
- 2026-11-12 – **Runde 10B: gittermotoren hurtigere (resultatneutralt).** ~95–105 ms → ~50–55 ms pr. kamp (bundtet; samme belastning,
  skiftevis kørt: grid-speed 150 kampe 137–174 → 71–85 ms under belastning 5–7, ×1,9–2,0). Fundet med `node --cpu-prof` + `--log-ic` og
  `%HasFastProperties`/`%HaveSameMap` (`--allow-natives-syntax`): **GP-objekterne stod i ordbogstilstand** – `f32Fields` lagde accessorer på hver
  spiller med `Object.defineProperty`, og `p.f` blev bygget med `f[k] = …` (34 nøgler). Nu: kondition/ventende kondition/agitation og
  instruktionerne er accessorer på en fælles prototype (`GP_F32`, felterne `_cond/_pcond/_agit` – rundes først til float32 fra f32Fields som før –
  og `_instr` med `_ilo/_ihi`, så de varme stier tester bits uden BigInt: `L.instrLo/instrHi`); alle senere felter (view, recRaw, staffRaw,
  marker0, giver, markRef, nationName …) står i literalen fra starten, så alle 40 spillere har samme skjulte klasse (et felt tilføjet efter en
  prototype giver hver spiller sin egen klasse); `p.f` er en literal med faste felter (`matchFloatsObj`). Situationen (sub_7109f0's inddata) havde
  getters i literalen – nu datafelter + `SIT_PROTO`. Desuden: situationens holdlister/visningskort gemt pr. kamp (`sitLists`, `VIEW_EPOCH`),
  holdlister `sidesOf(m)` i freeRun/spaceAhead/canSee/runTarget/ownKeeper/teammatesAhead, zonevalgets verden pr. kamp, laneBlockers samler
  forsvarerne én gang, bearing-tabel, rand med den almindelige gren først, footForTarget uden kopi af visningen, fejlsøgningens tekster kun med
  `setGridDebug`, aiTeam: `intrinsicFromShown`/`dayOf` gemt (rene funktioner), matchRoleScore's datoer i cachen, matchSubs' id-opslag i et kort og
  samspillet uden `Array.from(recRaw)`. Rækkefølgen af rand-kald og float32-semantikken er urørt. **Bevis:** fingeraftryk (sha1 af hele
  GridResult + spillerne + næste rand) for 60 kampe identisk før/efter efter hvert trin; `grid-stats.ts 100 1` og `grid-season.ts` (frø 1) giver
  samme tal; en hel sæson i spillet giver samme resultater (sha1 af alle 2.611 kampes resultater og spillernes kondition/moral/skader/cmFit);
  tests/grid* (19 filer, 116 tests, heraf lockstep og postMatch) består. Profilen er nu flad: rand (~600.000 træk pr. kamp, 2/3 er rullene
  sub_6f44a0) ~10 %, passOptions ~12 %, genvalget/samspillet ved dødbolde ~9 %, kampstarten ~6 %. ≤ 20 ms kræver en dybere omskrivning
  (fx typed arrays for positionerne og færre objekter pr. tur i passOptions/situationen).
- 2026-11-12 – **Forhold, moral og forkørsel** (noten `~/cm0102-engine/notes/relations.md`). **Forholdene staff+0x65 / club +0x9b..+0xaf –
  porteret (`src/game/cmRelations.ts`):** startværdierne er DATABASENS præferencer (staff.dat +97..+144 i originaludgavens 157-bytes post; i
  Swedish_fixed 110 bytes + en 52-bytes tabel via +101; club.dat +155..+175) – runde 9b's "ikke databasens" var forkert (hukommelsens id'er ≠
  databasens): RP-linjerne i ls20 er præferencerne for de indlæste personer, ikke-indlæste (ledige trænere, stab/spillere i ikke-valgte lande) = 0
  på pladsen. Primitiverne 0x547790–0x548082 (alle), den daglige game_update_squad_relationships 0x5d6d10 + 0x5d7190 (efter 0x5ce2d0/0x5ce0b0;
  ikke i forkørslen), falmningen 0x547f90 og Loyalty-trinet 0x5d3b43 i udviklingen (cmDevelop.ts), 0x867700's managerdel (cmFlagSet → cmRelOnFlag).
  Læserne: sub_6ec010's forhold (gameInputs.ts matchRelOf, anføreren via GridMatchCtx.captainRel), afleveringsmulighederne (GP.favoured/disliked),
  kamprapporten (postMatchGame.ts prefs/disStaff/favStaff), managerblokken i trupplanen (cmSquadPlanGame.ts), moralens ±3 (0x5cf52e/0x5cf541).
  **Moralen:** transferanmodningen 0x4d8757 (+12) / 0x4d87bd (−12). **staffState:** ungdomsleddet 0x5ce8e1–0x5ce94e med landets +0x85.
  **Forkørslen:** `src/game/cmPrerun.ts` (0x5cc850's trin i originalens rækkefølge, registerPrerun) – konditionsmodulets Injury-trin flyttet dertil
  (samme resultater); kontrakt/økonomi/manager-trinene står tomme til de andre porteringer. **Kontrol** (ls20, ADVANCE=2001-08-17, ny world-fil):
  inddatakontrollens "forholdene staff+0x65" 304 → 392/395 (de 3: Arsenals manager er menneskets i oraklet, 1 hændelse), "kun forholdene" |float|
  0,060 → 0,002, "alt fra spillet" 1,092 → 1,035; rel-check.ts (RP, 181 kampspillere ved 14/7) 126 → 159 ens (16: personer, originalen ikke
  indlæser). Kampstartens moral uændret 13,4/13,6 (orig 14,4/14,8 – medierne 0x754a30/0x741020/0x736c00 og forsæsonens venskabskampe mangler).
  Sæsonen (grid-season.ts frø 1/2/3): før 2,94 · 57/24/19, 2,97 · 55/21/23, 2,90 · 48/27/24; efter 2,97 · 49/24/26, 2,98 · 54/25/21, 3,17 · 54/23/22.
  Nyt spil 8,2 → 9,5 s. **Ikke porteret:** originalens indlæsningsregel (hvem der er i hukommelsen), formanden (club +0xbf), medierne, Staff_Records
  0x868c50/0x869480/0x86a1c0/0x86a800 (moral ved mesterskab/oprykning/nedrykning/pokal), Fine 0x5a5980, AWOL 0x41a360/0x419840, skadernes nyheder
  0x630ee0, transfers 0x842320/0x8c1290/0x8c18c0, 0x5ce2d0's kontraktgrene 0x5d1a47/0x5d1e45, 0x548da0 + M. **World-filerne skal genbygges**
  (cmRaw.prefs, cmRaw.clubPrefs, cmRaw.nation85, staff[12] = personpostens skjulte egenskaber).
  **Tests:** tsc, vitest 84 filer (inkl. tests/cmRelations.test.ts), e2e klassisk (E2E_ENGINE=original) grøn; soak 2 sæsoner grøn med den nye
  world-fil, men med den GAMLE world-original.json går den ned i sæson 1 (MatchSim uden målmand i `activateNation` 0x… sim.ts:631, kaldt fra
  soak's acceptJob i et andet land) – 850498d består samme soak; fejlen er stiafhængig (andre transfers/moral → andet jobskifte) og ligger i
  activateNation (konditionsmodulets skader cmFit rulles ikke tilbage som Player.injury), ikke i forholdene. Ikke rettet.

- 2026-11-13 – **Bestyrelse og job (MANAGER_MANAGER, kun den originale database i ægte tilstand).** Nye moduler `src/game/cmBoard.ts`
  (originalens funktioner) og `src/game/cmBoardGame.ts` (spillets data ↔ originalens felter, krogene); afkodningen i
  `~/cm0102-engine/notes/board/` (A daily/init, B1–B6 ugentlig, B4–B5 afgang, C efter kamp/handler, D forventninger/tekster, E1 ledige job,
  E2 kandidatscoren, F omdømmet, G/G2 0x844780). **Porteret:** 0x68f130 init (på databasens dato 1/1), 0x694c80, 0x6a3770 forventninger
  (flag + mål +0x2c, fyringskø for "gamle" managere), 0x695240 efter hver kamp (begge hold, efter tabellen; nyheden/pressehistorien uden
  0x74b060), 0x69aba0 afgangsbeslutningen med 0x69b350/0x6ac470/0x6ac560/0x6a0e70, 0x697c40 ugentlig (+8/+6, form/stimer, placering mod sidste
  sæsons, bonus, europæiske gulve, managerens omdømme 0x69a36c, formuebåndet), 0x68f9c0 dagligt (månedens tillidsnyhed, fix_missing_jobs,
  afgangskøen 0x69b650/0x69b790 med ceil(n/2), ledighedslisten med udnævnelse/rygte/jobtilbud), 0x69ba50 (fase 1, assistent/træner, nødsøgning,
  fase 2, datoerne), 0x69d1b0 (job 5), 0x69f810, 0x69c540, 0x69ca00 (ansøgning), 0x6a4f80 (tilbud "som om"), 0x69ebc0-delen ved acceptJob,
  0x6b281d (afslag), 0x6b204e (opsigelse), 0x826f20 (menneskets overtagelse), spilstartens omdømme sub_535a80 0x537d59 og 0x6b6cc0/0x6d3610
  (managerens omdømme efter kampen – postMatchGame.ts giver nu managerne; kun med gittermotoren). World-filerne (alle tre originale) har nu
  stabens +8/+0xc, de skjulte egenskaber, +0x22 og +0x3e (`staff[12]`/`[13]`), formændene (`cmRaw.chair`) og nation +0x75/+0x85/+0x88.
  Spillets egne fyringer/jobmarked (board.ts boardMonthly/aiSackings/summerManagerChanges/fillVacancies/processJobTalks/boardAfterMatch og
  sæsondommen) er slået fra dér; Board-skærmen læser originalens tillid (+6/100) og forventning. **Mod oraklet** (`scripts/cm-board-oracle.py`
  læser oraklets gemte spil – club +0xcf, staff-navne, man_conf.dat; `scripts/cm-board-season.ts` spiller vores sæson): frø 1, 330 dage,
  England/Arsenal: originalen 33 af de 92 ligaklubber med ny manager (37 i hele England; dag 1 → dag 330, `runs/bj-d1` mod `seed1-d330-3.9.60`),
  vi 37 klubber (56 udnævnelser), 13 fælles; men vi har 8 skifter i Premier League mod originalens 2 (Villa, Leicester). **Ikke porteret / afviger**
  (præcist): 0x844780 viljen (8,3 KB, afkodet i notes/board/G*.md, ingen tilfældige tal) – `interestHook` giver 10 (alle vil), derfor for mange
  managere, der skifter klub; inddata: personerne er world-filens 2.451 stab (originalen ~8.900), formandens 9 taktiske egenskaber (0x69d1b0's
  forenelighed) og alle præference-/yndlingslister (+0x65, club +0x9b..+0xaf) mangler, ingen landshold som klubber, ingen B-hold/spillende
  managere, Comp_Stats' +0x74/+0x75 regnet af point og resterende kampe (0x68ac40 ikke afkodet), UefaSeeding = spillets CL/UEFA-pladser, ingen
  europæisk Comp_Stats-post (bit 0x400), 0x598800 = Club.transferBudget, mediehistorierne 0x74b060 og FA-klagen 0x6a9e60 (og deres tal), 0x690d80's
  504 tekstblade (Board-skærmen bruger stadig de gamle tekstkoder af originalens bånd), ingen forkørsel 1/1–14/7 (cmPrerun.ts' managertrin kan
  kalde `boardDaily`), talrækken er egen (cmRand pr. dag/kamp – originalens rækkefølge inden for hver funktion). Næste skridt: port 0x844780
  (notes/board/G-interest.md), formændenes fulde ikke-spillerpost i world-filen, 0x690d80-teksterne, kobl cmPrerun's managertrin på.
- 2026-11-13 – **Kalender og turneringer: Champions League, UEFA Cup og Super Cup i originalens 2001/02-format** (`src/game/cmEurope.ts`, kun original DB
  i ægte tilstand; noten `~/cm0102-engine/notes/calendar-prerun.md` afsnittet "Europa"). Rundetabellerne er originalens: unicorn-kørsel af
  EuropeanCup::create_round_table 0x583c50 (stage −1 = Q1/Q2/Q3 id 250/260/270, 0–7 = 1. gruppespil, 8–11 = 2. gruppespil, 12 = QF/SF/F), UefaCup
  0x9025c0 (kvalifikation 220, 1.–4. runde, QF, SF, finale) og EurSuperCup 0x57a3c0 for 2001–2040 (`tools/sched/euro.py`, `gen_euro.py` →
  `data/cmEuroTables.ts`). Kampene får originalens fixture-koder (`Fixture.cm`; `fixtureCodesOf` bruger dem): +0x30 = runde-id +3/+4, +0x32 =
  0x43d + gruppe, +0x34 = indeks/spilledag, +0x36 = +0xb, +0x38 = +0xd (andet ben | +0xf), +0x3a = +0x17, +0x3c neutral finale. **Kontrol: en hel
  sæson i et nyt spil giver præcis oraklets kampdage og antal kampe for CL (35 datoer, 11/7-2001 … 22/5-2002) og UEFA Cup (15 datoer, 9/8 … 15/5),
  og koderne som oraklets poster i crowd1's fixtures_2001/2002.tmp** (`tests/cmEurope.test.ts`). Lodtrækningen på datoen, udskudt dag for dag til
  holdene kendes (Cup::draw_round 0x51c410, læst); seedet/landeadskilt/tilfældig efter +0xd/+0xb; gruppespil 1 (4 seedningslag, lande adskilt),
  gruppespil 2 (ikke samme gruppe/land), kvartfinalen (vinder mod toer fra en anden gruppe); CL-Q3-taberne → UEFA 1. runde, 1. gruppespils treere →
  3. runde; titelforsvarere og Super Cup (2001: Bayern–Liverpool); koefficienterne fra nation.dat +0xe0..+0x108 med roll_coefficients 0x903b50
  (læst) og point 2/1 + 1 pr. gruppespil; euro.cfg i første sæson (`data/cmEuroData.ts`). Forkørslen: kampene før startdatoen (Q1's første ben
  11/7) spilles i createGame (`compHooks.euroCatchUp`/`cmEuroCatchUp`). `fixtureType` i cmCalendar.ts bruger `f.cm.b3a`.
  **Ikke 100 % (estimater/afvigelser):** pladsfordelingen pr. rang (0x903cc0/0x904210/0x904580) er efter Bosman-projektets læsning, ikke min egen;
  collect_european_clubs bruger sidste sæsons tabel/omdømme (databasens sidste placering findes ikke i world-filen); lande uden klubber i world-filen
  → pladserne går til de næste klubber efter rang (originalen har alle lande); seedningen bruger klubbens omdømme (ikke postens seed-byte);
  sort_round_teams 0x51d2d0 / 0x51d9f0 / 0x51e220 / 0x51e870 og gruppelodtrækningerne 0x585290/0x585ab0/0x586330 er porteret efter reglerne, ikke
  instruktion for instruktion; gruppernes parring er spillets (League_Stage::create_fixtures/0x68a030 ikke porteret); præmierne er spillets egne.
  **Mangler:** Intertoto (0x633300 – tabellen kan køres; dens 3 UEFA-pladser gives til de næste klubber), alle andre landes ligaskemaer (værktøjer
  påbegyndt: `tools/sched/allsched.py`, `gen_all.py`, `stages.py`, `vary.py` – ufærdige), de nationale pokaler (`data/cmCupTables.ts` er genereret
  af `tools/sched/gen_cups.py` for de spilbare lande, men IKKE koblet ind), Liga Cup/Charity Shield, FA Cup-omkampe, sammenstødsreglen
  0x5ad780/0x5adba0/0x5ae380 (stadig forenklet), tv-nyheden. Oraklet viser Super Cup 25/8 (tabellen 24/8) – sandsynligvis sammenstødsreglen.
- 2026-11-13 – **Kalender og turneringer, del 2: pokalerne, Liga Cup, Charity Shield, ligaskemaerne for alle lande og Intertoto** (kun original DB i
  ægte tilstand). **Pokalerne** (`src/game/cmCups.ts`, `data/cmCupTables.ts` fra `tools/sched/gen_cups.py`): 20 klasser (EngFaCup 0x56f320 … UsaOpenCup
  0x90b170, se filhovedet) – kampdato/tidspunkt/ben/dage/omkampe og fixture-koderne (+0x30/+0x34/+0x38/+0x3a/+0x3c) fra rundeposten, runderne talt
  fra finalen; omkampe (Cup::process_fixture 0x51a6e0–0x51a8b2, læst): uafgjort uden +0x38 & 3 → omkamp +0x22 dage efter, flyttet af
  find_new_fixture_date 0x5ab510 (oraklets FA Cup: lørdag → onsdag 11 dage efter), koden + 1, +0x0f/+0x11's flag; to ben med +0x0f i andet ben;
  +0x38 & 0x4 = ingen udebanemål (Intertoto 1. runde, Liga Cup'ens semifinale 0x4200/0x4003 – 0x4000-reglen "udebanemål først i forlænget" er her
  "ingen udebanemål", *afvigelse*); neutral bane efter +0x13 (prepareMatch). **Liga Cup** (Worthington Cup, `LC-60`, EngCcCup 0x56c570: 7 runder,
  21/8 … finalen søndag 31/3, semifinalen 2 ben/21 dage) med originalens deltagerstruktur (byes-nøglen = engelske klubber i Europa: 3. runde; 36 − 3k
  fra 2. runde; resten i 1. runde – rækkefølgen division → omdømme er *estimeret*). **Charity Shield** (`CS-60`, EngCharity 0x56d640: søndag 12/8,
  neutral, straffe uden forlænget; mester mod pokalvinder, 2001 Man Utd–Liverpool). **Ligaskemaerne**: 27 ligaer (`tools/sched/gen_all.py` →
  `gen_ts.py` → `data/cmSchedules.ts`, hvert år 2001–2040 kontrolleret eksakt; variantnøgler wd1712/parity/parity+wd1712, år-grene GerFirst/FraFirst
  2001): Tyskland 1–2, Tyrkiet, Belgien, Danmark 1. division, Brasilien, Holland 1–2, Grækenland, Skotland 1.–3. division, Portugal 1–2, England 1–4,
  Italien A/B, Frankrig 1–2, Spanien 1–2, Argentina 1–2 (Apertura + Clausura), Kroatien. Uden skema (spillets kalender): Danmarks og Skotlands
  split-ligaer (CM4, CM34), Australien, Sverige, Japan, Norge 1–2, Rusland, Polen, Korea, USA (forårsligaer/andre felter i klassen – ikke undersøgt),
  og Tjekkiet/Schweiz/Østrig/Mexico (ingen klasse i originalen). Et skema bruges kun, når antallet af runder passer med spillets liga.
  **Intertoto** (`UIC`, IntertotoCup 0x633300: 23/6 … finalen 7/8 + 21/8, 60 hold, 3 vindere til UEFA Cup'ens 1. runde; assign_intertoto_places
  0x904e30 læst for koderne, pladserne efter Bosman-læsningen) – fra 2. sæson spilles 1.–2. runde (før 1/7) som forkørsel ved sæsonskiftet.
  **Mangler stadig:** sammenstødsreglen 0x5ad780/0x5adba0 (læst delvis: dagene −2/−1/0/+1 for kamptype < 0x17, juledag 0x13, landespecifikke
  lukkede datoer 0x9cf3e4/0x9cf31c/0x9cf408, 0x15 uden sammenstød – ikke porteret), 0x5ae380/0x5ae9d0, klubbens ugedag +0x72, tv-nyheden; Super Cup'en
  ligger derfor 24/8 (oraklet 25/8). Pokalernes lodtrækningsdatoer, Coppa Italia/KNVB (ligaklasser), præmier.
- 2026-11-13 – **Bestyrelse og job, runde 2: viljen 0x844780, fremskrivningen 0x68ac40, mål-omdømmet 0x83bf40, forkørslen.** Nyt modul
  `src/game/cmBoardInterest.ts`. **Porteret:** 0x844780 staff_interest_in_job_at_club (check = 0, som 0x69f810 kalder den; hele vejen fra
  afvisningerne over præferencer, rivaler/Old Firm/Italien/Kroatien–Jugoslavien, job-/målfaktorerne, bestyrelsestrykket, klubniveauerne 7a/8
  (grund-, divisions-, Europa-, chef-, rigdoms- og mål-omdømmeled), sproget 7b/8a, fremmed nation 7c, ansættelsestiden 7d og 8b (X, R, Y,
  verdensdelene, G2)) – noterne G/G2 kontrolleret mod disassemblyen på springtabellerne, vægtene og 8b; **rettet i noten:** gulvet 0,2 (ikke 0,25)
  ved X < 0 (0x8463bc). 0x4b02e0 comp_util_get_league_clash_type (titel-/oprykningskamp, af Comp_Stats +0x72..+0x75 og +4). 0x83bf40
  update_club_target_reputation (gemt i `GameState.cmTargetRep`, når computerens trupplan 0x83cb40 kører forbi indgangen). 0x68ac40
  League::update_projected_positions med vt+0x68 (0x48e380 og de engelske 0x573260 First/Second 3–6, 0x578660 Third 4–7) → 0x4ae300's o1, som
  0x69b350 bruger (`StatsEntry.projected`). Fundet: Comp_Stats' vedvarende +0x73/+0x74/+0x75 skrives af 0x684cd0 (League-tabellens +0x39/+0x3a,
  ikke afkodet – stadig regnet af point og resterende kampe), 0x4ae300 skriver kun en midlertidig post. Forkørslen: `cmPrerun.ts`' trin
  'managers' kører `boardDaily` hver dag 1/1 → start (uden nyheder). World-filerne (alle tre originale) har nu staff [14] (+0x24/+0x28 –
  landsholdet), nation +0x71, "Europe"s id og byernes +0x33 (og runde 1's formænd/+0x3e, som manglede i c7094f6's filer).
  **Mod oraklet** (frø 1, England/Arsenal, dag 1 → 330; `scripts/cm-board-season.ts`, `INTEREST10=1` = runde 1's "alle vil"): før 65
  udnævnelser i 39 klubber, 14 fælles med originalens 33, Premier League 8; efter 43 udnævnelser i 43 klubber, 18 fælles, Premier League 7
  (Blackburn, Bolton, Charlton, Fulham, Southampton, Sunderland, West Ham – originalen Villa og Leicester), samme efterfølger 1 (Norwich: Brian
  Flynn). Dag 1 (`scripts/cm-board-start.ts` mod `runs/bj-d1`): 91/92 engelske ligaklubber har samme manager (Exeter: ledig i originalen, hos
  os spillets genererede manager); forkørslen ændrer intet i England (som originalen). Premier League-skifterne er afgange (0x69aba0/ugentligt
  – tilliden af vores kampe), ikke viljen. **Mangler (præcist):** 0x684cd0's +0x39/+0x3a, den europæiske Comp_Stats-post ("expect glory",
  bit 0x400 – oraklets man_conf.dat-layout ikke afkodet), landsholdene som klubber (28 ledige personer med landsholdsjob 6/8/10 får viljen 0),
  stabens kontrakt +0x44/+0x45 (0), 0x48aff0 (club +0x73 efter hjemmekampe), 0x846920 (søsterfunktionen, kun check = 1), FA-klagen 0x6a9e60
  og mediehistorierne 0x74b060. Test: tests/cmBoardInterest.test.ts. Ydelse: de genbyggede world-filer (formændene m.m.) og forkørslens
  managertrin gjorde nyt spil 35 → 43 s (England, original); `updateWageBill` slår nu udlejede spillere og stab op pr. klub ved spilstarten
  (resultatneutralt – samme summer) → 21 s. `boardPrerun.on` (cmBoardGame.ts) slår managertrinet fra til målinger.

- 2026-11-13 – **Medier og moral** (noten `~/cm0102-engine/notes/media-morale.md`, kun den originale database i ægte tilstand). **Målt først:**
  et nyt mediespor (`~/cm0102-engine/tools/md/`: RT_WRAP af staff_adjust_morale 0x544710 med returadresse + 23 medie-/rekord-/bøde-/AWOL-funktioner,
  i en separat kopi af Bosman-kilden; spor `oracle/runs/md1.txt` 45 dage, `md2.txt` 330 dage, frø 1). For ls20's 374 kampspillere frem til 17/8 er
  den største manglende moralskriver **sign_contract 0x4cf720 (0x4d004e: +20 ved en ny almindelig kontrakt – 74 spillere, +1,37 pr. spiller)**;
  medierne 0x736c00 giver kun −0,03 (−12 i alt). Kampstartens hul skyldes altså kontrakterne (computerens forlængelser 20.–24/7 i CONTRACT_MANAGER),
  ikke medierne. **Porteret (`src/game/cmMedia.ts`):** sign_contract's +20 (setClub uden leje, renewContract – i stedet for spillets +2/+4 –,
  aiRenewals) og Staff_Records' klub-/trupdel: mester 0x868c50 (omdømmet mod 500·ligaens højst +750, tilskuertallets maksimum +20·omdømme,
  ligakampe > trunc((hold − 1)·runder·0,33) → moral +20/+0x44 +100, ellers +10/+50), oprykning 0x869480 (+500, +10·omdømme, moral +15, +0x44 +75),
  nedrykning 0x86a1c0 (−500 mindst 750, moral −15, omdømmet ×0,9/×0,95 efter trupstatus), pokalvinder 0x86a800 (omdømmet) – `cmRecordsDaily`
  dagen efter turneringens sidste kamp. **Kontrol** (ADVANCE=2001-08-17 grid-kickoff-diff.ts, ls20): moralen ved kampstart 13,44/13,62 → 13,68/13,89
  (orig 14,39/14,81); resten (~0,7–0,9) kommer, når kontraktporteringens forlængelser i juli kobles ind og kalder `cmSignContractMorale`.
  Mediehistorier over en sæson i originalen (md2): 1.699 forslag 0x72c1f0 (type 0: 1.086, AWOL 8: 278, 2: 164, 0xd: 78, 0x23: 33), 231 0x744240,
  416 0x741020, 435 virkninger 0x736c00 (5.448 moralkald, −1.036), 108 0x74b060 (bestyrelsen). **Ikke porteret:** selve mediesystemet
  (0x754a30-køen, 0x72c1f0/0x744240/0x733a60/0x735870/0x741020/0x736c00/0x73e870/0x74b060 – kortlagt i noten), Fine 0x5a5980 og AWOL
  0x4190d0/0x41a360/0x419840 (de kalder ikke 0x544710 – kun staffState/forhold), skadernes nyheder 0x630ee0, managerens/formandens historik og
  omdømme i Staff_Records, stadionets +0x44 og forlængelsestilbuddene 0x4cda70 ved mesterskab/op-/nedrykning. World-filerne skal ikke genbygges.
- 2026-11-16 – **Kalender: Norge 1. division og USA, næste sæsons Europa i juni** (ORIGINAL_PARITY.md punkt 12–13). NorFirst::create_schedule 0x790040
  tæller ligaens klubber (personerne [0xae23b4] à 0x245, +0x57 → ligaen [0x9cf6c0]): 16 → 30 runder, ellers 26 – `gen_all.py` har `PRE` (lægger 16
  klubber i unicorn-hukommelsen og rydder bagefter); UsaMls 0x9072d0 stage −1 = 32 runder (stage −2/−3 = 22/12 rækker, ikke brugt af ligaen; klassen
  laver selv kampene 0x908xxx – ikke porteret) → `CM_LEAGUE_CUT` (cmCalendar.ts: tredobbelt turnering stoppet efter 32 runder, kun med originalens
  kalender). 36 klasser, de 34 gamle uændrede ved genkørslen; tests/fixtures/cm-schedules.json +32 nøgler. Fundet: originalens ligaklasser (exe'ens
  `comp\leagues\*.cpp`) har ingen Tjekkiet/Østrig/Schweiz/Mexico. Ikke porteret: AusNsl 0x4111a0 (24 rækker + 10 slutspil for 14 klubber; rundefølgen
  League::create_fixtures 0x6835c0 → 0x68a030 genbruger rækker med rand(4)) og PolFirst 0x7c8df0 (grupper à 8 i begge faser). **Europa:** `cmEuroNextSeason`
  opretter næste sæsons turneringer på dagen for den første lodtrækning (CL Q1/Q2 26/6-2002 – *estimeret* tidspunkt), den gamle sæson i `g.cmEuroPrev`
  til seasonRollover (`cmEuroRolloverStart`/`cmEuroRestoreNext` – de nye kampe holdes uden for prune og historikken); seedingens "første sæson" (euro.cfg)
  er nu kun spillets startsæson.
