# Skærmliste til natten (kl. 01-06): K3 (125 tekster) og K4 (skærm for skærm)

Brug: hovedsessionen styrer originalen (Bosman Edition, testspil – ALDRIG ejerens karriere) med `cmctl` (`shot f.png`, `click x y`, `move`, `key`, `type`;
billedet er 2560x1664 for et 1280x832-vindue). Byg: `swiftc -O scripts/cmctl.swift -o <scratch>/cmctl`. Én `shot` pr. skærm/fane/menu.
Udtræk: `npx tsx scripts/text-parity.ts --list ""` (125 nøgler, 17/12-status) / `--top`. Eksisterende billeder: `~/cm0102-engine/work-ui/{history,newgame,r2,r3,r4}`,
`~/Claude-Screenshots` (107 ejerbilleder, ikke navngivet) og noter i `docs/ORIGINAL-UI.md` – de dækker Squad, Tactics, Training, Next Match, Finances, Last Match,
sidemenuer, Game Options. Mangler billeder (ingen note): Player-skærmen i detaljer, International/VM/EM, Awards, Manager History, Job Information, Staff-rapporter, Competitions-faser, kampskærmen.
`docs/k3-noter.md` har baggrunden: mange nøgler er kolonne-/knapetiketter fra datafiler (ikke exe-strenge) og kan kun findes ved at læse skærmen.

Regel pr. nøgle: (1) find originalens ordlyd på skærmen -> ret `en.ts` (+ alle 10 sprog); (2) findes funktionen ikke i originalen -> flyt/skjul til Game Options
eller allow-liste (`scripts/data/text-parity-allow.json`); (3) nøgler markeret **M** bruges kun af det moderne tema/ikke-klassiske skærme (Club.tsx, Transfers.tsx, Tactics.tsx,
Match.tsx, Shell.tsx m.fl.) – tjek kun, at de ikke vises i klassisk; ellers ingen aflæsning (spar tid).

## (a) Rækkefølge (nyt spil, England -> fx Man Utd/en mellemklub, ca. 5 timer)

Nyt spil: England, vælg klub. Sidebjælke venstre (klik på managerens navn = managermenu; Competitions/Nations & Clubs/Game Options er sidemenuer, se ORIGINAL-UI.md).
Rækkefølgen er lagt, så hver skærm nås med få klik fra den forrige; kamp-/dagsafhængige skærme ligger sidst.

| # | Skærm | Navigation (originalen) | Nøgler/K4 |
|---|---|---|---|
| S1 | Squad (Squad-fane) | efter nyt spil: Squad. View ▾ (alle poster), Sort By ▾, Assistant ▾, Filter ▾; skift view til Overall Stats/Int. Caps/Lge Apps | K3 + K4 |
| S2 | Player (spillerside) | klik en spiller i S1; faner: alle (Overview, Contract, History, Attributes/Scout report, Stats), spillerens ▸ menu | K3 + K4 |
| S3 | Player: spiller fra anden klub | Nations & Clubs ▸ League ▸ klub ▸ spiller; Enquire/Offer/Scout-knapper, bud-dialoger | K3 + K4 |
| S4 | Negotiation (kontrakt) | på S3: Offer/Make Offer -> kontraktskærm (Wage, Appearance Bonus, Yearly Wage Rise, relegation/promotion clauses), send tilbud | K3 + K4 |
| S5 | Transfers (klub-fane) og Transfer Status | Squad -> Transfers-fanen (<< Season Season >>); Man Utd (managermenu) ▸ Transfers; Player & Staff Search -> Filter ▾ (custom) | K3 + K4 |
| S6 | Tactics + Edit/View-menuer | Tactics ▸ nederst; View ▾ (Forward Runs, Run With Ball, Condition/Goals/Form), Edit ▾; With/Without Ball | K3 + K4 |
| S7 | Training | Training ▸ nederst; Schedule (grå)/Coaches/View ▾; Load schedule (gemte skemaer) | K3 + K4 |
| S8 | Club-faner: Next Match, Fixtures, Finances & Info | Squad -> faner; Next Match (Assistant/preview), Fixtures | K3 + K4 |
| S9 | Staff (managerens stab) + rapporter | Finances & Info -> Non-Playing Staff / Player & Staff Search; klik en fysio/træner for rapporter (physio report, coach report) | K3 + K4 |
| S10 | Competitions: liga, pokal, europæisk | sidebar Competitions ▸ England ▸ Premier League (tabel, Fixtures, Top scorers, History); European ▸ Champions League/UEFA (grupper, slutspil) | K3 + K4 |
| S11 | International / World Cup / Nations | Competitions ▸ World Cup ▸ (kvalifikation: CAF/AFC/CONCACAF/UEFA/OFC/CONMEBOL), International ▸ Euro/Olympics; Nations & Clubs ▸ Nations ▸ England, Nation-skærm, Oceania, scout-valg | K3 + K4 |
| S12 | Awards | managermenu/Competitions ▸ Awards (månedens manager, spiller, tidligere vindere, week ending) | K3 + K4 |
| S13 | Manager History / Manager Stats | managermenu ▸ Manager Stats / History (Managerial Career, Manager of the Month) | K3 + K4 |
| S14 | Job Information / jobtilbud | managermenu ▸ Job Information; Resign from Club (kun testspil!) -> klubløs -> Job centre / jobtilbud | K3 + K4 |
| S15 | Game Options + Save/Exit | Game Options ▸ Save Game (bekræftelse "Game saved"), Exit Game (spørgsmål om gem), Game Settings | K3 + K4 |
| S16 | Europæisk truptilmelding | Inbox/News: besked "register squad" (efter sommer), kun når Europa-klub; ellers spring over | K3 |
| S17 | Kampdag (match) | Next Match -> Play/Continue. Kampskærmen: Pause/Resume, hastighedsmenu (Commentary Speed, 8 trin), Tactics under kamp ("waits for ball out of play"), Stats/Ratings-fane; spillet ordet "one…twenty" i kommentaren (min./antal) | K3 + K4 |
| S18 | Reserves / Friendly / Last Match / Played Match | Control Reserve Team, Last Match ▸, Friendly (Competitions ▸ Friendlies), spillet landskamp (Intl kind) | K4 |
| S19 | News (indbakke) | sidebar News: tom liste, valgt besked, ▸-menuen i titelbjælken | K3 + K4 |

