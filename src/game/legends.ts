// CM 01/02's kultspillere: de navne, alle fans husker fra den originale database (id'erne er fra 3.9.68-databasen – spillet slår op på navnet, se Shell.tsx).
// Teksterne er fællesskabets folklore om spillet – ikke om spillernes rigtige karrierer.
export interface Legend { key: string; id: number; name: string; da: string; en: string }

export const LEGENDS: Legend[] = [
  { key: 'tonton-zola-moukoko', id: 147902, name: 'Tonton Zola Moukoko',
    da: 'Den måske største CM-legende af dem alle: en billig teenager i svensk fodbold, der i spillet blev en verdensstjerne. Navnet alene får fans til at smile.',
    en: 'Perhaps the greatest CM legend of all: a cheap teenager in Swedish football who became a world star in the game. The name alone makes fans smile.' },
  { key: 'cherno-samba', id: 17323, name: 'Cherno Samba',
    da: 'Millwalls unge angriber var CM 01/02\'s mest berømte wonderkid – i de første versioner scorede han i stimer for alle, der købte ham. I 3.9.68 er han rettet ned.',
    en: "Millwall's young striker was CM 01/02's most famous wonderkid – in the early versions he scored for fun for anyone who signed him. In 3.9.68 he has been patched down." },
  { key: 'kennedy-bakircioglu', id: 145486, name: 'Kennedy Bakircioglü',
    da: 'Hammarbys kreative midtbanespiller kostede næsten ingenting og leverede som en stjerne. Et af de første navne på enhver indkøbsliste.',
    en: "Hammarby's creative midfielder cost next to nothing and played like a star. One of the first names on every shopping list." },
  { key: 'taribo-west', id: 11546, name: 'Taribo West',
    da: 'Starter spillet uden klub – en forsvarsklippe gratis på dag ét. Hurtigere ned ad gangen til kontraktforhandlingen er der ingen, der har været.',
    en: 'Starts the game without a club – a rock at the back for free on day one. Nobody has ever walked faster to the negotiating table.' },
  { key: 'anthony-le-tallec', id: 89887, name: 'Anthony Le Tallec',
    da: 'Le Havres teenager med enormt potentiale. Hvis du fik ham tidligt, havde du et kommende fænomen.',
    en: "Le Havre's teenager with huge potential. Sign him early and you had a phenomenon in the making." },
  { key: 'florent-sinama-pongolle', id: 91746, name: 'Florent Sinama-Pongolle',
    da: 'Le Tallecs makker fra Le Havre – de to blev ofte købt i én pakke af managere, der ville bygge fremtiden.',
    en: "Le Tallec's partner from Le Havre – the two were often bought as a pair by managers building for the future." },
  { key: 'mateja-kezman', id: 155804, name: 'Mateja Kezman',
    da: 'PSV\'s målmaskine: i CM 01/02 scorede han, hvor han end spillede.',
    en: "PSV's goal machine: in CM 01/02 he scored wherever he played." },
  { key: 'francis-jeffers', id: 31683, name: 'Francis Jeffers',
    da: '"The fox in the box" i Arsenal – i spillet en af de mest pålidelige unge afsluttere.',
    en: '"The fox in the box" at Arsenal – in the game one of the most reliable young finishers.' },
  { key: 'jermain-defoe', id: 74668, name: 'Jermain Defoe',
    da: 'West Hams unge angriber med topscorer-potentiale fra første sæson.',
    en: "West Ham's young striker with golden-boot potential from the first season." },
  { key: 'cristiano-ronaldo', id: 130884, name: 'Cristiano Ronaldo',
    da: 'En 16-årig kantspiller i Sporting. Dem, der fandt ham i 2001, har aldrig glemt det.',
    en: 'A 16-year-old winger at Sporting. Those who found him in 2001 have never forgotten it.' },
  { key: 'wayne-rooney', id: 47885, name: 'Wayne Rooney',
    da: 'Everton-drengen på 15 med stjernepotentiale – og en lang ventetid, før han måtte spille.',
    en: 'The 15-year-old Everton kid with star potential – and a long wait before he was allowed to play.' },
  { key: 'kaka', id: 164777, name: 'Kaká',
    da: 'São Paulos unge playmaker – en af spillets bedste skjulte perler i Sydamerika.',
    en: "São Paulo's young playmaker – one of the game's best hidden gems in South America." },
  { key: 'zlatan-ibrahimovic', id: 59580, name: 'Zlatan Ibrahimovic',
    da: 'Ajax\' unge svensker: dyr, men en garanti for mål og drama.',
    en: "Ajax's young Swede: expensive, but a guarantee of goals and drama." },
  { key: 'philippe-mexes', id: 90405, name: 'Philippe Mexès',
    da: 'Auxerres unge midterforsvarer – fundamentet i utallige CM-dynastier.',
    en: "Auxerre's young centre-back – the foundation of countless CM dynasties." },
  { key: 'arjen-robben', id: 120265, name: 'Arjen Robben',
    da: 'Den unge hollandske kantspiller, der dribler sig igennem hele forsvar – også i 2001.',
    en: 'The young Dutch winger who dribbles through entire defences – even in 2001.' },
  { key: 'ricardo-quaresma', id: 130675, name: 'Ricardo Quaresma',
    da: 'Sportings anden teenage-kant: trivela, tricks og et potentiale, der fik scouterne til at gispe.',
    en: "Sporting's other teenage winger: trivela, tricks and a potential that made scouts gasp." },
];

/** "Populære spillere" i den originale database: kun de kultspillere, der stadig er billige (dyre som Ronaldo, Rooney, Kaká, Zlatan, Kezman, Jeffers,
 *  Defoe og Mexès er taget ud af visningen; LEGENDS ovenfor er uændret, fællesskabet tæller på dem) */
export const CHEAP_CULT_KEYS: readonly string[] = ['tonton-zola-moukoko', 'cherno-samba', 'kennedy-bakircioglu', 'taribo-west', 'anthony-le-tallec', 'florent-sinama-pongolle', 'arjen-robben', 'ricardo-quaresma'];

/** flere billige kultkøb fra CM 01/02 (slås op på navnet; kontrolleret i world-original.json: pris under ca. £2,6 mio. ved spilstart 2001) */
export const MORE_CULT: readonly string[] = ['Kim Källström', 'Milan Baros', 'Fernando Torres', 'Paul Freier', 'Christian Wilhelmsson', 'Livio Prieto', 'Mirko Vucinic', 'Peter Elmander', 'Erland Hellström', 'Aliaksandr Hleb', 'Nilmar'];