Hold spillet kørende til: (1) sommerpause/transfervindue lukket (april-maj) for `transfer.windowClosed`, (2) landskampsdage for S11/S18, (3) ligafaserne. Brug sim til
dato – nøgler markeret D kræver bestemt dato/hændelse.

## (b) Nøgler pr. skærm (nøgle = vores nuværende engelske tekst)

### S1 Squad
- `cl.sq.assistant` = Assistant Picks (menu/knap Assistant ▾)
- `cl.sq.firstXI` = First XI (View/Sort-valg)
- `cl.sq.c.lgApps` = Lge Apps, `cl.sq.c.lgGls` = Lge Gls (kolonneoverskrifter i View: Overall/League Stats)

### S2 Player (egen klub) – ret kolonne-/gruppe-/hændelsestekster
- `cl.pl.callUp` = Call Up To First Team (reserve/youth-spiller, menu)
- `cl.pl.banGames` = {n} match(es) (karantæne), `cl.pl.banYellows` = Accumulated yellow cards (D: spiller med karantæne)
- `cl.pl.bonus.app` = {v} Appearance Bonus (Contract-fanen)
- `cl.pl.ach.top` = Top scorer in the {comp} ({n} goals), `cl.pl.ach.world` = World Player of the Year – no. {n} (Achievements/History; stjernespiller)
- `cl.pl.grp.technical` = Technical (attributgruppe: Technical/Mental/Physical), `cl.sr.cmp|tck|hea|fou|fld` = Cmp/Tck/Hea/Fou/Fld (scout-/attribut-forkortelser; se Attributes-fanen)
- `player.gone` = Player no longer exists (D: pensioneret spiller, opslag via søgning), `player.nextClub` = Next club (kontrakt udløbet, Bosman)
- `common.free` = Free agent (**M** muligt; tjek fri spiller i klassisk), `attr.naturalFitness|oneOnOnes|importantMatches|injuryProneness|dirtiness|professionalism|sportsmanship` (**M**/tjek:
  originalens Hidden-attributter vises kun i Editor; findes de i klassisk Player? Ellers allow-list), `group.technical|hidden` (**M**)

### S3 Player (anden klub) + bud
- `player.preContract` = Bosman: offer free contract (spiller i sidste kontraktår), `player.enquire` = Enquire (menupunkt), `player.scoutSent` = {scout} has been sent to watch him.,
  `player.rangeHint` = Ranges narrow the more the player is scouted (scoutrapport), `player.bidSent` = Offer sent. The reply will arrive in your inbox.
- `transfer.alreadyBidding` = You already have an active offer for this player., `transfer.loanNonEu` = British clubs are not allowed to loan non-EU players. (D: bud-lån af ikke-EU), `transfer.noLoanClub` = No club wanted to take him on loan right now.,
  `transfer.windowClosed` = The transfer window is closed (April–May). (D: apr-maj, exe: "The next transfer window opens on {date}."), `transfer.loanTermsRejected` = The club does not accept those terms.
- `cm.confirm.plus` = Sign {player} from {club} for {fee} plus {list}? (bud med spillere inkluderet), `cm.sc.pick` = Pick the club the scout should watch (scout-valg, se S11)
- `neg.pendingMp` = He likes the offer, but other clubs can bid too – he will answer tomorrow. (**M**/D: Bosman-tilbud, flere klubber)

### S4 Negotiation
- `cl.neg.wageRise` = Yearly Wage Rise ({n}%), `cl.neg.relegationCut` = Wage Drop After Relegation ({n}%), `cl.neg.promotionRise` = Wage Rise After Promotion ({n}%), `cl.neg.accepted` = {player} has accepted your contract offer.
- `contract.offerBudget` = Board block contract offer to {player} (bestyrelsen nægter pga. budget; D)

### S5 Transfers / Transfer Status
- `cl.tr.custom` = Your own search ({n} filters) (Filter ▾-valg i spillersøgning/Transfers)
- `cl.bid.loanAsk` = They would like to take him on loan. (Transfer Status, D: lånebud modtaget)
- `cl.job.title`/`cl.job.intro`: se S14 (samme skærm i vores kode)

### S6 Tactics
- `cl.tac.run.fl|fr|bl|br|none` = Forward left/Forward right/Back left/Back right/No run (Forward Runs/Show Runs-listen)
- `cl.tac.v.fit` = Suitability for the position, `cl.tac.v.all` = Whole Squad (View-menuen)
- `tac.assistantPick` = Assistant picks team (**M**; klassisk: Assistant ▾ i S1)

### S7 Training
- `cl.ts.noFiles` = No training schedules have been saved. (Load-dialog uden gemte skemaer)

### S8 Next Match (Assistant) 
- `cl.nm.assistant` = Assistant's Report (afsnit/fane i Next Match, før kamp)

### S9 Staff + rapporter (D: bed om rapport i Inbox/staff)
- `staff.hired` = {name} has joined as {role}, `staff.hired.body` = {name} has joined the club as {role}. (ansæt fra Staff/Non-Playing Staff-søgning, nyhed), `staff.fireConfirm` = Fire {name}? Compensation: {pay} (**M**/tjek: Fire/Sack-dialog)
- `staffrep.physio` = Physio report on {player}, `staffrep.prone.high|normal|low` = is prone to picking up injuries. / is no more injury prone than most players. / rarely picks up injuries.,
  `staffrep.cond.top|ok|tired` = in peak condition / in decent shape / tired and needs a rest, `staffrep.coach` = Coach report on {player}, `staffrep.lvl.top|poor` = a top player / a below-average player
  (originalen bruger sætningsskabeloner "In his report, physio … believes …", se k3-noter.md – skriv HELE sætningen af)
- `role.WM` = Wide mid (**M**: rolle i Draft/Landing; ikke klassisk)

### S10 Competitions
- `stage.LP` = League phase, round, `stage.KPO` = Knockout play-off, `stage.F2` = Play-off final, `cl.toR16` = Through to the Round of 16 (1-8), `cl.toPlayoff` = Knockout play-off (9-24), `cl.out` = Eliminated (25-36)
  (CL-ligafasen 2024+ findes ikke i originalen -> flyt til Game Options/udvidet eller læs 2001/02-gruppespillet af)
- `comp.scorers` = Top scorers, `comp.topScorer` = Top scorer, `comp.playoffThrough` = {club} through in the {comp} (nyhed, D)
- `fix.champ` = Championship round, `fix.releg` = Relegation round (**M**; Skotland/Belgien split – læs en liga med split: Scottish Premier, D)
- `exp.tophalf` = Top half, `exp.playoffs` = Play-off place (**M**: bestyrelsens forventning; i klassisk = Board/Confidence-skærm: tjek Board Confidence i managermenu)

### S11 International / Nations
- `intl.tab.history` = Past winners, `intl.knockout` = Knockout, `intl.decline` = Decline, `intl.myTeam` = Your national team: {nation}, `intl.myRecord` = Coach since {since} · {played} matches, {won} wins. The squad: the best available players., `intl.nationInfo` = Nation info
  (original: International-menuen; tjek om "my national team" findes – ellers allow/Game Options)
- `intl.kind.wcq` = World Cup Qualifier, `intl.kind.euroq` = European Championship Qualifier (kamptype i Fixtures/Played match)
- `cl.cm.wcq` = WC qualifying ({r}), `cl.cm.euroq` = UEFA Euro qualifying, `cl.cm.ofc` = OFC Nations Cup, `cl.cm.interam` = Copa Interamericana (alle = menupunkter i Competitions-sidemenuen: World Cup ▸ / International ▸)
- `cl.nc.adj.oceania` = Oceanian (Nations-skærmens regionsmenu), `cl.na.applied` = Applied (Nation-skærm: jobansøgning, se S14)

### S12 Awards
- `cmaw.past` = Past winners, `cmaw.week` = Week ending {date}

### S13 Manager History
- `cl.mh.month` = {comp} Manager of the Month for {month}, `cl.mh.career` = Managerial Career

### S14 Job Information / klubløs
- `cl.job.title` = Job offer from {club}, `cl.job.intro` = The {club} board would like you to become their new manager. They play in the {league}., `club.noClub` = You don't have a club right now. Find a new job in the job centre. (**M** Club.tsx)
- `club.vacant|strength|youth|managerRep|strategy` = Vacant / Squad strength / Youth set-up / Manager reputation / Transfer strategy (**M**: moderne Club-skærm; tjek at klassisk ikke bruger Club.tsx – ellers allow-list)

### S15 Game Options
- `top.saved` = Game saved, `top.quitConfirm` = Save and quit to the main menu? (original: Save Game / Exit Game-dialoger – læs ordlyd)
- `blocked` = Not possible at the moment. (**M** generel; søg efter hvor den vises i klassisk, ellers allow-list)

### S16 Euro-truptilmelding
- `eur.max` = You can register at most {n} players. (EuroSquad/OrigInbox; D: efter CL-/UEFA-lodtrækning)

### S17 Kamp
- `cl.mt.speed` = Commentary Speed (hastighedsmenu), `cl.mt.sp.8` = Fastest (trin 8), `cl.mt.condRating` = Condition & Rating (visningsvalg), `cl.mt.waitBall` = Tactics will open when the ball goes out of play…,
  `cl.mt.waitPause` = The match will pause when the ball goes out of play…, `cl.mt.w.num` = zero…twenty (talord i kommentar/tekst – læs et par; eller flyt hvis originalen bruger cifre)

### S19 Indbakke
- `nav.inbox` = Inbox (original: News), `inbox.empty` = No messages, `inbox.select` = Select a message, `navg.market` = Transfer market (gruppe i ▸-menuen; originalens ▸-menu bruges i stedet)
  (**M** – originalen hedder News; ret til exe-ordlyd)

Alle 125 nøgler er placeret ovenfor (S1 4, S2 ca. 26, S3 12, S4 5, S5 2, S6 8, S7 1, S8 1, S9 14, S10 15, S11 17, S12 2, S13 2, S14 7, S15 3, S16 1, S17 6, S19 4).

## (c) K4-skærme at sammenligne (alle elementer + styling, ikke kun de nævnte fejl)

Vores klassiske skærmfiler: SquadClassic, PlayerClassic, PlayerStatsClassic, NegotiationClassic, TransfersClassic, TransferStatusClassic, TacticsClassic, TrainingClassic,
NextMatchClassic, StaffClassic, CupClassic, LeagueStagesClassic, CompHistoryClassic, IntlTourClassic, NationClassic, NationsClassic, AwardsClassic, ManagerHistoryClassic, ClubHistoryClassic,
MatchDayClassic, PlayedMatchClassic, ReserveMatchClassic, NoRecentMatchesClassic, FriendlyClassic, FindClassic, GameOptionsClassic (+ `classic.tsx` hubs og sidemenuer, `classicOptions.tsx`).

Prioritet (ingen/gamle originalbilleder -> mest værdi): 1) IntlTourClassic/NationClassic/NationsClassic (S11), 2) AwardsClassic + ManagerHistoryClassic (S12-13), 3) TransferStatusClassic/Job (S14),
4) PlayerClassic (alle faner), 5) LeagueStagesClassic/CupClassic/CompHistoryClassic (S10), 6) MatchDayClassic/PlayedMatchClassic/ReserveMatchClassic (S17-18), 7) StaffClassic (S9).
Allerede dækket af billeder i ORIGINAL-UI.md (kun hurtig kontrol): Squad, Tactics, Training, Next Match, Finances, Last Match, sidemenuer, Game Options.
Pr. skærm: gem `shot` som `scr-<S#>-<navn>.png` i scratch; sammenlign titel, faner, værktøjslinje, kolonneoverskrifter, farver, tomme tilstande, bekræftelsesdialoger.
Afslut: opdatér `src/data/parity.json` scr-k3/scr-k4 og K3-baseline (`npx tsx scripts/text-parity.ts --update`).
