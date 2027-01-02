/* =========================================================
   PATINA ACADEMY – CEFREMESTER, MAGYAR TARTALOM
   Ezt a fájlt a patina-academy.html tölti be, ugyanabban a mappában legyen.
   Itt vannak a szövegek, a kérdések és a döntési szabályok. A kinézetet és a
   működést a patina-academy.html adja.
   ========================================================= */
window.Cefremester = window.Cefremester || {};
window.Cefremester.hu = (function () {
"use strict";

/* =========================================================
   FELÜLET SZÖVEGEI (gombok, feliratok)
   ========================================================= */
const T = {
  nev: "Cefremester",
  bevezeto: "Válaszolj néhány kérdésre, mi pedig egy részletes, személyre szabott szakmai útmutatót adunk a gyümölcscefréd elkészítéséhez — almától a birsig.",
  tovabb: "Tovább",
  vissza: "Előző kérdés",
  elolrol: "Elölről kezdem",
  kieg: "Gyors kiegészítő kérdés",
  kihagyom: "Kihagyom",
  kellErtek: "Adj meg egy értéket, vagy válaszd a Kihagyom lehetőséget.",
  kozott: (a, b) => a + " és " + b + " közötti értéket adj meg.",
  problema: { tag: "Probléma", text: "Van valami, ami miatt különösen segítségre van szükséged?" },
  aProblemad: "A te problémád: ",
  blokkok: { mit: "Mit csinálj?", miert: "Miért fontos?", hogyan: "Hogyan csináld?", mire: "Mire figyelj?", honnan: "Honnan tudod, hogy jó?" },
  fontos: "Most ez fontos neked",
  elolvasva: "fejezet elolvasva",
  elozo: "Előző",
  kovetkezo: "Következő",
  lepar: "Tovább a lepárláshoz",
  forrasok: "Szakmai források",
  uj: "Új útmutató készítése",
  modosit: "Módosítom a válaszaimat",
  legutobbi: "A legutóbbi útmutatód",
  folytatom: "Folytatom"
};

/* =========================================================
   ÁLLAPOT
   ========================================================= */
let state = {};

function has(list, label) { return list && list.indexOf(label) > -1; }
function nv(v) { return v || "nem megadott"; }
function resolve(field, s) { return typeof field === 'function' ? field(s) : field; }
function mod() { return MODULES[state.fruit] || MODULES.apple; }

/* =========================================================
   ===================  ALMA MODUL  ========================
   (tartalom és logika változatlan)
   ========================================================= */
const APPLE_CONDITION_OPTIONS = [
  { label: "Érett és egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes állapotú", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes állapotú"; } },
  { label: "Van benne romlott is", apply: s => { s.condition = "romlott"; } },
  { label: "Penészes is van benne", apply: s => { s.condition = "peneszes"; } },
  { label: "Nem tudom", apply: s => { s.condition = "unknown"; s.conditionLabel = "nem meghatározott állapotú"; } }
];

const APPLE_CEFREALLAG_FOLLOWUP = { text: "Mennyire sűrű a cefréd?", opts: ["Folyós", "Sűrű", "Nagyon sűrű / pépes", "Nem tudom"], key: "cefreAllag" };

const APPLE_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "Mióta áll a cefre erjedés nélkül?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Milyen a cefre hőmérséklete?", opts: ["Hidegnek tűnik", "Megfelelőnek tűnik", "Melegnek tűnik", "Nem tudom"], key: "diagTemp" },
    { text: "Használtál fajélesztőt?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Milyen a cefre illata most?", opts: ["Normál, gyümölcsös", "Kellemetlen, avas", "Nem tudom megítélni"], key: "diagSmell" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Adtál hozzá fajélesztőt és tápanyagot induláskor?", opts: ["Mindkettőt", "Csak élesztőt", "Egyiket sem", "Nem emlékszem"], key: "diagYeastNutrient" }
  ],
  habzik: [
    { text: "Mennyire erős a habzás?", opts: ["Enyhe, kezelhető", "Erős, az edény pereméig ér"], key: "foamSeverity" }
  ],
  suru: [
    { text: "Mennyire sűrű a cefréd?", opts: ["Csak kissé sűrű", "Nagyon sűrű / pépes, alig keverhető"], key: "densitySeverity" }
  ],
  szag: [
    { text: "Melyik írja le legjobban a szagot?", opts: ["Ecetes", "Kénes", "Rothadó", "Penészes", "Egyéb, nehéz megmondani"], key: "smellType", stopOn: ["Penészes"] }
  ]
};

const APPLE_CHAPTERS = [
  {
    key: "alapanyag", num: "01", title: "Alapanyag előkészítése",
    mit: "Válogasd át alaposan az almát. Távolítsd el a rothadt, penészes vagy erősen sérült darabokat, valamint a leveleket, ágakat, köveket és egyéb idegen szennyeződéseket. Szükség esetén mosd is meg.",
    miert: "A cefre minőségét már az alapanyag meghatározza. Az egészséges, megfelelően érett gyümölcsből jobban kontrollálható erjedés és tisztább gyümölcskarakter érhető el — ezt a későbbi erjesztés vagy lepárlás nem tudja automatikusan „kijavítani”.",
    hogyan: "Terítsd szét az almát úgy, hogy jól átlásd, és egyenként (vagy kisebb kötegenként) nézd át. A mosás a szennyeződések és a nem kívánt mikroorganizmusok bejutásának csökkentése miatt fontos.",
    mire: "Ne abból indulj ki, hogy „egy kis rothadás úgyis kifő” — legyél inkább túl óvatos, mint túl engedékeny ezen a ponton.",
    honnan: "Akkor kész vagy, ha csak megfelelő állapotú alapanyag maradt a feldolgozáshoz, és nincs benne szennyeződés.",
    ezutanKey: "aprítás"
  },
  {
    key: "aprítás", num: "02", title: "Aprítás / darálás",
    mit: s => `Az almát megfelelően aprítsd fel vagy daráld le${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél ezt érdemes gépesíteni` : ""}, hogy a gyümölcs feltáródjon és a gyümölcslé hozzáférhetőbbé váljon az erjedés számára.`,
    miert: "Az egész vagy nagy darabokban maradt gyümölcs kevésbé feltárt. Az aprítás növeli a hozzáférhető felületet, és elősegíti, hogy az erjedési folyamat a gyümölcsanyag nagyobb részét elérje.",
    hogyan: "Nem cél a teljesen homogén püré — olyan állagot keress, amelyben a gyümölcs megfelelően feltárt, de a cefre továbbra is kezelhető és keverhető marad.",
    mire: "Túl durva aprítás gyengébb feltárást eredményez. Túlzott pépesítés viszont nagyon sűrű, nehezen kezelhető cefrét alakíthat ki.",
    honnan: "Akkor jó, ha a nagyobb egész gyümölcsdarabok eltűntek, a gyümölcs feltárt, de a cefre kezelhető marad.",
    ezutanKey: "cefreallag"
  },
  {
    key: "cefreallag", num: "03", title: "A cefre állaga",
    mit: "Helyezd az aprított almát tiszta, élelmiszerrel érintkezésre alkalmas erjesztőedénybe, majd nézd meg, milyen lett az állaga: folyósabb, sűrűbb vagy pépesebb.",
    miert: "Az alma pektintartalma miatt a cefre viszkózusabb lehet, mint más gyümölcsöknél. A cél nem egyetlen „varázsállag”, hanem egy megfelelően feltárt és kezelhető cefre.",
    hogyan: s => "Ha túl sűrű: nehezebb keverni, nehezebben kezelhető, és az erjedési folyamat szempontjából sem ideális közeg alakulhat ki." + (s.followups && s.followups.cefreAllag ? ` A saját válaszod szerint a cefréd: ${s.followups.cefreAllag.toLowerCase()}.` : ""),
    mire: "Az edénynek tisztának és megfelelően zárhatónak kell lennie, ugyanakkor biztosítania kell, hogy az erjedés során képződő gázok el tudjanak távozni.",
    honnan: "Ha az alma feltárt, a cefre kezelhető, és az edény megfelelően előkészítve várja az erjesztést.",
    ezutanKey: "pektin"
  },
  {
    key: "pektin", num: "04", title: "Mi az a pektin, és miért foglalkozunk vele?",
    mit: "A pektin természetes növényi anyag, amely a gyümölcs sejtfalának szerkezetében található, és az almában jelentős szerepe lehet a gyümölcs szerkezetében és a cefre viszkozitásában.",
    miert: "Az alma pektintartalma hozzájárulhat ahhoz, hogy a cefre sűrű, kocsonyás vagy viszkózus legyen — ezért az almánál különösen érdemes figyelni a cefre állagára.",
    hogyan: "Ha a cefréd nagyon sűrű, nehezen keverhető vagy erősen viszkózus, a pektinbontó enzim technológiai segítséget jelenthet: a pektines szerkezet bontásával segít a cefre lazításában és a gyümölcs jobb feltárásában.",
    mire: "Ne adagolj pektinbontót „csak úgy”, ha a cefréd valójában folyós vagy csak enyhén sűrű — ott nincs rá technológiai szükség.",
    honnan: "Ha a cefre könnyebben keverhetővé, kevésbé kocsonyássá válik az enzim alkalmazása után.",
    ezutanKey: "erjesztes_elokeszitese"
  },
  {
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése",
    mit: "Az előkészített gyümölcscefrében megkezdődik az alkoholos erjedés: az élesztő a rendelkezésre álló erjeszthető cukrokat alkohollá és szén-dioxiddá alakítja.",
    miert: "Az erjedés körülményei befolyásolják az erjedés sebességét, a folyamat stabilitását, az aromaképződést és a nem kívánt melléktermékek kialakulásának kockázatát is — ezért nem mindegy, hogyan indítod el.",
    hogyan: "A legfontosabb tényezők: hőmérséklet, pH, élesztő, tápanyag, cefre állaga, higiénia és az oxigénnel való érintkezés. A hőmérséklet különösen fontos: túl alacsony hőmérséklet lassíthatja az erjedést, túl magas pedig kedvezőtlenül befolyásolhatja az élesztő működését és az aromaanyagok alakulását.",
    mire: "A konkrét hőmérsékleti ajánlást mindig az alkalmazott élesztő aktuális gyártói ajánlásához igazítsd — ne találomra dolgozz.",
    honnan: "Ha a hőmérséklet a megfelelő tartományban van, a cefre állaga rendben, és az edény lezárva, gázelvezetéssel felszerelve várja az erjedést.",
    ezutanKey: "fajeleszto_tapanyag"
  },
  {
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és tápanyag",
    mit: "A spontán erjedés során a természetes mikroorganizmusokra bízod a folyamatot. Fajélesztő alkalmazásával kontrolláltabb és kiszámíthatóbb erjedési folyamat érhető el — ez nem kötelező, hanem egy technológiai lehetőség.",
    miert: "Az élesztő működéséhez nem csak cukorra van szükség — a megfelelő tápanyagellátás hozzájárulhat az erjedés megfelelő lefutásához.",
    hogyan: "Ha irányított erjesztést szeretnél: adagold a fajélesztőt és szükség esetén a tápanyagot a gyártói előírás szerint, a cefre hőmérsékletének és állagának ismeretében.",
    mire: "Ne gondold, hogy a fajélesztő kötelező — ha inkább a hagyományos, spontán erjedést választod, az is legitim út, csak kevésbé kiszámítható.",
    honnan: "Ha az élesztőt (és a tápanyagot, ha használsz ilyet) egyenletesen elkeverted a cefrében.",
    ezutanKey: "mit_figyelj"
  },
  {
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "Figyeld rendszeresen: a hőmérsékletet, az erjedési aktivitást (történik-e látható változás), az illatot (a szokatlan ecetes, rothadó, penészes vagy egyéb rendellenes szag figyelmeztető jel lehet), a habzást (normális mértékű-e), és ha van megfelelő mérőeszközöd, a pH-t és a cukortartalmat is.",
    miert: "Egyik jel önmagában ritkán ad teljes képet — együtt értékelve viszont korán jelezhetik, ha valami nem a várt módon alakul.",
    hogyan: "Alakíts ki egy egyszerű, rendszeres (pl. napi) rutint: nézd meg és röviden jegyezd fel, mit tapasztalsz — így könnyebben észreveszed, ha valami megváltozik.",
    mire: "Ne csak a kotyogó (gázelvezetés) aktivitása alapján dönts bármiről — ez önmagában nem elegendő bizonyíték az állapotra.",
    honnan: "Ha a folyamat a várt módon halad: fokozatosan csökkenő aktivitás, normál illat, kezelhető habzás.",
    ezutanKey: "honnan_kesz"
  },
  {
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "Ne abból indulj ki, hogy „ha nem bugyog, kész”. A kotyogó aktivitásának megszűnése önmagában nem feltétlenül elegendő az erjedés befejezésének megítéléséhez.",
    miert: "Több, egymástól független jel együttes vizsgálata megbízhatóbb képet ad, mint egyetlen jel (pl. csak a gázképződés) figyelése.",
    hogyan: "Vizsgáld együtt: az erjedési aktivitás megszűnését, a cefre állapotát, az illatát, az íz-/érzékszervi jeleket, és — ha rendelkezésre állnak — a mérési eredményeket (pH, cukortartalom).",
    mire: "Ne hozz elhamarkodott döntést egyetlen jel alapján, különösen, ha valami mégis szokatlannak tűnik.",
    honnan: "Ha minden vizsgált jel együttesen arra utal, hogy a cukor jelentős része átalakult és a folyamat lezárult.",
    ezutanKey: "kierjedt"
  },
  {
    key: "kierjedt", num: "09", title: "Kierjedt cefre — mi történik ezután?",
    mit: "Ha úgy ítéled meg, hogy kész a cefréd: ne hagyd feleslegesen hosszú ideig állni. Készítsd elő a további feldolgozásra (lepárlásra).",
    miert: "A cél, hogy minél kisebb legyen a további romlás, oxidáció vagy más nem kívánt folyamat kockázata — a kierjedt cefre nem „örökre stabil” állapot.",
    hogyan: "Ha hamarosan lepárlod: ellenőrizd még egyszer az állapotát, majd kezdd meg az előkészítést. Ha nem azonnal kerül feldolgozásra: zárd le megfelelően, védd a levegőtől, és lehetőleg hűvös helyen tárold.",
    mire: "Ne halogasd feleslegesen a feldolgozást — minél tovább áll szükségtelenül, annál nagyobb az esélye a minőségromlásnak.",
    honnan: "Ha az edény megfelelően lezárt, hűvös helyen van, vagy már el is kezdted a lepárlásra való előkészítést.",
    ezutanKey: null
  }
];

function appleProblemBlock(s) {
  if (!s.problem || s.problem === "nincs" || s.problem === "egyeb" || s.problem === "nemtudomkesz") return null;
  const titles = {
    nemindul: "Nem indul az erjedés", megallt: "Megállt az erjedés", habzik: "Nagyon habzik a cefréd",
    suru: "Túl sűrű a cefréd", szag: "Furcsa szaga van a cefrédnek"
  };
  if (!titles[s.problem]) return null;
  const checks = {
    nemindul: [
      `Mióta áll: <b>${nv(s.followups.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(s.followups.diagTemp)}</b>`,
      `Fajélesztő használva: <b>${nv(s.followups.diagYeast)}</b>`,
      `Élesztőtápanyag használva: <b>${nv(s.followups.diagNutrient)}</b>`,
      `Alapanyag állapota: <b>${nv(s.conditionLabel)}</b>`
    ],
    megallt: [
      `Illat: <b>${nv(s.followups.diagSmell)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(s.followups.diagDays)}</b>`,
      `Élesztő/tápanyag induláskor: <b>${nv(s.followups.diagYeastNutrient)}</b>`
    ],
    habzik: [`Habzás mértéke: <b>${nv(s.followups.foamSeverity)}</b>`],
    suru: [`Sűrűség: <b>${nv(s.followups.densitySeverity)}</b>`],
    szag: [`Szag típusa: <b>${nv(s.followups.smellType)}</b>`]
  };
  let guidance = "";
  if (s.problem === "nemindul") {
    guidance = "Az erjedés indulásának elmaradása leggyakrabban a hőmérséklet, a hiányzó élesztő vagy az élesztő működését segítő tápanyag hiányára vezethető vissza. ";
    if (s.followups.diagTemp === "Hidegnek tűnik") guidance += "A cefréd hidegnek tűnik — érdemes melegebb helyre tenni és onnan figyelni az aktivitást. ";
    if (s.followups.diagYeast === "Nem") guidance += "Nincs fajélesztőd — ha irányított erjesztést szeretnél, ez egy lehetséges technológiai lépés, de nem kötelező. ";
    if (s.followups.diagNutrient === "Nem") guidance += "Élesztőtápanyagot sem használtál — ez is támogathatja az erjedés elindulását, de önmagában nem garantált megoldás.";
  } else if (s.problem === "megallt") {
    if (s.followups.diagSmell === "Kellemetlen, avas") {
      guidance = "Kellemetlen, avas illat romlásra utalhat. Ilyenkor egy konkrét adalékanyag automatikus ajánlása helyett érdemes alaposan megvizsgálni a cefrét (íz, illat, felszín), mielőtt bármit hozzáadnál.";
    } else {
      guidance = "A megállt erjedés hátterében leggyakrabban a hőmérséklet, a tápanyaghiány vagy az élesztő állapota áll. ";
      guidance += (s.followups.diagYeastNutrient === "Egyiket sem" || s.followups.diagYeastNutrient === "Csak élesztőt")
        ? "Élesztőtápanyaggal sok esetben újraindítható a folyamat, de ez nem garantált megoldás — a hőmérséklet ellenőrzése is fontos ezzel párhuzamosan."
        : "Mivel élesztőt és tápanyagot is használtál, érdemes inkább a hőmérsékletet ellenőrizni, mielőtt bármilyen adalékanyaghoz nyúlnál.";
    }
  } else if (s.problem === "habzik") {
    guidance = s.followups.foamSeverity === "Erős, az edény pereméig ér"
      ? "Erős habzásnál elsősorban azt ellenőrizd, hogy nem veszélyezteti-e az edény biztonságos zárását és a gázelvezetést."
      : "Enyhe habzásnál egyelőre elég figyelemmel kísérni — ha erősödik, térj vissza ide.";
  } else if (s.problem === "suru") {
    guidance = "Az alma pektintartalma miatt a cefre könnyen sűrűvé válhat — ez a 04. fejezetben (Pektin és pektinbontás) részletesen kifejtett, technológiailag kezelhető helyzet.";
  } else if (s.problem === "szag") {
    const map = {
      "Ecetes": "Az ecetes jelleg gyakran az erjedés túl hosszú ideig tartó, ellenőrizetlen lefutására utalhat.",
      "Kénes": "A kénes szag néhány élesztőtörzsnél és tápanyaghiánynál fordulhat elő — érdemes ellenőrizni a hőmérsékletet és a tápanyag-ellátást.",
      "Rothadó": "A rothadó jelleg romlásra utalhat — érdemes alaposan megvizsgálni a cefrét, mielőtt bármilyen adalékanyaggal továbbmennél.",
      "Egyéb, nehéz megmondani": "Ha nem egyértelmű a szag jellege, érdemes néhány napig rendszeresen figyelni a változást."
    };
    guidance = map[s.followups.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.";
  }
  return { title: titles[s.problem], checks: checks[s.problem] || [], guidance };
}

/* =========================================================
   ===================  KÖRTE MODUL  =======================
   ========================================================= */
const PEAR_CONDITION_OPTIONS = [
  { label: "Teljesen érett, illatos, enyhén puha", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, illatos, enyhén puha"; } },
  { label: "Érett, nagyon puha", apply: s => { s.condition = "nagyonpuha"; s.conditionLabel = "érett, nagyon puha"; } },
  { label: "Kemény, még éretlen", apply: s => { s.condition = "kemeny"; s.conditionLabel = "kemény, még éretlen"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes érettségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes érettségű"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } }
];

/* Körte – dinamikus kiegészítő kérdések */
const PEAR_FU = {
  variety: { text: "Milyen körtefajtával dolgozol?", opts: ["Vilmoskörte", "Conference", "Bosc / Alexander Lucas", "Vadkörte", "Vegyes körte", "Egyéb", "Nem tudom"], key: "pearVariety" },
  processing: { text: "Hogyan dolgoztad fel a körtét?", opts: ["Darálóval aprítottam", "Kíméletesen pépesítettem", "Kézzel daraboltam", "Egészben vagy nagy darabokban tettem az edénybe", "Más módszerrel"], key: "pearProcessing" },
  seeds: { text: "Mi történt a magházzal és a magokkal?", opts: ["Eltávolítottam a magházat", "Eltávolítottam a magokat, de a magház egy része benne maradt", "A teljes gyümölcsöt feldolgoztam", "A daráló összezúzhatta a magokat", "Nem tudom"], key: "pearSeeds" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Könnyen keverhető, homogén", "Sűrű, pépes", "Nagyon ragacsos, nehezen keverhető", "Nagy gyümölcsdarabokat tartalmaz", "Túl híg", "Nem tudom"], key: "pearConsistency" },
  starch: { text: "Vizsgáltad a körte keményítőtartalmát?", opts: ["Igen, negatív lett a teszt", "Igen, pozitív lett a teszt", "Nem végeztem tesztet", "Nem tudom, mi ez"], key: "pearStarch" }
};

const PEAR_TEMP_OPTS = ["15 °C alatt", "15–20 °C között", "20 °C felett", "Nem mértem"];

const PEAR_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: PEAR_TEMP_OPTS, key: "diagTemp" },
    { text: "Mértél pH-t?", opts: ["Igen, kb. 3,0–3,3", "Igen, ennél magasabb", "Igen, ennél alacsonyabb", "Nem mértem"], key: "diagPh" },
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nem tapasztalsz aktivitást?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a hőmérséklet?", opts: PEAR_TEMP_OPTS, key: "diagTemp" },
    { text: "Milyen a cefre illata?", opts: ["Gyümölcsös, erjedésre jellemző", "Ecetes", "Rothadó, avas", "Nem tudom megítélni"], key: "diagSmell" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" },
    { text: "Használtál fajélesztőt és tápanyagot?", opts: ["Mindkettőt", "Csak élesztőt", "Egyiket sem", "Nem emlékszem"], key: "diagYeastNutrient" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál az edényben?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Mennyire intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Van hab a kotyogónál vagy a gázelvezetésnél?", opts: ["Igen", "Nem"], key: "foamAirlock" }
  ],
  suru: [], // az állagot a körte saját állag-kérdése rögzíti
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édes íz?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Van-e üledék?", opts: ["Igen, elkülönült", "Nem", "Nem tudom"], key: "doneSediment" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 1 hete", "1–3 hete", "Több mint 3 hete"], key: "doneStart" }
  ]
};

function pearBuildFollowups(s, problemId) {
  const list = [PEAR_FU.variety];
  const processedStages = ["cefrekesz", "ferjed", "kierjedt", "problem"];
  if ((s.condition === "kemeny" || s.condition === "vegyes") && s.stage !== "kierjedt") list.push(PEAR_FU.starch);
  if (processedStages.indexOf(s.stage) > -1) list.push(PEAR_FU.processing);
  if (processedStages.indexOf(s.stage) > -1 || s.stage === "prep") list.push(PEAR_FU.seeds);
  if (["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1 || problemId === "suru") list.push(PEAR_FU.consistency);
  return list.concat(PEAR_PROBLEM_FOLLOWUPS[problemId] || []);
}

function isThick(s) {
  const c = s.followups.pearConsistency;
  return c === "Sűrű, pépes" || c === "Nagyon ragacsos, nehezen keverhető";
}
function seedsCrushed(s) { return s.followups.pearSeeds === "A daráló összezúzhatta a magokat"; }

const PEAR_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A körte kiválasztása és előkészítése",
    mit: "<p>Válassz teljesen érett, egészséges, tiszta körtét. A körte akkor alkalmas igazán jó cefre készítésére, amikor már kialakult a gyümölcsre jellemző illata, és a húsa megfelelően megpuhult.</p>",
    miert: `<p>A körte aromája nagyban függ az érettségi állapottól. A túl korán szedett, kemény gyümölcs nehezebben dolgozható fel, és a benne lévő keményítő is problémát okozhat a későbbi lepárlás során.</p>
<p>A túlérett, de még egészséges körte nem feltétlenül rossz alapanyag. A rothadt, penészes vagy erjedésnek indult gyümölcs viszont komoly minőségi kockázatot jelent.</p>
<p>A körte természetes savtartalma fajtánként és érettségenként jelentősen változhat. Emiatt nem érdemes kizárólag az íze alapján megítélni, hogy megfelelő-e az alapanyag az erjesztéshez.</p>`,
    hogyan: `<ol>
<li>Válogasd át a gyümölcsöt.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült darabokat.</li>
<li>Távolítsd el a leveleket, ágakat és egyéb idegen szennyeződéseket.</li>
<li>A szennyezett vagy földről szedett körtét alaposan mosd meg.</li>
<li>A megmosott gyümölcsöt hagyd lecsepegni.</li>
<li>A szárakat és a magházat lehetőség szerint távolítsd el.</li>
<li>A feldolgozást lehetőleg a válogatás után mielőbb kezdd meg.</li>
</ol>
<p>A körte magjai amygdalint tartalmaznak. A magok szándékos összezúzását, ledarálását kerülni kell. A magház eltávolítása ezért előnyös, ha a feldolgozási technológia lehetővé teszi.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "kemeny") extra = "<p><b>A te esetedben:</b> kemény, még éretlen körtét jelöltél — mérlegeld az utóérlelést, és gondolj a keményítő kérdésére is (04. fejezet).</p>";
      else if (s.condition === "nagyonpuha") extra = "<p><b>A te esetedben:</b> nagyon puha körtét jelöltél — ez gyorsan pépesedik, ne várj a feldolgozással.</p>";
      else if (s.condition === "hullott") extra = "<p><b>A te esetedben:</b> hullott körtével dolgozol — a földről szedett gyümölcsöt különösen alaposan válogasd át és mosd meg.</p>";
      return extra + `<ul>
<li>A penészes gyümölcsöt ne próbáld élesztővel vagy más segédanyaggal „megmenteni”.</li>
<li>A rothadt gyümölcs nem megfelelő alapanyag.</li>
<li>A kemény, éretlen körte feldolgozása előtt mérlegeld az utóérlelés lehetőségét.</li>
<li>A nagyon puha körte gyorsan pépesedik, ezért ne várj a feldolgozással.</li>
<li>Ne darálj szándékosan magokat és magházakat.</li>
<li>A mosás után ne hagyd hosszú ideig állni a gyümölcsöt feldolgozás nélkül.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő körte:</p>
<ul>
<li>érett és kellemes, jellegzetes illatú;</li>
<li>húsa már kellően puha;</li>
<li>nem penészes és nem rothadt;</li>
<li>tiszta, idegen szennyeződésektől mentes;</li>
<li>feldolgozásra alkalmas állapotban van.</li>
</ul>
<p><b>Fontos:</b> a körte minősége nem kizárólag a külsejéből állapítható meg. A fajtát és az érettséget is figyelembe kell venni.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "A körte aprítása és feltárása",
    mit: s => `<p>A körtét úgy aprítsd fel, hogy a gyümölcshús megfelelően feltáródjon, és a benne található cukrok az élesztő számára hozzáférhetővé váljanak${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél ezt érdemes gépesíteni` : ""}.</p>
<p>A cél az egyenletes, jól kezelhető körtecefre, nem pedig a teljesen folyékony, túlzottan pépesített gyümölcsmassza.</p>`,
    miert: `<p>A körte húsa az érettségi állapottól függően nagyon puha és lédús lehet. Emiatt az aprítás során könnyen kialakulhat sűrű, ragacsos pép.</p>
<p>Ha a gyümölcs túl nagy darabokban marad, a cukrok feltáródása és az erjedés egyenetlenebb lehet. Ha viszont túl intenzíven daráljuk, a cefre túlságosan pépessé és nehezen kezelhetővé válhat.</p>
<p>A körte megfelelő feltárása azért fontos, mert a gyümölcsben lévő cukroknak egyenletesen hozzáférhetővé kell válniuk az élesztő számára.</p>`,
    hogyan: s => `<ol>
<li>A megtisztított körtét adagold a megfelelő gyümölcsdarálóba.</li>
<li>A feldolgozás során törekedj egyenletes szemcseméretre és cefreállagra.</li>
<li>A puha, érett körténél ne alkalmazz indokolatlanul intenzív vagy hosszú darálást.</li>
<li>Ellenőrizd, hogy nem maradtak-e nagy, egész gyümölcsdarabok.</li>
<li>A magok szándékos összezúzását kerüld.</li>
<li>A feldolgozott gyümölcsöt mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<p>A nagyon puha, érett Williams-körte ipari feldolgozásánál nem feltétlenül szükséges a kemény gyümölcsökhöz hasonló erőteljes darálás. A megfelelő feltárás kíméletes szivattyús vagy pépesítő eljárással is megoldható.</p>` +
      (s.followups.pearProcessing ? `<p><b>A saját válaszod szerint:</b> ${s.followups.pearProcessing.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Ne maradjanak nagy, egész gyümölcsdarabok a cefrében.</li>
<li>Ne dolgozd túl a gyümölcsöt.</li>
<li>Kerüld a szükségtelen levegőbevitelt és a hosszú ideig tartó nyitott feldolgozást.</li>
<li>Ne őröld össze a magokat.</li>
<li>A darálót minden használat előtt tisztítsd és ellenőrizd.</li>
<li>A nagyon puha körte könnyen eltömítheti a nem megfelelő eszközöket.</li>
</ul>`,
    honnan: `<p>A megfelelően aprított körte:</p>
<ul>
<li>egyenletes állagú;</li>
<li>nem tartalmaz nagy, egész gyümölcsdarabokat;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>könnyen keverhető;</li>
<li>az erjesztőedénybe jól átjuttatható.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A körtecefre megfelelő állaga",
    mit: "<p>Ellenőrizd a körtecefre állagát. Olyan masszát szeretnél kapni, amelyben a gyümölcshús egyenletesen feltáródott, és amelyet szükség esetén könnyen meg tudsz keverni vagy át tudsz mozgatni.</p>",
    miert: `<p>A körte magas víz- és pektintartalma miatt bizonyos fajtáknál és érettségi állapotoknál kifejezetten sűrű, ragacsos cefre alakulhat ki. Ez problémát okozhat:</p>
<ul>
<li>az erjedés egyenletességében;</li>
<li>a cefre keverhetőségében;</li>
<li>az erjesztés során kialakuló hőmérséklet-különbségekben;</li>
<li>a későbbi feldolgozhatóságban.</li>
</ul>
<p>A túlzottan sűrű cefre nem feltétlenül jelenti azt, hogy rosszul dolgoztál, de érdemes megvizsgálni, hogy szükség van-e pektinbontó enzim alkalmazására.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd, hogy a gyümölcshús megfelelően feltáródott-e.</li>
<li>Keverd át a cefrét, és figyeld meg, mennyire homogén.</li>
<li>Vizsgáld meg, hogy a cefre mozgatható és kezelhető-e.</li>
<li>Ha túlzottan sűrű, először vizsgáld meg a pektintartalommal és az aprítás módjával összefüggő okokat.</li>
<li>Indokolt esetben alkalmazz gyümölcscefréhez alkalmas pektinbontó készítményt.</li>
</ol>
<p>Ne adj automatikusan vizet a cefréhez csak azért, mert sűrűnek tűnik. A víz hígítja a természetes cukortartalmat és megváltoztatja az alapanyag összetételét.</p>` +
      (s.followups.pearConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.pearConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A túl sűrű cefre nehezen keverhető.</li>
<li>A nagy gyümölcsdarabok egyenetlen feldolgozást jelezhetnek.</li>
<li>A túlságosan híg cefre esetében ellenőrizd, hogy nem történt-e szükségtelen hígítás.</li>
<li>A pektinbontó enzim nem automatikusan szükséges minden körtecefréhez.</li>
<li>A nagyobb mennyiségű cefrénél különösen fontos az egyenletes keverhetőség.</li>
</ul>`,
    honnan: `<p>A megfelelő állagú körtecefre:</p>
<ul>
<li>homogén;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz nagy, feldolgozatlan gyümölcsdarabokat;</li>
<li>nem túl híg;</li>
<li>kezelhető és az erjesztőedénybe jól betölthető.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a körténél?",
    mit: "<p>Figyeld meg, mennyire sűrű és ragacsos a körtecefre, és mérlegeld, szükség van-e pektinbontó enzim alkalmazására.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalában természetesen előforduló összetett szénhidrát. Fontos szerepe van a gyümölcs szöveti szerkezetének kialakításában. A pektin:</p>
<ul>
<li>megköti a vizet;</li>
<li>növelheti a cefre viszkozitását;</li>
<li>nehezítheti a gyümölcshús feltárását;</li>
<li>sűrűbbé és nehezebben kezelhetővé teheti a cefrét.</li>
</ul>
<p>A körte feldolgozásánál különösen fontos lehet a pektin kérdése, mert az érett gyümölcsből könnyen kialakulhat sűrű, pépes állag. A pektinbontó enzimek segíthetnek a cefre folyósabbá tételében és a gyümölcshús feltárásában.</p>
<p>Fontos, hogy a pektin lebontásával összefüggésben metanol is képződhet. A metanol mennyiségét több tényező befolyásolja, ezért nem igaz az, hogy bármilyen pektinbontó szer automatikusan csökkenti vagy megszünteti a metanolképződést.</p>`,
    hogyan: `<ol>
<li>Vizsgáld meg a cefre állagát.</li>
<li>Ha megfelelően kezelhető és nem túl sűrű, nem feltétlenül szükséges enzimet alkalmaznod.</li>
<li>Ha a cefre kifejezetten sűrű, használhatsz gyümölcscefréhez alkalmas pektinbontó enzimet.</li>
<li>A kiválasztott készítményt mindig a gyártói utasítás szerint adagold.</li>
<li>Az enzimet szükség esetén előzetesen oldd fel a termék használati útmutatójában meghatározott módon.</li>
<li>Keverd el egyenletesen a teljes cefremennyiségben.</li>
</ol>`,
    extra: {
      label: "Külön figyelmeztetés: keményítő az éretlen körtében",
      text: s => `<p>A korán szedett, éretlen almatermésű gyümölcsökben, így a körtében is előfordulhat keményítő. Ez azért fontos, mert a keményítő a lepárlás során letapadást és technológiai problémát okozhat.</p>
<p>Gyanús, kemény vagy korán szedett alapanyagnál indokolt lehet a jódos keményítőteszt. A sötétkék vagy fekete elszíneződés keményítő jelenlétére utal.</p>
<p>Pozitív teszt esetén keményítőbontó enzim, például amiláz alkalmazása merülhet fel, de kizárólag az adott készítmény előírásai szerint. Ez nem azonos a pektinbontó kezelésével.</p>` +
        (s.followups.pearStarch ? `<p><b>A saját válaszod:</b> ${s.followups.pearStarch.toLowerCase()}.</p>` : "")
    },
    mire: `<ul>
<li>Ne használj pektinbontót csak azért, mert a gyümölcs körte.</li>
<li>Az enzimek nem felcserélhetők egymással.</li>
<li>A pektinbontó és a keményítőbontó enzim eltérő feladatot lát el.</li>
<li>A dózist ne találomra határozd meg.</li>
<li>A túlzott vagy nem megfelelő enzimhasználat technológiai és minőségi problémát okozhat.</li>
<li>A metanol nem állapítható meg a cefre illatából vagy ízéből.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>csökkenhet a cefre viszkozitása;</li>
<li>könnyebben keverhetővé válhat;</li>
<li>egyenletesebben feltáródhat a gyümölcshús;</li>
<li>könnyebben kezelhető és továbbfeldolgozható lehet.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése",
    mit: "<p>Az erjesztés megkezdése előtt ellenőrizd a körtecefre hőmérsékletét, pH-értékét, állagát, valamint az erjesztőedény tisztaságát és megfelelő lezárhatóságát.</p>",
    miert: `<p>A körte természetes savtartalma viszonylag alacsony is lehet, ezért a megfelelő pH különösen fontos az erjedési folyamat szempontjából. A túl magas pH kedvezőtlen feltételeket teremthet a nem kívánt mikroorganizmusok számára.</p>
<p>A hőmérséklet szintén meghatározó. A túl magas erjedési hőmérséklet gyorsabb erjedést eredményezhet, de a körte értékes illatanyagainak egy része elveszhet. A körte aromájának megőrzése érdekében érdemes kontrollált, mérsékelt hőmérsékleten erjeszteni.</p>`,
    hogyan: `<h4>1. Ellenőrizd a pH-t</h4>
<p>Mérd meg a cefre pH-értékét kalibrált pH-mérővel. A gyümölcspárlatok cefrézésénél alkalmazott szakmai útmutatók általános savvédelmi célértékként körülbelül 3,0–3,3 pH-t adnak meg. Egy 2025-ös, kifejezetten Williams-körtével végzett párlatkészítési kutatásban 3,1–3,2 közötti pH-értéket alkalmaztak.</p>
<p>Ez technológiai támpont, nem minden körtefajtára és minden körülményre automatikusan érvényes kötelező beállítás. Ha a pH túl magas, megfelelő, élelmiszeripari felhasználásra szánt savkészítménnyel korrigálj, fokozatosan, alapos keverés és ismételt mérés mellett. <b>Ne adj savat találomra!</b></p>
<h4>2. Ellenőrizd a hőmérsékletet</h4>
<p>A körte aromájának megőrzéséhez érdemes körülbelül 15–20 °C közötti erjesztési hőmérsékletre törekedni. Lehetőleg ne engedd a cefre hőmérsékletét tartósan 20 °C fölé emelkedni.</p>
<h4>3. Készítsd elő az erjesztőedényt</h4>
<ul>
<li>Az edény legyen tiszta és élelmiszerrel érintkezésre alkalmas.</li>
<li>Ne töltsd teljesen tele.</li>
<li>Hagyj körülbelül 20–25% szabad helyet az erjedés során kialakuló habzásnak és térfogatváltozásnak.</li>
<li>Biztosíts megfelelő, szén-dioxidot kiengedő, de levegőbejutást korlátozó zárást.</li>
<li>Használj kotyogót vagy megfelelő gázelvezető rendszert.</li>
</ul>`,
    mire: `<ul>
<li>A pH-t mindig mérd, ne az íz alapján becsüld meg.</li>
<li>A pH-mérőt rendszeresen kalibráld.</li>
<li>A savat mindig egyenletesen oszlasd el a cefrében.</li>
<li>Ne használj háztartási vegyszereket vagy ismeretlen eredetű savakat.</li>
<li>A hőmérsékletet a cefre belsejében is ellenőrizd.</li>
<li>Ne töltsd tele az erjesztőedényt.</li>
<li>A szén-dioxid miatt gondoskodj megfelelő szellőzésről.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cefre pH-értéke mérve és dokumentálva van;</li>
<li>a hőmérséklet megfelelő;</li>
<li>az edény tiszta;</li>
<li>a cefre egyenletesen keverhető;</li>
<li>rendelkezésre áll a megfelelő gázelvezetés;</li>
<li>az erjesztőedényben elegendő szabad hely maradt.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: `<p>Döntsd el, hogy spontán erjesztéssel vagy fajélesztő hozzáadásával szeretnéd elindítani a körtecefre erjedését.</p>
<p>A kiszámíthatóbb, kontrolláltabb folyamat érdekében javasolt megfelelő gyümölcscefréhez alkalmas fajélesztőt alkalmazni.</p>`,
    miert: `<p>A fajélesztő alkalmazása segíthet:</p>
<ul>
<li>az erjedés gyorsabb elindításában;</li>
<li>az egyenletesebb erjedésben;</li>
<li>a nem kívánt mikroorganizmusok háttérbe szorításában;</li>
<li>a kiszámíthatóbb aromaképzésben;</li>
<li>az erjedési problémák kockázatának csökkentésében.</li>
</ul>
<p>A körte tápanyag-összetétele nem feltétlenül biztosít elegendő nitrogént, vitamint és ásványi anyagot az élesztő számára. Az élesztőtápanyag megfelelő alkalmazása segítheti az élesztő egészséges működését és a teljes kierjedést.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely gyümölcscefre erjesztésére alkalmas.</p>
<p>A használat során mindig az aktuális gyártói útmutató szerinti adagolást és hőmérsékletet kövesd. Egy szárított fajélesztő adatlapja például körülbelül tízszeres mennyiségű, klórmentes, 35–40 °C-os vízben történő feloldást és körülbelül 15 perces pihentetést ír le. Ezt követően a rehidratált élesztőt a cefréhez kell adni és egyenletesen elkeverni.</p>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata különösen akkor lehet indokolt, ha:</p>
<ul>
<li>a cefre tápanyagellátása bizonytalan;</li>
<li>magas a cukortartalom;</li>
<li>lassan indul az erjedés;</li>
<li>korábban előfordult erjedési probléma;</li>
<li>a technológiai mérés alapján szükség van tápanyagpótlásra.</li>
</ul>
<p>A dózist mindig az adott termék aktuális előírása alapján határozd meg. A komplex tápanyagok nitrogént, vitaminokat, ásványi anyagokat és más, az élesztő működéséhez szükséges összetevőket is biztosíthatnak.</p>`,
    mire: `<ul>
<li>A fajélesztőt ne öntsd közvetlenül forró vízbe.</li>
<li>Mindig kövesd a gyártó rehidratálási utasítását.</li>
<li>Kerüld a nagy hőmérséklet-különbséget az élesztőoldat és a cefre között.</li>
<li>Ne adagolj automatikusan nagy mennyiségű tápanyagot.</li>
<li>Ne használj kenyérélesztőt a megfelelő párlatélesztő helyett.</li>
<li>A spontán erjedés nem feltétlenül hibás, de kevésbé kiszámítható.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>a fajélesztő megfelelően rehidratált;</li>
<li>az élesztő egyenletesen eloszlik a cefrében;</li>
<li>a tápanyagellátás indokolt és dokumentált;</li>
<li>az erjedés elindul;</li>
<li>az első napokban fokozatos aktivitás tapasztalható.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a körtecefre állapotát, hőmérsékletét, illatát és aktivitását.</p>",
    miert: `<p>Az erjedés során az élesztő a gyümölcs cukortartalmát alkohollá és szén-dioxiddá alakítja. A folyamat során hő is keletkezik, ezért a cefre hőmérséklete az indulás után emelkedhet.</p>
<p>A körte sűrűbb, pépes állaga miatt különösen fontos az egyenletes hőmérséklet és a cefre állapotának ellenőrzése. A túl magas hőmérséklet, a nem megfelelő pH vagy a tápanyaghiány lassú vagy hibás erjedést eredményezhet.</p>`,
    hogyan: `<p>Naponta ellenőrizd a következőket:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét. Törekedj a 15–20 °C körüli tartományra.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogót, a buborékképződést és a cefre felszínét.</li>
<li><b>Illat:</b> a cefre illata legyen gyümölcsös, erjedésre jellemző.</li>
<li><b>Habzás:</b> ellenőrizd, hogy nem keletkezik-e túlzott mennyiségű hab.</li>
<li><b>pH:</b> szükség esetén ismételd meg a pH-mérést.</li>
<li><b>Állag:</b> figyeld, hogy a cefre nem válik-e túlzottan sűrűvé, illetve nem alakul-e ki rajta nem kívánt felszíni réteg.</li>
<li><b>Dokumentálás:</b> vezess egyszerű naplót — dátum, hőmérséklet, pH, erjedési aktivitás, illat, esetleges beavatkozás.</li>
</ol>
<p>Ha a cefre felszínén szilárd réteg képződik, a korai erjedési szakaszban indokolt lehet annak higiénikus, kíméletes visszakeverése. A késői szakaszban azonban kerüld a szükségtelen levegőbevitelt és a rendszeres nyitogatást.</p>`,
    mire: `<h4>Lassú erjedés</h4>
<p>Lehetséges okok: túl alacsony hőmérséklet; nem megfelelő pH; kevés vagy rosszul előkészített élesztő; tápanyaghiány; túl sűrű cefre.</p>
<h4>Túlzott habzás</h4>
<p>A habzás mértékét folyamatosan ellenőrizd. Ne használj automatikusan habzásgátlót. Ha szükséges, csak az adott erjesztési célra alkalmas készítményt alkalmazz a gyártói előírás alapján.</p>
<h4>Szokatlan szag</h4>
<p>A rothadó, penészes vagy erősen ecetes illat minőségi problémát jelezhet.</p>
<h4>Penészesedés</h4>
<p>Ha penészt látsz a cefrén, ne próbáld automatikusan adalékanyagokkal kezelni. A tétel szakmai elbírálást igényel.</p>`,
    honnan: `<p>Az egészségesen erjedő körtecefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>illata gyümölcsös, erjedésre jellemző;</li>
<li>nem penészes;</li>
<li>nem mutat erős rothadó vagy ecetes szagot;</li>
<li>fokozatosan csökken a maradék cukortartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a körtecefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>a hőmérséklet megváltozott;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A kierjedés megállapításához több jel és lehetőség szerint mérési eredmény együttes értékelése szükséges.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, hogy megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd, hogy a cefre íze már nem édes-e.</li>
<li>Nézd meg, hogy a szilárd részek és az üledék megfelelően elkülönülnek-e.</li>
<li>Ha van rá lehetőséged, végezz maradékcukor-mérést.</li>
<li>A méréshez lehetőleg reprezentatív, megfelelően előkészített mintát használj.</li>
</ol>
<p>A kierjedés megbízhatóbb ellenőrzése érdekében használhatsz glükóz- vagy maradékcukor-tesztet. A sűrű cefre esetében ügyelj arra, hogy a mintában ne csak a folyadék felső rétegét mérd.</p>
<p><b>Fontos:</b> a Brix-refraktométer alkoholt tartalmazó erjedő közegben már nem ad közvetlenül megbízható cukorértéket. A Brix-mérés elsősorban az erjedés előtti alapanyag vizsgálatához használható. Az erjedés utáni állapotot megfelelő maradékcukor-teszttel vagy más alkalmas mérési módszerrel ellenőrizd.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>A túl korai lepárlás minőségi problémát okozhat.</li>
<li>A sűrű cefréből vett minta nem feltétlenül reprezentálja a teljes tételt.</li>
<li>Ne használj egyetlen mérési adatot a teljes folyamat megítélésére.</li>
</ul>`,
    honnan: `<p>A kierjedésre utalhat, ha:</p>
<ul>
<li>megszűnt az aktív gázképződés;</li>
<li>a cefre már nem édes;</li>
<li>a cukortartalom megfelelően alacsony;</li>
<li>a mérések stabil értéket mutatnak;</li>
<li>a cefre illata tiszta, erjedésre jellemző.</li>
</ul>
<p>A kierjedés ideje a gyümölcs érettségétől, cukortartalmától, a hőmérséklettől, a pH-tól, az élesztőtől és a tápanyagellátástól is függ. Ne állíts be minden körtecefrére azonos, kötelező erjedési időt.</p>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt körtecefre — mi történik ezután?",
    mit: "<p>A kierjedt körtecefrét lehetőleg mielőbb dolgozd fel, és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik ugyanazzal a mikrobiológiai védelemmel, mint az aktívan erjedő közeg. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhat a gyümölcsaroma;</li>
<li>nem kívánt íz- és illatanyagok jelenhetnek meg.</li>
</ul>
<p>A körte aromája különösen értékes, ezért fontos a kierjedés és a lepárlás közötti idő minimalizálása.</p>`,
    hogyan: `<ol>
<li>Győződj meg a teljes kierjedésről.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg minél hamarabb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, tárold megfelelően lezárt, levegőtől védett edényben.</li>
<li>A tárolási hőmérséklet legyen lehetőleg minél alacsonyabb, a cefre állapotának és a rendelkezésre álló technológiának megfelelően.</li>
<li>A tárolás során rendszeresen ellenőrizd, hogy nem jelennek-e meg romlásra utaló jelek.</li>
</ol>`,
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>Ne hagyatkozz kizárólag a kotyogó megszűnésére.</li>
<li>Ne tárold meleg helyen.</li>
<li>Ha savanyú, ecetes, rothadó vagy penészes szag jelentkezik, ne tekintsd automatikusan megfelelőnek a cefrét.</li>
<li>A tárolási időt a lehető legrövidebbre csökkentsd.</li>
</ul>`,
    honnan: `<p>A lepárlásra előkészített körtecefre:</p>
<ul>
<li>teljesen kierjedt;</li>
<li>maradékcukor-tartalma megfelelően alacsony;</li>
<li>tiszta, gyümölcsös, erjedésre jellemző illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt.</li>
</ul>`,
    ezutanKey: null
  }
];

function pearProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    habzik: "Túlzottan habzik a körtecefréd",
    suru: "Túl sűrű, ragacsos a körtecefréd",
    szag: "Furcsa szaga van a körtecefrédnek",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH-mérés: <b>${nv(f.diagPh)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`,
      `A körte érettsége: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Lehetséges okok: túl alacsony hőmérséklet, nem megfelelő pH, élesztőhiány vagy nem megfelelő rehidratálás, tápanyaghiány, illetve túl sűrű cefre.");
    if (f.diagTemp === "15 °C alatt") g.push("A cefréd 15 °C alatt van — ilyenkor lassan indulhat az erjedés. Törekedj a 15–20 °C körüli tartományra.");
    if (f.diagTemp === "Nem mértem") g.push("Mérd meg a hőmérsékletet a cefre belsejében is.");
    if (f.diagPh === "Nem mértem") g.push("Mérd meg a pH-t kalibrált pH-mérővel — a körte savtartalma alacsony lehet, és ez íz alapján nem ítélhető meg.");
    if (f.diagPh === "Igen, ennél magasabb") g.push("A mért pH a kb. 3,0–3,3-as technológiai támpontnál magasabb. Élelmiszeripari savkészítménnyel fokozatos korrekció mérlegelhető, alapos keverés és ismételt mérés mellett — soha ne találomra.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt a gyártói utasítás szerint rehidratálni kell — egy szárított fajélesztő adatlapja például kb. tízszeres mennyiségű, klórmentes, 35–40 °C-os vizet és kb. 15 perc pihentetést ír le.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kontrolláltabb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt, a gyártói előírás szerint.");
    if (f.diagNutrient === "Nem") g.push("Élesztőtápanyagot sem használtál — bizonytalan tápanyagellátásnál ez támogathatja az erjedést, de nem garantált megoldás.");
    if (s.condition === "kemeny") g.push("Kemény, éretlen körtéből készült cefrénél a keményítő kérdését is érdemes megvizsgálni (04. fejezet).");
    if (isThick(s)) g.push("A cefréd sűrű — ez is lassíthatja az egyenletes erjedést (03–04. fejezet).");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `Illat: <b>${nv(f.diagSmell)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`,
      `Élesztő/tápanyag: <b>${nv(f.diagYeastNutrient)}</b>`
    ];
    if (f.diagSmell === "Rothadó, avas") {
      g.push("A rothadó, avas illat romlásra utalhat. Ilyenkor nem adunk automatikus adalékanyag-ajánlást: a tétel szakmai elbírálást igényel.");
    } else {
      if (f.diagSmell === "Ecetes") g.push("Az ecetes illat minőségi problémát jelezhet — csökkentsd a levegőbevitelt, ellenőrizd az edény zárását.");
      g.push("Ne adagolj automatikusan újabb élesztőt vagy tápanyagot: előbb mérd meg a hőmérsékletet és a maradékcukrot, és mérd fel a cefre állapotát.");
      if (f.diagTemp === "15 °C alatt") g.push("A hőmérséklet 15 °C alatti — ez önmagában is leállíthatja vagy erősen lelassíthatja az erjedést.");
      if (f.diagTemp === "20 °C felett") g.push("A hőmérséklet 20 °C feletti — a túl meleg cefre megterheli az élesztőt, és aromaveszteséggel járhat.");
      if (f.diagSugar === "Igen, alacsony") g.push("Alacsony maradékcukor mellett lehet, hogy a cefre valójában kierjedt — nézd meg a 08. fejezetet.");
      if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos, erjedő közegben nem ad közvetlenül megbízható cukorértéket.");
    }
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely az edényben: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Hab a gázelvezetésnél: <b>${nv(f.foamAirlock)}</b>`
    ];
    g.push("Elsőként ellenőrizd az edény töltöttségét, és biztosíts megfelelő gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a javasolt kb. 20–25% a habzásnak és a térfogatváltozásnak.");
    if (f.foamAirlock === "Igen") g.push("A hab elérte a kotyogót vagy a gázelvezetést — ez eltömődést okozhat, azonnal ellenőrizd a gáz szabad távozását.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is: a 20 °C feletti cefre hevesebben erjedhet.");
    g.push("Habzásgátlót csak indokolt esetben, az adott erjesztési célra alkalmas készítményt, a gyártói előírás szerint használj.");
  }

  else if (p === "suru") {
    checks = [
      `A körte állapota: <b>${nv(s.conditionLabel)}</b>`,
      `Aprítás módja: <b>${nv(f.pearProcessing)}</b>`,
      `Keverhetőség: <b>${nv(f.pearConsistency)}</b>`
    ];
    g.push("Lehetséges okok: magas pektintartalom, nagyon érett, pépes gyümölcs, túlzottan finom aprítás vagy nem megfelelő feltárás.");
    g.push("Javaslat: mérlegeld egy gyümölcscefréhez alkalmas pektinbontó enzim alkalmazását, kizárólag a termék aktuális előírásai szerint (04. fejezet).");
    g.push("Ne adj automatikusan vizet a cefréhez: a víz hígítja a természetes cukortartalmat.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg ecetsavbaktériumok működésére és levegővel való érintkezésre utalhat, és minőségi problémát jelezhet. Csökkentsd a levegőbevitelt, ellenőrizd a zárást, és kísérd figyelemmel a változást.",
      "Rothadó": "Rothadó jellegű szag esetén nem adunk automatikus adalékanyag-ajánlást: a tétel szakmai elbírálást igényel, mielőtt bármit tennél vele.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet és a tápanyagellátást — de mérés és állapotfelmérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérséklet vagy nem kívánt mikroorganizmusok jele lehet. Ellenőrizd a hőmérsékletet (15–20 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édes íz: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Üledék: <b>${nv(f.doneSediment)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`
    ];
    g.push("A kierjedést mérési adatokkal ellenőrizd, ne kizárólag a kotyogás alapján.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet reprezentatív mintából. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function pearNotices(s) {
  const f = s.followups, out = [];
  if (seedsCrushed(s)) out.push({ tone: "warn", title: "⚠️ Összezúzódhattak a magok",
    text: "A körtemagok amygdalint tartalmaznak, ezért szándékos összezúzásuk kerülendő. Ez nem jelenti automatikusan, hogy a teljes cefre veszélyes vagy megsemmisítendő — az esetet technológiailag egyedileg kell megítélni. A következő tételnél lehetőség szerint távolítsd el a magházat, és kerüld a magok ledarálását." });
  if (f.pearSeeds === "A teljes gyümölcsöt feldolgoztam") out.push({ tone: "info", title: "A magház a cefrében maradt",
    text: "A teljes gyümölcs feldolgozásakor ügyelj arra, hogy a magokat ne zúzd össze szándékosan. Ha a technológia engedi, a magház eltávolítása előnyös." });
  if (f.pearStarch === "Igen, pozitív lett a teszt") out.push({ tone: "warn", title: "Keményítő a körtében",
    text: "A pozitív jódos teszt keményítő jelenlétére utal, ami a lepárlás során letapadást és technológiai problémát okozhat. Ilyenkor amiláz típusú keményítőbontó enzim használata merülhet fel, kizárólag az adott készítmény előírásai szerint. Ez nem azonos a pektinbontó kezelésével — a pektinbontó erre a problémára nem megoldás." });
  if ((f.pearStarch === "Nem végeztem tesztet" || f.pearStarch === "Nem tudom, mi ez") && s.condition === "kemeny") out.push({ tone: "info", title: "Érdemes keményítőtesztet végezni",
    text: "Kemény, korán szedett körténél indokolt lehet a jódos keményítőteszt: a sötétkék vagy fekete elszíneződés keményítő jelenlétére utal. Részletek a 04. fejezetben." });
  if (f.pearConsistency === "Nagyon ragacsos, nehezen keverhető" || f.pearConsistency === "Sűrű, pépes") out.push({ tone: "info", title: "Sűrű, ragacsos cefre — gondolj a pektinre",
    text: "A körte pektintartalma miatt ilyen állag gyakran kialakul. Egy gyümölcscefréhez alkalmas pektinbontó enzim technológiai segítséget jelenthet, a termék aktuális előírásai szerint. Vizet ne adj hozzá automatikusan." });
  if (f.pearConsistency === "Nagy gyümölcsdarabokat tartalmaz" || f.pearProcessing === "Egészben vagy nagy darabokban tettem az edénybe") out.push({ tone: "info", title: "Nagy gyümölcsdarabok a cefrében",
    text: "A nagy, egész darabokban maradt gyümölcsben a cukrok feltáródása és az erjedés egyenetlenebb lehet. Az erjedés megkezdése előtt érdemes a gyümölcsöt megfelelően feltárni (02. fejezet)." });
  if (f.pearConsistency === "Túl híg") out.push({ tone: "info", title: "Túl híg a cefre",
    text: "Ellenőrizd, nem történt-e szükségtelen hígítás: a hozzáadott víz csökkenti a természetes cukortartalmat és megváltoztatja az alapanyag összetételét." });
  return out;
}

function pearFocusExtra(s, focus) {
  if (s.problem === "suru" || isThick(s)) { focus.add(2); focus.add(3); }
  if (s.followups.pearStarch === "Igen, pozitív lett a teszt" || s.condition === "kemeny") { focus.add(0); focus.add(3); }
  if (seedsCrushed(s)) { focus.add(0); focus.add(1); }
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
}

const PEAR_SOURCES = [
  { t: "C. Schliessmann Kellerei-Chemie: Instructions for the production of fruit brandies – Mash preparation and fermentation (2020)", u: "https://www.c-schliessmann.de/media/anleitung_zur_herstellung_von_obstbraenden_eng_.pdf" },
  { t: "Swiss PDO-PGI Association: Eau-de-vie de poire du Valais AOP", u: "https://www.aop-igp.ch/en/eau-de-vie-de-poire-du-valais-aop" },
  { t: "Yagishita et al.: Optimizing Aroma Compound Fractionation in Pear Brandy Distillation by Controlling Their Relative Volatility (2025)", u: "https://doi.org/10.1007/s11947-025-03815-8" },
  { t: "Lallemand Distilling: Support / FAQ", u: "https://lallemanddistilling.com/en/us/technical-expertise/faq/" },
  { t: "New Zealand Ministry for Primary Industries: Apricot kernels and apple and pear seeds are unsafe to eat", u: "https://www.mpi.govt.nz/food-safety-home/safe-eat/apricot-and-peach-kernels-and-apple-and-pear-seeds-are-unsafe-to-eat" }
];

/* =========================================================
   MODULREGISZTER
   ========================================================= */
/* =========================================================
   ===================  SZILVA MODUL  ======================
   ========================================================= */
const PLUM_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Érett, de keményebb húsú", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "érett, de keményebb húsú"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes érettségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes érettségű"; } },
  { label: "Sérült vagy törődött", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy törődött"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } }
];

const PLUM_TEMP_OPTS = ["18 °C alatt", "18–22 °C között", "22 °C felett", "Nem mértem"];

const PLUM_FU = {
  variety: { text: "Milyen szilvafajtával dolgozol?", opts: ["Besztercei szilva", "Vörös szilva", "Stanley", "Cacanska Lepotica", "Cacanska Rodna", "Ringló", "Mirabella", "Vegyes szilva", "Egyéb", "Nem tudom"], key: "plumVariety" },
  freestone: { text: "Milyen a szilva magvaváló képessége?", opts: ["Könnyen elválik a mag a gyümölcshústól", "Nehezen válik el a mag", "A gyümölcs egy része magvaváló, másik része nem", "Nem tudom"], key: "plumFreestone" },
  pitting: { text: "Hogyan végezted a magozást?", opts: ["Magozógéppel teljesen kimagoztam", "Kézzel kimagoztam", "Részben magozott", "Egészben, maggal együtt dolgoztam fel", "Nem tudom"], key: "plumPitting" },
  seeds: { text: "Maradtak magok a cefrében?", opts: ["Nem, teljesen magozott", "Igen, de a magok épek", "Igen, néhány mag sérült lehet", "Igen, összezúzott mag is kerülhetett bele", "Nem tudom"], key: "plumSeeds" },
  grinding: { text: "Milyen módszerrel aprítottad a szilvát?", opts: ["Magozás után gyümölcsdarálóval", "Magozás után kíméletesen pépesítettem", "Egész szilvát aprítottam", "Erőteljes darálóval dolgoztam", "Más módszerrel"], key: "plumGrinding" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Könnyen keverhető, homogén", "Sűrű, pépes", "Ragacsos, nehezen keverhető", "Nagy gyümölcsdarabokat tartalmaz", "Túl híg", "Nem tudom"], key: "plumConsistency" },
  ph: { text: "Mértél pH-t?", opts: ["Igen, 2,8–3,5 között van", "Igen, 3,5 fölött van", "Igen, 2,8 alatt van", "Nem végeztem mérést", "Nem tudom"], key: "plumPh" }
};

const PLUM_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: PLUM_TEMP_OPTS, key: "diagTemp" },
    PLUM_FU.ph,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: PLUM_TEMP_OPTS, key: "diagTemp" },
    PLUM_FU.ph,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál a tartályban?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Mennyire intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  magozas: [
    { text: "Mikor történt a feldolgozás?", opts: ["Ma", "1–3 napja", "Több mint 3 napja"], key: "seedProcessed" },
    { text: "Mennyi ideje áll a cefre?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "seedStanding" }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 1 hete", "1–2 hete", "Több mint 2 hete"], key: "doneStart" },
    { text: "Mennyi a cefre hőmérséklete?", opts: PLUM_TEMP_OPTS, key: "diagTemp" }
  ]
};

function plumBuildFollowups(s, pid) {
  const before = ["starting", "prep", "nemtudom"].indexOf(s.stage) > -1;
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [PLUM_FU.variety];
  if (before || pid === "magozas") list.push(PLUM_FU.freestone);
  if (processed || s.stage === "prep" || pid === "magozas") { list.push(PLUM_FU.pitting); list.push(PLUM_FU.seeds); }
  if (processed || pid === "suru") list.push(PLUM_FU.grinding);
  if (active || pid === "suru") list.push(PLUM_FU.consistency);
  if (active) list.push(PLUM_FU.ph);
  list = list.concat(PLUM_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function plumCrushed(s) {
  return s.followups.plumSeeds === "Igen, összezúzott mag is kerülhetett bele";
}
function plumSeedsInMash(s) {
  const f = s.followups;
  return (f.plumSeeds && f.plumSeeds.indexOf("Igen") === 0) || f.plumPitting === "Egészben, maggal együtt dolgoztam fel" || f.plumPitting === "Részben magozott";
}
function plumThick(s) {
  const c = s.followups.plumConsistency;
  return c === "Sűrű, pépes" || c === "Ragacsos, nehezen keverhető";
}

const PLUM_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A szilva kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett vagy megfelelően túlérett, egészséges, tiszta szilvát.</p>
<p>A jó szilvacefre alapja a megfelelő érettségű, természetes cukortartalmú, jellegzetes illatú és aromájú gyümölcs.</p>`,
    miert: `<p>A szilva érettsége közvetlenül befolyásolja a cefre cukortartalmát, aromáját, feldolgozhatóságát és az erjedés eredményét.</p>
<p>A kemény, éretlen gyümölcs kevésbé alkalmas cefrézésre. A megfelelően érett szilva könnyebben feltárható, és a gyümölcsre jellemző aromák is jobban érvényesülhetnek.</p>
<p>A rothadt, penészes vagy erősen sérült gyümölcs nem megfelelő alapanyag. A mechanikailag sérült és romlott csonthéjas gyümölcsök különösen problémásak lehetnek, mert a magokból származó cianogén vegyületek felszabadulásának kockázata is növekedhet.</p>`,
    hogyan: `<ol>
<li>Válogasd át a szilvát.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült gyümölcsöket.</li>
<li>Távolítsd el a leveleket, ágakat, szárakat és egyéb idegen anyagokat.</li>
<li>Az erősen szennyezett gyümölcsöt mosd meg.</li>
<li>Mosás után hagyd lecsepegni.</li>
<li>Ellenőrizd, hogy a gyümölcs megfelelően érett-e.</li>
<li>A válogatás után lehetőleg mielőbb kezdd meg a magozást és a feldolgozást.</li>
</ol>
<p>A megfelelő alapanyag lehet például: Besztercei szilva, Vörös szilva, Stanley, Cacanska Lepotica, Cacanska Rodna, Ringló, Mirabella, illetve egyéb, megfelelően érett szilvafajták.</p>
<p>A különböző fajták cukortartalma, savtartalma, húsállománya és magvaváló képessége eltérhet.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy törődött szilvát jelöltél — ezt különösen alaposan válogasd át, mert a sérült csonthéjas gyümölcsnél a magokból származó vegyületek felszabadulásának kockázata is nagyobb lehet.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett szilvával dolgozol — feldolgozható, de ne hagyd hosszú ideig állni.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>A te esetedben:</b> keményebb húsú szilvát jelöltél — ellenőrizd az érettséget, mert a kemény gyümölcs nehezebben tárható fel.</p>";
      else if (s.condition === "hullott") extra = "<p><b>A te esetedben:</b> hullott szilvával dolgozol — a földről szedett gyümölcsöt különösen alaposan válogasd és szükség szerint mosd meg.</p>";
      return extra + `<ul>
<li>A penészes gyümölcsöt ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt gyümölcs nem alkalmas jó minőségű cefre készítésére.</li>
<li>A túlérett, de egészséges szilva feldolgozható, de ne hagyd hosszú ideig állni.</li>
<li>A sérült gyümölcsöt különösen alaposan ellenőrizd.</li>
<li>A magozást ne halogasd.</li>
<li>A feldolgozás során tartsd tisztán az eszközöket és az edényeket.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő szilva:</p>
<ul>
<li>érett vagy megfelelően túlérett;</li>
<li>kellemes, jellegzetes gyümölcsillatú;</li>
<li>nem penészes;</li>
<li>nem rothadt;</li>
<li>idegen szennyeződésektől mentes;</li>
<li>feldolgozásra alkalmas állapotú.</li>
</ul>
<p>A cukortartalom és a pH értékeléséhez lehetőség szerint végezz mérést, ne kizárólag az íz alapján dönts.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Magozás és a szilva feltárása",
    mit: s => `<p>A szilvát lehetőség szerint magozd ki, majd a gyümölcshúst megfelelően tárd fel${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél a magozást és a feltárást érdemes gépesíteni` : ""}.</p>
<p>A feldolgozás célja, hogy az élesztő számára hozzáférhetővé váljon a gyümölcs cukortartalma, miközben elkerülöd a magok sérülését és összezúzását.</p>`,
    miert: `<p>A szilva magja és a benne található magbél cianogén glikozidokat, köztük amygdalint tartalmazhat.</p>
<p>A magbél összezúzásakor ezekből a vegyületekből hidrogén-cianid szabadulhat fel. Ez nemcsak élelmiszer-biztonsági kérdés: a hidrogén-cianid az etil-karbamát képződésének egyik előanyaga lehet.</p>
<p>Az Európai Bizottság párlatkészítési ajánlása szerint a csonthéjas gyümölcsöket lehetőleg magozni kell. Ha a magozás nem megoldható, a gyümölcsöt kíméletesen kell aprítani, a magok összezúzását elkerülve. Ha lehetséges, a magokat utólag is el kell távolítani a cefréből.</p>`,
    hogyan: s => `<h4>Elsődleges módszer: gépi magozás</h4>
<ol>
<li>A megtisztított gyümölcsöt adagold a megfelelő magozógépbe.</li>
<li>Ellenőrizd, hogy a berendezés megfelelően választja-e el a gyümölcshúst és a magot.</li>
<li>A magozás után ellenőrizd a cefrét, hogy nem maradtak-e benne nagyobb mennyiségben egész vagy sérült magok.</li>
<li>A magozott gyümölcshúst megfelelő darálóval vagy feltáróberendezéssel dolgozd fel.</li>
<li>A kész cefrét mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<h4>Másodlagos módszer: kézi magozás</h4>
<p>Kisebb mennyiségnél a magozás kézzel is elvégezhető. Ügyelj arra, hogy a gyümölcshús megfelelően feltáródjon, és a magok ne sérüljenek.</p>
<h4>Ha a magozás nem megoldható</h4>
<p>Ha a szilvát egészben vagy maggal együtt kell feldolgozni:</p>
<ul>
<li>csak kíméletes aprítást alkalmazz;</li>
<li>ne használj olyan darálót, amely összezúzza a magokat;</li>
<li>ha lehetséges, a magokat utólag válaszd el a cefrétől;</li>
<li>a magokat tartalmazó cefrét ne tárold indokolatlanul hosszú ideig;</li>
<li>a tétel további feldolgozását csak megfelelő technológiai és élelmiszer-biztonsági ellenőrzés mellett végezd.</li>
</ul>` +
      (s.followups.plumPitting ? `<p><b>A saját válaszod szerint:</b> ${s.followups.plumPitting.toLowerCase()}${s.followups.plumGrinding ? `; aprítás: ${s.followups.plumGrinding.toLowerCase()}` : ""}.</p>` : ""),
    mire: s => (s.followups.plumFreestone === "Nehezen válik el a mag" || s.followups.plumFreestone === "A gyümölcs egy része magvaváló, másik része nem"
        ? "<p><b>A te esetedben:</b> a magok nem, vagy nem mindenhol válnak el könnyen — itt különösen fontos a megfelelő magozási technológia és a magozás utáni ellenőrzés.</p>" : "") + `<ul>
<li>A magozógép helyes beállítása kiemelten fontos.</li>
<li>A sérült vagy összetört magok külön kockázatot jelentenek.</li>
<li>A nem magvaváló fajták esetén nehezebb lehet a magok teljes eltávolítása.</li>
<li>Ne használd a magok összezúzását aromanövelő házi praktikaként.</li>
<li>Ne keverd össze a gyümölcshús feltárását a magok összezúzásával.</li>
<li>A magozógépet minden használat előtt és után tisztítsd meg.</li>
</ul>`,
    honnan: `<p>A megfelelően feldolgozott szilva:</p>
<ul>
<li>nagyrészt vagy teljesen magozott;</li>
<li>a gyümölcshús megfelelően feltáródott;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>könnyen továbbítható az erjesztőedénybe;</li>
<li>egyenletes állagú.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A szilvacefre megfelelő állaga",
    mit: "<p>Ellenőrizd, hogy a szilva feldolgozásából megfelelő állagú, könnyen kezelhető és jól keverhető cefre keletkezett-e.</p>",
    miert: `<p>A szilva húsos, lédús gyümölcs, amely megfelelő érettség esetén könnyen feldolgozható. A nem megfelelő aprítás azonban kétféle problémát okozhat:</p>
<ul>
<li>ha túl durva, a gyümölcshús nem táródik fel megfelelően;</li>
<li>ha túl intenzív, a cefre túlzottan pépessé, ragacsossá válhat.</li>
</ul>
<p>A sűrű cefre nehezebben keverhető, szivattyúzható és kezelhető. A pektintartalom szintén befolyásolja az állagot.</p>`,
    hogyan: s => `<ol>
<li>A magozás után ellenőrizd a gyümölcshús állagát.</li>
<li>Szükség esetén megfelelő gyümölcsdarálóval tárd fel a húst.</li>
<li>Keverd át a cefrét.</li>
<li>Figyeld meg, mennyire homogén és mozgatható.</li>
<li>Ha túl sűrű, vizsgáld meg, hogy indokolt-e pektinbontó enzim alkalmazása.</li>
<li>Ha nagy darabok maradnak benne, ellenőrizd az aprítási folyamatot.</li>
</ol>
<p>Ne adj automatikusan vizet a cefréhez a sűrűség csökkentése érdekében. A víz hígítja a természetes cukortartalmat, és megváltoztatja a cefre összetételét.</p>` +
      (s.followups.plumConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.plumConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A cefre ne tartalmazzon nagy, feldolgozatlan gyümölcsdarabokat.</li>
<li>A túlzott pépesítés megnehezítheti a további feldolgozást.</li>
<li>A nagyon sűrű cefre esetében vizsgáld meg a pektintartalommal összefüggő okokat.</li>
<li>A magozás után is ellenőrizd, hogy maradt-e mag a cefrében.</li>
<li>Ne próbáld a problémát automatikus vízhozzáadással megoldani.</li>
</ul>`,
    honnan: `<p>A megfelelő szilvacefre:</p>
<ul>
<li>homogén;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz nagy, egész gyümölcsdarabokat;</li>
<li>nem túl híg;</li>
<li>jól továbbítható;</li>
<li>nem tartalmaz szándékosan összezúzott szilvamagokat.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a szilvánál?",
    mit: "<p>Értékeld a szilvacefre állagát és pektintartalommal összefüggő feldolgozhatóságát. Pektinbontó enzimet csak akkor alkalmazz, ha erre ténylegesen szükség van, és a kiválasztott készítmény alkalmas az adott célra.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalában található természetes összetett szénhidrát. A cefrében:</p>
<ul>
<li>növelheti a viszkozitást;</li>
<li>sűrűbbé teheti a gyümölcsmasszát;</li>
<li>nehezítheti a keverést és a szivattyúzást;</li>
<li>befolyásolhatja a gyümölcshús feltárását.</li>
</ul>
<p>A pektinbontó enzimek segíthetnek a gyümölcsmassza folyósabbá tételében.</p>
<p><b>Fontos metanol-kérdés:</b> a pektin bontása során az enzimkészítmény típusától és pektin-metilészteráz-aktivitásától függően metanol is felszabadulhat. Ezért nem helyes azt állítani, hogy bármelyik pektinbontó enzim automatikusan csökkenti a cefre vagy a kész párlat metanoltartalmát.</p>
<p>A metanol mennyisége több tényezőtől függ: a gyümölcs pektintartalmától, a gyümölcs érettségétől, a felhasznált enzim tulajdonságaitól, az enzimkezelés körülményeitől, valamint az erjesztési és lepárlási technológiától.</p>`,
    hogyan: `<ol>
<li>Ellenőrizd a cefre állagát.</li>
<li>Ha megfelelően kezelhető, nem feltétlenül szükséges enzimet alkalmaznod.</li>
<li>Ha túl sűrű vagy nehezen szivattyúzható, mérlegeld a megfelelő pektinbontó enzim használatát.</li>
<li>Kizárólag gyümölcscefre kezelésére alkalmas, élelmiszeripari célú készítményt használj.</li>
<li>A pontos adagolást mindig a gyártói termékismertető alapján határozd meg.</li>
<li>Az enzimet a gyártó utasítása szerint keverd el a cefrében.</li>
</ol>
<p>Nincs egyetlen, minden szilvafajtára érvényes enzimdózis.</p>`,
    extra: {
      label: "A mag és a pektin nem ugyanaz a technológiai kérdés",
      text: `<p>A pektinbontás és a szilvamag kezelése két külön dolog.</p>
<p>A pektinbontó enzim nem oldja meg a cefrében maradt összezúzott magokból származó élelmiszer-biztonsági kockázatot.</p>
<p>A magokkal kapcsolatos problémát ne próbáld enzimekkel kezelni.</p>`
    },
    mire: `<ul>
<li>Ne alkalmazz automatikusan pektinbontót minden szilvacefréhez.</li>
<li>Ne várd az enzimtől, hogy csökkentse a metanoltartalmat.</li>
<li>Az egyes enzimkészítmények eltérő aktivitásúak.</li>
<li>A pektinbontó és a keményítőbontó enzim nem felcserélhető.</li>
<li>A magokat tartalmazó cefre külön technológiai elbírálást igényel.</li>
<li>A dózist mindig a gyártói dokumentáció szerint határozd meg.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>javulhat a cefre kezelhetősége;</li>
<li>könnyebbé válhat a keverés;</li>
<li>csökkenhet a viszkozitás;</li>
<li>egyenletesebbé válhat a gyümölcshús feltáródása.</li>
</ul>
<p>Az enzimkezelés önmagában nem bizonyítja a cefre megfelelő erjedését vagy a kész párlat élelmiszer-biztonságát.</p>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése",
    mit: "<p>Az erjesztés előtt ellenőrizd a cefre pH-értékét, hőmérsékletét, állagát és az erjesztőedény tisztaságát.</p>",
    miert: `<p>A szilvacefre savtartalma és pH-értéke fajtánként, érettségenként és termőhelyenként változhat. A túl magas pH kedvezhet a nem kívánt mikroorganizmusok elszaporodásának, ami minőségi hibákat okozhat.</p>
<p>A megfelelő savvédelem és az irányított erjesztés segíthet a gyümölcs aromáinak megőrzésében és az egyenletes erjedésben.</p>
<p>A magyar szilvapálinka-termékleírásokban szereplő technológiai támpont: <b>pH 2,8–3,5</b>, <b>erjesztési hőmérséklet 18–22 °C</b>. Ezek meghatározott földrajzi árujelzők termelési előírásaiban szereplő értékek, nem minden szilvafajtára automatikusan kötelező receptek. A C. Schliessmann általános gyümölcspárlati útmutatója körülbelül 3,0–3,3 közötti pH-t jelöl meg savvédelemhez.</p>`,
    hogyan: s => `<h4>1. pH-mérés</h4>
<p>Mérd meg a cefre pH-értékét kalibrált pH-mérővel. A szilva esetében jó kiindulási technológiai támpont lehet a 2,8–3,5 közötti tartomány, a konkrét gyümölcs és technológia függvényében.</p>
<p>Ha a pH túl magas, megfelelő, élelmiszeripari felhasználásra szánt savval korrigálj. A savat fokozatosan adagold:</p>
<ul>
<li>használj megfelelően hígított oldatot, ha a gyártói előírás ezt javasolja;</li>
<li>keverd el egyenletesen;</li>
<li>minden beavatkozás után mérj újra;</li>
<li>ne alkalmazz találomra meghatározott savmennyiséget.</li>
</ul>` + (s.followups.plumPh ? `<p><b>A saját válaszod:</b> ${s.followups.plumPh.toLowerCase()}.</p>` : "") + `
<h4>2. Hőmérséklet ellenőrzése</h4>
<p>Irányított szilvaerjesztéshez a 18–22 °C közötti tartomány megfelelő technológiai kiindulópont lehet. Tartsd a hőmérsékletet lehetőleg állandó értéken, és kerüld a túlzott hőmérséklet-ingadozást.</p>
<h4>3. Erjesztőedény előkészítése</h4>
<ul>
<li>Az edény legyen tiszta.</li>
<li>Kizárólag élelmiszeripari felhasználásra alkalmas tartályt használj.</li>
<li>Ne töltsd teljesen tele.</li>
<li>Hagyj megfelelő szabad helyet a habzásnak és a cefre mozgásának.</li>
<li>Biztosíts megfelelő gázelvezetést kotyogóval vagy vízzárral.</li>
</ul>`,
    mire: `<ul>
<li>A pH-t mérd, ne az íz alapján becsüld.</li>
<li>A pH-mérőt rendszeresen kalibráld.</li>
<li>A savat fokozatosan adagold.</li>
<li>Ne használj ismeretlen eredetű vagy nem élelmiszeripari savakat.</li>
<li>A cefre hőmérsékletét is mérd, ne csak a helyiségét.</li>
<li>A magokat tartalmazó cefrénél fokozottan ügyelj a higiénére és a lehető legrövidebb tárolási időre.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cefre pH-értéke mérve és dokumentálva van;</li>
<li>a hőmérséklet megfelelő;</li>
<li>az edény tiszta;</li>
<li>a cefre kezelhető;</li>
<li>a gázelvezetés biztosított;</li>
<li>a magozás eredményét ellenőrizted.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: `<p>A szilvacefre erjesztéséhez válassz megfelelő, gyümölcscefrékhez és csonthéjas gyümölcsökhöz alkalmas fajélesztőt.</p>
<p>A megfelelő fajélesztő segíthet az erjedés gyorsabb és egyenletesebb elindításában.</p>`,
    miert: `<p>A spontán erjedés során a gyümölcs saját mikroorganizmusai végzik az erjesztést. Ez kevésbé kiszámítható, és nagyobb minőségi ingadozást eredményezhet. A fajélesztő:</p>
<ul>
<li>gyorsíthatja az erjedés megindulását;</li>
<li>elősegítheti az egyenletes erjedést;</li>
<li>segíthet a cukor megfelelő kierjedésében;</li>
<li>kiszámíthatóbb aromaprofilt eredményezhet.</li>
</ul>
<p>Az élesztőnek megfelelő tápanyagellátásra is szüksége lehet. A gyümölcs természetes tápanyag-összetétele nem minden esetben elegendő.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a szilvacefre erjesztésére. A rehidratálást mindig az adott gyártó termékismertetője szerint végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő a szükséges mennyiségű vizet.</li>
<li>Ellenőrizd a víz hőmérsékletét.</li>
<li>Add hozzá a száraz élesztőt a termék útmutatója szerint.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget az élesztőoldat és a cefre között.</li>
<li>Add a megfelelően előkészített élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>bizonytalan tápanyag-összetételű alapanyagnál;</li>
<li>magas cukortartalmú cefrénél;</li>
<li>lassú vagy nehezen induló erjedésnél;</li>
<li>korábbi erjedési problémák esetén;</li>
<li>ha a technológiai mérés alapján szükséges a tápanyagpótlás.</li>
</ul>
<p>A megfelelő adagolást és az esetleges több részletben történő adagolást mindig a termék aktuális előírása határozza meg.</p>`,
    mire: `<ul>
<li>Ne használj automatikusan túl sok tápanyagot.</li>
<li>Ne adagolj élesztőt találomra.</li>
<li>A rehidratálás során tartsd be a gyártói utasításokat.</li>
<li>A túl nagy hőmérséklet-különbség károsíthatja az élesztőt.</li>
<li>A fajélesztő és a tápanyag eltérő feladatot lát el.</li>
<li>Az élesztő típusa önmagában nem garantál egy adott alkoholtartalmat.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan elindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a szilvacefre hőmérsékletét, aktivitását, illatát és állapotát.</p>",
    miert: `<p>Az élesztő a gyümölcsben lévő cukrokat alkohollá és szén-dioxiddá alakítja. A folyamat során hő képződik, a gyümölcshús egy része felúszhat, és a cefre felszínén úgynevezett bunda alakulhat ki.</p>
<p>A megfelelő erjedéshez fontos: az egyenletes hőmérséklet, a megfelelő savvédelem, a higiénia, az élesztő megfelelő működése és a kontrollált gázelvezetés.</p>`,
    hogyan: `<p>Naponta ellenőrizd a következőket:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét. Irányított szilvaerjesztésnél a 18–22 °C közötti tartomány használható technológiai támpontként.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínének változását.</li>
<li><b>Bunda kialakulása:</b> a gyümölcs szilárd részei felúszhatnak a felszínre. Ha a cefre tetején összefüggő bunda alakul ki, az adott technológia szerint indokolt lehet a gyümölcsrészek kíméletes visszakeverése. A beavatkozást higiénikusan végezd, és kerüld a szükségtelen levegőbevitelt.</li>
<li><b>Illat:</b> a cefre illata legyen a szilvára és az erjedő gyümölcsre jellemző. Figyelj a szokatlan, ecetes, rothadó vagy penészes szagokra.</li>
<li><b>pH:</b> szükség esetén ismételd meg a pH-mérést.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, erjedési aktivitás, illat, esetleges beavatkozások.</li>
</ol>`,
    mire: `<h4>Lassú erjedés</h4>
<p>Lehetséges okok: nem megfelelő hőmérséklet; túl magas pH; nem megfelelő élesztő-előkészítés; tápanyaghiány; higiéniai probléma.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd az edény töltöttségét és a gázelvezetést. Habzásgátlót csak indokolt esetben alkalmazz, az adott termék előírása szerint.</p>
<h4>Ecetes vagy rothadó illat</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan újabb adalékanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>
<h4>Magok a cefrében</h4>
<p>Ha a magozás nem volt teljes, vagy sérült magok kerültek a cefrébe, az esetet külön értékeld. Ne keverd össze a hagyományos magaromát a biztonságosan kezelhető cefre fogalmával.</p>`,
    honnan: `<p>Az egészségesen erjedő szilvacefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>illata gyümölcsös, erjedésre jellemző;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradék cukortartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a szilvacefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>megváltozott a hőmérséklet;</li>
<li>problémás az edény gázelvezetése;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A kierjedést több jel és lehetőség szerint mérési adat alapján kell megítélni.</p>`,
    hogyan: `<ol>
<li>Ellenőrizd, hogy megszűnt-e az aktív gázképződés.</li>
<li>Vizsgáld meg a cefre illatát.</li>
<li>Ellenőrizd, hogy nem érzékelhető-e jelentős édesség.</li>
<li>Ha van rá lehetőséged, végezz maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy lásd, stabil értéket mutat-e.</li>
<li>Az eredményeket a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>A méréshez reprezentatív, megfelelően előkészített mintát használj.</p>
<p><b>Fontos:</b> a Brix-refraktométer alkoholt tartalmazó erjedő közegben már nem ad közvetlenül megbízható maradékcukor-értéket. A Brix-mérés elsősorban az erjedés előtti gyümölcs és cefre cukortartalmának becslésére alkalmas. Az erjedés végén használj megfelelő maradékcukor-tesztet vagy más alkalmas analitikai módszert.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>Ne használj egyetlen mérést a teljes tétel megítélésére.</li>
<li>A hőmérséklet változása befolyásolhatja az erjedési aktivitást.</li>
<li>A pontos erjedési idő a gyümölcs beltartalmi értékeitől és a technológiától függ.</li>
</ul>
<p>A magyar Nagykunsági és Békési szilvapálinka-termékleírásokban körülbelül 10–14 napos optimális erjedési idő szerepel, de ez nem jelent minden tételre kötelező időtartamot.</p>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, erjedésre jellemző illat.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt szilvacefre — mi történik ezután?",
    mit: "<p>A kierjedt szilvacefrét lehetőleg mielőbb dolgozd fel, és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik az aktív erjedés teljes mikrobiológiai védelmével. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhat a gyümölcs aromája;</li>
<li>nem kívánt íz- és illatanyagok keletkezhetnek.</li>
</ul>
<p>A szilvacefre esetében a magok jelenléte különösen fontos. Az Európai Bizottság ajánlása szerint a magokat tartalmazó erjesztett csonthéjas cefrét a lehető legrövidebb ideig szabad tárolni a lepárlás előtt, mivel a hidrogén-cianid ép magokból is felszabadulhat hosszabb tárolás során.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd a kierjedés állapotát.</li>
<li>Ellenőrizd, hogy a magozás megfelelő volt-e.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg minél hamarabb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, tárold megfelelően lezárt, élelmiszeripari célra alkalmas edényben.</li>
<li>Gondoskodj a levegőbejutás korlátozásáról.</li>
<li>Törekedj alacsony tárolási hőmérsékletre.</li>
<li>A tárolás során ellenőrizd a cefre állapotát.</li>
</ol>
<p>Ha a cefrében magok maradtak, a tárolási időt különösen rövidre kell csökkenteni, és a további feldolgozást megfelelő szakmai ellenőrzés mellett kell végezni.</p>` +
      (plumSeedsInMash(s) ? "<p><b>A te esetedben:</b> a válaszaid szerint magok is lehetnek a cefrédben — erre a pontra különösen figyelj.</p>" : ""),
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Ne tárold meleg helyen.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>Ne hagyatkozz kizárólag a kotyogás megszűnésére.</li>
<li>Ha magok maradtak a cefrében, ne tárold indokolatlanul hosszú ideig.</li>
<li>A magok összezúzódása esetén ne folytasd automatikusan a feldolgozást.</li>
<li>A csonthéjas gyümölcsökből készült párlatok hidrogén-cianid- és etil-karbamát-kockázatát nem lehet pusztán az illatból vagy ízből megítélni.</li>
</ul>
<p>A kész párlat élelmiszer-biztonságát megfelelő analitikai vizsgálatokkal kell ellenőrizni. A magok eltávolítása fontos megelőző lépés, de nem helyettesíti a késztermék vizsgálatát.</p>`,
    honnan: `<p>A lepárlásra előkészített szilvacefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma megfelelően alacsony;</li>
<li>tiszta, gyümölcsös, erjedésre jellemző illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>a magozás és a magok állapota ellenőrzött.</li>
</ul>`,
    ezutanKey: null
  }
];

function plumProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    habzik: "Túlzottan habzik a szilvacefréd",
    suru: "Túl sűrű a szilvacefréd",
    szag: "Furcsa szaga van a szilvacefrédnek",
    magozas: "Nem megfelelő a magozás",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH-mérés: <b>${nv(f.plumPh)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`,
      `A szilva érettsége: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet, túl magas pH, élesztő-előkészítési probléma, tápanyaghiány vagy nem megfelelő higiénia.");
    if (f.diagTemp === "18 °C alatt") g.push("A cefréd 18 °C alatt van — irányított szilvaerjesztéshez a 18–22 °C körüli tartomány a technológiai támpont.");
    if (f.diagTemp === "Nem mértem") g.push("Mérd meg a cefre hőmérsékletét, ne csak a helyiségét.");
    if (f.plumPh === "Igen, 3,5 fölött van") g.push("A mért pH 3,5 fölött van — ez kedvezhet a nem kívánt mikroorganizmusoknak. Élelmiszeripari savval, fokozatosan, ismételt méréssel korrigálhatsz.");
    if (f.plumPh === "Nem végeztem mérést" || f.plumPh === "Nem tudom") g.push("Mérd meg a pH-t kalibrált pH-mérővel — íz alapján nem ítélhető meg.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt a gyártó termékismertetője szerint rehidratálni kell, a nagy hőmérséklet-különbséget elkerülve.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kiszámíthatóbb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt, a gyártói előírás szerint.");
    if (f.diagNutrient === "Nem") g.push("Élesztőtápanyagot sem használtál — indokolt esetben támogathatja az erjedést, de nem garantált megoldás.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${nv(f.plumPh)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Ne adagolj automatikusan újabb élesztőt vagy tápanyagot mérési adatok nélkül: előbb mérd meg a hőmérsékletet, a pH-t és a maradékcukrot.");
    if (f.diagTemp === "18 °C alatt") g.push("A 18 °C alatti hőmérséklet önmagában is erősen lelassíthatja az erjedést.");
    if (f.diagTemp === "22 °C felett") g.push("A 22 °C feletti cefre megterheli az élesztőt, és aromaveszteséggel járhat.");
    if (f.plumPh === "Igen, 3,5 fölött van") g.push("A pH 3,5 fölött van — a savvédelem nem megfelelő, ez is hozzájárulhat a problémához.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet).");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos, erjedő közegben nem ad megbízható értéket.");
    if (plumSeedsInMash(s)) g.push("Magok is lehetnek a cefrédben — ne tartsd indokolatlanul hosszan állva a tételt.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely a tartályban: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak és a cefre mozgásának elegendő hely kell.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd, hogy a gáz szabadon távozhasson.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is (18–22 °C).");
    g.push("Habzásgátlót csak indokolt esetben, az adott termék előírása szerint használj.");
  }

  else if (p === "suru") {
    checks = [
      `A szilva érettsége: <b>${nv(s.conditionLabel)}</b>`,
      `Aprítás módja: <b>${nv(f.plumGrinding)}</b>`,
      `Keverhetőség: <b>${nv(f.plumConsistency)}</b>`
    ];
    g.push("Lehetséges okok: túlzottan pépes állag, magas viszkozitás, nem megfelelő gyümölcsfeltárás, pektintartalom.");
    g.push("Javaslat: mérlegeld a megfelelő pektinbontó enzim használatát, kizárólag az adott termék előírása szerint (04. fejezet).");
    g.push("Ne adj automatikusan vizet a cefréhez: a víz hígítja a természetes cukortartalmat.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat (levegővel való érintkezés, ecetsavbaktériumok). Ne próbáld automatikusan újabb adalékanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást, és kísérd figyelemmel a változást.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet és a tápanyagellátást — de mérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérséklet vagy nem kívánt mikroorganizmusok jele lehet. Ellenőrizd a hőmérsékletet (18–22 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "magozas") {
    checks = [
      `Magozási módszer: <b>${nv(f.plumPitting)}</b>`,
      `Magok a cefrében: <b>${nv(f.plumSeeds)}</b>`,
      `Feldolgozás ideje: <b>${nv(f.seedProcessed)}</b>`,
      `Mióta áll a cefre: <b>${nv(f.seedStanding)}</b>`
    ];
    if (plumCrushed(s)) {
      g.push("<b>Összezúzott mag is kerülhetett a cefrébe.</b> A szilvamag belseje cianogén vegyületeket, például amygdalint tartalmazhat. A magok sérülése növelheti a hidrogén-cianid felszabadulásának kockázatát. Ne próbáld a problémát újabb adalékanyaggal megoldani. A tétel további feldolgozása előtt kérj szakmai értékelést.");
    } else if (f.plumSeeds === "Igen, néhány mag sérült lehet") {
      g.push("Sérült magok is lehetnek a cefrében — ez külön kockázatot jelent. A tétel további feldolgozása előtt kérj szakmai értékelést.");
    } else if (plumSeedsInMash(s)) {
      g.push("Ha lehetséges, válaszd el a magokat a cefrétől, és ne tárold indokolatlanul hosszú ideig: a hidrogén-cianid ép magokból is felszabadulhat hosszabb tárolás során.");
    } else {
      g.push("Ha bizonytalan vagy a magozás eredményében, ellenőrizd a cefrét, hogy maradtak-e benne egész vagy sérült magok.");
    }
    if (f.seedStanding === "1–2 hete" || f.seedStanding === "Több mint 2 hete") g.push("A cefre már hosszabb ideje áll — magtartalmú csonthéjas cefrénél a tárolási időt a lehető legrövidebbre kell csökkenteni.");
    g.push("A magokkal kapcsolatos problémát ne próbáld pektinbontóval, savval vagy további élesztő hozzáadásával megoldani.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("A kierjedést megfelelő mérési adatokkal ellenőrizd, ne kizárólag a kotyogás alapján.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet reprezentatív mintából. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.diagTemp === "18 °C alatt") g.push("Hideg cefrénél az aktivitás lelassulhat — ez nem azonos a kierjedéssel.");
    if (f.doneStart === "Kevesebb mint 1 hete") g.push("A magyar termékleírásokban kb. 10–14 napos optimális erjedési idő szerepel — ez támpont, nem kötelező időtartam.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function plumNotices(s) {
  const f = s.followups, out = [];
  if (plumCrushed(s)) out.push({ tone: "warn", title: "⚠️ Élelmiszer-biztonsági figyelmeztetés: összezúzott mag",
    text: "A szilvamag belseje cianogén vegyületeket, például amygdalint tartalmazhat. A magok sérülése növelheti a hidrogén-cianid felszabadulásának kockázatát. Ne próbáld a problémát újabb adalékanyaggal megoldani. A tétel további feldolgozása előtt kérj szakmai értékelést." });
  else if (f.plumSeeds === "Igen, néhány mag sérült lehet") out.push({ tone: "warn", title: "⚠️ Sérült magok lehetnek a cefrében",
    text: "A sérült vagy összetört magok külön kockázatot jelentenek. Ha lehetséges, távolítsd el a magokat, ne tárold hosszan a cefrét, és a további feldolgozás előtt kérj szakmai értékelést." });
  else if (f.plumSeeds === "Igen, de a magok épek" || f.plumPitting === "Egészben, maggal együtt dolgoztam fel" || f.plumPitting === "Részben magozott") out.push({ tone: "info", title: "Magok maradtak a cefrében",
    text: "Ha lehetséges, válaszd el a magokat a cefrétől. A magokat tartalmazó cefrét a lehető legrövidebb ideig tárold, mert a hidrogén-cianid ép magokból is felszabadulhat hosszabb tárolás során. A további feldolgozást megfelelő technológiai és élelmiszer-biztonsági ellenőrzés mellett végezd." });
  if (!plumCrushed(s) && (f.plumGrinding === "Egész szilvát aprítottam" || f.plumGrinding === "Erőteljes darálóval dolgoztam")) out.push({ tone: "warn", title: "Az aprítás során sérülhettek a magok",
    text: "Egész szilva aprításánál vagy erőteljes darálónál a magok összezúzódhatnak. Ellenőrizd a cefrét, és ha zúzott magot találsz, ne próbáld adalékanyaggal kezelni — kérj szakmai értékelést. Következő alkalommal először magozz, és csak utána tárd fel a gyümölcshúst." });
  if (f.plumFreestone === "Nehezen válik el a mag" || f.plumFreestone === "A gyümölcs egy része magvaváló, másik része nem") out.push({ tone: "info", title: "Nehezebben magozható szilva",
    text: "A nem magvaváló fajtáknál nehezebb a magok teljes eltávolítása, ezért különösen fontos a magozógép megfelelő beállítása és a magozás utáni ellenőrzés (02. fejezet)." });
  if (plumThick(s)) out.push({ tone: "info", title: "Sűrű, ragacsos cefre",
    text: "Vizsgáld meg az aprítással és a pektintartalommal összefüggő okokat. Indokolt esetben pektinbontó enzim alkalmazása mérlegelhető, a termék előírása szerint. Vizet ne adj hozzá automatikusan." });
  if (f.plumConsistency === "Nagy gyümölcsdarabokat tartalmaz") out.push({ tone: "info", title: "Nagy gyümölcsdarabok a cefrében",
    text: "A gyümölcshús nem táródott fel megfelelően. Ellenőrizd az aprítási folyamatot — a magok összezúzását elkerülve." });
  if (f.plumConsistency === "Túl híg") out.push({ tone: "info", title: "Túl híg a cefre",
    text: "Ellenőrizd, nem történt-e szükségtelen hígítás: a hozzáadott víz csökkenti a természetes cukortartalmat és megváltoztatja a cefre összetételét." });
  if (f.plumPh === "Igen, 3,5 fölött van" && s.problem !== "nemindul" && s.problem !== "megallt") out.push({ tone: "info", title: "A pH 3,5 fölött van",
    text: "A túl magas pH kedvezhet a nem kívánt mikroorganizmusoknak. Élelmiszeripari savval, fokozatosan, egyenletes keveréssel és minden beavatkozás utáni újraméréssel korrigálhatsz — találomra meghatározott mennyiség nélkül." });
  if (f.plumPh === "Igen, 2,8 alatt van") out.push({ tone: "info", title: "A pH 2,8 alatt van",
    text: "Ez a magyar termékleírások 2,8–3,5-ös támpontjánál alacsonyabb érték. Ilyenkor ne adj további savat, és ellenőrizd a mérőeszköz kalibrálását." });
  return out;
}

function plumFocusExtra(s, focus) {
  if (s.problem === "suru" || plumThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || plumSeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (s.followups.plumPh === "Igen, 3,5 fölött van") focus.add(4);
}

const PLUM_SOURCES = [
  { t: "Európai Bizottság – 2016/22/EU ajánlás (csonthéjas gyümölcsök, magozás, hidrogén-cianid, etil-karbamát)", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj/eng" },
  { t: "Nagykunsági Szilvapálinka – hivatalos termékleírás", u: "https://gi.kormany.hu/download/c/b7/91000/20161013_Nagykuns%C3%A1gi%20SZILVA%20p%C3%A1linka%20term%C3%A9kle%C3%ADr%C3%A1s%20m%C3%B3dos%C3%ADtott%20%28Szicsek%29%20_javitott.pdf" },
  { t: "Békési Szilvapálinka – hivatalos műszaki dokumentáció", u: "https://gi.kormany.hu/download/d/1b/52000/B%C3%A9k%C3%A9si%20Szilvap%C3%A1linka_Technical%20file%20related%20to%20PGI-HU-02053%20B%C3%A9k%C3%A9si%20Szilvap%C3%A1linka.pdf" },
  { t: "C. Schliessmann – Instructions for the production of fruit brandies", u: "https://www.c-schliessmann.de/media/anleitung_zur_herstellung_von_obstbraenden_eng_.pdf" },
  { t: "Kristl et al. (2024) – Dynamics of cyanogenic glycosides in apple and plum fruits, products, and byproducts", u: "https://doi.org/10.1111/1750-3841.17377" },
  { t: "KOKOFERM – Pálinka és egyéb párlat cefrézés és erjesztéstechnológia", u: "https://www.kokoferm.hu/resources/docs/P%C3%A1linka_%C3%A9s_egy%C3%A9b_p%C3%A1rlat_cefr%C3%A9z%C3%A9s_%C3%A9s_erjeszt%C3%A9s_technol%C3%B3gia.pdf" }
];

/* =========================================================
   ===================  KAJSZI MODUL  ======================
   ========================================================= */
const APRICOT_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Érett, de még keményebb húsú", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "érett, de még keményebb húsú"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes érettségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes érettségű"; } },
  { label: "Sérült vagy törődött", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy törődött"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } }
];

const APRICOT_TEMP_OPTS = ["18 °C alatt", "18–22 °C között", "22 °C felett", "Nem mértem"];
const APRICOT_ROT_SMELL = "Erjedésre vagy romlásra emlékeztető szag";

const APRICOT_FU = {
  variety: { text: "Milyen kajszifajtával dolgozol?", opts: ["Gönci magyar kajszi", "Magyar kajszi C 235", "Mandulakajszi", "Bergeron", "Ceglédi Piroska", "Ceglédi bíborkajszi", "Ceglédi arany", "Ceglédi óriás", "Pannónia", "Vegyes kajszi", "Egyéb", "Nem tudom"], key: "apricotVariety" },
  aroma: { text: "Mennyire intenzív a kajszi illata?", opts: ["Erősen illatos, jellegzetes kajsziillat", "Kellemes, de enyhe illatú", "Kevésbé aromás", "Éretlen, zöldes illatú", APRICOT_ROT_SMELL, "Nem tudom"], key: "apricotAroma" },
  aromaRot: { text: "Látszik-e penészes vagy rothadó rész a gyümölcsön?", opts: ["Nem, a gyümölcs ép", "Igen, néhány darabon", "Igen, penészt is látok", "Nem tudom megítélni"], key: "apricotRotCheck",
    showIf: s => s.followups.apricotAroma === APRICOT_ROT_SMELL, stopOn: ["Igen, penészt is látok"] },
  pitting: { text: "Hogyan végezted a magozást?", opts: ["Magozógéppel teljesen kimagoztam", "Kézzel kimagoztam", "Részben magozott", "Egészben, maggal együtt dolgoztam fel", "Nem tudom"], key: "apricotPitting" },
  seeds: { text: "Maradtak magok a cefrében?", opts: ["Nem, teljesen magozott", "Igen, de a magok épek", "Igen, néhány mag sérült lehet", "Igen, összezúzott mag is kerülhetett bele", "Nem tudom"], key: "apricotSeeds" },
  processing: { text: "Hogyan dolgoztad fel a gyümölcshúst?", opts: ["Magozás után gyümölcsdarálóval", "Magozás után kíméletesen pépesítettem", "Kézzel daraboltam", "Egész gyümölcsöket tettem az edénybe", "Más módszerrel"], key: "apricotProcessing" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Homogén, pépes és jól keverhető", "Sűrű, ragacsos", "Nagyon híg", "Nagy gyümölcsdarabokat tartalmaz", "Nehezen keverhető", "Nem tudom"], key: "apricotConsistency" },
  ph: { text: "Mértél pH-t?", opts: ["Igen, 2,8–3,5 között van", "Igen, 3,5 fölött van", "Igen, 2,8 alatt van", "Nem végeztem mérést", "Nem tudom"], key: "apricotPh" },
  sugar: { text: "Mértél cukortartalmat az erjedés előtt?", opts: ["Igen, Brix-refraktométerrel", "Igen, más mérőeszközzel", "Nem végeztem mérést", "Nem tudom"], key: "apricotSugarMeasured" },
  sugarValue: { type: "number", text: "Mennyi lett a mért érték?", help: "Add meg % Brix (refrakciós %) értékben. Ha nem emlékszel pontosan, kihagyhatod.", unit: "% Brix", min: 0, max: 40, step: 0.1, key: "apricotBrix",
    showIf: s => (s.followups.apricotSugarMeasured || "").indexOf("Igen") === 0 }
};

const APRICOT_PROBLEM_FOLLOWUPS = {
  puhul: [
    { text: "Mikor szedted vagy vásároltad a gyümölcsöt?", opts: ["Ma", "1–2 napja", "3 napja vagy régebben"], key: "pickedWhen" },
    { text: "Mennyi ideig állt feldolgozatlanul?", opts: ["Néhány óráig", "Kb. egy napig", "2 napig vagy tovább"], key: "unprocessedTime" },
    { text: "Milyen hőmérsékleten tároltad?", opts: ["Hűvös helyen", "Szobahőmérsékleten", "Melegben / napon"], key: "storageTemp" },
    { text: "Látszik-e penészes vagy rothadó rész?", opts: ["Nem", "Igen, néhány darabon", "Igen, sok darabon"], key: "visibleRot" }
  ],
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" },
    APRICOT_FU.ph,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" },
    APRICOT_FU.ph,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál az edényben?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Mennyire intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  magozas: [
    { text: "Mennyi ideje áll a cefre?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "seedStanding" },
    { text: "Megvizsgáltad a magozás után a gyümölcshúst?", opts: ["Igen", "Részben", "Nem"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 6 napja", "6–14 napja", "Több mint 14 napja"], key: "doneStart" },
    { text: "Mennyi a cefre hőmérséklete?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" }
  ]
};

function apricotBuildFollowups(s, pid) {
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [APRICOT_FU.variety];
  if (["starting", "prep", "nemtudom", "cefrekesz"].indexOf(s.stage) > -1 || pid === "puhul") { list.push(APRICOT_FU.aroma); list.push(APRICOT_FU.aromaRot); }
  if (processed || s.stage === "prep" || pid === "magozas") { list.push(APRICOT_FU.pitting); list.push(APRICOT_FU.seeds); }
  if (processed || pid === "suru") list.push(APRICOT_FU.processing);
  if (active || pid === "suru") list.push(APRICOT_FU.consistency);
  if (active) list.push(APRICOT_FU.ph);
  if (processed || s.stage === "prep") { list.push(APRICOT_FU.sugar); list.push(APRICOT_FU.sugarValue); }
  list = list.concat(APRICOT_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function apricotCrushed(s) { return s.followups.apricotSeeds === "Igen, összezúzott mag is kerülhetett bele"; }
function apricotSeedsInMash(s) {
  const f = s.followups;
  return (f.apricotSeeds && f.apricotSeeds.indexOf("Igen") === 0) || f.apricotPitting === "Egészben, maggal együtt dolgoztam fel" || f.apricotPitting === "Részben magozott" || f.apricotProcessing === "Egész gyümölcsöket tettem az edénybe";
}
function apricotThick(s) {
  const c = s.followups.apricotConsistency;
  return c === "Sűrű, ragacsos" || c === "Nehezen keverhető";
}
function apricotBrixNum(s) {
  const v = parseFloat(String(s.followups.apricotBrix || "").replace(",", "."));
  return isNaN(v) ? null : v;
}
function fmtNum(v) { return String(v).replace(".", ","); }

const APRICOT_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A kajszibarack kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett, egészséges, jó illatú kajszibarackot. A feldolgozáshoz a megfelelően érett, akár enyhén túlérett, de még egészséges gyümölcs alkalmas.</p>
<p>A kajszi esetében különösen fontos, hogy a leszedett gyümölcsöt ne hagyd hosszú ideig feldolgozatlanul állni.</p>`,
    miert: `<p>A kajszibarack aromája és beltartalmi értékei nagyban függnek az érettségi állapottól. A túl korán szedett gyümölcs:</p>
<ul>
<li>alacsonyabb cukortartalmú lehet;</li>
<li>kevésbé aromás;</li>
<li>keményebb húsú;</li>
<li>nehezebben feldolgozható.</li>
</ul>
<p>A megfelelően érett kajszi puha, illatos, lédús, és könnyen feldolgozható. A túlérett, de egészséges gyümölcs felhasználható, azonban a túlzottan sérült, rothadt vagy penészes alapanyag minőségi és higiéniai problémát okozhat.</p>
<p>A kajszi gyorsan puhul, ezért a válogatás és a feldolgozás közötti időt érdemes minimálisra csökkenteni.</p>`,
    hogyan: `<ol>
<li>Válogasd át a gyümölcsöt.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült darabokat.</li>
<li>Távolítsd el a leveleket, ágakat, szárakat és egyéb idegen szennyeződéseket.</li>
<li>Az erősen szennyezett gyümölcsöt mosd meg.</li>
<li>Mosás után hagyd lecsepegni.</li>
<li>Ellenőrizd a gyümölcs érettségét és illatát.</li>
<li>A válogatás után mielőbb kezdd meg a magozást és a feldolgozást.</li>
</ol>
<p>A kajszi feldolgozásánál fontos, hogy az alapanyag ne legyen hosszú ideig meleg helyen, nyitott ládában vagy feldolgozatlan állapotban tárolva.</p>
<p><b>Ismert kajszifajták:</b> Gönci magyar kajszi, Magyar kajszi C 235, Mandulakajszi, Bergeron, Ceglédi Piroska, Ceglédi bíborkajszi, Ceglédi arany, Ceglédi óriás, Pannónia, valamint egyéb kajszifajták.</p>
<p>A Gönci Barackpálinka hivatalos termékleírása az optimálisan érett, éretttől túlérettig terjedő állapotú, egészséges és penészmentes gyümölcsöt határozza meg alapanyagként. A dokumentumban legalább 15,0%-os refrakciós érték szerepel, de ez a Gönci termékleírás saját követelménye, nem minden kajszira vonatkozó általános minimum.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett kajszival dolgozol — feldolgozható, de ne tárold sokáig, és bánj vele óvatosan.</p>";
      else if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy törődött kajszit jelöltél — különösen alaposan válogasd át, és a feldolgozást ne halogasd.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>A te esetedben:</b> keményebb húsú kajszit jelöltél — a túl korán szedett gyümölcs kevésbé aromás és alacsonyabb cukortartalmú lehet.</p>";
      else if (s.condition === "hullott") extra = "<p><b>A te esetedben:</b> hullott kajszival dolgozol — a földről szedett gyümölcsöt alaposan válogasd és szükség szerint mosd meg.</p>";
      return extra + `<ul>
<li>A penészes gyümölcsöt ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt és erősen sérült gyümölcs nem megfelelő alapanyag.</li>
<li>A túlérett, de egészséges kajszi feldolgozható, de ne tárold sokáig.</li>
<li>A nagyon puha gyümölcsöt óvatosan kezeld.</li>
<li>A feldolgozást ne halogasd.</li>
<li>A mosás után ne hagyd hosszú ideig nedvesen, feldolgozatlanul állni.</li>
<li>A növényvédőszer-maradékokkal szennyezett vagy ismeretlen eredetű alapanyagot ne tekintsd automatikusan megfelelőnek.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő kajszi:</p>
<ul>
<li>érett vagy megfelelően túlérett;</li>
<li>intenzív, jellegzetes kajszibarack-illatú;</li>
<li>lédús, puha húsú;</li>
<li>nem penészes;</li>
<li>nem rothadt;</li>
<li>idegen szennyeződésektől mentes;</li>
<li>gyorsan feldolgozható állapotban van.</li>
</ul>
<p>A cukortartalom és a pH értékeléséhez lehetőség szerint végezz mérést, ne kizárólag az íz alapján dönts.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Magozás és a kajszi feltárása",
    mit: s => `<p>A kajszibarackot lehetőleg teljesen magozd ki, majd a gyümölcshúst megfelelően tárd fel${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél a magozást és a feltárást érdemes gépesíteni` : ""}.</p>
<p>A cél az, hogy a gyümölcsben lévő cukor és aromaanyag hozzáférhetővé váljon az erjesztés számára, miközben a magok és a magbelek épségét megőrzöd.</p>`,
    miert: `<p>A kajszibarack csonthéjas gyümölcs. A kemény maghéj belsejében található magbél amygdalint, vagyis cianogén glikozidot tartalmazhat.</p>
<p>A magbél összezúzásakor az amygdalinból enzimes folyamatok révén hidrogén-cianid szabadulhat fel. Ez élelmiszer-biztonsági kockázatot jelenthet, emellett a csonthéjas gyümölcsökből készült párlatoknál a hidrogén-cianid az etil-karbamát képződésének egyik előanyaga lehet.</p>
<p>Ezért a magozás nem pusztán az íz és az állag miatt fontos, hanem a biztonságos feldolgozás része is.</p>`,
    hogyan: s => `<h4>Elsődleges módszer: gépi magozás</h4>
<ol>
<li>A megtisztított kajszit adagold a megfelelő magozógépbe.</li>
<li>Ellenőrizd, hogy a gép megfelelően választja-e el a gyümölcshúst és a magot.</li>
<li>A magozás után ellenőrizd a gyümölcshúst, hogy nem maradt-e benne nagyobb mennyiségű egész mag.</li>
<li>Győződj meg arról, hogy a gép nem zúzta össze a magokat.</li>
<li>A kimagozott gyümölcshúst megfelelő zúzó-aprító berendezéssel dolgozd fel.</li>
<li>A feldolgozott gyümölcsöt mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<h4>Kisebb mennyiségnél: kézi magozás</h4>
<ol>
<li>A kajszibarackot kézzel nyisd szét.</li>
<li>Távolítsd el a magot.</li>
<li>Ellenőrizd, hogy a gyümölcshúsban nem maradt-e magdarab.</li>
<li>A kimagozott gyümölcsöt megfelelő módon tárd fel.</li>
</ol>
<h4>Ha a magozás nem volt teljes</h4>
<p>Ha egész magok maradtak a cefrében:</p>
<ul>
<li>lehetőség szerint távolítsd el őket;</li>
<li>ne használj olyan darálót, amely összezúzhatja a magokat;</li>
<li>ellenőrizd, hogy nem keletkeztek-e sérült vagy összetört magok;</li>
<li>a további feldolgozást a magok állapotának ismeretében végezd.</li>
</ul>
<p>Ha a magok összezúzódtak, ne próbáld a problémát további enzimekkel, savval vagy élesztő hozzáadásával megoldani. A tétel külön szakmai és élelmiszer-biztonsági elbírálást igényel.</p>` +
      (s.followups.apricotPitting ? `<p><b>A saját válaszod szerint:</b> ${s.followups.apricotPitting.toLowerCase()}${s.followups.apricotProcessing ? `; a gyümölcshús feldolgozása: ${s.followups.apricotProcessing.toLowerCase()}` : ""}.</p>` : ""),
    mire: `<ul>
<li>A magozás lehetőleg teljes körű legyen.</li>
<li>A magokat és a magbeleket ne zúzd össze.</li>
<li>Ne használj olyan darálót, amely a gyümölcsöt a magokkal együtt erőteljesen aprítja.</li>
<li>A magozógépet minden használat előtt ellenőrizd.</li>
<li>A feldolgozás után nézd át a gyümölcshúst.</li>
<li>Ne próbálj házi módszerrel magaromát előállítani a magok összezúzásával.</li>
</ul>`,
    extra: {
      label: "Fontos különbség: a Gönci magzamat nem házi recept",
      text: `<p>A Gönci Barackpálinka hivatalos termékleírásában a hagyományos érzékszervi profil részeként megjelenik a kellemes magzamat, és a dokumentum egy különleges, szabályozott technológiai gyakorlatban szárított mag visszaadagolását is említi a lepárlásnál.</p>
<p>Ez azonban egy meghatározott termékleíráshoz tartozó speciális gyakorlat. A Cefremester nem ajánlja a magok visszaadagolását vagy a magok összezúzását: a biztonságos, általános feldolgozás a magozásra és a magok elkülönítésére épül.</p>`
    },
    honnan: `<p>A megfelelően előkészített kajszi:</p>
<ul>
<li>teljesen vagy nagyrészt kimagozott;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>gyümölcshúsa megfelelően feltáródott;</li>
<li>könnyen feldolgozható;</li>
<li>egyenletesen továbbítható az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A kajszicefre megfelelő állaga",
    mit: "<p>A magozás után tárd fel a kajszibarack húsát, és ellenőrizd, hogy megfelelő állagú, homogén, könnyen kezelhető cefrét kaptál-e.</p>",
    miert: `<p>A kajszibarack éretten puha és lédús, ezért a feldolgozás során viszonylag könnyen pépesedik.</p>
<p>A cél nem az, hogy a gyümölcsből szükségtelenül híg folyadékot készíts, hanem az, hogy a hús megfelelően feltáródjon, és a cukortartalmú lé hozzáférhetővé váljon az élesztő számára.</p>
<p>A túl durván feldolgozott gyümölcsben nagyobb darabok maradhatnak, míg a túlzottan intenzív aprítás a cefre kezelhetőségét ronthatja.</p>`,
    hogyan: s => `<ol>
<li>A kimagozott kajszit adagold megfelelő zúzó-aprító berendezésbe.</li>
<li>A gyümölcshúst dolgozd fel egyenletes, pépes állagúvá.</li>
<li>Ellenőrizd, hogy nem maradtak-e nagy, egész darabok.</li>
<li>Keverd át a cefrét.</li>
<li>Vizsgáld meg, hogy megfelelően homogén és mozgatható-e.</li>
<li>A kész cefrét mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<p>A Gönci Barackpálinka termékleírása a magozás után zúzó-aprító segítségével pépes állagúra dolgozott gyümölcsöt ír le. A cél a sejtfalak feltárása és a gyümölcscukor élesztő számára való hozzáférhetővé tétele.</p>` +
      (s.followups.apricotConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.apricotConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A magozás után ellenőrizd újra a cefrét.</li>
<li>Ne maradjanak benne nagy, egész gyümölcsdarabok.</li>
<li>Kerüld a magok összezúzását.</li>
<li>A nagyon puha kajszit ne dolgozd feleslegesen hosszú ideig.</li>
<li>A cefre legyen jól keverhető.</li>
<li>Ne hígítsd automatikusan vízzel a sűrű masszát.</li>
</ul>`,
    honnan: `<p>A megfelelő kajszicefre:</p>
<ul>
<li>pépes, homogén;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz nagy, feldolgozatlan gyümölcsdarabokat;</li>
<li>nem tartalmaz szándékosan összetört magokat;</li>
<li>könnyen betölthető és kezelhető.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a kajszinál?",
    mit: "<p>Ellenőrizd a kajszicefre állagát, és mérlegeld, hogy szükség van-e pektinbontó enzim alkalmazására.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalában található természetes összetett szénhidrát. A pektin:</p>
<ul>
<li>hozzájárul a gyümölcs szöveti szerkezetéhez;</li>
<li>növelheti a cefre viszkozitását;</li>
<li>nehezítheti a gyümölcshús feltárását;</li>
<li>sűrűbbé teheti a cefrét.</li>
</ul>
<p>A kajszibarack feldolgozásánál a pektinbontó enzimek segítséget jelenthetnek a gyümölcshús feltárásában és a cefre kezelhetőségének javításában. A Gönci Barackpálinka hivatalos termékleírása a cefrekészítés során pektinbontó enzim alkalmazását is megemlíti.</p>
<p>Fontos azonban, hogy a pektinbontás során az enzimkészítmény tulajdonságaitól és aktivitásától függően metanol is felszabadulhat. Ezért nem helyes azt állítani, hogy bármilyen pektinbontó automatikusan csökkenti a kész párlat metanoltartalmát.</p>`,
    hogyan: `<ol>
<li>Vizsgáld meg a cefre állagát.</li>
<li>Ha megfelelően kezelhető és nem túl sűrű, nem feltétlenül szükséges enzimet alkalmaznod.</li>
<li>Ha indokolt, válassz megfelelő, gyümölcscefre kezelésére alkalmas pektinbontó készítményt.</li>
<li>A kiválasztott termék adagolását mindig az aktuális gyártói termékismertető alapján határozd meg.</li>
<li>Az enzimet a gyártó által meghatározott módon add a cefréhez.</li>
<li>Gondoskodj az egyenletes elkeverésről.</li>
</ol>`,
    mire: `<ul>
<li>Ne adagolj pektinbontót automatikusan minden kajszicefréhez.</li>
<li>Ne használj találomra meghatározott dózist.</li>
<li>Az enzimek aktivitása és összetétele eltérhet.</li>
<li>A pektinbontó nem szünteti meg a metanol képződésének kockázatát.</li>
<li>A pektinbontó nem helyettesíti a magozást.</li>
<li>A pektinbontó és a keményítőbontó enzim nem ugyanaz.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>javulhat a cefre kezelhetősége;</li>
<li>csökkenhet a viszkozitás;</li>
<li>könnyebben keverhetővé válhat;</li>
<li>egyenletesebben feltáródhat a gyümölcshús.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése",
    mit: `<p>Az erjesztés előtt ellenőrizd a kajszicefre pH-értékét, hőmérsékletét, állagát és az erjesztőedény tisztaságát.</p>
<p>A kajszinál különösen fontos a megfelelő savvédelem és az ellenőrzött hőmérséklet.</p>`,
    miert: `<p>A kajszibarack savtartalma és pH-értéke fajtánként, érettségenként és termőhelyenként változhat. A túl magas pH kedvezhet a nem kívánt mikroorganizmusok elszaporodásának, amely minőségi romláshoz vezethet.</p>
<p>A hőmérséklet szintén meghatározó. A túl magas erjesztési hőmérséklet kedvezőtlenül befolyásolhatja a kajszi értékes aromaanyagait.</p>
<p>A Gönci Barackpálinka hivatalos termékleírásában szereplő technológiai támpontok: <b>erjesztési hőmérséklet 18–22 °C</b>, <b>pH 2,8–3,5</b>. Ezek a Gönci technológiából származó értékek, amelyeket kiindulási támpontként lehet használni, de nem minden kajszifajtára és minden körülményre kötelező receptként.</p>`,
    hogyan: s => `<h4>1. Mérd meg a pH-t</h4>
<p>Mérd meg a cefre pH-értékét kalibrált pH-mérővel. A kajszicefre esetében a 2,8–3,5 közötti tartomány megfelelő szakmai támpont a Gönci termékleírás alapján.</p>
<p>Ha a pH túl magas, megfelelő, élelmiszeripari felhasználásra szánt savkészítménnyel korrigálj. A savat fokozatosan add hozzá:</p>
<ul>
<li>kis lépésekben adagolj;</li>
<li>minden adagolás után alaposan keverd el;</li>
<li>ismételd meg a mérést;</li>
<li>ne használj találomra meghatározott savmennyiséget.</li>
</ul>` + (s.followups.apricotPh ? `<p><b>A saját válaszod:</b> ${s.followups.apricotPh.toLowerCase()}.</p>` : "") + `
<h4>2. Ellenőrizd a hőmérsékletet</h4>
<p>A Gönci kajszibarack technológiája 18–22 °C közötti erjesztési hőmérsékletet ír le. Törekedj a stabil hőmérsékletre, és kerüld a nagy ingadozásokat.</p>
<h4>3. Készítsd elő az erjesztőedényt</h4>
<ul>
<li>Az edény legyen tiszta és élelmiszeripari felhasználásra alkalmas.</li>
<li>Ne töltsd teljesen tele.</li>
<li>Hagyj megfelelő szabad helyet a habzásnak.</li>
<li>Biztosíts megfelelő gázelvezetést.</li>
<li>Használj kotyogót vagy vízzáras gázelvezetést.</li>
</ul>
<h4>4. Készítsd elő az erjesztéshez szükséges segédanyagokat</h4>
<p>Indokolt esetben: fajélesztő, élesztőtápanyag, pektinbontó enzim, megfelelő savkészítmény, szükség esetén habzásgátló.</p>`,
    mire: `<ul>
<li>A pH-t mérd, ne az íz alapján becsüld.</li>
<li>A pH-mérőt kalibráld.</li>
<li>A savat fokozatosan adagold.</li>
<li>Ne használj háztartási vagy ismeretlen eredetű savat.</li>
<li>A cefre belső hőmérsékletét mérd.</li>
<li>Az erjesztőedényt ne töltsd teljesen tele.</li>
<li>A szén-dioxid miatt biztosíts megfelelő szellőzést.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cefre pH-értéke mérve és dokumentálva van;</li>
<li>a hőmérséklet megfelelő;</li>
<li>az edény tiszta;</li>
<li>a cefre homogén és kezelhető;</li>
<li>a gázelvezetés biztosított;</li>
<li>rendelkezésre állnak a szükséges segédanyagok.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: `<p>Döntsd el, hogy spontán erjesztést vagy fajélesztős beoltást alkalmazol.</p>
<p>A kontrolláltabb és kiszámíthatóbb erjedés érdekében megfelelő, gyümölcscefrékhez és kajszibarackhoz alkalmas fajélesztő használata javasolt.</p>`,
    miert: `<p>A kajszi aromájának megőrzéséhez fontos, hogy az erjedés megfelelően induljon meg, és egyenletesen menjen végbe. A fajélesztő:</p>
<ul>
<li>elősegítheti az erjedés gyorsabb indulását;</li>
<li>segíthet az egyenletes erjedésben;</li>
<li>csökkentheti a nem kívánt mikroorganizmusok elszaporodásának kockázatát;</li>
<li>kiszámíthatóbb erjedést eredményezhet.</li>
</ul>
<p>Az élesztő megfelelő működéséhez tápanyagokra is szükség lehet. A gyümölcs természetes tápanyag-összetétele nem minden esetben elegendő.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a kajszicefre erjesztésére. A rehidratálást mindig az adott termék használati útmutatója szerint végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő a szükséges mennyiségű vizet.</li>
<li>Ellenőrizd a víz hőmérsékletét.</li>
<li>Add hozzá az élesztőt a gyártói útmutató alapján.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget a cefre és az élesztőoldat között.</li>
<li>Add az élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>magasabb cukortartalmú cefrénél;</li>
<li>bizonytalan tápanyag-összetételű alapanyagnál;</li>
<li>lassan induló erjedésnél;</li>
<li>korábban tapasztalt erjedési problémáknál;</li>
<li>ha a technológiai mérés alapján szükséges a tápanyagpótlás.</li>
</ul>
<p>A pontos dózist és az adagolás időzítését mindig az adott termék aktuális előírása határozza meg.</p>`,
    mire: `<ul>
<li>Ne használj automatikusan túl nagy mennyiségű tápanyagot.</li>
<li>Ne adagolj élesztőt találomra.</li>
<li>Kövesd az élesztő rehidratálási előírását.</li>
<li>Kerüld a nagy hőmérséklet-különbséget.</li>
<li>A fajélesztő és a tápanyag különböző feladatot lát el.</li>
<li>Az élesztő típusa önmagában nem garantál egy adott alkoholtartalmat.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan elindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a kajszicefre hőmérsékletét, aktivitását, illatát és állapotát.</p>",
    miert: `<p>A kajszibarack aromája érzékeny, ezért az erjedés során fontos a megfelelő hőmérséklet és a kontrollált környezet. Az erjedés során:</p>
<ul>
<li>a cukor alkohollá és szén-dioxiddá alakul;</li>
<li>hő képződik;</li>
<li>habzás és felszíni gyümölcsréteg alakulhat ki;</li>
<li>az erjedési aktivitás fokozatosan változik.</li>
</ul>
<p>A megfelelő hőmérséklet és pH segít az élesztő egészséges működésében, és hozzájárulhat a tiszta, aromás cefre kialakulásához.</p>`,
    hogyan: `<p>Naponta ellenőrizd az alábbiakat:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét. A Gönci technológia szerinti 18–22 °C megfelelő kiindulási támpont.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínét.</li>
<li><b>Illat:</b> az erjedő cefrének kellemes, gyümölcsös és az erjedésre jellemző illata legyen. Figyelj a szokatlan ecetes, rothadó vagy penészes szagokra.</li>
<li><b>Felszíni réteg:</b> a gyümölcshús részei felúszhatnak a cefre felszínére. Ha összefüggő gyümölcsréteg alakul ki, az adott technológia szerint indokolt lehet annak higiénikus, kíméletes visszakeverése. Kerüld a szükségtelen levegőbevitelt.</li>
<li><b>pH:</b> szükség esetén ismételd meg a pH-mérést.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, aktivitás, illat, esetleges beavatkozások.</li>
</ol>
<p>A Gönci termékleírás az erjedés napi ellenőrzését és a hőmérséklet folyamatos figyelését is kiemeli.</p>`,
    mire: `<h4>Lassú vagy elmaradó erjedés</h4>
<p>Lehetséges okok: túl alacsony hőmérséklet; nem megfelelő pH; élesztő-előkészítési probléma; tápanyaghiány; nem megfelelő higiénia.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd a tartály töltöttségét és a gázelvezetést. Habzásgátlót csak indokolt esetben, az adott termék előírása szerint használj.</p>
<h4>Ecetes vagy rothadó szag</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan további adalékanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>
<h4>Aromavesztés</h4>
<p>Ha a cefre hosszú ideig meleg helyen áll, vagy nem megfelelően kezelik, romolhat az aromaminőség. Ezért a hőmérséklet és a feldolgozási idő ellenőrzése fontos.</p>`,
    honnan: `<p>Az egészségesen erjedő kajszicefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>pH-értéke megfelelő;</li>
<li>illata gyümölcsös, erjedésre jellemző;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradék cukortartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a kajszicefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése nem bizonyítja automatikusan a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>a hőmérséklet megváltozott;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A teljes kierjedést több jel és lehetőség szerint mérési adat alapján kell megítélni.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Vizsgáld meg, érzékelhető-e még jelentős édesség.</li>
<li>Ha van rá lehetőséged, végezz maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy stabil értéket mutat-e.</li>
<li>Az eredményt a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>A Gönci Barackpálinka termékleírásában az erjedés végén <b>5–9% V/V alkoholtartalom</b> és <b>5 g/liternél kisebb maradék cukortartalom</b> szerepel ellenőrzési támpontként. Ezek az adott eredetvédett termék dokumentációjában szereplő értékek, nem minden kajszicefrére automatikusan alkalmazandó követelmények.</p>
<p><b>Fontos a mérőeszközöknél:</b> a Brix-refraktométer alkoholt tartalmazó erjedő közegben már nem ad közvetlenül megbízható maradékcukor-értéket. A Brix-mérés az erjedés előtti alapanyag cukortartalmának becslésére alkalmasabb. A kierjedés végén használj megfelelő maradékcukor-tesztet vagy más alkalmas analitikai módszert.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>Ne használj egyetlen mérési eredményt a teljes tétel megítélésére.</li>
<li>Ne állíts be minden kajszicefrére azonos erjedési időt.</li>
<li>Az erjedés idejét a gyümölcs érettsége, cukortartalma, a hőmérséklet, a pH és az élesztő is befolyásolja.</li>
</ul>
<p>A Gönci termékleírás optimális esetben 6–14 napos erjedési időt jelöl meg. Ez csak technológiai támpont, nem kötelezően minden tételre érvényes időtartam.</p>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, erjedésre jellemző illat.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt kajszicefre — mi történik ezután?",
    mit: "<p>A kierjedt kajszicefrét lehetőleg mielőbb dolgozd fel, és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik az aktív erjedés teljes mikrobiológiai védelmével. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>nem kívánt mikroorganizmusok szaporodhatnak el;</li>
<li>ecetsavbaktériumok okozhatnak minőségi romlást;</li>
<li>csökkenhet a gyümölcs aromájának intenzitása;</li>
<li>nem kívánt íz- és illatanyagok keletkezhetnek.</li>
</ul>
<p>A kajszi értékes aromájának megőrzéséhez a kierjedés és a lepárlás között eltelt időt célszerű minimalizálni. A csonthéjas gyümölcsök magjaihoz kapcsolódó élelmiszer-biztonsági kockázatok miatt különösen fontos, hogy a magozás megfelelő legyen.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd a teljes kierjedést.</li>
<li>Ellenőrizd, hogy a magozás megfelelő volt-e.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg mielőbb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, tárold megfelelően lezárt, élelmiszeripari célú edényben.</li>
<li>Korlátozd a levegő bejutását.</li>
<li>Törekedj alacsony, stabil tárolási hőmérsékletre.</li>
<li>A tárolás alatt ellenőrizd a cefre állapotát.</li>
</ol>
<p>A Homokháti őszibarack hivatalos termékleírása például 0–5 °C közötti tárolást, vízzáras lezárást és teljes tartálytöltést ír le a kierjedt cefre tárolására. Ez másik csonthéjas gyümölcs technológiai dokumentációja, ezért kajszinál csak szakmai támpontként kezelhető, nem automatikus előírásként.</p>` +
      (apricotSeedsInMash(s) ? "<p><b>A te esetedben:</b> a válaszaid szerint magok is lehetnek a cefrédben — ne tárold szükségtelenül hosszú ideig.</p>" : ""),
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Ne tárold meleg helyen.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>Ne hagyatkozz kizárólag a kotyogás megszűnésére.</li>
<li>Ne hagyd szükségtelenül hosszú ideig a magokat tartalmazó cefrét.</li>
<li>Ha összezúzott mag került a cefrébe, ne folytasd automatikusan a feldolgozást.</li>
<li>A hidrogén-cianid és az etil-karbamát kockázatát nem lehet illatból vagy ízből megítélni.</li>
</ul>
<p>A kész párlat élelmiszer-biztonságát megfelelő analitikai vizsgálatokkal kell ellenőrizni.</p>`,
    honnan: `<p>A lepárlásra előkészített kajszicefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma megfelelően alacsony;</li>
<li>tiszta, gyümölcsös, erjedésre jellemző illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>a magozás és a magok állapota ellenőrzött.</li>
</ul>`,
    ezutanKey: null
  }
];

const APRICOT_CRUSHED_TEXT = "A kajszimag belseje amygdalint, vagyis cianogén glikozidot tartalmazhat. A magbél összezúzása hidrogén-cianid felszabadulásához vezethet, amely élelmiszer-biztonsági kockázatot jelent. Ne próbáld a problémát újabb adalékanyaggal megoldani. A tétel további feldolgozása előtt kérj szakmai értékelést.";

function apricotProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    puhul: "Túl gyorsan puhul vagy romlik a kajszi",
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    habzik: "Túlzottan habzik a kajszicefréd",
    suru: "Túl sűrű vagy ragacsos a kajszicefréd",
    szag: "Furcsa szaga van a kajszicefrédnek",
    magozas: "Nem megfelelő a magozás",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "puhul") {
    checks = [
      `Szedés / vásárlás: <b>${nv(f.pickedWhen)}</b>`,
      `Feldolgozatlanul állt: <b>${nv(f.unprocessedTime)}</b>`,
      `Tárolás: <b>${nv(f.storageTemp)}</b>`,
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Penészes / rothadó rész: <b>${nv(f.visibleRot)}</b>`
    ];
    g.push("Lehetséges okok: túlzott érettség, sérülés, nem megfelelő tárolás vagy túl hosszú feldolgozás előtti várakozás.");
    if (f.storageTemp === "Melegben / napon" || f.storageTemp === "Szobahőmérsékleten") g.push("A kajszi meleg helyen gyorsan puhul és romlik — tárold hűvösebben, és a lehető leghamarabb dolgozd fel.");
    if (f.unprocessedTime === "2 napig vagy tovább") g.push("A gyümölcs már hosszabb ideje áll feldolgozatlanul — ne halogasd tovább a válogatást és a feldolgozást.");
    if (f.visibleRot && f.visibleRot !== "Nem") g.push("A romlott és penészes darabokat ne dolgozd fel. Az egészséges gyümölcsöt mielőbb válogasd ki.");
    g.push("Ne próbáld a romlást segédanyaggal elfedni.");
  }

  else if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH-mérés: <b>${nv(f.apricotPh)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`,
      `A gyümölcs érettsége: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet, túl magas vagy nem megfelelő pH, élesztő-előkészítési probléma, tápanyaghiány vagy higiéniai probléma.");
    g.push("Mérési adatok nélkül ne adj automatikusan újabb élesztőt vagy tápanyagot.");
    if (f.diagTemp === "18 °C alatt") g.push("A cefréd 18 °C alatt van — a Gönci technológia 18–22 °C-os erjesztést ír le.");
    if (f.diagTemp === "Nem mértem") g.push("Mérd meg a cefre belső hőmérsékletét.");
    if (f.apricotPh === "Igen, 3,5 fölött van") g.push("A mért pH 3,5 fölött van — élelmiszeripari savkészítménnyel, kis lépésekben, ismételt méréssel korrigálhatsz.");
    if (f.apricotPh === "Nem végeztem mérést" || f.apricotPh === "Nem tudom") g.push("Mérd meg a pH-t kalibrált pH-mérővel — íz alapján nem ítélhető meg.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt a termék használati útmutatója szerint rehidratálni kell, a nagy hőmérséklet-különbséget elkerülve.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kontrolláltabb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt, a gyártói előírás szerint.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${nv(f.apricotPh)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Először mérd fel a cefre állapotát. Ne adj automatikusan újabb élesztőt vagy tápanyagot.");
    if (f.diagTemp === "18 °C alatt") g.push("A 18 °C alatti hőmérséklet önmagában is erősen lelassíthatja az erjedést.");
    if (f.diagTemp === "22 °C felett") g.push("A 22 °C feletti cefre megterheli az élesztőt, és a kajszi értékes aromái is sérülhetnek.");
    if (f.apricotPh === "Igen, 3,5 fölött van") g.push("A pH 3,5 fölött van — a savvédelem nem megfelelő.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet).");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos, erjedő közegben nem ad megbízható értéket.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely az edényben: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak elegendő hely kell az edényben.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is (18–22 °C).");
    g.push("Habzásgátlót csak indokolt esetben, az adott termék előírása szerint használj.");
  }

  else if (p === "suru") {
    checks = [
      `A kajszi érettsége: <b>${nv(s.conditionLabel)}</b>`,
      `Aprítás módja: <b>${nv(f.apricotProcessing)}</b>`,
      `Keverhetőség: <b>${nv(f.apricotConsistency)}</b>`
    ];
    g.push("Lehetséges okok: nagy viszkozitás, nem megfelelő gyümölcsfeltárás, pektintartalom vagy nem megfelelő aprítási technológia.");
    g.push("Javaslat: mérlegeld a megfelelő pektinbontó enzim használatát, a gyártói előírás alapján (04. fejezet).");
    g.push("Ne hígítsd automatikusan vízzel a sűrű masszát.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat. Ne próbáld automatikusan további adalékanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást, és figyeld a változást.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet és a tápanyagellátást — mérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérsékletre vagy nem kívánt mikroorganizmusokra utalhat. Ellenőrizd a hőmérsékletet (18–22 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "magozas") {
    checks = [
      `Magozási módszer: <b>${nv(f.apricotPitting)}</b>`,
      `Magok a cefrében: <b>${nv(f.apricotSeeds)}</b>`,
      `Mióta áll a cefre: <b>${nv(f.seedStanding)}</b>`,
      `Gyümölcshús átvizsgálva: <b>${nv(f.seedInspected)}</b>`
    ];
    if (apricotCrushed(s)) g.push("<b>Összezúzott mag is kerülhetett a cefrébe.</b> " + APRICOT_CRUSHED_TEXT);
    else if (f.apricotSeeds === "Igen, néhány mag sérült lehet") g.push("Sérült magok is lehetnek a cefrében — ez külön kockázatot jelent. A tétel további feldolgozása előtt kérj szakmai értékelést.");
    else if (apricotSeedsInMash(s)) g.push("Ha egész magok maradtak a cefrében, lehetőség szerint távolítsd el őket, és a további feldolgozást a magok állapotának ismeretében végezd.");
    else g.push("Ha bizonytalan vagy a magozás eredményében, nézd át a gyümölcshúst, hogy maradtak-e benne egész vagy sérült magok.");
    if (f.seedInspected === "Nem" || f.seedInspected === "Részben") g.push("Nézd át a gyümölcshúst a magozás után — így derül ki, maradtak-e benne magok vagy magdarabok.");
    if (f.seedStanding === "1–2 hete" || f.seedStanding === "Több mint 2 hete") g.push("A cefre már hosszabb ideje áll — a magokat tartalmazó cefrét ne hagyd szükségtelenül hosszú ideig.");
    g.push("A magokkal kapcsolatos problémát ne próbáld pektinbontóval, savval vagy további élesztő hozzáadásával megoldani.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("A kierjedés ellenőrzése megfelelő mérési adatokkal történjen, ne kizárólag a kotyogás alapján.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet reprezentatív mintából. A Gönci termékleírás támpontja 5 g/liternél kisebb maradék cukor; a Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.diagTemp === "18 °C alatt") g.push("Hideg cefrénél az aktivitás lelassulhat — ez nem azonos a kierjedéssel.");
    if (f.doneStart === "Kevesebb mint 6 napja") g.push("A Gönci termékleírás optimális esetben 6–14 napos erjedési időt jelöl meg — ez támpont, nem kötelező időtartam.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function apricotNotices(s) {
  const f = s.followups, out = [];
  if (apricotCrushed(s)) out.push({ tone: "warn", title: "⚠️ Élelmiszer-biztonsági figyelmeztetés: összezúzott mag", text: APRICOT_CRUSHED_TEXT });
  else if (f.apricotSeeds === "Igen, néhány mag sérült lehet") out.push({ tone: "warn", title: "⚠️ Sérült magok lehetnek a cefrében",
    text: "A sérült vagy összetört magok külön kockázatot jelentenek. Lehetőség szerint távolítsd el a magokat, ne tárold hosszan a cefrét, és a további feldolgozás előtt kérj szakmai értékelést." });
  else if (f.apricotSeeds === "Igen, de a magok épek" || f.apricotPitting === "Egészben, maggal együtt dolgoztam fel" || f.apricotPitting === "Részben magozott") out.push({ tone: "info", title: "Magok maradtak a cefrében",
    text: "Lehetőség szerint távolítsd el őket, és ne használj olyan darálót, amely összezúzhatja a magokat. A magokat tartalmazó cefrét ne hagyd szükségtelenül hosszú ideig állni." });
  if (!apricotCrushed(s) && f.apricotProcessing === "Egész gyümölcsöket tettem az edénybe") out.push({ tone: "warn", title: "Egész, magozatlan kajszi az edényben",
    text: "Az egész gyümölcs nem tárul fel megfelelően, és a magok is a cefrében maradnak. A kajszit magozni kell, majd a gyümölcshúst pépesre feltárni — a magok összezúzását elkerülve (02–03. fejezet)." });
  if (f.apricotAroma === APRICOT_ROT_SMELL) out.push({ tone: "warn", title: "Erjedésre vagy romlásra emlékeztető illat",
    text: f.apricotRotCheck === "Igen, néhány darabon"
      ? "Romlott részeket is látsz a gyümölcsön. A romlott és penészes darabokat ne dolgozd fel, az egészséges gyümölcsöt pedig mielőbb válogasd ki és dolgozd fel. A romlást ne próbáld segédanyaggal elfedni."
      : "A friss kajszinál az ilyen illat túlérésre vagy kezdődő romlásra utalhat. Válogasd át alaposan a gyümölcsöt, és mielőbb kezdd meg a feldolgozást." });
  if (f.apricotAroma === "Éretlen, zöldes illatú") out.push({ tone: "info", title: "Éretlen, zöldes illatú kajszi",
    text: "A túl korán szedett gyümölcs alacsonyabb cukortartalmú, kevésbé aromás és keményebb húsú lehet. Ha teheted, várd meg a teljes érettséget." });
  if (f.apricotAroma === "Kevésbé aromás") out.push({ tone: "info", title: "Kevésbé aromás kajszi",
    text: "A kajszi aromája nagyban függ az érettségtől. Mérd meg a cukortartalmat, és ügyelj az ellenőrzött erjesztési hőmérsékletre, hogy a meglévő aromák megmaradjanak." });
  if (apricotThick(s)) out.push({ tone: "info", title: "Sűrű, nehezen keverhető cefre",
    text: "Indokolt esetben pektinbontó enzim alkalmazása mérlegelhető, a gyártói előírás szerint. Vízzel ne hígítsd automatikusan." });
  if (f.apricotConsistency === "Nagy gyümölcsdarabokat tartalmaz") out.push({ tone: "info", title: "Nagy gyümölcsdarabok a cefrében",
    text: "A gyümölcshús nem tárult fel megfelelően. A kimagozott kajszit egyenletes, pépes állagúra érdemes feldolgozni." });
  if (f.apricotConsistency === "Nagyon híg") out.push({ tone: "info", title: "Nagyon híg a cefre",
    text: "Ellenőrizd, nem történt-e szükségtelen hígítás. A cél nem a híg folyadék, hanem a megfelelően feltárt, pépes cefre." });
  if (f.apricotPh === "Igen, 3,5 fölött van" && s.problem !== "nemindul" && s.problem !== "megallt") out.push({ tone: "info", title: "A pH 3,5 fölött van",
    text: "A túl magas pH kedvezhet a nem kívánt mikroorganizmusoknak. Élelmiszeripari savkészítménnyel, kis lépésekben, alapos keveréssel és ismételt méréssel korrigálhatsz." });
  if (f.apricotPh === "Igen, 2,8 alatt van") out.push({ tone: "info", title: "A pH 2,8 alatt van",
    text: "Ez a Gönci termékleírás 2,8–3,5-ös támpontjánál alacsonyabb. Ne adj további savat, és ellenőrizd a pH-mérő kalibrálását." });
  const brix = apricotBrixNum(s);
  if (brix !== null) out.push({ tone: "info", title: `Mért cukortartalom: ${fmtNum(brix)}% Brix`,
    text: "A Gönci Barackpálinka termékleírásában legalább 15,0%-os refrakciós érték szerepel — ez az adott termékleírás saját követelménye, nem általános minimum." +
      (brix < 15 ? " A mért érted ennél alacsonyabb; ez nem jelenti, hogy a kajszi alkalmatlan, de alacsonyabb cukortartalomra és kevesebb alkoholra utalhat." : " A mért érted eléri ezt a támpontot.") +
      " Ne feledd: a Brix-mérés az erjedés előtti állapotra vonatkozik." });
  if (["tulerett", "serult"].indexOf(s.condition) > -1 && s.problem !== "puhul" && ["starting", "prep", "nemtudom"].indexOf(s.stage) > -1) out.push({ tone: "info", title: "Gyorsan dolgozd fel",
    text: "A kajszi gyorsan puhul. Túlérett vagy sérült gyümölcsnél különösen fontos, hogy a válogatás és a feldolgozás között minél kevesebb idő teljen el, és ne álljon meleg helyen." });
  return out;
}

function apricotFocusExtra(s, focus) {
  if (s.problem === "suru" || apricotThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || apricotSeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "puhul") { focus.add(0); focus.add(1); }
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (s.followups.apricotPh === "Igen, 3,5 fölött van") focus.add(4);
}

const APRICOT_SOURCES = [
  { t: "Gönci Barackpálinka – hivatalos műszaki dokumentáció és termékleírás", u: "https://gi.kormany.hu/download/4/91/41000/G%C3%B6nci_Barackp%C3%A1linka.pdf" },
  { t: "Európai Bizottság – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj/eng" },
  { t: "EFSA – Apricot kernels pose risk of cyanide poisoning", u: "https://www.efsa.europa.eu/en/press/news/160427" },
  { t: "EFSA Scientific Opinion – Acute health risks related to the presence of cyanogenic glycosides in raw apricot kernels", u: "https://doi.org/10.2903/j.efsa.2016.4424" },
  { t: "Homokháti őszibarack pálinka – hivatalos műszaki dokumentáció (kiegészítő háttér)", u: "https://gi.kormany.hu/akadalymentes/download/f/28/e2000/Homokh%C3%A1ti%20%C5%91szibarack%20p%C3%A1linka%20m%C5%B1szaki%20dokument%C3%A1ci%C3%B3_2COM.pdf" }
];

/* =========================================================
   ===================  MEGGY MODUL  =======================
   ========================================================= */
const CHERRY_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Érett, de keményebb húsú", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "érett, de keményebb húsú"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes érettségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes érettségű"; } },
  { label: "Sérült vagy törődött", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy törődött"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } }
];

const CHERRY_TEMP_OPTS = ["18 °C alatt", "18–20 °C között", "20 °C felett", "Nem mértem"];
const CHERRY_ACID_OPTS = ["Foszforsav", "Citromsav", "Tejsav", "Egyéb élelmiszeripari sav", "Nem használtam savat", "Nem tudom"];

const CHERRY_FU = {
  variety: { text: "Milyen meggyfajtával dolgozol?", opts: ["Újfehértói fürtös", "Debreceni bőtermő", "Kántorjánosi 3", "Érdi bőtermő", "Pándy", "Cigánymeggy", "Meteor korai", "Érdi jubileum", "Vegyes meggy", "Egyéb", "Nem tudom"], key: "cherryVariety" },
  taste: { text: "Milyen a meggy íze?", help: "Ez csak tájékoztató kérdés — a savasság és a pH meghatározásához mérés szükséges.", opts: ["Kellemesen savas-édes", "Erősen savanyú", "Inkább édes", "Kevésbé aromás", "Éretlen, fanyar", "Nem tudom"], key: "cherryTaste" },
  pitting: { text: "Milyen eszközzel végezted a magozást?", opts: ["Magozógéppel", "Kézi magozóval", "Kézzel, egyenként", "Nem magoztam ki", "Egyéb módszerrel"], key: "cherryPitting" },
  seeds: { text: "Maradtak magok a cefrében?", opts: ["Nem, teljesen magozott", "Igen, de a magok épek", "Néhány mag sérült lehet", "Igen, összezúzott mag is kerülhetett bele", "Nem tudom"], key: "cherrySeeds" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Lédús, homogén, könnyen keverhető", "Sűrű, pépes", "Ragacsos, nehezen keverhető", "Nagy gyümölcsdarabokat tartalmaz", "Túl híg", "Nem tudom"], key: "cherryConsistency" },
  ph: { text: "Mértél pH-t?", opts: ["Igen, 2,8–3,2 között van", "Igen, 3,2 fölött van", "Igen, 2,8 alatt van", "Nem végeztem mérést", "Nem tudom"], key: "cherryPh" },
  phValue: { type: "number", text: "Mi a pontos mért pH-érték?", help: "A cefréből vett, homogenizált mintán mért értéket add meg. Ha nem emlékszel pontosan, kihagyhatod.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "pl. 3,05", key: "cherryPhValue",
    showIf: s => (s.followups.cherryPh || "").indexOf("Igen") === 0 },
  sugar: { text: "Mértél cukortartalmat az erjedés előtt?", opts: ["Igen, Brix-refraktométerrel", "Igen, más mérőeszközzel", "Nem végeztem mérést", "Nem tudom"], key: "cherrySugarMeasured" },
  sugarValue: { type: "number", text: "Mennyi lett a mért érték?", help: "Add meg % Brix (refrakciós %) értékben. Ha nem emlékszel pontosan, kihagyhatod.", unit: "% Brix", min: 0, max: 40, step: 0.1, placeholder: "pl. 14,5", key: "cherryBrix",
    showIf: s => (s.followups.cherrySugarMeasured || "").indexOf("Igen") === 0 },
  pectin: { text: "Használtál pektinbontó enzimet?", opts: ["Igen", "Nem", "Nem tudom"], key: "cherryPectin" },
  pectinDetail: { type: "text", text: "Melyik terméket és mennyit használtál?", help: "Például: termék neve, mennyiség (g) és a cefre mennyisége. Kihagyható.", placeholder: "pl. pektinbontó enzim, 2 g / 100 kg", key: "cherryPectinDetail",
    showIf: s => s.followups.cherryPectin === "Igen" }
};

const CHERRY_PROBLEM_FOLLOWUPS = {
  savas: [
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Milyen savkészítményt használtál?", opts: CHERRY_ACID_OPTS, key: "acidType" },
    { text: "Adtál már savat a cefréhez?", opts: ["Igen", "Nem", "Nem tudom"], key: "acidAdded" },
    { text: "Milyen hőmérsékleten erjed a cefre?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" }
  ],
  phmagas: [
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Mértél a sav hozzáadása előtt?", opts: ["Igen", "Nem", "Nem adtam hozzá savat"], key: "phBeforeAcid" },
    { text: "Használtál savkészítményt? Ha igen, milyet?", opts: CHERRY_ACID_OPTS, key: "acidType" },
    { type: "text", text: "Mennyit adagoltál?", help: "Ha adtál hozzá savat, add meg a mennyiséget és a cefre mennyiségét. Kihagyható.", placeholder: "pl. 150 ml / 100 kg", key: "acidAmount",
      showIf: s => s.followups.acidType && s.followups.acidType !== "Nem használtam savat" && s.followups.acidType !== "Nem tudom" }
  ],
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" },
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" },
    CHERRY_FU.sugar, CHERRY_FU.sugarValue
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" },
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" }
  ],
  bunda: [
    { text: "Mennyire vastag a felszíni gyümölcsréteg?", opts: ["Vékony, néhány cm", "Vastag, összefüggő réteg", "Kiszáradt, kemény réteg"], key: "bundaThick" },
    { text: "Mióta van a felszínen?", opts: ["Ma alakult ki", "1–2 napja", "Több napja"], key: "bundaSince" },
    { text: "Milyen gyakran keverted át?", opts: ["Naponta többször", "Naponta egyszer", "Ritkábban", "Még nem kevertem"], key: "bundaStir" },
    { text: "Milyen az erjedés aktivitása?", opts: ["Erős", "Mérsékelt", "Gyenge, alig érzékelhető"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál a tartályban?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Milyen intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  magozas: [
    { text: "Mennyi ideje áll a cefre?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "seedStanding" },
    { text: "Ellenőrizted a cefrét a magozás után?", opts: ["Igen", "Részben", "Nem"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 7 napja", "7–10 napja", "Több mint 10 napja"], key: "doneStart" },
    { text: "Mennyi a cefre hőmérséklete?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" }
  ]
};

function cherryBuildFollowups(s, pid) {
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [CHERRY_FU.variety];
  if (["starting", "prep", "nemtudom", "cefrekesz"].indexOf(s.stage) > -1) list.push(CHERRY_FU.taste);
  if (processed || s.stage === "prep" || pid === "magozas") { list.push(CHERRY_FU.pitting); list.push(CHERRY_FU.seeds); }
  if (active || pid === "suru") list.push(CHERRY_FU.consistency);
  if (active) { list.push(CHERRY_FU.ph); list.push(CHERRY_FU.phValue); }
  if (processed || s.stage === "prep") { list.push(CHERRY_FU.sugar); list.push(CHERRY_FU.sugarValue); }
  if (active || pid === "suru") { list.push(CHERRY_FU.pectin); list.push(CHERRY_FU.pectinDetail); }
  list = list.concat(CHERRY_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function cherryCrushed(s) { return s.followups.cherrySeeds === "Igen, összezúzott mag is kerülhetett bele"; }
function cherrySeedsInMash(s) {
  const f = s.followups;
  return f.cherrySeeds === "Igen, de a magok épek" || f.cherrySeeds === "Néhány mag sérült lehet" || cherryCrushed(s) || f.cherryPitting === "Nem magoztam ki";
}
function cherryThick(s) {
  const c = s.followups.cherryConsistency;
  return c === "Sűrű, pépes" || c === "Ragacsos, nehezen keverhető";
}
function numVal(v) {
  const n = parseFloat(String(v || "").replace(",", "."));
  return isNaN(n) ? null : n;
}
/* pH-kategória: a pontos érték felülírja a választott sávot */
function cherryPhBand(s) {
  const v = numVal(s.followups.cherryPhValue);
  if (v !== null) return v > 3.2 ? "high" : (v < 2.8 ? "low" : "ok");
  const p = s.followups.cherryPh;
  if (p === "Igen, 3,2 fölött van") return "high";
  if (p === "Igen, 2,8 alatt van") return "low";
  if (p === "Igen, 2,8–3,2 között van") return "ok";
  return null;
}
function cherryPhText(s) {
  const v = numVal(s.followups.cherryPhValue);
  return v !== null ? `${fmtNum(v)} (mért érték)` : nv(s.followups.cherryPh);
}

const CHERRY_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A meggy kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett, egészséges, tiszta és megfelelően aromás meggyet.</p>
<p>A jó meggypárlat alapja a megfelelő érettségű, egészséges gyümölcs. A feldolgozást lehetőleg közvetlenül a válogatás és a tisztítás után kezdd meg.</p>`,
    miert: `<p>A meggy íze és aromája természetes módon savas-édes karakterű. A gyümölcs érettsége befolyásolja a cukortartalmat, a savasságot, a lé mennyiségét és a későbbi erjesztés alakulását. A nem megfelelő érettségű meggy:</p>
<ul>
<li>alacsonyabb cukortartalmú lehet;</li>
<li>kevésbé aromás;</li>
<li>eltérő sav-cukor arányú;</li>
<li>nehezebben feldolgozható.</li>
</ul>
<p>A rothadt, penészes vagy erősen sérült meggy nem megfelelő alapanyag. A sérült csonthéjas gyümölcsök esetében különösen fontos a magok állapota is.</p>
<p>Az Újfehértói meggypálinka hivatalos termékleírása a teljes érési állapotban lévő, egészséges és tiszta gyümölcsöt határozza meg megfelelő alapanyagként. A dokumentum az Újfehértói fürtös és a Debreceni bőtermő fajtát nevezi meg — ezek egy konkrét földrajzi árujelző termékleírásának fajtái, nem az összes meggypárlat előállítására vonatkozó kizárólagos fajtalista.</p>`,
    hogyan: `<ol>
<li>Válogasd át a meggyet.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült szemeket.</li>
<li>Távolítsd el a leveleket, ágakat, kocsányokat és egyéb idegen szennyeződéseket.</li>
<li>A szennyezett gyümölcsöt mosd meg.</li>
<li>Mosás után hagyd megfelelően lecsepegni.</li>
<li>Ellenőrizd az érettséget és az alapanyag illatát.</li>
<li>Lehetőleg mielőbb kezdd meg a magozást és a feldolgozást.</li>
</ol>
<p>A meggy megfelelő érettségére utalhat, ha:</p>
<ul>
<li>a gyümölcs teljesen kialakult színű;</li>
<li>a húsa megfelelően érett;</li>
<li>a kocsány könnyen, a gyümölcs sérülése nélkül válik el;</li>
<li>illata kellemes, jellegzetes meggyillatú.</li>
</ul>
<p><b>Meggyfajták:</b> Újfehértói fürtös, Debreceni bőtermő, Kántorjánosi 3, Érdi bőtermő, Pándy, Cigánymeggy, Meteor korai, Érdi jubileum, vegyes meggy és egyéb fajták. A fajták érési ideje, hússzerkezete, savtartalma, cukortartalma és lékihozatala eltérhet.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett meggyel dolgozol — ne tárold sokáig feldolgozás nélkül.</p>";
      else if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy törődött meggyet jelöltél — különösen alaposan ellenőrizd, és figyelj a magok állapotára is.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>A te esetedben:</b> keményebb húsú meggyet jelöltél — a nem teljesen érett gyümölcs kevésbé aromás és eltérő sav-cukor arányú lehet.</p>";
      else if (s.condition === "hullott") extra = "<p><b>A te esetedben:</b> hullott meggyel dolgozol — alaposan válogasd és szükség szerint mosd meg.</p>";
      return extra + `<ul>
<li>A penészes gyümölcsöt ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt meggy nem alkalmas jó minőségű cefre készítésére.</li>
<li>A sérült gyümölcsöt különösen alaposan ellenőrizd.</li>
<li>A túlérett gyümölcsöt ne tárold sokáig feldolgozás nélkül.</li>
<li>A meggyet ne hagyd hosszú ideig meleg helyen állni.</li>
<li>A kocsányt, leveleket és egyéb szennyeződéseket távolítsd el.</li>
<li>A feldolgozás során ügyelj a higiéniára.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő meggy:</p>
<ul>
<li>teljesen érett;</li>
<li>egészséges és penészmentes;</li>
<li>tiszta;</li>
<li>kellemes, jellegzetes meggyillatú;</li>
<li>megfelelően lédús;</li>
<li>feldolgozásra alkalmas állapotban van.</li>
</ul>
<p>A cukortartalom és a pH értékeléséhez lehetőség szerint végezz mérést, ne kizárólag az íz alapján dönts.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Magozás és a meggy feltárása",
    mit: s => `<p>A meggyet lehetőleg teljesen magozd ki, majd a gyümölcshúst megfelelően tárd fel${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél a magozást érdemes gépesíteni` : ""}.</p>
<p>A cél, hogy a gyümölcshúsban lévő cukor és aromaanyag hozzáférhetővé váljon az erjedés során, miközben elkerülöd a magok összezúzását.</p>`,
    miert: `<p>A meggy csonthéjas gyümölcs. A magban természetes módon előforduló cianogén glikozidok, köztük az amygdalin, megfelelő körülmények között hidrogén-cianiddá alakulhatnak.</p>
<p>A magok összetörésekor a magbél tartalma kapcsolatba kerülhet a gyümölcscefre enzimrendszerével, ami elősegítheti a hidrogén-cianid felszabadulását. A hidrogén-cianid az etil-karbamát képződésének egyik előanyaga is lehet. Ezért a magok megfelelő kezelése nem pusztán íztechnológiai kérdés, hanem élelmiszer-biztonsági szempont is.</p>
<p>Az Európai Bizottság 2016/22/EU ajánlása a csonthéjas gyümölcsök magozását részesíti előnyben. Ha a magozás nem lehetséges, kíméletes aprítást javasol a magok összezúzásának elkerülésére.</p>`,
    hogyan: s => `<h4>Elsődleges módszer: gépi magozás</h4>
<ol>
<li>A megtisztított meggyet adagold a megfelelő magozógépbe.</li>
<li>Ellenőrizd, hogy a gép megfelelően választja-e el a gyümölcshúst és a magot.</li>
<li>A gép beállításánál vedd figyelembe a gyümölcs átlagos magméretét.</li>
<li>A magozás után ellenőrizd, hogy nem maradt-e nagyobb mennyiségű egész mag a gyümölcshúsban.</li>
<li>Vizsgáld meg, hogy a magozógép nem tört-e össze jelentős mennyiségű magot.</li>
<li>A kimagozott meggyet helyezd az előkészített erjesztőedénybe.</li>
</ol>
<h4>Kisebb mennyiségnél: kézi magozás</h4>
<ol>
<li>A meggyet kézzel vagy megfelelő magozóeszközzel magozd ki.</li>
<li>Ellenőrizd, hogy a gyümölcshúsban nem maradt-e magdarab.</li>
<li>A kimagozott gyümölcsöt dolgozd tovább a megfelelő aprítóval vagy cefrekészítővel.</li>
</ol>
<h4>Ha a magozás nem volt teljes</h4>
<ul>
<li>Ha egész magok maradtak a cefrében, lehetőség szerint távolítsd el őket.</li>
<li>Ha a magok sérültek vagy összezúzódtak, a tételt külön szakmai értékelésnek kell alávetni.</li>
<li>Ne próbáld a problémát további enzimekkel, savval vagy élesztővel megoldani.</li>
<li>A magokat tartalmazó cefrét ne tárold indokolatlanul hosszú ideig.</li>
</ul>` + (s.followups.cherryPitting ? `<p><b>A saját válaszod szerint:</b> ${s.followups.cherryPitting.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A magozógép megfelelő beállítása kiemelten fontos.</li>
<li>A sérült vagy összezúzott magok növelhetik a hidrogén-cianid felszabadulásának kockázatát.</li>
<li>Ne használj olyan darálót, amely a magokat a gyümölcshússal együtt erőteljesen összezúzza.</li>
<li>A magozás után ellenőrizd a gyümölcshúst.</li>
<li>Ne alkalmazz mag-visszaadást.</li>
</ul>`,
    extra: {
      label: "Különleges hagyományos technológia — nem általános recept",
      text: `<p>Az Újfehértói meggypálinka hivatalos termékleírása különleges technológiai gyakorlatot is ismertet: korlátozott mennyiségű magtöretet és szükség esetén szárított magtöret visszaadását a magjellegű aroma kialakítása érdekében.</p>
<p>Ez egy konkrét, dokumentált földrajzi árujelző technológiájához tartozik. A Cefremester nem ajánlja a magok szándékos összetörését vagy visszaadását: az általános, biztonságos feldolgozás a magozásra és a magok elkülönítésére épül.</p>`
    },
    honnan: `<p>A megfelelően előkészített meggy:</p>
<ul>
<li>teljesen vagy nagyrészt magozott;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>gyümölcshúsa megfelelően feltáródott;</li>
<li>jól továbbítható az erjesztőedénybe;</li>
<li>egyenletesen feldolgozható.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A meggycefre megfelelő állaga",
    mit: "<p>A magozás után tárd fel a meggy húsát, és ellenőrizd, hogy megfelelően homogén, jól keverhető cefrét kaptál-e.</p>",
    miert: `<p>A meggy lédús gyümölcs, amelyből megfelelő aprítás mellett könnyen feltárható a gyümölcslé. A megfelelő feltárás segíti:</p>
<ul>
<li>a cukor hozzáférhetőségét;</li>
<li>a pektinbontó enzimek működését;</li>
<li>az élesztő egyenletesebb munkáját;</li>
<li>az aromaanyagok megfelelő kioldódását.</li>
</ul>
<p>A túl durván feldolgozott meggyben nagy gyümölcsdarabok maradhatnak. A nem megfelelően feltárt gyümölcs egyenetlen erjedést eredményezhet. A megfelelően előkészített cefrének kezelhetőnek és jól keverhetőnek kell lennie.</p>`,
    hogyan: s => `<ol>
<li>A kimagozott meggyet adagold megfelelő gyümölcsdarálóba vagy zúzóberendezésbe.</li>
<li>Kíméletesen tárd fel a gyümölcshúst.</li>
<li>Keverd át a feldolgozott gyümölcsöt.</li>
<li>Ellenőrizd, hogy nem maradtak-e nagy, egész gyümölcsdarabok.</li>
<li>Vizsgáld meg, mennyire homogén a cefre.</li>
<li>Ha szükséges, alkalmazz megfelelő pektinbontó enzimet a következő fejezet szerint.</li>
<li>A cefrét mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<p>A cél nem feltétlenül egy teljesen folyékony, szűrt lé előállítása. A gyümölcshúst megfelelően fel kell tárni, miközben a cefre kezelhető marad.</p>` +
      (s.followups.cherryConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.cherryConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A gyümölcsöt magozás után dolgozd fel.</li>
<li>A magok összezúzását kerüld.</li>
<li>Ne maradjanak nagy, feldolgozatlan gyümölcsdarabok.</li>
<li>A feldolgozás során ne vigyél be szükségtelenül sok levegőt.</li>
<li>Ne hígítsd automatikusan vízzel a cefrét.</li>
<li>A nagyon sűrű cefrénél vizsgáld meg a pektintartalommal összefüggő okokat.</li>
</ul>`,
    honnan: `<p>A megfelelő meggycefre:</p>
<ul>
<li>homogén;</li>
<li>lédús;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz nagy, feldolgozatlan gyümölcsdarabokat;</li>
<li>nem tartalmaz szándékosan összetört magokat;</li>
<li>könnyen továbbítható az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a meggynél?",
    mit: "<p>Ellenőrizd a meggycefre állagát, és mérlegeld, hogy szükség van-e pektinbontó enzim alkalmazására.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalában található természetes összetett szénhidrát. A meggycefrében a pektin:</p>
<ul>
<li>befolyásolja a gyümölcshús szerkezetét;</li>
<li>növelheti a cefre viszkozitását;</li>
<li>nehezítheti a gyümölcslé feltárását;</li>
<li>lassíthatja a gyümölcshús megfelelő feldolgozását.</li>
</ul>
<p>A pektinbontó enzimek segíthetnek a gyümölcslé feltárásában, az egyenletesebb erjedésben és az aromaanyagok kioldódásában. Az Újfehértói meggypálinka hivatalos termékleírása is említi a pektinbontó enzim alkalmazását a magozott meggycefrénél.</p>
<p>A dokumentum 1–3 g/100 kg mennyiséget említ, az adott évjárat és tétel függvényében. Ez nem minden enzimkészítményre és minden meggycefrére érvényes általános adag.</p>`,
    hogyan: s => `<ol>
<li>Vizsgáld meg a cefre állagát.</li>
<li>Ha megfelelően kezelhető, mérlegeld, hogy egyáltalán szükséges-e enzimet alkalmaznod.</li>
<li>Ha indokolt a pektinbontás, válassz megfelelő, gyümölcscefre kezelésére alkalmas készítményt.</li>
<li>A kiválasztott enzim adagolását mindig az aktuális gyártói útmutató szerint határozd meg.</li>
<li>Az enzimet a gyártó előírásai alapján add a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>` +
      (s.followups.cherryPectin ? `<p><b>A saját válaszod:</b> pektinbontó használata — ${s.followups.cherryPectin.toLowerCase()}${s.followups.cherryPectinDetail ? ` (${escapeHtml(s.followups.cherryPectinDetail)})` : ""}.</p>` : ""),
    mire: `<ul>
<li>Ne használj pektinbontót automatikusan minden meggyhez.</li>
<li>Az enzimkészítmények eltérő összetételűek és aktivitásúak lehetnek.</li>
<li>Ne másold át más termék adagolását.</li>
<li>A pektinbontó és a keményítőbontó enzim nem ugyanaz.</li>
<li>A pektinbontó nem csökkenti automatikusan a metanoltartalmat.</li>
<li>A pektinbontó enzim nem oldja meg a magok összezúzásából eredő problémákat.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>javulhat a gyümölcslé feltáródása;</li>
<li>könnyebben keverhetővé válhat a cefre;</li>
<li>egyenletesebben oszolhat el a gyümölcshús;</li>
<li>javulhat a feldolgozhatóság;</li>
<li>könnyebben kezelhetővé válhat a cefre az erjedés során.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése – a savtartalom és a pH szerepe",
    mit: `<p>Az erjesztés megkezdése előtt mérd meg a meggycefre pH-értékét, ellenőrizd a hőmérsékletét és készítsd elő az erjesztőedényt.</p>
<p>A meggy esetében különösen fontos a megfelelő savvédelem és a kontrollált erjesztés.</p>`,
    miert: `<p>A meggy természetes savtartalma általában magasabb, mint sok más cefrézésre használt gyümölcsé. Ezért a meggynél nem szabad automatikusan ugyanazt a savbeállítási logikát követni, mint például az almánál vagy a körténél.</p>
<p>A magas savtartalom és az alacsony pH nem teljesen ugyanazt jelenti. A tényleges pH-értéket mindig mérni kell. A túl magas pH kedvezhet a nem kívánt mikroorganizmusoknak, míg a túlzott savasítás az élesztő működését is kedvezőtlenül befolyásolhatja.</p>
<p>Az Újfehértói meggypálinka termékleírása két külön mérési értéket említ:</p>
<ul>
<li>a beszállított gyümölcs pH-értéke: <b>4–5</b>;</li>
<li>a beállított cefre pH-értéke: <b>3,0</b>.</li>
</ul>
<p>Ez fontos különbség: a nyers gyümölcs pH-ját nem szabad összekeverni a savvédelemmel beállított cefre pH-jával. A dokumentum ellenőrzési pontként 2,8–3,2 közötti cefre-pH-t is megad. Ezek az Újfehértói technológiából származó értékek, nem minden meggyfajtára és minden körülményre kötelező receptértékek.</p>`,
    hogyan: s => `<h4>1. Mérd meg a pH-t</h4>
<p>Használj kalibrált pH-mérőt. A mérést lehetőség szerint közvetlenül a cefréből vett, megfelelően homogenizált mintán végezd.</p>` +
      (s.followups.cherryPh ? `<p><b>A saját válaszod:</b> ${cherryPhText(s)}.</p>` : "") + `
<h4>2. Értékeld az eredményt</h4>
<p>Ha a pH megfelelő, ne adj hozzá automatikusan további savat. Ha a pH magasabb a technológiai célértéknél, mérlegeld a savkorrekciót.</p>
<h4>3. Savbeállítás</h4>
<p>Az Újfehértói meggypálinka technológiája foszforsavat használ a cefre pH-jának 3,0 körüli értékre állításához. Általános felhasználói útmutatóként:</p>
<ul>
<li>kizárólag megfelelő, élelmiszeripari felhasználásra szánt savkészítményt használj;</li>
<li>a savat a gyártói előírás szerint készítsd elő;</li>
<li>kis mennyiségekben, fokozatosan adagolj;</li>
<li>minden adagolás után alaposan keverd el;</li>
<li>ismételd meg a pH-mérést.</li>
</ul>
<p>A sav pontos mennyiségét ne határozd meg kizárólag a gyümölcs kilogrammja alapján. A szükséges mennyiség az alapanyag és a cefre mérési eredményeitől függ.</p>
<h4>4. Hőmérséklet ellenőrzése</h4>
<p>Az Újfehértói meggypálinka dokumentációja <b>18–20 °C</b>-os irányított erjesztést ír le — ez jó technológiai kiindulópont.</p>
<h4>5. Erjesztőedény előkészítése</h4>
<ul>
<li>Az edény legyen tiszta.</li>
<li>Kizárólag élelmiszeripari felhasználásra alkalmas tartályt használj.</li>
<li>Hagyj megfelelő szabad helyet a habzásnak.</li>
<li>Biztosíts megfelelő gázelvezetést.</li>
<li>Használj kotyogót vagy megfelelő vízzáras rendszert.</li>
<li>Gondoskodj a szén-dioxid biztonságos elvezetéséről.</li>
</ul>`,
    mire: `<ul>
<li>A meggy eredeti pH-ja és a cefre beállított pH-ja külön érték.</li>
<li>A magas savtartalom nem jelenti automatikusan, hogy minden esetben megfelelő a pH.</li>
<li>Ne savazz mérés nélkül.</li>
<li>Ne használj háztartási vagy ismeretlen eredetű savakat.</li>
<li>A savat fokozatosan add hozzá.</li>
<li>A túlzott savasítás lassíthatja az erjedést.</li>
<li>A pH-mérőt rendszeresen kalibráld.</li>
<li>A hőmérsékletet a cefre belsejében mérd, ne csak a helyiségben.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cefre pH-értéke mérve és dokumentálva van;</li>
<li>a savkorrekció indokolt, vagy nem szükséges további beavatkozás;</li>
<li>a hőmérséklet megfelelő;</li>
<li>az edény tiszta;</li>
<li>a gázelvezetés biztosított;</li>
<li>a cefre homogén és jól keverhető.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: "<p>A meggycefre erjesztéséhez alkalmazz megfelelő, gyümölcscefréhez alkalmas fajélesztőt, és szükség esetén egészítsd ki az élesztő tápanyagellátását.</p>",
    miert: `<p>A magasabb savtartalmú gyümölcscefréknél különösen fontos, hogy az élesztő megfelelő környezetben és tápanyagellátás mellett dolgozzon. A fajélesztő:</p>
<ul>
<li>segítheti az erjedés gyorsabb megindulását;</li>
<li>kiszámíthatóbbá teheti a folyamatot;</li>
<li>elősegítheti az egyenletes cukorfelhasználást;</li>
<li>segíthet a nem kívánt mikroorganizmusok háttérbe szorításában.</li>
</ul>
<p>Az élesztőtápanyag biztosíthatja az élesztő megfelelő működéséhez szükséges tápanyagokat. Az Újfehértói meggypálinka technológiája megfelelően előkészített, rehidratált fajélesztőt alkalmaz, a tápanyagpótlást pedig a gyümölcs beltartalmi értékei alapján végzik, a főerjedés elején és annak későbbi szakaszában.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a meggycefre erjesztésére. A rehidratálást mindig az aktuális gyártói előírás szerint végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő az előírt mennyiségű vizet.</li>
<li>Ellenőrizd a víz hőmérsékletét.</li>
<li>Add hozzá a száraz élesztőt az útmutató szerint.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget a cefre és az élesztőoldat között.</li>
<li>Add a rehidratált élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>magasabb cukortartalmú cefrénél;</li>
<li>bizonytalan tápanyag-összetételű alapanyagnál;</li>
<li>lassan induló erjedésnél;</li>
<li>korábbi erjedési problémák esetén;</li>
<li>ha a technológiai mérés alapján szükség van tápanyagpótlásra.</li>
</ul>
<p>A tápanyag adagolását és annak időzítését mindig az adott termék előírása szerint végezd. Ne adj automatikusan ugyanolyan mennyiséget minden meggycefréhez.</p>`,
    mire: `<ul>
<li>Ne adagolj túl sok tápanyagot.</li>
<li>Ne használj találomra meghatározott élesztőmennyiséget.</li>
<li>Tartsd be a rehidratálási hőmérsékletet és időt.</li>
<li>Kerüld a hirtelen hőmérséklet-különbséget.</li>
<li>A fajélesztő és a tápanyag eltérő feladatot lát el.</li>
<li>Az élesztő típusa önmagában nem garantál meghatározott alkoholtartalmat.</li>
<li>Ne próbáld a nem megfelelő pH-t kizárólag több élesztő hozzáadásával korrigálni.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a pH megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan megindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a meggycefre hőmérsékletét, pH-értékét, aktivitását, illatát és felszíni állapotát.</p>",
    miert: `<p>A meggycefre erjedése során a cukrok alkohollá és szén-dioxiddá alakulnak. A folyamat során:</p>
<ul>
<li>hő képződik;</li>
<li>a gyümölcshús egy része felúszhat;</li>
<li>a cefre felszínén gyümölcsbunda alakulhat ki;</li>
<li>folyamatosan változik a cukortartalom;</li>
<li>az erjedési aktivitás fokozatosan csökken.</li>
</ul>
<p>A meggynél különösen fontos a bunda ellenőrzése. A felszínen összegyűlő gyümölcshús nem megfelelő kezelése aroma- és kihozatalveszteséget okozhat. Az Újfehértói meggypálinka termékleírása naponta többszöri keverést ír le a bunda lébe merítése és a cefre felszíni részeinek beoldódása érdekében.</p>`,
    hogyan: `<p>Naponta ellenőrizd a következőket:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét. Az Újfehértói technológia 18–20 °C közötti irányított erjesztést alkalmaz.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínét.</li>
<li><b>Bunda kialakulása:</b> a gyümölcshús egy része felúszhat a cefre felszínére. Ha összefüggő bunda keletkezik, ellenőrizd az állapotát, szükség esetén higiénikusan és kíméletesen keverd vissza, törekedj arra, hogy a gyümölcsrészek újra érintkezzenek a cefrelével, és kerüld a felesleges levegőbevitelt. A visszakeverés gyakoriságát az erjedés állapota és az alkalmazott technológia alapján határozd meg.</li>
<li><b>Illat:</b> a cefre illata legyen kellemes, tiszta, meggyre jellemző. Figyelj a szokatlan, ecetes, rothadó, penészes vagy oldószeres szagokra.</li>
<li><b>pH:</b> ellenőrizd a pH-értéket szükség szerint, és dokumentáld az esetleges változásokat.</li>
<li><b>Cukortartalom és alkoholtartalom:</b> az erjedés előrehaladását megfelelő mérésekkel kövesd. Az Újfehértói technológia a refrakciós érték, a cukor, az alkoholtartalom és a pH ellenőrzését említi. Alkoholtartalmú erjedő cefrében a Brix-refraktométer már nem ad közvetlenül megbízható cukorértéket — az adott közegre megfelelő mérési módszert használj.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, cukortartalom vagy maradékcukor, erjedési aktivitás, illat, bunda állapota, esetleges beavatkozások.</li>
</ol>`,
    mire: `<h4>Lassú vagy elmaradó erjedés</h4>
<p>Lehetséges okok: nem megfelelő hőmérséklet; túl alacsony vagy nem megfelelő pH; nem megfelelő élesztő-előkészítés; tápanyaghiány; higiéniai probléma.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd az edény töltöttségét, a gázelvezetést és az erjedési aktivitást. Habzásgátlót csak indokolt esetben, a gyártói előírás alapján használj.</p>
<h4>A bunda kiszárad vagy túl vastaggá válik</h4>
<p>Ellenőrizd a visszakeverést és a cefre állapotát. Ne hagyd, hogy a felszíni gyümölcsréteg tartósan elkülönüljön a folyadéktól.</p>
<h4>Ecetes vagy rothadó illat</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>`,
    honnan: `<p>Az egészségesen erjedő meggycefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>pH-értéke megfelelő;</li>
<li>illata tiszta, gyümölcsös és erjedésre jellemző;</li>
<li>felszíni bundája megfelelően kezelt;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradékcukor-tartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a meggycefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből vagy az erjedés eltelt napjainak számából indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>megváltozott a hőmérséklet;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A kierjedést több jel és lehetőség szerint mérési adatok alapján kell megállapítani.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Vizsgáld meg, hogy érzékelhető-e még édes íz.</li>
<li>Végezz megfelelő maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy stabil értéket mutat-e.</li>
<li>Az eredményt a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>Az Újfehértói meggypálinka termékleírása a kierjedt cefre maximális redukáló cukortartalmát <b>4 g/literben</b> határozza meg. Ez az adott földrajzi árujelző termékdokumentációjában szereplő követelmény — itt technológiai támpontként szerepel, nem általános, minden körülményre kötelező határértékként.</p>
<p><b>Fontos a mérőeszközöknél:</b> a Brix-refraktométer alkoholt tartalmazó erjedő cefrében nem alkalmas a maradékcukor közvetlen, megbízható meghatározására. A Brix-mérés elsősorban az erjedés előtti gyümölcs és cefre cukortartalmának becslésére használható. A kierjedés végén alkalmazz megfelelő maradékcukor-tesztet vagy más alkalmas analitikai módszert.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>A méréseknek reprezentatív mintából kell származniuk.</li>
<li>Ne használj egyetlen mérési adatot a teljes tétel megítélésére.</li>
<li>Ne állíts be minden meggycefrére azonos erjedési időt.</li>
<li>A meggy beltartalmi értékei, az élesztő, a hőmérséklet és a pH mind befolyásolják az erjedést.</li>
</ul>
<p>Az Újfehértói meggypálinka dokumentációjában körülbelül 7–10 napos erjedési idő szerepel. Ez az adott technológiára vonatkozó támpont, nem minden meggycefrére kötelező időtartam.</p>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, erjedésre jellemző illat;</li>
<li>megfelelően ellenőrzött cefreállapot.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt meggycefre — mi történik ezután?",
    mit: "<p>A kierjedt meggycefrét lehetőleg mielőbb dolgozd fel, és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik az aktív erjedés teljes mikrobiológiai védelmével. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhat a gyümölcs aromája;</li>
<li>nem kívánt íz- és illatanyagok jelenhetnek meg.</li>
</ul>
<p>A meggy csonthéjas gyümölcs, ezért a magok állapota ebben a szakaszban is fontos. Az Európai Bizottság ajánlása szerint a magokat tartalmazó erjesztett csonthéjas cefrét a lehető legrövidebb ideig kell tárolni a lepárlás előtt, mivel a hidrogén-cianid ép magokból is felszabadulhat hosszabb tárolás során.</p>
<p>Az Újfehértói termékleírás a kierjedt cefre mielőbbi lepárlását javasolja. Ha a lepárlás késik, a tartály telítését vagy inertgázos védelmét említi.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd, hogy a cefre teljesen kierjedt-e.</li>
<li>Ellenőrizd a maradékcukor-tartalmat.</li>
<li>Ellenőrizd, hogy a magozás megfelelő volt-e.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg minél hamarabb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, gondoskodj megfelelő tárolásról.</li>
<li>Használj megfelelően lezárt, élelmiszeripari célú tartályt.</li>
<li>Korlátozd a levegő bejutását.</li>
<li>Ha az alkalmazott technológia lehetővé teszi, használj megfelelő vízzáras rendszert vagy szakszerű inertgázos védelmet.</li>
<li>Ellenőrizd a tárolt cefre állapotát.</li>
</ol>` + (cherrySeedsInMash(s) ? "<p><b>A te esetedben:</b> a válaszaid szerint magok is lehetnek a cefrédben — fokozottan ügyelj a gyors feldolgozásra.</p>" : ""),
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Ne tárold meleg helyen.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>A tárolási idő legyen a lehető legrövidebb.</li>
<li>Ha magok maradtak a cefrében, fokozottan ügyelj a gyors feldolgozásra.</li>
<li>Ha összezúzott mag került a cefrébe, ne folytasd automatikusan a feldolgozást.</li>
<li>A hidrogén-cianid és az etil-karbamát jelenléte nem ítélhető meg az illatból vagy az ízből.</li>
</ul>
<p>A kész párlat megfelelő élelmiszer-biztonságát szükség esetén laboratóriumi vizsgálattal kell ellenőrizni.</p>`,
    honnan: `<p>A lepárlásra előkészített meggycefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma alacsony;</li>
<li>tiszta, gyümölcsös, meggyre jellemző erjedési illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>a magozás és a magok állapota ellenőrzött.</li>
</ul>`,
    ezutanKey: null
  }
];

const CHERRY_CRUSHED_TEXT = "A meggymagban cianogén glikozidok, köztük amygdalin található. A magok összezúzásakor hidrogén-cianid szabadulhat fel, amely élelmiszer-biztonsági kockázatot jelenthet, és hozzájárulhat az etil-karbamát képződéséhez. Ne próbáld a problémát további adalékanyaggal megoldani. A tétel további feldolgozása előtt kérj szakmai értékelést.";

function escapeHtml(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function cherryProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    savas: "Túl savas a meggycefréd",
    phmagas: "Túl magas a meggycefre pH-ja",
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    bunda: "Vastag bunda alakult ki a cefre tetején",
    habzik: "Túlzottan habzik a meggycefréd",
    suru: "Túl sűrű a meggycefréd",
    szag: "Furcsa szaga van a meggycefrédnek",
    magozas: "Nem megfelelő a magozás",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = cherryPhBand(s);

  if (p === "savas") {
    checks = [
      `pH: <b>${cherryPhText(s)}</b>`,
      `Savkészítmény: <b>${nv(f.acidType)}</b>`,
      `Adtál már savat: <b>${nv(f.acidAdded)}</b>`,
      `Erjesztési hőmérséklet: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Lehetséges okok: a meggy természetesen magas savtartalma, nem megfelelően beállított cefre, túlzott savadagolás vagy helytelen mérés.");
    g.push("Ellenőrizd a pH-mérő kalibrálását, és ismételd meg a mérést megfelelően homogenizált cefremintán.");
    if (band === "ok") g.push("A mért pH a 2,8–3,2-es Újfehértói ellenőrzési tartományon belül van — a savanyú íz önmagában nem jelenti, hogy a pH nem megfelelő.");
    if (band === "low") g.push("A pH 2,8 alatt van: ne adj további savat. A túlzott savasítás lassíthatja az erjedést.");
    if (band === null) g.push("Pontos pH-mérés nélkül nem lehet megítélni, valóban túl savas-e a cefre — az íz csak tájékoztató.");
    if (f.acidAdded === "Igen") g.push("Már adtál savat a cefréhez — ne adagolj többet, amíg a mérés nem igazolja, hogy szükséges.");
    g.push("Ne adj hozzá automatikusan további savat, és ne hígítsd automatikusan vízzel a cefrét.");
    g.push("<b>Fontos:</b> a pH és az összes savtartalom eltérő mérési paraméter — a két érték nem helyettesíti egymást.");
  }

  else if (p === "phmagas") {
    checks = [
      `pH: <b>${cherryPhText(s)}</b>`,
      `Mérés a sav hozzáadása előtt: <b>${nv(f.phBeforeAcid)}</b>`,
      `Savkészítmény: <b>${nv(f.acidType)}</b>`,
      `Adagolt mennyiség: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nem megadott"}</b>`
    ];
    g.push("Lehetséges okok: a gyümölcs sajátosságai, nem megfelelő savvédelem, hibás vagy pontatlan mérés.");
    g.push("Végezz ismételt mérést kalibrált pH-mérővel. Ne feledd: a nyers meggy pH-ja (az Újfehértói leírás szerint 4–5) nem azonos a beállított cefre pH-jával (célérték kb. 3,0; ellenőrzési tartomány 2,8–3,2).");
    if (band === "ok" || band === "low") g.push("A megadott érték nem magasabb a 3,2-es felső határnál — ilyenkor nincs szükség további savkorrekcióra.");
    else g.push("Indokolt esetben mérlegeld a savkorrekciót: élelmiszeripari savkészítménnyel, fokozatosan, a gyártói előírás alapján, minden adagolás után alapos keveréssel és újraméréssel.");
    g.push("A sav mennyiségét ne a cefre tömegéből számold — mindig a mérési eredmény és a termék előírása a mérvadó.");
  }

  else if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${cherryPhText(s)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`,
      `Eredeti cukortartalom: <b>${f.cherryBrix ? fmtNum(f.cherryBrix) + "% Brix" : nv(f.cherrySugarMeasured)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet, túl alacsony vagy túl magas pH, élesztő-előkészítési probléma, tápanyaghiány vagy higiéniai probléma.");
    g.push("Mérési adatok nélkül ne adj automatikusan újabb élesztőt vagy tápanyagot.");
    if (f.diagTemp === "18 °C alatt") g.push("A cefréd 18 °C alatt van — az Újfehértói technológia 18–20 °C-os irányított erjesztést ír le.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túlzott savasítás akadályozhatja az erjedés indulását.");
    if (band === "high") g.push("A pH 3,2 fölött van — a savvédelem nem megfelelő; indokolt esetben fokozatos savkorrekció mérlegelhető.");
    if (band === null) g.push("Mérd meg a cefre pH-ját kalibrált pH-mérővel.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt az aktuális gyártói előírás szerint rehidratálni kell.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kontrolláltabb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt.");
    g.push("A nem megfelelő pH-t ne próbáld kizárólag több élesztő hozzáadásával korrigálni.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${cherryPhText(s)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Ellenőrizd a hőmérsékletet, vizsgáld meg a pH-t és a maradékcukrot, és mérd fel, használtál-e élesztőt és tápanyagot. Ne adj hozzá automatikusan további segédanyagot.");
    if (f.diagTemp === "18 °C alatt") g.push("A 18 °C alatti hőmérséklet lelassíthatja vagy leállíthatja az erjedést.");
    if (f.diagTemp === "20 °C felett") g.push("A 20 °C feletti cefre megterheli az élesztőt, és a meggy aromái is sérülhetnek.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túl savas közeg is lehet az oka.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet). Az Újfehértói támpont: legfeljebb 4 g/l redukáló cukor.");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
  }

  else if (p === "bunda") {
    checks = [
      `A réteg vastagsága: <b>${nv(f.bundaThick)}</b>`,
      `Mióta van a felszínen: <b>${nv(f.bundaSince)}</b>`,
      `Keverés gyakorisága: <b>${nv(f.bundaStir)}</b>`,
      `Erjedési aktivitás: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("A bunda a szén-dioxid képződése miatt felúszó gyümölcshúsból alakul ki — ez a meggynél gyakori jelenség.");
    g.push("Szükség esetén higiénikusan, kíméletesen keverd vissza a gyümölcsrészeket, és kerüld a szükségtelen levegőbevitelt. Az Újfehértói termékleírás naponta többszöri keverést ír le.");
    if (f.bundaStir === "Ritkábban" || f.bundaStir === "Még nem kevertem") g.push("Ritkán vagy egyáltalán nem kevertél — a tartósan elkülönülő felszíni réteg aroma- és kihozatalveszteséget okozhat.");
    if (f.bundaThick === "Kiszáradt, kemény réteg") g.push("A kiszáradt bunda már nem érintkezik a lével — ellenőrizd alaposan a felszín illatát és állapotát, mielőtt visszakevernéd. Ha penészt vagy rothadó szagot észlelsz, ne keverd vissza: a tétel szakmai elbírálást igényel.");
    g.push("Ellenőrizd a cefre illatát és felszíni állapotát.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely a tartályban: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak elegendő hely kell a tartályban.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is (18–20 °C).");
    g.push("Habzásgátlót csak indokolt esetben, a gyártói előírás alapján használj.");
  }

  else if (p === "suru") {
    checks = [
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Állag: <b>${nv(f.cherryConsistency)}</b>`,
      `Pektinbontó: <b>${nv(f.cherryPectin)}</b>`
    ];
    g.push("A nagyon sűrű cefrénél vizsgáld meg a pektintartalommal és az aprítással összefüggő okokat.");
    if (f.cherryPectin === "Igen") g.push("Már használtál pektinbontót — ne adagolj automatikusan többet; a gyártói előírás és a cefre állapota a mérvadó.");
    else g.push("Indokolt esetben mérlegeld a megfelelő pektinbontó enzim használatát, a gyártói előírás alapján (04. fejezet).");
    g.push("Ne hígítsd automatikusan vízzel a cefrét.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást és a bunda állapotát.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet, a pH-t és a tápanyagellátást — mérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérsékletre vagy nem kívánt mikroorganizmusokra utalhat. Ellenőrizd a hőmérsékletet (18–20 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "magozas") {
    checks = [
      `Magozás eszköze: <b>${nv(f.cherryPitting)}</b>`,
      `Magok a cefrében: <b>${nv(f.cherrySeeds)}</b>`,
      `Mióta áll a cefre: <b>${nv(f.seedStanding)}</b>`,
      `Ellenőrizted a magozás után: <b>${nv(f.seedInspected)}</b>`
    ];
    if (cherryCrushed(s)) g.push("<b>Összezúzott mag is kerülhetett a cefrébe.</b> " + CHERRY_CRUSHED_TEXT);
    else if (f.cherrySeeds === "Néhány mag sérült lehet") g.push("Sérült magok is lehetnek a cefrében — a tételt külön szakmai értékelésnek kell alávetni.");
    else if (cherrySeedsInMash(s)) g.push("Ha egész magok maradtak a cefrében, lehetőség szerint távolítsd el őket, és ne tárold a cefrét indokolatlanul hosszú ideig.");
    else g.push("Ha bizonytalan vagy a magozás eredményében, nézd át a cefrét, hogy maradtak-e benne egész vagy sérült magok.");
    if (f.seedInspected === "Nem" || f.seedInspected === "Részben") g.push("Nézd át a gyümölcshúst a magozás után — így derül ki, maradt-e benne mag vagy magdarab.");
    if (f.seedStanding === "1–2 hete" || f.seedStanding === "Több mint 2 hete") g.push("A cefre már hosszabb ideje áll — a magokat tartalmazó cefrét a lehető legrövidebb ideig tárold.");
    g.push("A magokkal kapcsolatos problémát ne próbáld pektinbontóval, savval vagy további élesztővel megoldani.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("A kierjedést megfelelő mérési adatokkal ellenőrizd, ne kizárólag a kotyogás alapján.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet reprezentatív mintából. Az Újfehértói támpont legfeljebb 4 g/l redukáló cukor; a Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.diagTemp === "18 °C alatt") g.push("Hideg cefrénél az aktivitás lelassulhat — ez nem azonos a kierjedéssel.");
    if (f.doneStart === "Kevesebb mint 7 napja") g.push("Az Újfehértói dokumentációban kb. 7–10 napos erjedési idő szerepel — ez támpont, nem kötelező időtartam.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function cherryNotices(s) {
  const f = s.followups, out = [];
  if (cherryCrushed(s)) out.push({ tone: "warn", title: "⚠️ Élelmiszer-biztonsági figyelmeztetés: összezúzott mag", text: CHERRY_CRUSHED_TEXT });
  else if (f.cherrySeeds === "Néhány mag sérült lehet") out.push({ tone: "warn", title: "⚠️ Sérült magok lehetnek a cefrében",
    text: "A sérült magok növelhetik a hidrogén-cianid felszabadulásának kockázatát. Lehetőség szerint távolítsd el a magokat, ne tárold hosszan a cefrét, és a tételt vesd alá szakmai értékelésnek." });
  else if (f.cherrySeeds === "Igen, de a magok épek" || f.cherryPitting === "Nem magoztam ki") out.push({ tone: "info", title: "Magok maradtak a cefrében",
    text: "Lehetőség szerint távolítsd el őket, és ne használj olyan darálót, amely összezúzhatja a magokat. A magokat tartalmazó cefrét ne tárold indokolatlanul hosszú ideig." });
  if (f.cherryTaste) out.push({ tone: "info", title: `A meggy íze: ${f.cherryTaste.toLowerCase()}`,
    text: (f.cherryTaste === "Erősen savanyú" ? "A meggy természetesen savas gyümölcs — az erősen savanyú íz önmagában nem jelenti, hogy a cefre pH-ja nem megfelelő. "
      : f.cherryTaste === "Éretlen, fanyar" ? "Az éretlen meggy alacsonyabb cukortartalmú és kevésbé aromás lehet; ha teheted, várd meg a teljes érettséget. "
      : f.cherryTaste === "Kevésbé aromás" ? "A meggy aromája az érettségtől függ — az ellenőrzött, mérsékelt erjesztési hőmérséklet segít megőrizni a meglévő aromákat. " : "") +
      "Az íz csak tájékoztató: a savasság és a pH meghatározásához mérés szükséges." });
  const band = cherryPhBand(s);
  const phv = numVal(f.cherryPhValue);
  if (band && s.problem !== "savas" && s.problem !== "phmagas" && s.problem !== "nemindul" && s.problem !== "megallt") {
    const head = phv !== null ? `Mért pH: ${fmtNum(phv)}` : "A cefre pH-ja";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Az érték a 2,8–3,2-es tartományban van, amely az Újfehértói meggypálinka technológiai dokumentációjában szereplő cefre-ellenőrzési tartomány (célérték kb. 3,0). Ilyenkor nincs szükség további savra." });
    if (band === "high") out.push({ tone: "info", title: head + " — 3,2 fölött", text: "Ez az Újfehértói ellenőrzési tartomány (2,8–3,2) felett van. Ismételd meg a mérést, és indokolt esetben fokozatos savkorrekciót mérlegelhetsz élelmiszeripari savkészítménnyel, a gyártói előírás szerint, minden lépés után újramérve. Ne feledd: a nyers gyümölcs pH-ja (4–5) nem azonos a cefréével." });
    if (band === "low") out.push({ tone: "info", title: head + " — 2,8 alatt", text: "Ez az Újfehértói ellenőrzési tartomány (2,8–3,2) alatt van. Ne adj további savat, mert a túlzott savasítás lassíthatja az erjedést. Ellenőrizd a pH-mérő kalibrálását." });
  }
  const brix = numVal(f.cherryBrix);
  if (brix !== null) out.push({ tone: "info", title: `Mért cukortartalom: ${fmtNum(brix)}% Brix`,
    text: "Ez az erjedés előtti állapotra vonatkozik. Erjedő, alkoholos cefrében a Brix-mérés már nem ad megbízható cukorértéket." });
  if (f.cherryPectin === "Igen") out.push({ tone: "info", title: "Pektinbontót már használtál",
    text: (f.cherryPectinDetail ? `Megadott adat: ${escapeHtml(f.cherryPectinDetail)}. ` : "") + "Az Újfehértói dokumentáció 1–3 g/100 kg mennyiséget említ, de ez nem általános adag: mindig az adott készítmény aktuális gyártói előírása a mérvadó. Ne adagolj automatikusan többet." });
  if (cherryThick(s) && f.cherryPectin !== "Igen") out.push({ tone: "info", title: "Sűrű, nehezen keverhető cefre",
    text: "Vizsgáld meg a pektintartalommal összefüggő okokat. Indokolt esetben pektinbontó enzim alkalmazása mérlegelhető, a gyártói előírás szerint. Vízzel ne hígítsd automatikusan." });
  if (f.cherryConsistency === "Nagy gyümölcsdarabokat tartalmaz") out.push({ tone: "info", title: "Nagy gyümölcsdarabok a cefrében",
    text: "A nem megfelelően feltárt gyümölcs egyenetlen erjedést eredményezhet. A kimagozott meggyet kíméletesen tárd fel." });
  if (f.cherryConsistency === "Túl híg") out.push({ tone: "info", title: "Túl híg a cefre",
    text: "Ellenőrizd, nem történt-e szükségtelen hígítás. A cefrét ne hígítsd vízzel." });
  if (s.stage === "ferjed" && s.problem !== "bunda") out.push({ tone: "info", title: "Figyelj a bundára",
    text: "Erjedés közben a felúszó gyümölcshús bundát képezhet. Rendszeresen ellenőrizd, és szükség esetén higiénikusan, kíméletesen keverd vissza (07. fejezet)." });
  return out;
}

function cherryFocusExtra(s, focus) {
  if (s.problem === "savas" || s.problem === "phmagas") { focus.add(4); focus.add(5); }
  if (s.problem === "bunda") { focus.add(6); }
  if (s.problem === "suru" || cherryThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || cherrySeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (cherryPhBand(s) === "high" || cherryPhBand(s) === "low") focus.add(4);
}

const CHERRY_SOURCES = [
  { t: "Újfehértói meggypálinka – hivatalos termékleírás (az Újfehértói fürtös fajta bemutatásával)", u: "https://elelmiszerlanc.kormany.hu/download/1/3e/40000/15_ujfehertoi_meggypalinka.pdf" },
  { t: "Európai Bizottság – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj" },
  { t: "Magyar Élelmiszerkönyv – Meggybor, 2-703/5 irányelv (meggyborra vonatkozik, csak kiegészítő háttér)", u: "https://elelmiszerlanc.kormany.hu/download/3/5b/a2000/2-703-5_2016-12-15.pdf" }
];

/* =========================================================
   =================  CSERESZNYE MODUL  ====================
   ========================================================= */
const SWEET_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Érett, de keményebb húsú", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "érett, de keményebb húsú"; } },
  { label: "Hullott, de egészséges", apply: s => { s.condition = "hullott"; s.conditionLabel = "hullott, de egészséges"; } },
  { label: "Vegyes érettségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes érettségű"; } },
  { label: "Sérült vagy repedt", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy repedt"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } }
];

const SWEET_TEMP_OPTS = ["16 °C alatt", "16–23 °C között", "23 °C felett", "Nem mértem"];
const SWEET_ACID_OPTS = ["Foszforsav", "Citromsav", "Tejsav", "Egyéb élelmiszeripari sav", "Nem használtam savat", "Nem tudom"];

const SWEET_FU = {
  variety: { text: "Milyen cseresznyefajtával dolgozol?", opts: ["Germersdorfi óriás", "Bigarreau Burlat", "Badacsonyi óriás", "Petrovay ropogós", "Carmen", "Jaboulay", "Hedelfingeni óriás", "Van", "Katalin", "Linda", "Regina", "Vegyes cseresznye", "Egyéb", "Nem tudom"], key: "sweetVariety" },
  taste: { text: "Milyen ízű a cseresznye?", help: "Ez csak tájékoztató kérdés — a savasság és a pH meghatározásához mérés szükséges.", opts: ["Kifejezetten édes", "Édes-savanykás", "Enyhén savas", "Erősen savanykás", "Kevésbé aromás", "Fanyar, éretlen ízű", "Nem tudom"], key: "sweetTaste" },
  brixBand: { text: "Mekkora a cseresznye cukortartalma?", help: "Erjedés előtti, refraktométeres mérés alapján.", opts: ["14 °Brix alatt", "14–16 °Brix", "16–18 °Brix", "18–20 °Brix", "20 °Brix fölött", "Nem mértem"], key: "sweetBrixBand" },
  brixValue: { type: "number", text: "Mennyi lett a pontos mért érték?", help: "Add meg °Brix (refrakciós %) értékben. Kihagyható.", unit: "°Brix", min: 0, max: 40, step: 0.1, placeholder: "pl. 16,5", key: "sweetBrix",
    showIf: s => s.followups.sweetBrixBand && s.followups.sweetBrixBand !== "Nem mértem" },
  pitting: { text: "Hogyan végezted a kocsányeltávolítást és magozást?", opts: ["Gépi kocsányozással és magozással", "Kézi magozással", "Csak magoztam, a kocsányt külön távolítottam el", "Nem magoztam ki", "Egyéb módszerrel"], key: "sweetPitting" },
  seeds: { text: "Maradtak magok a cefrében?", opts: ["Nem, teljesen magozott", "Igen, de a magok épek", "Néhány mag sérült lehet", "Igen, összezúzott mag is kerülhetett bele", "Nem tudom"], key: "sweetSeeds" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Lédús, homogén, könnyen keverhető", "Sűrű, pépes", "Ragacsos, nehezen keverhető", "Nagy gyümölcsdarabokat tartalmaz", "Túl híg", "Nem tudom"], key: "sweetConsistency" },
  ph: { text: "Mértél pH-t?", opts: ["Igen, 2,8–3,2 között van", "Igen, 3,2 fölött van", "Igen, 2,8 alatt van", "Nem végeztem mérést", "Nem tudom"], key: "sweetPh" },
  phValue: { type: "number", text: "Mi a pontos mért pH-érték?", help: "A cefréből vett, homogenizált mintán mért értéket add meg. Kihagyható.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "pl. 3,1", key: "sweetPhValue",
    showIf: s => (s.followups.sweetPh || "").indexOf("Igen") === 0 },
  pectin: { text: "Használtál pektinbontó enzimet?", opts: ["Igen", "Nem", "Nem tudom"], key: "sweetPectin" },
  pectinDetail: { type: "text", text: "Melyik terméket és mennyit használtál?", help: "Termék neve és mennyisége. Kihagyható.", placeholder: "pl. pektinbontó enzim, 2 g / 100 kg", key: "sweetPectinDetail",
    showIf: s => s.followups.sweetPectin === "Igen" }
};

const SWEET_ACID_FU = [
  { text: "Mértél a sav hozzáadása előtt?", opts: ["Igen", "Nem", "Nem adtam hozzá savat"], key: "phBeforeAcid" },
  { text: "Milyen savkészítményt használtál?", opts: SWEET_ACID_OPTS, key: "acidType" },
  { type: "text", text: "Mennyi savat adagoltál?", help: "Mennyiség és a cefre mennyisége. Kihagyható.", placeholder: "pl. 120 ml / 100 kg", key: "acidAmount",
    showIf: s => s.followups.acidType && s.followups.acidType !== "Nem használtam savat" && s.followups.acidType !== "Nem tudom" }
];

const SWEET_PROBLEM_FOLLOWUPS = {
  cukoralacsony: [
    SWEET_FU.brixBand, SWEET_FU.brixValue,
    { text: "Mennyi ideig állt a gyümölcs feldolgozás előtt?", opts: ["Néhány óráig", "Kb. egy napig", "2 napig vagy tovább"], key: "preStanding" }
  ],
  phmagas: [SWEET_FU.ph, SWEET_FU.phValue].concat(SWEET_ACID_FU),
  savas: [SWEET_FU.ph, SWEET_FU.phValue].concat(SWEET_ACID_FU, [
    { text: "Milyen az erjedés aktivitása?", opts: ["Erős", "Mérsékelt", "Gyenge, alig érzékelhető", "Még nem indult el"], key: "ferActivity" }
  ]),
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: SWEET_TEMP_OPTS, key: "diagTemp" },
    SWEET_FU.ph, SWEET_FU.phValue,
    SWEET_FU.brixBand, SWEET_FU.brixValue,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: SWEET_TEMP_OPTS, key: "diagTemp" },
    SWEET_FU.ph, SWEET_FU.phValue,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" }
  ],
  bunda: [
    { text: "Mennyire vastag a felszíni gyümölcsréteg?", opts: ["Vékony, néhány cm", "Vastag, összefüggő réteg", "Kiszáradt, kemény réteg"], key: "bundaThick" },
    { text: "Mióta van a felszínen?", opts: ["Ma alakult ki", "1–2 napja", "Több napja"], key: "bundaSince" },
    { text: "Milyen gyakran keverted át?", opts: ["Naponta többször", "Naponta egyszer", "Ritkábban", "Még nem kevertem"], key: "bundaStir" },
    { text: "Milyen az erjedés aktivitása?", opts: ["Erős", "Mérsékelt", "Gyenge, alig érzékelhető"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál a tartályban?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Milyen intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  magozas: [
    { text: "Mennyi ideje áll a cefre?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "seedStanding" },
    { text: "Ellenőrizted a cefrét a magozás után?", opts: ["Igen", "Részben", "Nem"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 10 napja", "10–14 napja", "Több mint 14 napja"], key: "doneStart" },
    { text: "Mennyi a cefre hőmérséklete?", opts: SWEET_TEMP_OPTS, key: "diagTemp" }
  ]
};

function sweetBuildFollowups(s, pid) {
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [SWEET_FU.variety];
  if (["starting", "prep", "nemtudom", "cefrekesz"].indexOf(s.stage) > -1) list.push(SWEET_FU.taste);
  if (s.stage !== "kierjedt") { list.push(SWEET_FU.brixBand); list.push(SWEET_FU.brixValue); }
  if (processed || s.stage === "prep" || pid === "magozas") { list.push(SWEET_FU.pitting); list.push(SWEET_FU.seeds); }
  if (active || pid === "suru") list.push(SWEET_FU.consistency);
  if (active) { list.push(SWEET_FU.ph); list.push(SWEET_FU.phValue); }
  if (active || pid === "suru") { list.push(SWEET_FU.pectin); list.push(SWEET_FU.pectinDetail); }
  list = list.concat(SWEET_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function sweetCrushed(s) { return s.followups.sweetSeeds === "Igen, összezúzott mag is kerülhetett bele"; }
function sweetSeedsInMash(s) {
  const f = s.followups;
  return f.sweetSeeds === "Igen, de a magok épek" || f.sweetSeeds === "Néhány mag sérült lehet" || sweetCrushed(s) || f.sweetPitting === "Nem magoztam ki";
}
function sweetThick(s) {
  const c = s.followups.sweetConsistency;
  return c === "Sűrű, pépes" || c === "Ragacsos, nehezen keverhető";
}
function sweetPhBand(s) {
  const v = numVal(s.followups.sweetPhValue);
  if (v !== null) return v > 3.2 ? "high" : (v < 2.8 ? "low" : "ok");
  const p = s.followups.sweetPh;
  if (p === "Igen, 3,2 fölött van") return "high";
  if (p === "Igen, 2,8 alatt van") return "low";
  if (p === "Igen, 2,8–3,2 között van") return "ok";
  return null;
}
function sweetPhText(s) {
  const v = numVal(s.followups.sweetPhValue);
  return v !== null ? `${fmtNum(v)} (mért érték)` : nv(s.followups.sweetPh);
}
/* Brix: a pontos érték felülírja a sávot; null = nincs adat */
function sweetBrixLow(s) {
  const v = numVal(s.followups.sweetBrix);
  if (v !== null) return v < 14;
  const b = s.followups.sweetBrixBand;
  if (!b || b === "Nem mértem") return null;
  return b === "14 °Brix alatt";
}
function sweetBrixText(s) {
  const v = numVal(s.followups.sweetBrix);
  return v !== null ? `${fmtNum(v)} °Brix (mért érték)` : nv(s.followups.sweetBrixBand);
}

const SWEET_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A cseresznye kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett, egészséges, tiszta és jó aromájú cseresznyét.</p>
<p>A megfelelő minőségű cseresznye természetes cukortartalma és kialakult aromája jó alapot biztosít a gyümölcspárlat készítéséhez.</p>`,
    miert: `<p>A cseresznye érettségi állapota jelentősen befolyásolja:</p>
<ul>
<li>a cukortartalmat;</li>
<li>az aromaintenzitást;</li>
<li>a gyümölcshús állagát;</li>
<li>a lé mennyiségét;</li>
<li>a sav-cukor arányt;</li>
<li>a későbbi erjedés eredményét.</li>
</ul>
<p>A túl korán szedett cseresznye keményebb, kevésbé aromás és alacsonyabb cukortartalmú lehet. A megfelelően érett gyümölcs könnyebben feltárható, és a benne lévő természetes cukrok jobban hozzáférhetővé válnak az élesztő számára.</p>
<p>A rothadt, penészes vagy erősen sérült gyümölcs nem megfelelő alapanyag. A mechanikailag sérült csonthéjas gyümölcsök esetében a magok állapotára is figyelni kell.</p>
<p>A Nagykörűi Cseresznyepálinka hivatalos műszaki dokumentációja legalább 14 refrakciós százalékos cukortartalmú, teljesen érett, egészséges gyümölcsöt határoz meg. Ez egy meghatározott földrajzi árujelző termékleírásának követelménye, nem minden cseresznyefajtára kötelező általános minimum.</p>`,
    hogyan: `<ol>
<li>Válogasd át a cseresznyét.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült szemeket.</li>
<li>Távolítsd el a leveleket, ágakat, kocsányokat és egyéb szennyeződéseket.</li>
<li>A gyümölcsöt mosd meg.</li>
<li>Mosás után hagyd megfelelően lecsepegni.</li>
<li>Ellenőrizd az érettséget és a gyümölcs illatát.</li>
<li>Lehetőség szerint mérd meg a cukortartalmat refraktométerrel.</li>
<li>A válogatás után mielőbb kezdd meg a kocsány eltávolítását, a magozást és a feldolgozást.</li>
</ol>
<p><b>Ismert cseresznyefajták:</b> Germersdorfi óriás, Bigarreau Burlat, Badacsonyi óriás, Carmen, Jaboulay, Hedelfingeni óriás, Petrovay ropogós, Van, Katalin, Linda, Regina, vegyes cseresznye és egyéb fajták.</p>
<p>A Nagykörűi Cseresznyepálinka hivatalos dokumentációja a Petrovay ropogós tájfajtát, a Badacsonyi óriást, a Bigarreau Burlat-t, a Carmen, Jaboulay, Hedelfingeni óriás és Germersdorfi fajtákat nevezi meg. A különböző fajták érettsége, cukortartalma, savassága és hússzerkezete eltérő lehet.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy repedt cseresznyét jelöltél — a sérült szemeket különösen alaposan ellenőrizd, és figyelj a magok állapotára is.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett cseresznyével dolgozol — ne hagyd hosszú ideig feldolgozatlanul.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>A te esetedben:</b> keményebb húsú cseresznyét jelöltél — ez kevésbé aromás és alacsonyabb cukortartalmú lehet; érdemes mérni a cukortartalmat.</p>";
      else if (s.condition === "hullott") extra = "<p><b>A te esetedben:</b> hullott cseresznyével dolgozol — alaposan válogasd és mosd meg.</p>";
      return extra + `<ul>
<li>A penészes gyümölcsöt ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt cseresznye nem megfelelő alapanyag.</li>
<li>A sérült vagy repedt szemeket különösen alaposan ellenőrizd.</li>
<li>A túlérett, de egészséges gyümölcsöt ne hagyd hosszú ideig feldolgozatlanul.</li>
<li>A kocsányokat és egyéb növényi részeket távolítsd el.</li>
<li>Ne tárold a gyümölcsöt hosszú ideig meleg helyen.</li>
<li>A cukortartalmat lehetőleg méréssel ellenőrizd.</li>
<li>Ne feltételezd, hogy minden cseresznyefajta azonos cukortartalmú.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő cseresznye:</p>
<ul>
<li>teljesen érett;</li>
<li>egészséges és tiszta;</li>
<li>kellemes, jellegzetes cseresznyeillatú;</li>
<li>nem penészes;</li>
<li>nem rothadt;</li>
<li>idegen szennyeződésektől mentes;</li>
<li>megfelelően lédús;</li>
<li>feldolgozásra alkalmas állapotú.</li>
</ul>
<p>A cukortartalom és a pH értékeléséhez lehetőség szerint végezz mérést.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Kocsányeltávolítás, magozás és a cseresznye feltárása",
    mit: s => `<p>A cseresznyét a feldolgozás előtt kocsányozd le, majd lehetőleg teljesen magozd ki${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél a kocsányozást és a magozást érdemes gépesíteni` : ""}.</p>
<p>A kimagozott gyümölcshúst megfelelően tárd fel, hogy a cukrok és az aromaanyagok hozzáférhetővé váljanak az erjesztés során.</p>`,
    miert: `<p>A cseresznye csonthéjas gyümölcs. A magjában található magbél természetes módon cianogén glikozidokat, köztük amygdalint tartalmazhat. A magok összezúzásakor ezekből a vegyületekből hidrogén-cianid szabadulhat fel.</p>
<p>A hidrogén-cianid az etil-karbamát képződésének egyik előanyaga lehet. Ezért a magozás nem kizárólag íztechnológiai kérdés, hanem élelmiszer-biztonsági szempontból is fontos.</p>
<p>Az Európai Bizottság 2016/22/EU ajánlása a csonthéjas gyümölcsök magozását részesíti előnyben. Ha a gyümölcs magozása nem megoldható, kíméletes aprítást ír elő a magok összezúzásának elkerülésére.</p>`,
    hogyan: s => `<h4>Elsődleges módszer: gépi kocsányozás és magozás</h4>
<ol>
<li>A megtisztított cseresznyét adagold a megfelelő kocsányeltávolító és magozó berendezésbe.</li>
<li>Ellenőrizd, hogy a gép megfelelően választja-e el a gyümölcsöt a kocsánytól és a magtól.</li>
<li>Vizsgáld meg, hogy a gyümölcshús nem sérült-e túlzottan.</li>
<li>Ellenőrizd, hogy nem maradt-e jelentős mennyiségű egész mag a cefrében.</li>
<li>Győződj meg arról, hogy a gép nem zúzta össze a magokat.</li>
<li>A kimagozott gyümölcshúst helyezd az előkészített erjesztőedénybe vagy további feldolgozóberendezésbe.</li>
</ol>
<h4>Kisebb mennyiségnél: kézi magozás</h4>
<ol>
<li>A megtisztított cseresznyét kocsányozd le.</li>
<li>Megfelelő magozóeszközzel távolítsd el a magot.</li>
<li>Ellenőrizd, hogy a gyümölcshúsban nem maradt-e magdarab.</li>
<li>A kimagozott gyümölcsöt megfelelő módon tárd fel.</li>
</ol>
<h4>Ha a magozás nem volt teljes</h4>
<ul>
<li>Ha egész magok maradtak a cefrében, lehetőség szerint távolítsd el őket.</li>
<li>Ha sérült vagy összezúzott magok kerültek a cefrébe, a tételt külön szakmai értékelésnek kell alávetni.</li>
<li>Ne próbáld a problémát további enzimekkel, savval vagy élesztővel megoldani.</li>
<li>A magokat tartalmazó cefrét ne tárold indokolatlanul hosszú ideig.</li>
</ul>` + (s.followups.sweetPitting ? `<p><b>A saját válaszod szerint:</b> ${s.followups.sweetPitting.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A magozógép megfelelő beállítása kiemelten fontos.</li>
<li>A sérült vagy összezúzott magok növelhetik a hidrogén-cianid felszabadulásának kockázatát.</li>
<li>Ne használj olyan darálót, amely a gyümölcsöt a magokkal együtt erőteljesen összezúzza.</li>
<li>A magozás után ellenőrizd a gyümölcshúst.</li>
<li>Ne alkalmazz mag-visszaadást.</li>
<li>A kocsányok eltávolításáról se feledkezz meg.</li>
</ul>`,
    extra: {
      label: "Különleges hagyományos technológia – Nagykörű",
      text: `<p>A Nagykörűi Cseresznyepálinka hivatalos termékleírása különleges technológiai gyakorlatot is ismertet: a magok körülbelül 80%-át eltávolítják, az eltávolított magok 1–2 napos szárítás után visszakerülhetnek a cefrébe, a cél a kellemes magzamat kialakítása.</p>
<p>Ez egy konkrét földrajzi árujelzőhöz tartozó szabályozott technológiai gyakorlat. A Cefremester nem ajánlja a magok szándékos visszaadását vagy összezúzását: az általános, biztonságos feldolgozás a magozásra és a magok elkülönítésére épül.</p>`
    },
    honnan: `<p>A megfelelően előkészített cseresznye:</p>
<ul>
<li>kocsányoktól megtisztított;</li>
<li>teljesen vagy nagyrészt magozott;</li>
<li>nem tartalmaz szándékosan összetört magokat;</li>
<li>gyümölcshúsa megfelelően feltáródott;</li>
<li>jól továbbítható és feldolgozható.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A cseresznyecefre megfelelő állaga",
    mit: "<p>A magozás után tárd fel a cseresznye húsát, és ellenőrizd, hogy megfelelően homogén, jól keverhető cefrét kaptál-e.</p>",
    miert: `<p>A cseresznye húsa fajtától függően lehet puhább, lédúsabb vagy keményebb, ropogósabb. Ezért a feldolgozás módját a gyümölcs állapotához kell igazítani. A megfelelő feltárás:</p>
<ul>
<li>hozzáférhetővé teszi a természetes cukrokat;</li>
<li>elősegíti az egyenletes erjedést;</li>
<li>javíthatja az aromaanyagok kioldódását;</li>
<li>megkönnyíti a cefre kezelését.</li>
</ul>
<p>A túl durva feldolgozás során nagy gyümölcsdarabok maradhatnak a cefrében. A túl intenzív aprítás viszont ronthatja a kezelhetőséget, és növelheti annak kockázatát, hogy a még jelen lévő magok megsérüljenek.</p>`,
    hogyan: s => `<ol>
<li>A kimagozott cseresznyét adagold megfelelő gyümölcsdarálóba vagy zúzóberendezésbe.</li>
<li>A gyümölcshúst kíméletesen tárd fel.</li>
<li>Keverd át a feldolgozott gyümölcsöt.</li>
<li>Ellenőrizd, hogy nem maradtak-e nagy, egész gyümölcsdarabok.</li>
<li>Vizsgáld meg, mennyire homogén a cefre.</li>
<li>Ha szükséges, alkalmazz megfelelő pektinbontó enzimet a következő fejezet szerint.</li>
<li>A cefrét mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<p>A cél nem egy teljesen folyékony, szűrt lé előállítása, hanem a megfelelően feltárt, jól kezelhető cefre.</p>` +
      (s.followups.sweetConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.sweetConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A gyümölcsöt lehetőleg magozás után dolgozd fel.</li>
<li>A magok összezúzását kerüld.</li>
<li>Ne maradjanak nagy, feldolgozatlan gyümölcsdarabok.</li>
<li>A keményebb húsú fajtáknál ügyelj a megfelelő feltárásra.</li>
<li>Ne hígítsd automatikusan vízzel a cefrét.</li>
<li>Kerüld a szükségtelen levegőbevitelt.</li>
<li>A nagyon sűrű cefrénél vizsgáld meg a pektintartalommal összefüggő okokat.</li>
</ul>`,
    honnan: `<p>A megfelelő cseresznyecefre:</p>
<ul>
<li>homogén;</li>
<li>lédús;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz nagy, feldolgozatlan gyümölcsdarabokat;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>megfelelően továbbítható az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a cseresznyénél?",
    mit: "<p>Ellenőrizd a cseresznyecefre állagát, és mérlegeld, szükség van-e pektinbontó enzim alkalmazására.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalában található természetes összetett szénhidrát. A cseresznyében található pektin:</p>
<ul>
<li>hozzájárul a gyümölcshús szerkezetéhez;</li>
<li>növelheti a cefre viszkozitását;</li>
<li>befolyásolja a gyümölcslé feltárhatóságát;</li>
<li>nehezítheti a gyümölcshús egyenletes feldolgozását.</li>
</ul>
<p>A pektinbontó enzimek segíthetnek a gyümölcslé feltárásában, a gyümölcshús feldolgozásában, az aromaanyagok és cukrok hozzáférhetővé tételében, valamint a cefre kezelhetőségének javításában.</p>
<p>A Nagykörűi Cseresznyepálinka hivatalos technológiai dokumentációja a pektin bontására és a cukrok, aromaanyagok feltárására alkalmas enzimek használatát is megemlíti.</p>`,
    hogyan: s => `<ol>
<li>Vizsgáld meg a cefre állagát.</li>
<li>Ha a gyümölcshús megfelelően feltáródott és a cefre jól kezelhető, nem feltétlenül szükséges enzimet alkalmaznod.</li>
<li>Ha indokolt a pektinbontás, válassz megfelelő, gyümölcscefre kezelésére alkalmas enzimkészítményt.</li>
<li>Az adagolást az aktuális gyártói termékismertető alapján határozd meg.</li>
<li>Az enzimet a gyártó által előírt módon add a cefréhez.</li>
<li>Gondoskodj az egyenletes elkeverésről.</li>
</ol>` +
      (s.followups.sweetPectin ? `<p><b>A saját válaszod:</b> pektinbontó használata — ${s.followups.sweetPectin.toLowerCase()}${s.followups.sweetPectinDetail ? ` (${escapeHtml(s.followups.sweetPectinDetail)})` : ""}.</p>` : ""),
    mire: `<ul>
<li>Ne használj pektinbontót automatikusan minden cseresznyéhez.</li>
<li>Az egyes enzimek összetétele és aktivitása eltérhet.</li>
<li>Ne másold át más termék adagolását.</li>
<li>A pektinbontó és a keményítőbontó enzim nem ugyanaz.</li>
<li>A pektinbontó nem csökkenti automatikusan a metanoltartalmat.</li>
<li>A pektinbontó nem helyettesíti a magozást.</li>
<li>A pektinbontó nem oldja meg a magok összezúzásából eredő problémát.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>javulhat a gyümölcslé feltáródása;</li>
<li>könnyebben keverhetővé válhat a cefre;</li>
<li>egyenletesebben oszolhat el a gyümölcshús;</li>
<li>javulhat a cefre kezelhetősége;</li>
<li>könnyebben elvégezhető az erjesztés előkészítése.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése – cukortartalom és pH",
    mit: `<p>Az erjesztés előtt mérd meg a cseresznyecefre cukortartalmát és pH-értékét, ellenőrizd a hőmérsékletét, és készítsd elő az erjesztőedényt.</p>
<p>A cseresznye esetében különösen fontos, hogy ne alkalmazd automatikusan a meggy savbeállítási logikáját.</p>`,
    miert: `<p>A cseresznye általában édesebb és kevésbé savas, mint a meggy. A cukor- és savtartalom azonban fajtánként és évjáratonként jelentősen eltérhet. A magasabb természetes cukortartalom kedvező lehet az alkoholos erjedés szempontjából, de önmagában nem garantálja a megfelelő cefreállapotot.</p>
<p>A cseresznye természetes pH-ja jellemzően magasabb lehet a meggyénél, ezért a pH ellenőrzése és az indokolt savvédelem fontos.</p>
<p>A pH és az összes savtartalom két különböző mérési paraméter: a <b>pH</b> a közeg kémhatását mutatja, az <b>összes savtartalom</b> a titrálható savak mennyiségéről ad információt. A kettőt ne kezeld egymás helyettesítőjeként.</p>
<p>A Nagykörűi Cseresznyepálinka hivatalos dokumentációja az irányított erjesztéshez <b>2,8–3,2</b> közötti cefre-pH-tartományt és <b>16–23 °C</b> közötti hőmérsékletet ír le. Ezek az adott termékleírásból származó technológiai támpontok.</p>`,
    hogyan: s => `<h4>1. Cukortartalom mérése</h4>
<p>A cseresznye cukortartalmát az erjedés előtt Brix-refraktométerrel becsülheted meg. A Nagykörűi Cseresznyepálinka dokumentációja legalább 14 Brix-fokos gyümölcsöt határoz meg — ez a konkrét földrajzi árujelző követelménye, nem minden cseresznyefajtára kötelező minimum. A mérés során:</p>
<ul>
<li>vegyél reprezentatív mintát;</li>
<li>mérd meg a gyümölcslé cukortartalmát;</li>
<li>jegyezd fel az értéket;</li>
<li>vedd figyelembe a fajta és az érettség eltéréseit.</li>
</ul>` + (s.followups.sweetBrixBand ? `<p><b>A saját válaszod:</b> ${sweetBrixText(s)}.</p>` : "") + `
<h4>2. pH-mérés</h4>
<p>Mérd meg a cefre pH-értékét kalibrált pH-mérővel. Az adott magyar technológiai dokumentáció 2,8–3,2 közötti céltartományt ad meg. Ha a pH megfelelő, ne adj hozzá automatikusan további savat.</p>` +
      (s.followups.sweetPh ? `<p><b>A saját válaszod:</b> ${sweetPhText(s)}.</p>` : "") + `
<h4>3. Savbeállítás</h4>
<p>Ha a pH a választott technológiai cél fölött van, mérlegeld az indokolt savkorrekciót.</p>
<ul>
<li>Kizárólag élelmiszeripari felhasználásra alkalmas savat használj.</li>
<li>A savat a gyártó útmutatója alapján készítsd elő.</li>
<li>Kis mennyiségekben, fokozatosan adagolj.</li>
<li>Minden adagolás után keverd el a cefrét.</li>
<li>Ismételd meg a pH-mérést.</li>
</ul>
<p>Ne határozd meg a savmennyiséget kizárólag a gyümölcs kilogrammja alapján.</p>
<h4>4. Hőmérséklet ellenőrzése</h4>
<p>A Nagykörűi Cseresznyepálinka dokumentációja 16–23 °C közötti irányított erjesztést ír le. Törekedj a stabil hőmérsékletre, és kerüld a nagy ingadozásokat.</p>
<h4>5. Erjesztőedény előkészítése</h4>
<ul>
<li>Az edény legyen tiszta és élelmiszeripari célra alkalmas.</li>
<li>Ne töltsd teljesen tele.</li>
<li>Hagyj megfelelő szabad helyet a habzásnak.</li>
<li>Biztosíts megfelelő gázelvezetést.</li>
<li>Használj kotyogót vagy más megfelelő vízzáras rendszert.</li>
<li>Gondoskodj a szén-dioxid biztonságos elvezetéséről.</li>
</ul>`,
    mire: `<ul>
<li>A pH-t mérd, ne az íz alapján becsüld meg.</li>
<li>Ne vedd át automatikusan a meggy savbeállítását.</li>
<li>A cseresznye cukortartalmát se becsüld kizárólag íz alapján.</li>
<li>Az eredeti gyümölcs pH-ja és a beállított cefre pH-ja különböző érték.</li>
<li>A pH-mérőt rendszeresen kalibráld.</li>
<li>Ne savazz mérés nélkül.</li>
<li>Ne használj háztartási vagy ismeretlen eredetű savat.</li>
<li>A cefre hőmérsékletét a belsejében is mérd.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cukortartalom dokumentált;</li>
<li>a cefre pH-értéke mérve van;</li>
<li>a savkorrekció indokolt, vagy nem szükséges további beavatkozás;</li>
<li>a hőmérséklet megfelelő;</li>
<li>az edény tiszta;</li>
<li>a gázelvezetés biztosított;</li>
<li>a cefre homogén és jól kezelhető.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: "<p>A cseresznyecefre erjesztéséhez alkalmazz megfelelő, gyümölcscefrékhez alkalmas fajélesztőt, és szükség esetén egészítsd ki az élesztő tápanyagellátását.</p>",
    miert: `<p>A fajélesztő használata kiszámíthatóbbá teheti az erjedést, és segíthet abban, hogy a gyümölcs természetes cukortartalma megfelelően kierjedjen. A fajélesztő:</p>
<ul>
<li>elősegítheti az erjedés gyorsabb indulását;</li>
<li>segíthet az egyenletes erjedési folyamatban;</li>
<li>csökkentheti a spontán erjedésből származó bizonytalanságot;</li>
<li>elősegítheti a gyümölcsaromák megfelelő kialakulását.</li>
</ul>
<p>A cseresznye magasabb cukortartalma miatt is fontos lehet a megfelelő élesztő- és tápanyagellátás. A tápanyagigény azonban az adott gyümölcs beltartalmától és az erjedési körülményektől függ. A Nagykörűi Cseresznyepálinka dokumentációja a fajélesztős beoltást, valamint az élesztőtápanyag alkalmazását is megemlíti.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a cseresznyecefre erjesztésére. A rehidratálást mindig az aktuális gyártói előírás alapján végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő az előírt mennyiségű vizet.</li>
<li>Ellenőrizd a hőmérsékletét.</li>
<li>Add hozzá az élesztőt a gyártói útmutató szerint.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget a cefre és az élesztőoldat között.</li>
<li>Add az élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>magasabb cukortartalmú cefrénél;</li>
<li>bizonytalan tápanyag-összetételű alapanyagnál;</li>
<li>lassan induló erjedésnél;</li>
<li>korábbi erjedési problémák esetén;</li>
<li>ha a technológiai mérés alapján szükséges a tápanyagpótlás.</li>
</ul>
<p>Az adagolást és az időzítést mindig az adott termék aktuális gyártói dokumentációja alapján határozd meg.</p>`,
    mire: `<ul>
<li>Ne használj automatikusan nagy mennyiségű tápanyagot.</li>
<li>Ne adagolj élesztőt találomra.</li>
<li>Tartsd be a rehidratálási előírást.</li>
<li>Kerüld a hirtelen hőmérséklet-különbséget.</li>
<li>A fajélesztő és a tápanyag eltérő feladatot lát el.</li>
<li>Az élesztő típusa önmagában nem garantál meghatározott alkoholtartalmat.</li>
<li>Ne próbáld a nem megfelelő pH-t több élesztő hozzáadásával korrigálni.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a pH megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan megindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a cseresznyecefre hőmérsékletét, aktivitását, illatát, pH-értékét és felszíni állapotát.</p>",
    miert: `<p>A cseresznyecefre erjedése során a gyümölcscukrok alkohollá és szén-dioxiddá alakulnak. A folyamat során:</p>
<ul>
<li>hő képződik;</li>
<li>a gyümölcshús egy része felúszhat;</li>
<li>a felszínen bunda alakulhat ki;</li>
<li>a cukortartalom folyamatosan csökken;</li>
<li>az erjedési aktivitás változik.</li>
</ul>
<p>A megfelelő erjedéshez fontos: a stabil hőmérséklet, a megfelelő pH, a higiénia, a megfelelő élesztőműködés, a bunda ellenőrzése és a megfelelő gázelvezetés.</p>`,
    hogyan: `<p>Naponta ellenőrizd a következőket:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét. A Nagykörűi technológia 16–23 °C közötti erjesztést ír le; a cél a stabil, ellenőrzött hőmérséklet.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínét.</li>
<li><b>Bunda kialakulása:</b> ha összefüggő gyümölcsréteg alakul ki, ellenőrizd az állapotát, szükség esetén higiénikusan, kíméletesen keverd vissza, törekedj arra, hogy a gyümölcsrészek újra érintkezzenek a folyadékkal, és kerüld a szükségtelen levegőbevitelt.</li>
<li><b>Illat:</b> a cefre illata legyen tiszta, gyümölcsös, cseresznyére jellemző. Figyelj az ecetes, rothadó, penészes és oldószeres szagokra.</li>
<li><b>pH:</b> szükség esetén ellenőrizd újra a pH-t, és dokumentáld az esetleges változásokat.</li>
<li><b>Cukortartalom és alkoholtartalom:</b> az erjedés előrehaladását megfelelő mérésekkel kövesd. A Brix-refraktométer alkoholt tartalmazó erjedő közegben már nem ad közvetlenül megbízható cukorértéket.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, cukortartalom vagy maradékcukor, erjedési aktivitás, illat, bunda állapota, esetleges beavatkozások.</li>
</ol>
<p>A Nagykörűi dokumentáció napi szemrevételezést és rendszeres cukor- és alkoholtartalom-ellenőrzést ír le.</p>`,
    mire: `<h4>Lassú vagy elmaradó erjedés</h4>
<p>Lehetséges okok: nem megfelelő hőmérséklet; nem megfelelő pH; nem megfelelő élesztő-előkészítés; tápanyaghiány; higiéniai probléma.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd az edény töltöttségét, a gázelvezetést és az erjedési aktivitást. Habzásgátlót csak indokolt esetben, a gyártói előírás szerint használj.</p>
<h4>A bunda megvastagszik</h4>
<p>Ellenőrizd a felszíni gyümölcsréteg állapotát. Szükség esetén higiénikusan és kíméletesen keverd vissza a cefrébe.</p>
<h4>Ecetes vagy rothadó illat</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>`,
    honnan: `<p>Az egészségesen erjedő cseresznyecefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>pH-értéke megfelelő;</li>
<li>illata gyümölcsös, erjedésre jellemző;</li>
<li>felszíni bundája megfelelően kezelt;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradékcukor-tartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a cseresznyecefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből vagy az erjedés eltelt napjainak számából indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>megváltozott a hőmérséklet;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A kierjedést több jel és lehetőség szerint mérési adatok alapján kell megállapítani.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Vizsgáld meg, érzékelhető-e még jelentős édesség.</li>
<li>Végezz megfelelő maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy stabil értéket mutat-e.</li>
<li>Az eredményt a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>A Nagykörűi Cseresznyepálinka termékleírása a kiinduló cukortartalmat, az alkoholtartalmat és a kierjedés állapotát is ellenőrzi.</p>
<p><b>Fontos a mérőeszközöknél:</b> a Brix-refraktométer alkoholt tartalmazó erjedő cefrében már nem alkalmas a maradékcukor közvetlen, megbízható meghatározására. A Brix-mérés elsősorban az erjedés előtti gyümölcs és cefre cukortartalmának becslésére használható. A kierjedés végén használj megfelelő maradékcukor-tesztet vagy más alkalmas analitikai módszert.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>Ne használj egyetlen mérési eredményt a teljes tétel megítélésére.</li>
<li>Ne állíts be minden cseresznyecefrére azonos erjedési időt.</li>
<li>A fajta, a cukortartalom, a hőmérséklet, a pH és az élesztő is befolyásolja a folyamatot.</li>
</ul>
<p>A Nagykörűi Cseresznyepálinka dokumentációja optimális esetben 10–14 napos erjedést ír le. Ez az adott technológiára vonatkozó támpont, nem minden cseresznyecefrére kötelező időtartam.</p>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, gyümölcsös, erjedésre jellemző illat;</li>
<li>megfelelően ellenőrzött cefreállapot.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt cseresznyecefre — mi történik ezután?",
    mit: "<p>A kierjedt cseresznyecefrét lehetőleg mielőbb dolgozd fel, és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik az aktív erjedés teljes mikrobiológiai védelmével. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhat a gyümölcs aromája;</li>
<li>nem kívánt íz- és illatanyagok keletkezhetnek.</li>
</ul>
<p>A cseresznye csonthéjas gyümölcs, ezért a magok állapota a kierjedés után is fontos. Az Európai Bizottság ajánlása szerint a magokat tartalmazó erjesztett csonthéjas cefrét a lehető legrövidebb ideig kell tárolni a lepárlás előtt, mert a hidrogén-cianid ép magokból is felszabadulhat hosszabb tárolás során.</p>
<p>A Nagykörűi Cseresznyepálinka dokumentációja szerint a kierjedt cefrét mielőbb le kell párolni. Ha a lepárlás késik, 0–5 °C közötti tárolást, vízzár alkalmazását és a tartályok telítését írja le.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd, hogy a cefre teljesen kierjedt-e.</li>
<li>Ellenőrizd a maradékcukor-tartalmat.</li>
<li>Ellenőrizd, hogy a magozás megfelelő volt-e.</li>
<li>Lepárlás előtt távolítsd el a cefréből az esetlegesen benne maradt magokat.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg minél hamarabb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, biztosíts megfelelő tárolást.</li>
<li>Használj megfelelően lezárt, élelmiszeripari célú tartályt.</li>
<li>Korlátozd a levegő bejutását.</li>
<li>Törekedj alacsony, stabil tárolási hőmérsékletre.</li>
</ol>` + (sweetSeedsInMash(s) ? "<p><b>A te esetedben:</b> a válaszaid szerint magok is lehetnek a cefrédben — a lepárlás előtt távolítsd el őket, és ne tárold sokáig a cefrét.</p>" : ""),
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Ne tárold meleg helyen.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>A tárolási idő legyen a lehető legrövidebb.</li>
<li>A lepárlás előtt ellenőrizd a magok jelenlétét.</li>
<li>Ha összezúzott mag került a cefrébe, ne folytasd automatikusan a feldolgozást.</li>
<li>A hidrogén-cianid és az etil-karbamát kockázatát nem lehet az illatból vagy az ízből megítélni.</li>
</ul>
<p>A megfelelő élelmiszer-biztonság érdekében a kész párlatot szükség esetén analitikai vizsgálattal is ellenőrizni kell.</p>`,
    honnan: `<p>A lepárlásra előkészített cseresznyecefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma alacsony;</li>
<li>tiszta, gyümölcsös, cseresznyére jellemző erjedési illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>a magozás és a magok állapota ellenőrzött.</li>
</ul>`,
    ezutanKey: null
  }
];

const SWEET_CRUSHED_TEXT = "A cseresznyemag belseje cianogén glikozidokat, köztük amygdalint tartalmazhat. A magok összezúzásakor hidrogén-cianid szabadulhat fel, amely élelmiszer-biztonsági kockázatot jelenthet és hozzájárulhat az etil-karbamát képződéséhez. Ne próbáld a problémát további adalékanyaggal megoldani. A tétel további feldolgozása előtt kérj szakmai értékelést.";

function sweetProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    cukoralacsony: "Alacsony a cefre cukortartalma",
    phmagas: "Túl magas a cseresznyecefre pH-ja",
    savas: "Túl savas a cseresznyecefréd",
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    bunda: "Vastag bunda alakult ki a cefre tetején",
    habzik: "Túlzottan habzik a cseresznyecefréd",
    suru: "Túl sűrű a cseresznyecefréd",
    szag: "Furcsa szaga van a cseresznyecefrédnek",
    magozas: "Nem megfelelő a magozás",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = sweetPhBand(s);
  const acidChecks = [
    `pH: <b>${sweetPhText(s)}</b>`,
    `Mérés a sav hozzáadása előtt: <b>${nv(f.phBeforeAcid)}</b>`,
    `Savkészítmény: <b>${nv(f.acidType)}</b>`,
    `Adagolt mennyiség: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nem megadott"}</b>`
  ];

  if (p === "cukoralacsony") {
    checks = [
      `Cukortartalom: <b>${sweetBrixText(s)}</b>`,
      `Fajta: <b>${nv(f.sweetVariety)}</b>`,
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Feldolgozás előtt állt: <b>${nv(f.preStanding)}</b>`,
      `Mennyiség: <b>${nv(s.quantityLabel)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő érettség, alacsonyabb természetes cukortartalmú fajta, kedvezőtlen évjárat vagy nem reprezentatív minta.");
    g.push("Végezz ismételt mérést több gyümölcsből vett, reprezentatív mintán, és ellenőrizd a refraktométer kalibrálását.");
    if (f.sweetBrixBand === "Nem mértem" || !f.sweetBrixBand) g.push("Mérés nélkül nem lehet megítélni, valóban alacsony-e a cukortartalom.");
    if (sweetBrixLow(s)) g.push("A Nagykörűi Cseresznyepálinka dokumentációjában szereplő 14 °Brix annak a termékleírásnak a követelménye, nem minden cseresznyefajtára vonatkozó általános minimum.");
    if (["kemenyebb", "vegyes"].indexOf(s.condition) > -1) g.push("A nem teljesen érett gyümölcs alacsonyabb cukortartalmú lehet.");
    g.push("Az alacsonyabb cukortartalom kevesebb alkoholt eredményezhet, de meghatározott alkoholtartalmat nem lehet előre garantálni.");
    g.push("<b>Cukor hozzáadását nem javasoljuk automatikusan:</b> ennek jogi és technológiai megfelelőségét külön kell megítélni.");
  }

  else if (p === "phmagas") {
    checks = acidChecks;
    g.push("Lehetséges okok: a cseresznye természetes beltartalmi értékei, nem megfelelő savvédelem, hibás mérés vagy nem megfelelő savkorrekció.");
    g.push("Ellenőrizd a pH-mérő kalibrálását, és ismételd meg a mérést homogenizált cefremintán. A nyers gyümölcs pH-ja és a beállított cefre pH-ja nem azonos.");
    if (band === "ok" || band === "low") g.push("A megadott érték nem magasabb a Nagykörűi 2,8–3,2-es céltartomány felső határánál — ilyenkor nincs szükség további savkorrekcióra.");
    else g.push("Indokolt esetben fokozatos savkorrekciót alkalmazz élelmiszeripari savval, a gyártói előírás alapján, minden lépés után alapos keveréssel és újraméréssel.");
    g.push("A sav mennyiségét ne a cefre tömegéből számold. A meggy savbeállítását se vedd át automatikusan.");
  }

  else if (p === "savas") {
    checks = acidChecks.concat([`Erjedés aktivitása: <b>${nv(f.ferActivity)}</b>`]);
    g.push("Ellenőrizd a mérést kalibrált pH-mérővel, megfelelő mintán.");
    if (band === "ok") g.push("A mért pH a Nagykörűi 2,8–3,2-es céltartományban van — a savanykás íz önmagában nem jelenti, hogy a pH nem megfelelő.");
    if (band === "low") g.push("A pH 2,8 alatt van — valószínű, hogy a savkorrekció túl erős volt. Ez az erjedést is lassíthatja.");
    if (band === null) g.push("Pontos pH-mérés nélkül nem lehet megítélni, valóban túl savas-e a cefre.");
    if (f.acidType && f.acidType !== "Nem használtam savat" && f.acidType !== "Nem tudom") g.push("Vizsgáld meg, hogy a savkorrekció megfelelő volt-e: történt-e mérés a sav hozzáadása előtt, és fokozatosan adagoltad-e.");
    if (f.ferActivity === "Gyenge, alig érzékelhető" || f.ferActivity === "Még nem indult el") g.push("Az erjedés gyenge vagy nem indult el — a túl savas közeg is lehet az oka.");
    g.push("Ne adj további savat, és ne próbáld automatikusan vízzel hígítani a cefrét.");
    g.push("<b>Fontos:</b> a pH és az összes savtartalom eltérő mérési paraméter.");
  }

  else if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${sweetPhText(s)}</b>`,
      `Alapanyag cukortartalma: <b>${sweetBrixText(s)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet, nem megfelelő pH, élesztő-előkészítési probléma, tápanyaghiány vagy higiéniai probléma.");
    g.push("Mérési adatok nélkül ne adj automatikusan további élesztőt vagy tápanyagot.");
    if (f.diagTemp === "16 °C alatt") g.push("A cefréd 16 °C alatt van — a Nagykörűi technológia 16–23 °C-os irányított erjesztést ír le.");
    if (f.diagTemp === "23 °C felett") g.push("A cefréd 23 °C fölött van — ez megterhelheti az élesztőt.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túl savas közeg akadályozhatja az erjedés indulását.");
    if (band === "high") g.push("A pH 3,2 fölött van — a savvédelem nem megfelelő; indokolt esetben fokozatos savkorrekció mérlegelhető.");
    if (band === null) g.push("Mérd meg a cefre pH-ját kalibrált pH-mérővel.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt az aktuális gyártói előírás szerint rehidratálni kell.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kontrolláltabb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${sweetPhText(s)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Ellenőrizd a hőmérsékletet, vizsgáld meg a pH-t és a maradékcukrot, és nézd meg, használtál-e élesztőt és tápanyagot. Ne adj hozzá automatikusan további segédanyagot.");
    if (f.diagTemp === "16 °C alatt") g.push("A 16 °C alatti hőmérséklet lelassíthatja vagy leállíthatja az erjedést.");
    if (f.diagTemp === "23 °C felett") g.push("A 23 °C feletti cefre megterheli az élesztőt, és aromaveszteséggel járhat.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túl savas közeg is lehet az oka.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet).");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
  }

  else if (p === "bunda") {
    checks = [
      `A réteg vastagsága: <b>${nv(f.bundaThick)}</b>`,
      `Mióta van a felszínen: <b>${nv(f.bundaSince)}</b>`,
      `Keverés gyakorisága: <b>${nv(f.bundaStir)}</b>`,
      `Erjedési aktivitás: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("A bunda a szén-dioxid képződése miatt felúszó gyümölcshúsból alakul ki.");
    g.push("Ellenőrizd a felszíni réteg állapotát, szükség esetén higiénikusan, kíméletesen keverd vissza, és kerüld a felesleges levegőbevitelt.");
    if (f.bundaStir === "Ritkábban" || f.bundaStir === "Még nem kevertem") g.push("Ritkán vagy egyáltalán nem kevertél — ne hagyd, hogy a felszíni réteg tartósan elkülönüljön a folyadéktól.");
    if (f.bundaThick === "Kiszáradt, kemény réteg") g.push("A kiszáradt bundát visszakeverés előtt alaposan nézd meg és szagold meg. Ha penészt vagy rothadó szagot észlelsz, ne keverd vissza: a tétel szakmai elbírálást igényel.");
    g.push("Ellenőrizd a cefre illatát.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely a tartályban: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak elegendő hely kell a tartályban.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is (16–23 °C).");
    g.push("Habzásgátlót csak indokolt esetben, a gyártói előírás szerint használj.");
  }

  else if (p === "suru") {
    checks = [
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Állag: <b>${nv(f.sweetConsistency)}</b>`,
      `Pektinbontó: <b>${nv(f.sweetPectin)}</b>`
    ];
    g.push("A nagyon sűrű cefrénél vizsgáld meg a pektintartalommal és a feltárással összefüggő okokat.");
    if (f.sweetPectin === "Igen") g.push("Már használtál pektinbontót — ne adagolj automatikusan többet; a gyártói előírás és a cefre állapota a mérvadó.");
    else g.push("Indokolt esetben mérlegeld a megfelelő pektinbontó enzim használatát, a gyártói előírás alapján (04. fejezet).");
    g.push("Ne hígítsd automatikusan vízzel a cefrét.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást és a bunda állapotát.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet, a pH-t és a tápanyagellátást — mérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérsékletre vagy nem kívánt mikroorganizmusokra utalhat. Ellenőrizd a hőmérsékletet (16–23 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "magozas") {
    checks = [
      `Kocsányozás és magozás: <b>${nv(f.sweetPitting)}</b>`,
      `Magok a cefrében: <b>${nv(f.sweetSeeds)}</b>`,
      `Mióta áll a cefre: <b>${nv(f.seedStanding)}</b>`,
      `Ellenőrizted a magozás után: <b>${nv(f.seedInspected)}</b>`
    ];
    if (sweetCrushed(s)) g.push("<b>Összezúzott mag is kerülhetett a cefrébe.</b> " + SWEET_CRUSHED_TEXT);
    else if (f.sweetSeeds === "Néhány mag sérült lehet") g.push("Sérült magok is lehetnek a cefrében — a tételt külön szakmai értékelésnek kell alávetni.");
    else if (sweetSeedsInMash(s)) g.push("Ha egész magok maradtak a cefrében, lehetőség szerint távolítsd el őket — legkésőbb a lepárlás előtt —, és ne tárold a cefrét indokolatlanul hosszú ideig.");
    else g.push("Ha bizonytalan vagy a magozás eredményében, nézd át a cefrét, hogy maradtak-e benne egész vagy sérült magok.");
    if (f.seedInspected === "Nem" || f.seedInspected === "Részben") g.push("Nézd át a gyümölcshúst a magozás után — így derül ki, maradt-e benne mag vagy magdarab.");
    if (f.seedStanding === "1–2 hete" || f.seedStanding === "Több mint 2 hete") g.push("A cefre már hosszabb ideje áll — a magokat tartalmazó cefrét a lehető legrövidebb ideig tárold.");
    g.push("A magokkal kapcsolatos problémát ne próbáld pektinbontóval, savval vagy további élesztővel megoldani.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("A kierjedést megfelelő mérési adatokkal ellenőrizd, ne kizárólag a kotyogás alapján.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet reprezentatív mintából. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.diagTemp === "16 °C alatt") g.push("Hideg cefrénél az aktivitás lelassulhat — ez nem azonos a kierjedéssel.");
    if (f.doneStart === "Kevesebb mint 10 napja") g.push("A Nagykörűi dokumentáció optimális esetben 10–14 napos erjedést ír le — ez támpont, nem kötelező időtartam.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function sweetNotices(s) {
  const f = s.followups, out = [];
  if (sweetCrushed(s)) out.push({ tone: "warn", title: "⚠️ Élelmiszer-biztonsági figyelmeztetés: összezúzott mag", text: SWEET_CRUSHED_TEXT });
  else if (f.sweetSeeds === "Néhány mag sérült lehet") out.push({ tone: "warn", title: "⚠️ Sérült magok lehetnek a cefrében",
    text: "A sérült magok növelhetik a hidrogén-cianid felszabadulásának kockázatát. Lehetőség szerint távolítsd el a magokat, ne tárold hosszan a cefrét, és a tételt vesd alá szakmai értékelésnek." });
  else if (f.sweetSeeds === "Igen, de a magok épek" || f.sweetPitting === "Nem magoztam ki") out.push({ tone: "info", title: "Magok maradtak a cefrében",
    text: "Lehetőség szerint távolítsd el őket, és ne használj olyan darálót, amely összezúzhatja a magokat. A lepárlás előtt a magokat el kell távolítani, a cefrét pedig ne tárold indokolatlanul hosszú ideig." });
  if (f.sweetTaste) out.push({ tone: "info", title: `A cseresznye íze: ${f.sweetTaste.toLowerCase()}`,
    text: (f.sweetTaste === "Erősen savanykás" ? "A cseresznye általában kevésbé savas a meggynél, de fajtánként eltérő — az íz alapján ne savazz és ne is hagyd el a savvédelmet. "
      : f.sweetTaste === "Fanyar, éretlen ízű" ? "Az éretlen cseresznye keményebb, kevésbé aromás és alacsonyabb cukortartalmú lehet; ha teheted, várd meg a teljes érettséget. "
      : f.sweetTaste === "Kifejezetten édes" ? "Az édes íz magasabb cukortartalomra utalhat, de a pontos értéket mérni kell — és a pH ettől még lehet magas. "
      : f.sweetTaste === "Kevésbé aromás" ? "Az aroma az érettségtől és a fajtától függ — az ellenőrzött erjesztési hőmérséklet segít megőrizni. " : "") +
      "Az íz csak tájékoztató: a savasság és a pH meghatározásához mérés szükséges." });
  const brixV = numVal(f.sweetBrix);
  const brixLow = sweetBrixLow(s);
  if (brixLow !== null && s.problem !== "cukoralacsony") out.push({ tone: "info", title: `Cukortartalom: ${brixV !== null ? fmtNum(brixV) + " °Brix" : f.sweetBrixBand}`,
    text: (brixLow ? "Ez a Nagykörűi Cseresznyepálinka dokumentációjában szereplő 14 °Brix alatt van. " : "Ez eléri a Nagykörűi Cseresznyepálinka dokumentációjában szereplő 14 °Brix-et. ") +
      "A 14 °Brix annak a termékleírásnak a követelménye, nem minden cseresznyefajtára vonatkozó általános minimum. A Brix-mérés az erjedés előtti állapotra vonatkozik." });
  const band = sweetPhBand(s);
  const phv = numVal(f.sweetPhValue);
  if (band && ["savas", "phmagas", "nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `Mért pH: ${fmtNum(phv)}` : "A cefre pH-ja";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Az érték a 2,8–3,2-es tartományban van, amely a Nagykörűi Cseresznyepálinka technológiai dokumentációjában szereplő céltartomány. Ilyenkor nincs szükség további savra." });
    if (band === "high") out.push({ tone: "info", title: head + " — 3,2 fölött", text: "Ez a Nagykörűi céltartomány (2,8–3,2) felett van. Ismételd meg a mérést, és indokolt esetben fokozatos savkorrekciót mérlegelhetsz élelmiszeripari savval, a gyártói előírás szerint, minden lépés után újramérve. A meggy savbeállítását ne vedd át automatikusan." });
    if (band === "low") out.push({ tone: "info", title: head + " — 2,8 alatt", text: "Ez a Nagykörűi céltartomány (2,8–3,2) alatt van. Ne adj további savat, és ellenőrizd a pH-mérő kalibrálását." });
  }
  if (f.sweetPectin === "Igen") out.push({ tone: "info", title: "Pektinbontót már használtál",
    text: (f.sweetPectinDetail ? `Megadott adat: ${escapeHtml(f.sweetPectinDetail)}. ` : "") + "Az adagolásnál mindig az adott készítmény aktuális gyártói előírása a mérvadó. Ne adagolj automatikusan többet." });
  if (sweetThick(s) && f.sweetPectin !== "Igen") out.push({ tone: "info", title: "Sűrű, nehezen keverhető cefre",
    text: "Vizsgáld meg a pektintartalommal összefüggő okokat. Indokolt esetben pektinbontó enzim alkalmazása mérlegelhető, a gyártói előírás szerint. Vízzel ne hígítsd automatikusan." });
  if (f.sweetConsistency === "Nagy gyümölcsdarabokat tartalmaz") out.push({ tone: "info", title: "Nagy gyümölcsdarabok a cefrében",
    text: "A gyümölcshús nem tárult fel megfelelően — keményebb húsú fajtáknál ez gyakoribb. A kimagozott cseresznyét kíméletesen tárd fel." });
  if (f.sweetConsistency === "Túl híg") out.push({ tone: "info", title: "Túl híg a cefre",
    text: "Ellenőrizd, nem történt-e szükségtelen hígítás. A cefrét ne hígítsd vízzel." });
  if (s.stage === "ferjed" && s.problem !== "bunda") out.push({ tone: "info", title: "Figyelj a bundára",
    text: "Erjedés közben a felúszó gyümölcshús bundát képezhet. Rendszeresen ellenőrizd, és szükség esetén higiénikusan, kíméletesen keverd vissza (07. fejezet)." });
  return out;
}

function sweetFocusExtra(s, focus) {
  if (s.problem === "cukoralacsony") { focus.add(0); focus.add(4); }
  if (s.problem === "savas" || s.problem === "phmagas") { focus.add(4); focus.add(5); }
  if (s.problem === "bunda") focus.add(6);
  if (s.problem === "suru" || sweetThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || sweetSeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  const b = sweetPhBand(s);
  if (b === "high" || b === "low") focus.add(4);
}

const SWEET_SOURCES = [
  { t: "Nagykörűi Cseresznyepálinka – hivatalos műszaki dokumentáció", u: "https://gi.kormany.hu/download/e/59/42000/SZTNH_%20Nagyk%C3%B6r%C5%B1i%20Cseresznyep%C3%A1linka_M%C5%B1szaki%20dokument%C3%A1ci%C3%B3.pdf" },
  { t: "Európai Bizottság – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj" },
  { t: "Factors Affecting Quality and Health Promoting Compounds during Growth and Postharvest Life of Sweet Cherry (Prunus avium L.)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5742238/" },
  { t: "Effects of Ripening Phase and Cultivar under Sustainable Management on Fruit Quality and Antioxidants of Sweet Cherry", u: "https://www.mdpi.com/2311-7524/10/7/720" },
  { t: "KOKOFERM – Pálinka és egyéb párlat cefrézés és erjesztéstechnológia", u: "https://www.kokoferm.hu/resources/docs/P%C3%A1linka_%C3%A9s_egy%C3%A9b_p%C3%A1rlat_cefr%C3%A9z%C3%A9s_%C3%A9s_erjeszt%C3%A9s_technol%C3%B3gia.pdf" }
];

/* =========================================================
   ===================  SZŐLŐ MODUL  =======================
   ========================================================= */
const GRAPE_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Érett, de savasabb", apply: s => { s.condition = "savasabb"; s.conditionLabel = "érett, de savasabb"; } },
  { label: "Éretlen, magas savtartalmú", apply: s => { s.condition = "eretlen"; s.conditionLabel = "éretlen, magas savtartalmú"; } },
  { label: "Sérült vagy repedt bogyók", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy repedt bogyójú"; } },
  { label: "Penészes vagy rothadt fürtök", apply: s => { s.condition = "peneszes"; } },
  { label: "Vegyes minőségű", apply: s => { s.condition = "vegyes"; s.conditionLabel = "vegyes minőségű"; } },
  { label: "Nem tudom", apply: s => { s.condition = "unknown"; s.conditionLabel = "nem meghatározott állapotú"; } }
];

const GRAPE_TEMP_OPTS = ["Az élesztő gyártói tartományán belül", "A gyártói tartomány alatt", "A gyártói tartomány fölött", "Nem mértem / nem ismerem a tartományt"];
const GRAPE_ACID_OPTS = ["Borkősav", "Citromsav", "Tejsav", "Egyéb élelmiszeripari sav", "Nem használtam savat", "Nem tudom"];
const GRAPE_MUST = "Szőlőmust";
const GRAPE_POMACE = "Borászati törköly";
const GRAPE_MODE_FULL = "A teljes, zúzott szőlőtörmelékkel";

const GRAPE_VARIETIES = {
  white: ["Irsai Olivér", "Cserszegi fűszeres", "Muscat Ottonel", "Olaszrizling", "Furmint", "Hárslevelű", "Chardonnay", "Sauvignon blanc", "Rizlingszilváni", "Tramini", "Egyéb", "Nem tudom"],
  blue: ["Kékfrankos", "Cabernet Sauvignon", "Merlot", "Pinot noir", "Kadarka", "Zweigelt", "Portugieser", "Syrah", "Egyéb", "Nem tudom"],
  table: ["Pannónia kincse", "Italia", "Hamburgi muskotály", "Moldova", "Egyéb", "Nem tudom"],
  all: ["Irsai Olivér", "Cserszegi fűszeres", "Muscat Ottonel", "Olaszrizling", "Furmint", "Hárslevelű", "Chardonnay", "Sauvignon blanc", "Kékfrankos", "Cabernet Sauvignon", "Merlot", "Kadarka", "Zweigelt", "Egyéb", "Nem tudom"]
};

function grapeColor(s) {
  const t = s.followups.grapeType;
  if (t === "Fehér borszőlő" || t === "Aromatikus fehér szőlő") return "white";
  if (t === "Kék borszőlő") return "blue";
  if (t === "Csemegeszőlő") return "table";
  return null;
}

const GRAPE_FU = {
  material: { text: "Milyen alapanyaggal dolgozol?", opts: ["Friss, egész szőlőfürt", "Leszedett, már bogyózott szőlő", "Zúzott szőlő", GRAPE_MUST, "Már kierjedt szőlőcefre", GRAPE_POMACE, "Nem tudom"], key: "grapeMaterial",
    stopOn: [GRAPE_POMACE],
    stopScreen: { icon: "ℹ️", title: "A szőlőtörköly külön modult igényel",
      text: "A szőlőtörköly nem azonos a friss szőlőcefrével. A törköly feldolgozása külön technológiát igényel. A jelenlegi szőlőmodul a friss szőlőbogyó feldolgozását mutatja be." } },
  type: { text: "Milyen szőlővel dolgozol?", opts: ["Fehér borszőlő", "Kék borszőlő", "Aromatikus fehér szőlő", "Csemegeszőlő", "Vegyes szőlő", "Egyéb", "Nem tudom"], key: "grapeType" },
  variety: { text: "Milyen szőlőfajtával dolgozol?", opts: s => GRAPE_VARIETIES[grapeColor(s) || "all"], key: "grapeVariety" },
  destem: { text: "Bogyóztad a szőlőt?", opts: ["Igen, teljesen", "Részben", "Nem, egész fürtökkel dolgoztam", "Nem tudom"], key: "grapeDestem",
    showIf: s => [GRAPE_MUST, "Leszedett, már bogyózott szőlő"].indexOf(s.followups.grapeMaterial) === -1 },
  crush: { text: "Hogyan zúztad össze a szőlőt?", opts: ["Kíméletes bogyózó-zúzó géppel", "Kézzel", "Erősebb darálóval", "Nem zúztam, csak összenyomtam", "Egyéb"], key: "grapeCrush",
    showIf: s => s.followups.grapeMaterial !== GRAPE_MUST },
  mode: { text: "Hogyan szeretnéd erjeszteni?", opts: ["A mustot, a héj és a szilárd részek nélkül", "A mustot a héjjal együtt", GRAPE_MODE_FULL, "Nem tudom, melyik a megfelelő"], key: "grapeMode",
    showIf: s => s.followups.grapeMaterial !== GRAPE_MUST },
  seedsStems: { text: "Milyen állapotban vannak a magok és a kocsányok?", opts: ["A kocsányok nagy része eltávolítva, a magok épek", "Sok kocsány maradt benne", "Sérült vagy összezúzott magok is lehetnek benne", "Nem tudom"], key: "grapeSeedsStems",
    showIf: s => s.followups.grapeMode === GRAPE_MODE_FULL },
  brixBand: { text: "Milyen a szőlő cukortartalma?", help: "Erjedés előtti, refraktométeres mérés alapján. Ezek tájékoztató kategóriák, nem minőségi minimumok.", opts: ["14 °Brix alatt", "14–16 °Brix", "16–18 °Brix", "18–20 °Brix", "20 °Brix felett", "Nem mértem"], key: "grapeBrixBand" },
  brixValue: { type: "number", text: "Mennyi lett a pontos mért érték?", help: "°Brix (refrakciós %) értékben. Kihagyható.", unit: "°Brix", min: 0, max: 40, step: 0.1, placeholder: "pl. 19,5", key: "grapeBrix",
    showIf: s => s.followups.grapeBrixBand && s.followups.grapeBrixBand !== "Nem mértem" },
  ph: { text: "Mértél pH-t?", help: "A pH nem azonos az összes savtartalommal — két külön mérési paraméter.", opts: ["Igen, 3,0 alatt", "Igen, 3,0–3,5 között", "Igen, 3,5 fölött", "Nem végeztem mérést", "Nem tudom"], key: "grapePh" },
  phValue: { type: "number", text: "Mi a pontos mért pH-érték?", help: "Kalibrált pH-mérővel, homogenizált mintán mért érték. Kihagyható.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "pl. 3,3", key: "grapePhValue",
    showIf: s => (s.followups.grapePh || "").indexOf("Igen") === 0 },
  ta: { text: "Mértél összes savtartalmat?", help: "Titrálható savtartalom — a savak mennyiségéről ad információt, nem a kémhatásról.", opts: ["Igen", "Nem", "Nem tudom, mi ez"], key: "grapeTa" },
  taValue: { type: "text", text: "Mi lett az eredmény és milyen mértékegységben?", help: "Például: 6,5 g/l (borkősavban kifejezve). Kihagyható.", placeholder: "pl. 6,5 g/l", key: "grapeTaValue",
    showIf: s => s.followups.grapeTa === "Igen" },
  mix: { text: "Mennyire könnyen keverhető a cefre?", opts: ["Könnyen keverhető", "Nehezen keverhető", "Alig mozgatható"], key: "grapeMix" },
  stems: { text: "Mennyi kocsány maradt a cefrében?", opts: ["Szinte semmi", "Kevés", "Sok"], key: "grapeStems" },
  seedDamage: { text: "Milyen mértékben törtek össze a magok?", opts: ["Nem törtek össze", "Néhány mag sérült", "Sok összetört mag van benne", "Nem tudom"], key: "grapeSeedDamage" }
};

const GRAPE_ACID_FU = [
  { text: "Használtál savkészítményt? Ha igen, milyet?", opts: GRAPE_ACID_OPTS, key: "acidType" },
  { type: "text", text: "Mennyit adagoltál?", help: "Mennyiség és a cefre/must mennyisége. Kihagyható.", placeholder: "pl. 100 g / 100 l", key: "acidAmount",
    showIf: s => s.followups.acidType && s.followups.acidType !== "Nem használtam savat" && s.followups.acidType !== "Nem tudom" }
];

const GRAPE_PROBLEM_FOLLOWUPS = {
  cukoralacsony: [
    GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { type: "text", text: "Milyen termőhelyről származik a szőlő?", help: "Település vagy borvidék. Kihagyható.", placeholder: "pl. Etyek", key: "grapeOrigin" }
  ],
  phmagas: [GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.ta, GRAPE_FU.taValue].concat(GRAPE_ACID_FU),
  savas: [GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.ta, GRAPE_FU.taValue,
    { text: "Adtál már savat a cefréhez?", opts: ["Igen", "Nem", "Nem tudom"], key: "acidAdded" }],
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Milyen a cefre hőmérséklete az élesztő gyártói előírásához képest?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
    GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Milyen a cefre hőmérséklete az élesztő gyártói előírásához képest?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
    GRAPE_FU.ph, GRAPE_FU.phValue,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" }
  ],
  szilard: [GRAPE_FU.destem, GRAPE_FU.stems, GRAPE_FU.seedDamage, GRAPE_FU.mode, GRAPE_FU.mix],
  bunda: [
    GRAPE_FU.mode,
    { text: "Milyen vastag a bunda?", opts: ["Vékony, néhány cm", "Vastag, összefüggő réteg", "Kiszáradt, kemény réteg"], key: "bundaThick" },
    { text: "Mióta van a felszínen?", opts: ["Ma alakult ki", "1–2 napja", "Több napja"], key: "bundaSince" },
    { text: "Milyen gyakran keverted át?", opts: ["Naponta többször", "Naponta egyszer", "Ritkábban", "Még nem kevertem"], key: "bundaStir" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál a tartályban?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Milyen intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  keseru: [GRAPE_FU.destem, GRAPE_FU.stems, GRAPE_FU.seedDamage, GRAPE_FU.crush, GRAPE_FU.mode],
  suru: [GRAPE_FU.mode, GRAPE_FU.mix],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mikor kezdődött az erjedés?", opts: ["Kevesebb mint 1 hete", "1–2 hete", "Több mint 2 hete"], key: "doneStart" },
    { text: "Milyen a cefre hőmérséklete az élesztő gyártói előírásához képest?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
    GRAPE_FU.mode
  ]
};

function grapeBuildFollowups(s, pid) {
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [GRAPE_FU.material, GRAPE_FU.type, GRAPE_FU.variety];
  if (processed || s.stage === "prep") { list.push(GRAPE_FU.destem); list.push(GRAPE_FU.crush); }
  list.push(GRAPE_FU.mode); list.push(GRAPE_FU.seedsStems);
  if (s.stage !== "kierjedt") { list.push(GRAPE_FU.brixBand); list.push(GRAPE_FU.brixValue); }
  if (active) { list.push(GRAPE_FU.ph); list.push(GRAPE_FU.phValue); list.push(GRAPE_FU.ta); list.push(GRAPE_FU.taValue); }
  list = list.concat(GRAPE_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function grapeIsMustOnly(s) {
  return s.followups.grapeMaterial === GRAPE_MUST || s.followups.grapeMode === "A mustot, a héj és a szilárd részek nélkül";
}
function grapeOnSkins(s) {
  const m = s.followups.grapeMode;
  return m === "A mustot a héjjal együtt" || m === GRAPE_MODE_FULL;
}
function grapeSeedsDamaged(s) {
  const f = s.followups;
  return f.grapeSeedDamage === "Néhány mag sérült" || f.grapeSeedDamage === "Sok összetört mag van benne" || f.grapeSeedsStems === "Sérült vagy összezúzott magok is lehetnek benne";
}
function grapeManyStems(s) {
  const f = s.followups;
  return f.grapeStems === "Sok" || f.grapeSeedsStems === "Sok kocsány maradt benne" || f.grapeDestem === "Nem, egész fürtökkel dolgoztam";
}
function grapePhBand(s) {
  const v = numVal(s.followups.grapePhValue);
  if (v !== null) return v > 3.5 ? "high" : (v < 3.0 ? "low" : "mid");
  const p = s.followups.grapePh;
  if (p === "Igen, 3,5 fölött") return "high";
  if (p === "Igen, 3,0 alatt") return "low";
  if (p === "Igen, 3,0–3,5 között") return "mid";
  return null;
}
function grapePhText(s) {
  const v = numVal(s.followups.grapePhValue);
  return v !== null ? `${fmtNum(v)} (mért érték)` : nv(s.followups.grapePh);
}
function grapeTaText(s) {
  const f = s.followups;
  if (f.grapeTa === "Igen") return f.grapeTaValue ? escapeHtml(f.grapeTaValue) : "mérve, érték nem megadva";
  return nv(f.grapeTa);
}
function grapeBrixText(s) {
  const v = numVal(s.followups.grapeBrix);
  return v !== null ? `${fmtNum(v)} °Brix (mért érték)` : nv(s.followups.grapeBrixBand);
}
function grapeBrixHigh(s) {
  const v = numVal(s.followups.grapeBrix);
  if (v !== null) return v > 20;
  return s.followups.grapeBrixBand === "20 °Brix felett";
}

const GRAPE_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A szőlő kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett, egészséges, megfelelő cukortartalmú és tiszta szőlőt. A jó minőségű szőlőcefre alapja a megfelelő érettségű, aromás, penészmentes gyümölcs.</p>
<p>A szőlőt a szüret után lehetőleg mielőbb dolgozd fel.</p>`,
    miert: `<p>A szőlő alapanyagának minősége jelentősen befolyásolja:</p>
<ul>
<li>a cefre természetes cukortartalmát;</li>
<li>az alkoholképződés lehetőségét;</li>
<li>az aromaintenzitást;</li>
<li>a természetes savasságot;</li>
<li>a cefre mikrobiológiai állapotát;</li>
<li>az erjedés egyenletességét.</li>
</ul>
<p>A túl korán szedett szőlő alacsonyabb cukortartalmú és savasabb lehet, kevésbé érett aromákat mutathat, és nehezebben adhat megfelelő érzékszervi minőségű párlatot. A túlérett vagy sérült szőlőnél viszont növekedhet a nem kívánt mikroorganizmusok jelenlétének kockázata.</p>
<p>A penészes, rothadt, ecetesedő szőlő nem megfelelő alapanyag. Az OIV szőlőfeldolgozási gyakorlata előírja a fürtök válogatását, a zöld, romlott és rothadt bogyók elkülönítését, és szükség esetén az érettség szerinti osztályozást.</p>`,
    hogyan: `<ol>
<li>Válogasd át a szőlőfürtöket.</li>
<li>Távolítsd el a penészes, rothadt és erősen sérült fürtöket.</li>
<li>Távolítsd el a leveleket, ágakat és egyéb idegen szennyeződéseket.</li>
<li>Ha a fürtökön sok rossz, rothadt vagy éretlen szem található, válogasd ki azokat.</li>
<li>Ellenőrizd a szőlő érettségét.</li>
<li>Lehetőség szerint mérd meg a cukortartalmat refraktométerrel.</li>
<li>Ellenőrizd a pH-értéket és szükség esetén az összes savtartalmat.</li>
<li>A válogatás után mielőbb kezdd meg a bogyózást és a feldolgozást.</li>
</ol>
<p><b>Fehér szőlőfajták:</b> Irsai Olivér, Cserszegi fűszeres, Muscat Ottonel, Olaszrizling, Furmint, Hárslevelű, Chardonnay, Sauvignon blanc, Rizlingszilváni, Tramini.</p>
<p><b>Kék szőlőfajták:</b> Kékfrankos, Cabernet Sauvignon, Merlot, Pinot noir, Kadarka, Zweigelt, Portugieser, Syrah.</p>
<p><b>Csemegeszőlő:</b> Pannónia kincse, Italia, Hamburgi muskotály, Moldova.</p>
<p>A fajták cukortartalma, savassága, héjszerkezete és aromaprofilja jelentősen eltérhet.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "eretlen") extra = "<p><b>A te esetedben:</b> éretlen, magas savtartalmú szőlőt jelöltél — kedvezőtlen lehet a sav-cukor arány; mérd meg a cukortartalmat és a savasságot.</p>";
      else if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy repedt bogyókat jelöltél — ezeknél nagyobb a nem kívánt mikroorganizmusok kockázata; válogasd át alaposan, és dolgozd fel mielőbb.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett szőlővel dolgozol — ellenőrizd az egészségét, és ne tárold sokáig feldolgozatlanul.</p>";
      else if (s.condition === "vegyes") extra = "<p><b>A te esetedben:</b> vegyes minőségű szőlővel dolgozol — a rothadt, éretlen szemeket válogasd ki.</p>";
      return extra + `<ul>
<li>A penészes fürtöket ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt bogyók ronthatják a cefre minőségét.</li>
<li>Az éretlen bogyók kedvezőtlen sav-cukor arányt eredményezhetnek.</li>
<li>A túl sok sérült szőlő mikrobiológiai problémát okozhat.</li>
<li>Ne tárold sokáig feldolgozatlanul a leszüretelt szőlőt.</li>
<li>A cukortartalmat ne kizárólag íz alapján becsüld meg.</li>
<li>A szőlőt ne keverd össze a borkészítésből származó törköllyel.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő szőlő:</p>
<ul>
<li>érett és egészséges;</li>
<li>tiszta;</li>
<li>nem penészes;</li>
<li>nem rothadt;</li>
<li>kellemes, fajtára jellemző illatú;</li>
<li>megfelelő cukortartalmú;</li>
<li>feldolgozásra alkalmas állapotban van.</li>
</ul>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Bogyózás, zúzás és a szőlő feltárása",
    mit: s => `<p>A szőlőfürtöket lehetőleg bogyózd le, majd a bogyókat kíméletesen zúzd össze${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél érdemes bogyózó-zúzó gépet használni` : ""}.</p>
<p>A cél az, hogy a héj felrepedjen, a gyümölcslé felszabaduljon, és a gyümölcscukor hozzáférhetővé váljon az élesztő számára. A kocsányokat és a magokat ne zúzd össze.</p>`,
    miert: `<p>A szőlő feldolgozásakor a bogyózás és a zúzás két külön művelet:</p>
<ul>
<li><b>Bogyózás:</b> a bogyók elválasztása a fürtkocsánytól.</li>
<li><b>Zúzás:</b> a bogyó héjának feltörése és a lé felszabadítása.</li>
</ul>
<p>A kocsányok nagy mennyiségben nem kívánt növényi, herbális karaktert és fanyarságot adhatnak. A magok összezúzása kesernyés, fanyar ízeket eredményezhet, mivel a magban található fenolos vegyületek intenzívebben kioldódhatnak.</p>
<p>Az OIV szőlőfeldolgozási ajánlása kifejezetten hangsúlyozza a feldolgozás gyorsaságát, a magok és kocsányok összezúzásának elkerülését, valamint a túlzott szilárdanyag-képződés elkerülését.</p>`,
    hogyan: s => `<h4>Elsődleges módszer: gépi bogyózás és zúzás</h4>
<ol>
<li>A megtisztított szőlőfürtöket adagold a bogyózó-zúzó gépbe.</li>
<li>Ellenőrizd, hogy a bogyók megfelelően elválnak-e a kocsányoktól.</li>
<li>Állítsd be a zúzóhengereket úgy, hogy a bogyók héja feltörjön.</li>
<li>Kerüld a magok összezúzását.</li>
<li>Ellenőrizd, hogy a kocsányok ne kerüljenek nagy mennyiségben a cefrébe.</li>
<li>A feldolgozott szőlőt mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<h4>Kisebb mennyiségnél: kézi feldolgozás</h4>
<ol>
<li>Távolítsd el a fürtkocsányokat.</li>
<li>A bogyókat kíméletesen törd fel.</li>
<li>Ellenőrizd, hogy a magok épek maradtak-e.</li>
<li>A feldolgozott szőlőt helyezd az erjesztőedénybe.</li>
</ol>` + ((s.followups.grapeDestem || s.followups.grapeCrush) ? `<p><b>A saját válaszod szerint:</b> ${[s.followups.grapeDestem ? "bogyózás — " + s.followups.grapeDestem.toLowerCase() : "", s.followups.grapeCrush ? "zúzás — " + s.followups.grapeCrush.toLowerCase() : ""].filter(Boolean).join("; ")}.</p>` : ""),
    extra: {
      label: "Fehér és kék szőlő eltérő feldolgozása",
      text: s => {
        const c = grapeColor(s);
        const white = `<h4>Fehér szőlő${c === "white" ? " — ez vonatkozik rád" : ""}</h4>
<p>A fehér szőlőnél lehetőség van arra, hogy a feltárt gyümölcsből a levet elválaszd a héjtól és a magoktól, majd a mustot erjeszd tovább. Ez csökkentheti a szilárd részekkel való érintkezést, könnyebben kezelhető erjesztőközeget adhat, és eltérő aroma- és ízprofilt eredményezhet. A héjon történő rövid vagy hosszabb áztatás is lehetséges, de az időtartamot és a feldolgozási célt előre meg kell határozni.</p>`;
        const blue = `<h4>Kék szőlő${c === "blue" ? " — ez vonatkozik rád" : ""}</h4>
<p>A kék szőlő héja színanyagokat és fenolos vegyületeket tartalmaz. Ha a cél a héj aromáinak és összetevőinek feltárása, a must és a héj együtt erjeszthető. Ebben az esetben a cefre felszínén héj- és gyümölcsbunda alakulhat ki, a bunda ellenőrzése és szükség szerinti visszakeverése fontos, a magok összezúzását kerülni kell, és a kocsányokat lehetőség szerint el kell távolítani.</p>`;
        return (c === "blue" ? blue + white : white + blue) +
          "<p><b>Fontos:</b> a fehér és kék szőlőre vonatkozó borászati macerációs gyakorlat nem automatikusan azonos a párlatkészítés technológiájával. A feldolgozási módot a kívánt párlatprofil és az alkalmazott berendezés szerint kell megválasztani.</p>";
      }
    },
    mire: `<ul>
<li>Ne hagyd a szőlőt hosszú ideig feldolgozatlanul.</li>
<li>Ne zúzd össze a magokat.</li>
<li>Kerüld a kocsányok nagy mennyiségű cefrébe kerülését.</li>
<li>Ne használd túl agresszíven a bogyózó-zúzó gépet.</li>
<li>A fehér és kék szőlő eltérő feldolgozási módot igényelhet.</li>
<li>A must és a héj együttes erjesztése külön figyelmet igényel.</li>
<li>Ne keverd össze a friss szőlőcefrét a kierjedt szőlőtörköllyel.</li>
</ul>`,
    honnan: `<p>A megfelelően feldolgozott szőlő:</p>
<ul>
<li>bogyói feltáródtak;</li>
<li>a lé felszabadult;</li>
<li>a kocsányok nagy része eltávolításra került;</li>
<li>a magok épek maradtak;</li>
<li>a cefre megfelelően keverhető;</li>
<li>nincs benne szükségtelenül nagy mennyiségű növényi szármaradvány.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A szőlőcefre megfelelő állaga",
    mit: "<p>Ellenőrizd, hogy a feldolgozott szőlőből megfelelő állagú cefre vagy must keletkezett-e. A feldolgozási módot a szőlőfajta és a választott erjesztési technológia alapján határozd meg.</p>",
    miert: `<p>A szőlő természetes módon sok levet tartalmaz. A zúzás során a lé a héjjal, a rostos részekkel és esetenként a magokkal együtt kerülhet az erjesztőedénybe. A különböző feldolgozási módok eltérő eredményt adhatnak:</p>
<ul>
<li><b>Mustként erjesztés:</b> a levet a szilárd részek elválasztása után erjesztik.</li>
<li><b>Héjon erjesztés:</b> a szőlő leve, héja és a gyümölcs további szilárd részei együtt erjednek.</li>
</ul>
<p>A két módszer eltérő aroma- és fenolosanyag-kioldódást eredményezhet. A túl sok szilárd anyag nehezítheti a cefre mozgatását, a bunda kezelését és a későbbi lepárlási előkészítést.</p>`,
    hogyan: s => `<ol>
<li>A bogyózás és zúzás után ellenőrizd az állagot.</li>
<li>Vizsgáld meg, hogy a bogyók megfelelően feltáródtak-e.</li>
<li>Döntsd el, hogy a héjat a lével együtt szeretnéd-e erjeszteni.</li>
<li>Ha mustként dolgozol, válaszd el a levet a szilárd részek egy részétől.</li>
<li>Ha héjon erjesztesz, gondoskodj a megfelelő keverhetőségről és a bunda rendszeres ellenőrzéséről.</li>
<li>Ellenőrizd, hogy nem került-e túl sok kocsány vagy összezúzott mag a cefrébe.</li>
<li>A feldolgozott szőlőt mielőbb helyezd az erjesztőedénybe.</li>
</ol>` + (s.followups.grapeMaterial === GRAPE_MUST ? "<p><b>A te esetedben:</b> szőlőmusttal dolgozol — ez a mustként erjesztés útja, a héj és a szilárd részek kezelése nálad nem kérdés.</p>"
        : s.followups.grapeMode ? `<p><b>A választott erjesztési mód:</b> ${s.followups.grapeMode.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>A cefre ne tartalmazzon nagy mennyiségű kocsányt.</li>
<li>A magok összezúzását kerülni kell.</li>
<li>A must és a héj külön erjesztési technológiai útvonal.</li>
<li>Ne hígítsd automatikusan vízzel a szőlőcefrét.</li>
<li>A túl sok szilárd rész nehezítheti az erjesztőedény kezelését.</li>
<li>A héjon erjesztett cefrénél rendszeresen ellenőrizd a felszíni bundát.</li>
</ul>`,
    honnan: `<p>A megfelelő szőlőcefre:</p>
<ul>
<li>egyenletesen feldolgozott;</li>
<li>megfelelően folyékony vagy pépes, a választott technológiának megfelelően;</li>
<li>jól keverhető;</li>
<li>nem tartalmaz túl sok kocsányt;</li>
<li>nem tartalmaz szándékosan összezúzott magokat;</li>
<li>megfelelően betölthető az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért fontos a szőlőnél?",
    mit: "<p>Ellenőrizd a szőlőcefre állagát, és mérlegeld, hogy szükséges-e pektinbontó enzim alkalmazása.</p>",
    miert: `<p>A pektin a növényi sejtfal egyik természetes összetevője. A szőlő feldolgozásánál a pektin:</p>
<ul>
<li>befolyásolhatja a must viszkozitását;</li>
<li>nehezítheti a lé feltárását;</li>
<li>befolyásolhatja a szilárd részek elválasztását;</li>
<li>hatással lehet a cefre kezelhetőségére.</li>
</ul>
<p>A megfelelő pektinbontó enzimek segíthetnek a lé feltárásában, a gyümölcshús kezelésében, az aromák és a színanyagok kioldásában, valamint a cefre kezelhetőségének javításában.</p>
<p>A szőlő feldolgozásánál ugyanakkor nem automatikusan szükséges pektinbontót használni. A tényleges szükséglet a szőlőfajtától, a feldolgozási módtól és a kívánt eredménytől függ.</p>`,
    hogyan: `<ol>
<li>Vizsgáld meg a must vagy cefre állagát.</li>
<li>Ha megfelelően kezelhető, nem feltétlenül szükséges enzimet alkalmaznod.</li>
<li>Ha indokolt a pektinbontás, válassz szőlőcefréhez vagy musthoz alkalmas készítményt.</li>
<li>Ellenőrizd, hogy a kiválasztott termék alkalmas-e a tervezett feldolgozási célra.</li>
<li>Az adagolást az aktuális gyártói előírás alapján határozd meg.</li>
<li>Az enzimet a gyártó által meghatározott módon add a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>`,
    mire: `<ul>
<li>Ne alkalmazz automatikusan pektinbontót minden szőlőhöz.</li>
<li>Az enzimek eltérő összetételűek és aktivitásúak lehetnek.</li>
<li>A mustfeltárás és a vörösboros színanyag-kioldás nem azonos technológiai cél.</li>
<li>Ne másold át más gyümölcs enzimadagolását.</li>
<li>A pektinbontó nem csökkenti automatikusan a metanoltartalmat.</li>
<li>A pektinbontó nem helyettesíti a megfelelő bogyózást és zúzást.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimes kezelés után:</p>
<ul>
<li>javulhat a lé feltárása;</li>
<li>könnyebbé válhat a must kezelése;</li>
<li>javulhat a szilárd részek elválasztása;</li>
<li>megfelelőbbé válhat a cefre állaga;</li>
<li>a választott technológia szerint javulhat az aromaanyagok kioldódása.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése – cukortartalom, savasság és pH",
    mit: "<p>Az erjesztés megkezdése előtt mérd meg a szőlőmust vagy cefre cukortartalmát és pH-értékét. Szükség esetén vizsgáld meg az összes savtartalmat is.</p>",
    miert: `<p>A szőlő természetes cukortartalma és savassága a fajtától, az érési állapottól és a termőhelytől függően jelentősen eltérhet. A cukortartalom fontos az erjedés várható alkoholképződése szempontjából. A pH pedig befolyásolja:</p>
<ul>
<li>a mikrobiológiai stabilitást;</li>
<li>az élesztő és más mikroorganizmusok működését;</li>
<li>az oxidációs és egyéb kémiai folyamatokat;</li>
<li>a savas környezetben zajló erjedést.</li>
</ul>
<p><b>Fontos különbség: a pH nem azonos az összes savtartalommal.</b> A pH a közegben található hidrogénionok koncentrációjával kapcsolatos érték, míg a titrálható savtartalom a savak mennyiségéről ad információt. A két érték között nincs olyan egyszerű, közvetlen kapcsolat, amely alapján az egyikből pontosan következtetni lehetne a másikra.</p>
<p>A UC Davis szakmai összefoglalója szerint a szőlőmust pH-ja általában 4 alatt van, és a 3,5 alatti érték sok baktérium szaporodását korlátozhatja. Ugyanakkor a túl alacsony pH az élesztő működését is befolyásolhatja. Ezért nincs egyetlen univerzális pH-célérték minden szőlőcefrére.</p>`,
    hogyan: s => `<h4>1. Cukortartalom mérése</h4>
<p>A szőlőmust cukortartalmát az erjedés előtt Brix-refraktométerrel becsülheted meg:</p>
<ol>
<li>Vegyél reprezentatív mintát.</li>
<li>Ha szükséges, válaszd el a levet a nagyobb szilárd részektől.</li>
<li>Mérd meg a cukortartalmat.</li>
<li>Jegyezd fel az eredményt.</li>
<li>A fajtát és az érettségi állapotot is rögzítsd.</li>
</ol>` + (s.followups.grapeBrixBand ? `<p><b>A saját válaszod:</b> ${grapeBrixText(s)}.</p>` : "") + `
<h4>2. pH-mérés</h4>
<p>Mérd meg a cefre vagy must pH-értékét kalibrált pH-mérővel. A pH-mérés előtt:</p>
<ul>
<li>ellenőrizd a mérőeszköz kalibrálását;</li>
<li>tisztítsd meg az elektródát;</li>
<li>lehetőleg megfelelően homogenizált mintát használj;</li>
<li>a mintát a kalibrálási hőmérséklethez közelítő hőmérsékleten mérd.</li>
</ul>` + (s.followups.grapePh ? `<p><b>A saját válaszod:</b> ${grapePhText(s)}.</p>` : "") + `
<h4>3. Összes savtartalom mérése</h4>
<p>Ha rendelkezésre áll megfelelő mérőeszköz, vizsgáld meg a titrálható savtartalmat is. Ez különösen akkor hasznos, ha a szőlő nagyon savas, túl érett és alacsony savtartalmú, vagy ha a pH és az érzékszervi savasság nem tűnik összhangban lévőnek.</p>` +
      (s.followups.grapeTa ? `<p><b>A saját válaszod:</b> ${grapeTaText(s)}.</p>` : "") + `
<h4>4. Savkorrekció</h4>
<p>Ha a mérések alapján savkorrekció szükséges, kizárólag megfelelő, élelmiszeripari célú készítményt használj.</p>
<ul>
<li>A savat fokozatosan adagold.</li>
<li>Minden adagolás után keverd el.</li>
<li>Ismételd meg a pH-mérést.</li>
<li>Vedd figyelembe az összes savtartalmat is.</li>
<li>Ne adagolj automatikusan savat minden szőlőcefréhez.</li>
</ul>
<h4>5. Hőmérséklet és tartály előkészítése</h4>
<ul>
<li>A tartály legyen tiszta és élelmiszeripari célra alkalmas.</li>
<li>Hagyj megfelelő szabad helyet a habzásnak.</li>
<li>Biztosíts gázelvezetést.</li>
<li>Ellenőrizd a hőmérsékletmérés lehetőségét.</li>
<li>A kiválasztott élesztő gyártói hőmérsékleti előírásait vedd figyelembe.</li>
</ul>`,
    mire: `<ul>
<li>A Brix-mérés a cefre erjedése előtt a leghasznosabb.</li>
<li>A pH-t és az összes savtartalmat külön paraméterként kezeld.</li>
<li>Ne vedd át automatikusan a meggy vagy a cseresznye savbeállítását.</li>
<li>Ne adj savat kizárólag az íz alapján.</li>
<li>Ne használj háztartási vagy ismeretlen eredetű savat.</li>
<li>A túl alacsony pH lassíthatja vagy gátolhatja bizonyos élesztők működését.</li>
<li>A pH-mérőt rendszeresen kalibráld.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a cukortartalom mérve és dokumentálva van;</li>
<li>a pH-érték mérve van;</li>
<li>szükség esetén az összes savtartalom is ismert;</li>
<li>a savkorrekció indokolt, vagy nem szükséges további beavatkozás;</li>
<li>a hőmérséklet ellenőrzött;</li>
<li>a tartály tiszta;</li>
<li>a gázelvezetés biztosított.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: "<p>A szőlőcefre vagy must erjesztéséhez válassz megfelelő, gyümölcscefrékhez és szőlőmusthoz alkalmas fajélesztőt. Szükség esetén egészítsd ki az élesztő tápanyagellátását.</p>",
    miert: `<p>A szőlő természetes módon cukorban gazdag, de az élesztő megfelelő működéséhez más tápanyagokra is szüksége van — a cukor önmagában nem elegendő az egészséges erjedéshez. Az élesztőnek szüksége van nitrogénre, foszforra, kénre, vitaminokra, ásványi anyagokra és egyéb mikrotápanyagokra.</p>
<p>A megfelelő fajélesztő:</p>
<ul>
<li>segíthet a gyorsabb erjedésindításban;</li>
<li>egyenletesebb erjedést eredményezhet;</li>
<li>javíthatja a cukor megfelelő kierjedésének esélyét;</li>
<li>kiszámíthatóbb aromaprofilt adhat.</li>
</ul>
<p>A túlzott tápanyagpótlás ugyanakkor nem feltétlenül előnyös. A megfelelő mennyiséget az alapanyag és az alkalmazott élesztő igénye alapján kell meghatározni.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a szőlőmust vagy cefre erjesztésére. A rehidratálást mindig az adott termék előírása szerint végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő az előírt mennyiségű vizet.</li>
<li>Ellenőrizd a hőmérsékletet.</li>
<li>Add hozzá az élesztőt az útmutató alapján.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget a cefre és az élesztőoldat között.</li>
<li>Add az előkészített élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>magasabb cukortartalmú mustnál;</li>
<li>alacsonyabb természetes tápanyagellátás esetén;</li>
<li>lassan induló erjedésnél;</li>
<li>korábbi erjedési problémáknál;</li>
<li>ha az alapanyag vizsgálata szükségessé teszi a pótlást.</li>
</ul>
<p>A tápanyag adagolását és az időzítését mindig az aktuális termék előírása alapján határozd meg.</p>`,
    mire: `<ul>
<li>Ne adagolj automatikusan nagy mennyiségű tápanyagot.</li>
<li>Ne használj találomra élesztőmennyiséget.</li>
<li>Kövesd a gyártói rehidratálási előírást.</li>
<li>A különböző élesztők eltérő hőmérsékleti igénnyel rendelkezhetnek.</li>
<li>A fajélesztő és a tápanyag két eltérő feladatot lát el.</li>
<li>A túlzott tápanyagpótlás nem feltétlenül javítja az aroma minőségét.</li>
<li>Az élesztő típusa önmagában nem garantál egy adott alkoholtartalmat.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a pH megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan megindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a szőlőcefre hőmérsékletét, pH-értékét, aktivitását, illatát és felszíni állapotát.</p>",
    miert: `<p>A szőlő erjedése során a cukrok alkohollá és szén-dioxiddá alakulnak. A folyamat során:</p>
<ul>
<li>hő képződik;</li>
<li>a héj és más szilárd részek felúszhatnak;</li>
<li>a felszínen bunda alakulhat ki;</li>
<li>a cukortartalom csökken;</li>
<li>az erjedési aktivitás változik;</li>
<li>a héjból aromák és fenolos anyagok oldódhatnak ki.</li>
</ul>
<p>A héjon erjesztett vörös szőlőnél különösen fontos a felszíni bunda kezelése.</p>`,
    hogyan: `<p>Naponta ellenőrizd az alábbiakat:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre hőmérsékletét, és a kiválasztott élesztő gyártói előírása, valamint az alkalmazott feldolgozási mód alapján szabályozd. Ne alkalmazz automatikusan borászati hőmérsékleti értékeket a párlatkészítésre.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínét.</li>
<li><b>Bunda kialakulása:</b> héjon erjesztett szőlőnél a héj és a szilárd részek felúszhatnak. Ha összefüggő bunda alakul ki, ellenőrizd az állapotát, szükség esetén higiénikusan, kíméletesen keverd vissza, törekedj arra, hogy a gyümölcsrészek érintkezzenek a folyadékkal, és kerüld a szükségtelen levegőbevitelt.</li>
<li><b>Illat:</b> a cefre illata legyen tiszta, a fajtára jellemző és erjedésre jellemző. Figyelj az ecetes, rothadó, penészes vagy oldószeres szagokra.</li>
<li><b>pH:</b> szükség esetén ismételd meg a mérést. Héjon erjesztett vörös szőlőnél különösen fontos, mert a héjból kioldódó kálium és egyéb anyagok befolyásolhatják az erjedő közeg kémiai egyensúlyát.</li>
<li><b>Cukortartalom és alkoholtartalom:</b> az erjedés előrehaladását megfelelő mérésekkel kövesd. A Brix-refraktométer alkoholtartalmú közegben már nem ad közvetlenül megbízható cukorértéket.</li>
<li><b>Tápanyagellátás:</b> ha az erjedés lassul vagy megáll, ne adj automatikusan további tápanyagot. Először mérd fel a hőmérsékletet, a pH-t, a maradékcukrot és az erjedési körülményeket.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, cukortartalom vagy maradékcukor, erjedési aktivitás, illat, bunda állapota, esetleges beavatkozások.</li>
</ol>`,
    mire: `<h4>Lassú vagy elmaradó erjedés</h4>
<p>Lehetséges okok: nem megfelelő hőmérséklet; túl magas vagy túl alacsony pH; élesztő-előkészítési probléma; tápanyaghiány; magas cukorkoncentrációból eredő élesztőstressz; higiéniai probléma.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd az edény töltöttségét, a gázelvezetést és az erjedés intenzitását. Habzásgátlót csak indokolt esetben, a gyártói előírás szerint használj.</p>
<h4>A bunda kiszárad vagy túl vastaggá válik</h4>
<p>Ellenőrizd a felszíni gyümölcsréteget. Szükség esetén higiénikusan és kíméletesen keverd vissza a cefrébe.</p>
<h4>Herbális, növényi vagy túlzottan fanyar íz</h4>
<p>Lehetséges ok: túl sok kocsány került a cefrébe, a magok sérültek, vagy túlzottan intenzív szilárdanyag-kivonás történt. Ne próbáld automatikusan további segédanyagokkal elfedni a problémát.</p>
<h4>Ecetes vagy rothadó illat</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>`,
    honnan: `<p>Az egészségesen erjedő szőlőcefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>pH-értéke megfelelő;</li>
<li>illata tiszta és fajtára jellemző;</li>
<li>a bunda megfelelően kezelt;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradékcukor-tartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a szőlőcefre vagy must valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből vagy az eltelt napok számából indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>az élesztő stresszhelyzetbe került;</li>
<li>megváltozott a hőmérséklet;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A szőlő természetes cukortartalma különösen jelentős lehet, ezért fontos a maradékcukor és az erjedés állapotának ellenőrzése.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Vizsgáld meg, érzékelhető-e még édes íz.</li>
<li>Végezz megfelelő maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy stabil értéket mutat-e.</li>
<li>Az eredményt a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>A méréshez reprezentatív, megfelelően előkészített mintát használj — a sűrű, héjon erjesztett cefre esetében ez különösen fontos.</p>
<p><b>Fontos a mérőeszközöknél:</b> a Brix-refraktométer alkoholt tartalmazó erjedő közegben nem alkalmas a maradékcukor közvetlen, megbízható meghatározására. A Brix-mérés az erjedés előtt használható a szőlő természetes cukortartalmának becslésére. A kierjedés végén megfelelő maradékcukor-tesztet vagy más alkalmas analitikai módszert használj.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>A magas induló cukortartalom hosszabb vagy nehezebb erjedést eredményezhet.</li>
<li>Ne használj egyetlen mérési adatot a teljes tétel megítélésére.</li>
<li>A különböző szőlőfajták erjedése eltérő időt vehet igénybe.</li>
<li>A must és a héjon erjedő cefre ellenőrzése eltérő mintavételt igényelhet.</li>
</ul>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, erjedésre jellemző illat;</li>
<li>megfelelően ellenőrzött cefreállapot.</li>
</ul>
<p>Nincs minden szőlőcefrére érvényes, azonos erjedési idő.</p>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt szőlőcefre — mi történik ezután?",
    mit: "<p>A kierjedt szőlőcefrét vagy mustot a lehető leghamarabb dolgozd fel és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt szőlőcefre mikrobiológiai és oxidációs szempontból már érzékenyebb lehet, mint az aktívan erjedő közeg. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhatnak az aromák;</li>
<li>nem kívánt íz- és illatanyagok képződhetnek.</li>
</ul>
<p>A szőlőhéj, a mag és a kocsány jelenléte befolyásolhatja a későbbi feldolgozhatóságot és a párlat karakterét. A friss szőlőből készített cefrét és a borkészítés után visszamaradó törkölyt továbbra is külön alapanyagként kell kezelni.</p>`,
    hogyan: `<ol>
<li>Ellenőrizd, hogy a cefre teljesen kierjedt-e.</li>
<li>Ellenőrizd a maradékcukor-tartalmat.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Ellenőrizd, hogy nem maradt-e benne szükségtelenül sok kocsány vagy sérült mag.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg mielőbb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, gondoskodj megfelelő tárolásról.</li>
<li>Használj megfelelően lezárt, élelmiszeripari célra alkalmas edényt.</li>
<li>Korlátozd a levegő bejutását.</li>
<li>Törekedj a hőmérséklet stabilan tartására.</li>
<li>Rendszeresen ellenőrizd a cefre állapotát.</li>
</ol>
<p>A tárolási hőmérsékletet és a megengedhető tárolási időt a konkrét technológia és az alapanyag állapota szerint határozd meg — nincs minden szőlőcefrére érvényes, univerzális tárolási idő.</p>`,
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>Ne tárold meleg helyen.</li>
<li>Ne keverd össze a friss szőlőcefrét a kierjedt törköllyel.</li>
<li>A héjon erjesztett cefrénél különösen figyelj a szilárd részek állapotára.</li>
<li>Ha erős ecetes, rothadó vagy penészes szagot tapasztalsz, ne tekintsd automatikusan alkalmasnak a cefrét.</li>
<li>Ne próbáld a romlást további adalékanyagokkal elfedni.</li>
</ul>`,
    honnan: `<p>A lepárlásra előkészített szőlőcefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma alacsony;</li>
<li>tiszta, a fajtára jellemző és erjedésre jellemző illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>a szilárd részek állapota ellenőrzött.</li>
</ul>`,
    ezutanKey: null
  }
];

function grapeProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    cukoralacsony: "Alacsony a szőlő cukortartalma",
    phmagas: "Túl magas a cefre pH-ja",
    savas: "Túl savas a szőlőcefréd",
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    szilard: "Túl sok szilárd részt tartalmaz a cefre",
    bunda: "Vastag bunda alakult ki a cefre tetején",
    habzik: "Túlzottan habzik a szőlőcefréd",
    keseru: "Herbális vagy keserű íz jelentkezett",
    suru: "Túl sűrű a szőlőcefréd",
    szag: "Furcsa szaga van a szőlőcefrédnek",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = grapePhBand(s);

  if (p === "cukoralacsony") {
    checks = [
      `Cukortartalom: <b>${grapeBrixText(s)}</b>`,
      `Fajta: <b>${nv(f.grapeVariety)}</b>`,
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Termőhely: <b>${f.grapeOrigin ? escapeHtml(f.grapeOrigin) : "nem megadott"}</b>`,
      `Mennyiség: <b>${nv(s.quantityLabel)}</b>`
    ];
    g.push("Lehetséges okok: korai szüret, alacsonyabb cukortartalmú fajta, kedvezőtlen évjárat vagy nem megfelelően reprezentatív mérés.");
    g.push("Ismételd meg a mérést reprezentatív mintán, és ellenőrizd a refraktométer kalibrálását.");
    if (!f.grapeBrixBand || f.grapeBrixBand === "Nem mértem") g.push("Mérés nélkül nem lehet megítélni, valóban alacsony-e a cukortartalom.");
    if (s.condition === "eretlen") g.push("Éretlen szőlőt jelöltél — ez gyakori oka az alacsony cukortartalomnak.");
    g.push("Az alkoholképződés várható mértékét a kiinduló cukortartalom alapján becsüld — garantált alkoholtartalmat nem lehet előre ígérni.");
    g.push("<b>Cukor hozzáadását nem javasoljuk automatikusan:</b> ennek jogi és technológiai megfelelőségét külön kell értékelni.");
  }

  else if (p === "phmagas") {
    checks = [
      `pH: <b>${grapePhText(s)}</b>`,
      `Összes savtartalom: <b>${grapeTaText(s)}</b>`,
      `Savkészítmény: <b>${nv(f.acidType)}</b>`,
      `Adagolt mennyiség: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nem megadott"}</b>`
    ];
    g.push("Lehetséges okok: túlérett szőlő, alacsony természetes savtartalom, nem megfelelő savvédelem vagy pontatlan mérés.");
    g.push("Kalibráld a pH-mérőt, és ismételd meg a mérést.");
    if (band === "high") g.push("A pH 3,5 fölött van. A UC Davis összefoglalója szerint a 3,5 alatti érték sok baktérium szaporodását korlátozhatja — ha indokolt, végezz fokozatos savkorrekciót élelmiszeripari savval, minden lépés után újramérve.");
    else if (band) g.push("A megadott pH nem haladja meg a 3,5-öt — mielőtt savaznál, mérlegeld, valóban szükséges-e a korrekció.");
    if (f.grapeTa !== "Igen") g.push("Ha teheted, mérd meg az összes savtartalmat is: a pH és a titrálható sav két külön paraméter, a korrekciónál mindkettőt figyelembe kell venni.");
    g.push("A sav mennyiségét ne a cefre tömegéből számold.");
  }

  else if (p === "savas") {
    checks = [
      `pH: <b>${grapePhText(s)}</b>`,
      `Összes savtartalom: <b>${grapeTaText(s)}</b>`,
      `Fajta: <b>${nv(f.grapeVariety)}</b>`,
      `Érettség: <b>${nv(s.conditionLabel)}</b>`,
      `Adtál már savat: <b>${nv(f.acidAdded)}</b>`
    ];
    g.push("Ellenőrizd a mérési adatokat — a pH-t és az összes savtartalmat külön kezeld.");
    if (band === "low") g.push("A pH 3,0 alatt van — a túl alacsony pH az élesztő működését is befolyásolhatja.");
    if (band === "mid") g.push("A pH a 3,0–3,5 közötti sávban van — az erős savas érzet ilyenkor inkább a magas összes savtartalomhoz köthető, mint az alacsony pH-hoz.");
    if (band === null) g.push("Pontos mérés nélkül nem lehet megítélni, valóban túl savas-e a cefre.");
    if (s.condition === "eretlen" || s.condition === "savasabb") g.push("Savasabb vagy éretlen szőlőt jelöltél — ez gyakran magas savtartalommal jár.");
    g.push("Ne adj automatikusan további savat, és ne hígítsd automatikusan vízzel. Szükség esetén kérj szakmai savbeállítási segítséget.");
  }

  else if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${grapePhText(s)}</b>`,
      `Kiinduló cukortartalom: <b>${grapeBrixText(s)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet, túl alacsony pH, nem megfelelő élesztő-előkészítés, tápanyaghiány, túl magas induló cukorkoncentráció vagy higiéniai probléma.");
    g.push("Mérési adatok nélkül ne adj automatikusan további élesztőt vagy tápanyagot.");
    if (f.diagTemp === "A gyártói tartomány alatt") g.push("A cefre hűvösebb az élesztő gyártói tartományánál — ez lassíthatja az indulást.");
    if (f.diagTemp === "Nem mértem / nem ismerem a tartományt") g.push("Nézd meg az alkalmazott élesztő gyártói hőmérsékleti tartományát, és mérd meg a cefre belső hőmérsékletét.");
    if (band === "low") g.push("A pH 3,0 alatt van — a túl alacsony pH gátolhatja bizonyos élesztők működését.");
    if (band === null) g.push("Mérd meg a cefre pH-ját kalibrált pH-mérővel.");
    if (grapeBrixHigh(s)) g.push("Magas a kiinduló cukortartalom — ez élesztőstresszt okozhat, és nehezítheti az indulást.");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt a termék előírása szerint rehidratálni kell.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kiszámíthatóbb indításhoz gyümölcscefréhez és szőlőmusthoz alkalmas fajélesztő javasolt.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${grapePhText(s)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Kiinduló cukortartalom: <b>${grapeBrixText(s)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Ellenőrizd a hőmérsékletet, mérd meg a pH-t és a maradékcukrot, és nézd meg, hogyan alkalmaztad az élesztőt és a tápanyagot. Ne adj automatikusan újabb élesztőt vagy tápanyagot.");
    if (grapeBrixHigh(s)) g.push("Magas volt a kiinduló cukortartalom — mérlegeld a magas cukorkoncentráció okozta élesztőstresszt.");
    if (f.diagTemp === "A gyártói tartomány alatt" || f.diagTemp === "A gyártói tartomány fölött") g.push("A cefre hőmérséklete kívül esik az élesztő gyártói tartományán — ez önmagában is leállíthatja az erjedést.");
    if (band === "low") g.push("A pH 3,0 alatt van — a túl alacsony pH is lehet az oka.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet).");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
  }

  else if (p === "szilard") {
    checks = [
      `Bogyózás: <b>${nv(f.grapeDestem)}</b>`,
      `Kocsány a cefrében: <b>${nv(f.grapeStems)}</b>`,
      `Magok állapota: <b>${nv(f.grapeSeedDamage)}</b>`,
      `Erjesztési mód: <b>${nv(f.grapeMode)}</b>`,
      `Keverhetőség: <b>${nv(f.grapeMix)}</b>`
    ];
    g.push("Ellenőrizd a bogyózás eredményét, és mérlegeld a szilárd részek megfelelő elválasztását.");
    if (grapeManyStems(s)) g.push("Sok kocsány van a cefrében — ez herbális, fanyar karaktert adhat. Ha lehetséges, távolítsd el a kocsányok nagyobb részét.");
    if (grapeSeedsDamaged(s)) g.push("Sérült vagy összetört magok is vannak a cefrében — ezeket ne zúzd tovább, és figyeld az íz kesernyés irányú változását.");
    if (f.grapeMix === "Nehezen keverhető" || f.grapeMix === "Alig mozgatható") g.push("A nehezen keverhető cefre megnehezíti a bunda kezelését és a lepárlási előkészítést.");
    g.push("Figyeld az íz- és illatváltozásokat.");
  }

  else if (p === "bunda") {
    checks = [
      `Szőlő típusa: <b>${nv(f.grapeType)}</b>`,
      `Erjesztési mód: <b>${nv(f.grapeMode)}</b>`,
      `A bunda vastagsága: <b>${nv(f.bundaThick)}</b>`,
      `Mióta van a felszínen: <b>${nv(f.bundaSince)}</b>`,
      `Keverés gyakorisága: <b>${nv(f.bundaStir)}</b>`
    ];
    g.push("Héjon erjesztett szőlőnél a héj és a szilárd részek felúsznak — ez természetes jelenség.");
    g.push("Ellenőrizd a felszíni réteget, szükség esetén higiénikusan és kíméletesen keverd vissza, kerüld a felesleges levegőbevitelt, és ellenőrizd a cefre illatát.");
    if (f.bundaStir === "Ritkábban" || f.bundaStir === "Még nem kevertem") g.push("Ritkán vagy egyáltalán nem kevertél — ne hagyd, hogy a felszíni réteg tartósan elkülönüljön a folyadéktól.");
    if (f.bundaThick === "Kiszáradt, kemény réteg") g.push("A kiszáradt bundát visszakeverés előtt alaposan nézd meg és szagold meg. Ha penészt vagy rothadó szagot észlelsz, ne keverd vissza: a tétel szakmai elbírálást igényel.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely a tartályban: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak elegendő hely kell a tartályban.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is az élesztő gyártói tartományához képest.");
    g.push("Habzásgátlót csak indokolt esetben, a gyártói előírás szerint használj.");
  }

  else if (p === "keseru") {
    checks = [
      `Bogyózás: <b>${nv(f.grapeDestem)}</b>`,
      `Kocsány a cefrében: <b>${nv(f.grapeStems)}</b>`,
      `Magok állapota: <b>${nv(f.grapeSeedDamage)}</b>`,
      `Zúzás módja: <b>${nv(f.grapeCrush)}</b>`,
      `Erjesztési mód: <b>${nv(f.grapeMode)}</b>`
    ];
    g.push("Lehetséges okok: túl sok kocsány, összezúzott szőlőmag, túlzott vagy nem megfelelő szilárdanyag-kivonás, illetve éretlen szőlő feldolgozása.");
    if (grapeManyStems(s)) g.push("Sok kocsány került a cefrébe — ez a herbális, fanyar karakter egyik leggyakoribb oka.");
    if (grapeSeedsDamaged(s) || f.grapeCrush === "Erősebb darálóval") g.push("A magok sérülhettek — a magból kioldódó fenolos vegyületek kesernyés ízt adhatnak.");
    if (s.condition === "eretlen") g.push("Éretlen szőlővel dolgoztál — ez is hozzájárulhat a fanyar ízhez.");
    g.push("Ellenőrizd a feldolgozási folyamatot, és csökkentsd a szükségtelen szilárdanyag-bevitelt. Ne próbáld automatikusan további adalékanyagokkal elfedni a hibát.");
  }

  else if (p === "suru") {
    checks = [
      `Erjesztési mód: <b>${nv(f.grapeMode)}</b>`,
      `Keverhetőség: <b>${nv(f.grapeMix)}</b>`
    ];
    g.push("A sűrűséget a szilárd részek aránya és a pektin is befolyásolhatja. Ellenőrizd a bogyózást, és mérlegeld a szilárd részek egy részének elválasztását.");
    g.push("Indokolt esetben pektinbontó enzim is szóba jöhet, a gyártói előírás alapján (04. fejezet). Ne hígítsd automatikusan vízzel.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást és a bunda állapotát.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet, a pH-t és az erjedési körülményeket — mérés nélkül ne adagolj automatikusan tápanyagot.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérsékletre vagy nem kívánt mikroorganizmusokra utalhat. Ellenőrizd a hőmérsékletet az élesztő gyártói tartományához képest, és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés kezdete: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `Vizsgált közeg: <b>${f.grapeMaterial === GRAPE_MUST ? "must" : nv(f.grapeMode)}</b>`
    ];
    g.push("A kierjedést megfelelő mérési adatokkal ellenőrizd, ne kizárólag a kotyogás alapján.");
    if (grapeOnSkins(s)) g.push("Héjon erjesztett cefrénél különösen fontos, hogy a minta reprezentatív legyen — ne csak a felső folyadékrétegből mérj.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-tesztet. A Brix-refraktométer alkoholos közegben nem ad megbízható értéket.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function grapeNotices(s) {
  const f = s.followups, out = [];
  const c = grapeColor(s);
  if (f.grapeMaterial === GRAPE_MUST) out.push({ tone: "info", title: "Szőlőmusttal dolgozol",
    text: "A must a szőlőből kinyert lé, amelyet önállóan erjesztenek. A bogyózásra, zúzásra és a héj kezelésére vonatkozó részek nálad nem relevánsak; a cukor- és pH-mérés, az élesztő és az erjedés ellenőrzése viszont ugyanúgy fontos." });
  if (f.grapeMode === "Nem tudom, melyik a megfelelő") out.push({ tone: "info", title: "Must vagy héjon erjesztés?",
    text: "Két külön technológiai út létezik. Mustként erjesztve a levet a szilárd részek elválasztása után erjeszted — ez könnyebben kezelhető közeget ad, és fehér szőlőnél gyakori. Héjon erjesztve a lé, a héj és a szilárd részek együtt erjednek — kék szőlőnél ez tárja fel a héj aromáit, de bundakezelést igényel. A választást a kívánt párlatprofil és a berendezésed határozza meg (02–03. fejezet)." });
  if (c === "blue" && grapeIsMustOnly(s) && f.grapeMaterial !== GRAPE_MUST) out.push({ tone: "info", title: "Kék szőlő, héj nélkül",
    text: "Kék szőlőnél a héj tartalmazza a színanyagokat és a fenolos vegyületeket. Ha a mustot héj nélkül erjeszted, ezek az összetevők nem oldódnak ki — ez legitim választás, de más karaktert ad." });
  if (c === "white" && grapeOnSkins(s)) out.push({ tone: "info", title: "Fehér szőlő héjon erjesztve",
    text: "Fehér szőlőnél a héjon tartás lehetséges, de az időtartamot és a célt előre érdemes meghatározni. A szilárd részekkel való hosszabb érintkezés más aroma- és ízprofilt eredményez." });
  if (f.grapeSeedsStems === "Sok kocsány maradt benne" || f.grapeDestem === "Nem, egész fürtökkel dolgoztam") out.push({ tone: "info", title: "Kocsányok a cefrében",
    text: "A kocsányok nagy mennyiségben herbális, növényi karaktert és fanyarságot adhatnak. Ha lehetséges, a bogyózással távolítsd el őket." });
  if (f.grapeSeedsStems === "Sérült vagy összezúzott magok is lehetnek benne" || f.grapeCrush === "Erősebb darálóval") out.push({ tone: "info", title: "Sérülhettek a magok",
    text: "A szőlőmag összezúzása kesernyés, fanyar ízeket eredményezhet, mert a magban lévő fenolos vegyületek intenzívebben kioldódnak. Erős daráló helyett kíméletes bogyózó-zúzó feldolgozás javasolt." });
  if (s.condition === "eretlen") out.push({ tone: "info", title: "Éretlen, savas szőlő",
    text: "Az éretlen bogyók kedvezőtlen sav-cukor arányt és kevésbé érett aromákat eredményezhetnek. Mérd meg a cukortartalmat, a pH-t és — ha teheted — az összes savtartalmat." });
  const brixV = numVal(f.grapeBrix);
  if (f.grapeBrixBand && f.grapeBrixBand !== "Nem mértem" && s.problem !== "cukoralacsony") out.push({ tone: "info", title: `Cukortartalom: ${brixV !== null ? fmtNum(brixV) + " °Brix" : f.grapeBrixBand}`,
    text: "A sávok tájékoztató kategóriák, nem minden szőlőfajtára érvényes minőségi minimumok. " + (grapeBrixHigh(s) ? "Magas cukortartalomnál az élesztő stresszhelyzetbe kerülhet — a megfelelő tápanyagellátás és az erjedés követése különösen fontos. " : "") + "A Brix-mérés az erjedés előtti állapotra vonatkozik." });
  const band = grapePhBand(s);
  const phv = numVal(f.grapePhValue);
  if (band && ["savas", "phmagas", "nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `Mért pH: ${fmtNum(phv)}` : "A cefre pH-ja";
    const tail = " A pH nem azonos az összes savtartalommal — a korrekció előtt mindkettőt érdemes figyelembe venni. A szőlőnél nincs egyetlen univerzális pH-célérték.";
    if (band === "high") out.push({ tone: "info", title: head + " — 3,5 fölött", text: "A UC Davis összefoglalója szerint a 3,5 alatti pH sok baktérium szaporodását korlátozhatja; e fölött a savvédelem gyengébb lehet. Indokolt esetben fokozatos savkorrekció mérlegelhető." + tail });
    if (band === "low") out.push({ tone: "info", title: head + " — 3,0 alatt", text: "A túl alacsony pH az élesztő működését is befolyásolhatja. Ne adj további savat." + tail });
    if (band === "mid") out.push({ tone: "info", title: head, text: "Az érték a 3,0–3,5 közötti sávban van." + tail });
  }
  if (f.grapeTa === "Nem tudom, mi ez") out.push({ tone: "info", title: "Mi az összes savtartalom?",
    text: "A titrálható (összes) savtartalom a mustban lévő savak mennyiségét mutatja, a pH pedig a kémhatást. A kettő nem helyettesíti egymást — a savkorrekciónál mindkettő számít." });
  if (s.stage === "ferjed" && grapeOnSkins(s) && s.problem !== "bunda") out.push({ tone: "info", title: "Figyelj a bundára",
    text: "Héjon erjesztésnél a felúszó héj bundát képez. Rendszeresen ellenőrizd, és szükség esetén higiénikusan, kíméletesen keverd vissza (07. fejezet)." });
  return out;
}

function grapeFocusExtra(s, focus) {
  if (s.problem === "cukoralacsony") { focus.add(0); focus.add(4); }
  if (s.problem === "savas" || s.problem === "phmagas") { focus.add(4); focus.add(5); }
  if (s.problem === "szilard") { focus.add(1); focus.add(2); }
  if (s.problem === "keseru") { focus.add(1); focus.add(2); focus.add(6); }
  if (s.problem === "bunda") focus.add(6);
  if (s.problem === "suru") { focus.add(2); focus.add(3); }
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (s.followups.grapeMode === "Nem tudom, melyik a megfelelő") { focus.add(1); focus.add(2); }
  const b = grapePhBand(s);
  if (b === "high" || b === "low") focus.add(4);
}

const GRAPE_SOURCES = [
  { t: "OIV – International Code of Oenological Practices: Grapes", u: "https://oiv.int/index.php/standards/international-code-of-oenological-practices/part-ii-oenological-treatments-and-practices/grapes" },
  { t: "OIV – Crushing", u: "https://www.oiv.int/de/standards/international-code-of-oenological-practices/part-ii-oenological-treatments-and-practices/grapes/crushing" },
  { t: "UC Davis – Fermentation Management Practices", u: "https://wine.ucdavis.edu/industry-info/enology/fermentation-management-guides/wine-fermentation/fermentation-management-practices" },
  { t: "UC Davis – Grape, Juice and Must Processing Impacts on Flora", u: "https://wineserver.ucdavis.edu/industry-info/enology/fermentation-management-guides/wine-fermentation/grape-juice-and-must-processing-impacts-flora" },
  { t: "Australian Wine Research Institute – Acidity and pH", u: "https://www.awri.com.au/industry_support/winemaking_resources/frequently_asked_questions/acidity_and_ph/" },
  { t: "Hungarikumok Gyűjteménye – Törkölypálinka", u: "https://www.hungarikum.hu/hu/node/7130" }
];

/* =========================================================
   ===================  BIRS MODUL  ========================
   ========================================================= */
const QUINCE_CONDITION_OPTIONS = [
  { label: "Teljesen érett, egészséges", apply: s => { s.condition = "erett"; s.conditionLabel = "teljesen érett, egészséges"; } },
  { label: "Utóérlelt, egészséges", apply: s => { s.condition = "utoerlelt"; s.conditionLabel = "utóérlelt, egészséges"; } },
  { label: "Kemény, de érett", apply: s => { s.condition = "kemeny"; s.conditionLabel = "kemény, de érett"; } },
  { label: "Még éretlen", apply: s => { s.condition = "eretlen"; s.conditionLabel = "még éretlen"; } },
  { label: "Túlérett, de egészséges", apply: s => { s.condition = "tulerett"; s.conditionLabel = "túlérett, de egészséges"; } },
  { label: "Sérült vagy ütődött", apply: s => { s.condition = "serult"; s.conditionLabel = "sérült vagy ütődött"; } },
  { label: "Rothadt vagy penészes", apply: s => { s.condition = "peneszes"; } },
  { label: "Nem tudom", apply: s => { s.condition = "unknown"; s.conditionLabel = "nem meghatározott állapotú"; } }
];

const QUINCE_TEMP_OPTS = ["18 °C alatt", "18–22 °C között", "22 °C felett", "Nem mértem"];
const QUINCE_INTERIOR_MOLD = "Penészes vagy rothadt magházat találtam";

const QUINCE_FU = {
  type: { text: "Milyen típusú birssel dolgozol?", opts: ["Birsalma (kerekded forma)", "Birskörte (megnyúlt forma)", "Vegyes birs", "Nem tudom"], key: "quinceType" },
  variety: { text: "Ismered a birs fajtáját?", opts: ["Bereczki", "Champion", "Mezőtúri", "Angersi", "Leskováci", "Konstantinápolyi", "Vegyes fajta", "Egyéb", "Nem tudom"], key: "quinceVariety" },
  fuzz: { text: "Eltávolítottad a birs molyhos felületét?", opts: ["Igen, teljesen megtisztítottam", "Részben távolítottam el", "Nem tisztítottam meg", "Nem tudom"], key: "quinceFuzz" },
  interior: { text: "Megvizsgáltad a birs belsejét?", opts: ["Igen, teljesen egészséges belül", "Voltak sérült részek, eltávolítottam", QUINCE_INTERIOR_MOLD, "Nem vágtam fel a gyümölcsöt", "Nem tudom"], key: "quinceInterior",
    stopOn: [QUINCE_INTERIOR_MOLD] },
  grinding: { text: "Hogyan aprítottad fel a birset?", opts: ["Ipari gyümölcsdarálóval", "Kemény gyümölcshöz való darálóval", "Szeletelővel, majd pépesítővel", "Kézi feldolgozással", "Nem megfelelő eszközzel próbáltam", "Egyéb"], key: "quinceGrinding" },
  consistency: { text: "Milyen a cefre állaga?", opts: ["Finomra darált, homogén", "Sűrű, pépes", "Nagyon sűrű, ragacsos", "Nehezen keverhető", "Szivattyúzhatatlan", "Túl híg", "Nem tudom"], key: "quinceConsistency" },
  pectin: { text: "Használtál pektinbontó enzimet?", opts: ["Igen", "Nem", "Nem tudom"], key: "quincePectin" },
  pectinDetail: { type: "text", text: "Melyik terméket, milyen adagban és mikor alkalmaztad?", help: "Termék neve, adagolás, az alkalmazás időpontja. Kihagyható.", placeholder: "pl. pektinbontó enzim, 2 g / 100 kg, darálás után", key: "quincePectinDetail",
    showIf: s => s.followups.quincePectin === "Igen" },
  water: { text: "Adtál vizet a cefréhez?", opts: ["Nem", "Igen, kis mennyiséget", "Igen, jelentősebb mennyiséget", "Nem tudom"], key: "quinceWater" },
  waterAmount: { type: "text", text: "Mennyi vizet adtál hozzá?", help: "A víz mennyisége és a cefre mennyisége. Kihagyható.", placeholder: "pl. 10 l / 100 kg", key: "quinceWaterAmount",
    showIf: s => (s.followups.quinceWater || "").indexOf("Igen") === 0 },
  ph: { text: "Mértél pH-t?", opts: ["Igen, 2,8–3,5 között van", "Igen, 3,5 fölött van", "Igen, 2,8 alatt van", "Nem végeztem mérést", "Nem tudom"], key: "quincePh" },
  phValue: { type: "number", text: "Mi a pontos mért pH-érték?", help: "Kalibrált pH-mérővel, homogenizált mintán. Kihagyható.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "pl. 3,2", key: "quincePhValue",
    showIf: s => (s.followups.quincePh || "").indexOf("Igen") === 0 },
  sugar: { text: "Mértél cukortartalmat vagy szárazanyag-tartalmat?", opts: ["Igen, refraktométerrel", "Igen, más mérőeszközzel", "Nem végeztem mérést", "Nem tudom"], key: "quinceSugarMeasured" },
  sugarValue: { type: "number", text: "Mennyi lett a mért érték?", help: "Refrakciós % (°Brix) értékben. Kihagyható.", unit: "% Brix", min: 0, max: 40, step: 0.1, placeholder: "pl. 13,5", key: "quinceBrix",
    showIf: s => (s.followups.quinceSugarMeasured || "").indexOf("Igen") === 0 }
};

const QUINCE_PROBLEM_FOLLOWUPS = {
  daralas: [
    QUINCE_FU.grinding,
    { text: "Milyen méretű darabokra vágod a gyümölcsöt?", opts: ["Egészben próbálom darálni", "Félbe vágom", "Negyedelem vagy kisebbre vágom"], key: "quincePieces" },
    { text: "Mennyire kemény a birs?", opts: ["Rendkívül kemény", "Kemény", "Közepesen kemény"], key: "quinceHardness" },
    { text: "Van lehetőséged ipari vagy nagyobb teljesítményű daráló használatára?", opts: ["Igen", "Nem", "Nem tudom"], key: "quinceIndustrial" }
  ],
  suru: [QUINCE_FU.grinding, QUINCE_FU.pectin, QUINCE_FU.pectinDetail, QUINCE_FU.water, QUINCE_FU.waterAmount, QUINCE_FU.consistency],
  folyosodik: [
    QUINCE_FU.pectin, QUINCE_FU.pectinDetail,
    { text: "Mikor adtad hozzá a pektinbontót?", opts: ["Ma", "1–2 napja", "Több mint 2 napja", "Nem adtam hozzá"], key: "pectinWhen" },
    { text: "Milyen volt a cefre hőmérséklete a kezeléskor?", opts: QUINCE_TEMP_OPTS, key: "pectinTemp" },
    { text: "Megfelelően elkeverted az enzimet?", opts: ["Igen, alaposan", "Részben", "Nem"], key: "pectinMixed" }
  ],
  belso: [
    { text: "Felvágtad a gyümölcsöt?", opts: ["Igen, mindet", "Néhányat", "Nem"], key: "quinceCut" },
    { text: "A magház körül láttál penészt?", opts: ["Igen", "Nem", "Nem tudom"], key: "quinceCoreMold" },
    { text: "A gyümölcshúsban is van elszíneződés?", opts: ["Igen", "Nem", "Nem tudom"], key: "quinceFleshSpot" },
    { text: "Mekkora mennyiség érintett?", opts: ["Néhány gyümölcs", "A tétel jelentős része", "Nem tudom"], key: "quinceAffected" }
  ],
  fanyar: [
    QUINCE_FU.fuzz,
    { text: "Mennyi szösz került a cefrébe?", opts: ["Kevés", "Jelentős", "Nem tudom"], key: "quinceFuzzAmount" },
    { text: "Volt penészes vagy rothadt rész az alapanyagban?", opts: ["Nem", "Igen, néhány", "Igen, sok", "Nem tudom"], key: "quinceBadParts" }
  ],
  nemindul: [
    { text: "Mikor készült a cefre?", opts: ["1–2 napja", "3–7 napja", "Egy hete vagy régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
    QUINCE_FU.ph, QUINCE_FU.phValue,
    { text: "Használtál fajélesztőt?", opts: ["Igen, rehidratálva", "Igen, de rehidratálás nélkül", "Nem", "Nem emlékszem"], key: "diagYeast" },
    { text: "Használtál élesztőtápanyagot?", opts: ["Igen", "Nem", "Nem emlékszem"], key: "diagNutrient" },
    QUINCE_FU.consistency
  ],
  megallt: [
    { text: "Mikor indult el az erjedés?", opts: ["Néhány napja", "1–2 hete", "Több mint 2 hete"], key: "diagStart" },
    { text: "Mióta nincs erjedési aktivitás?", opts: ["1–2 napja", "3–7 napja", "1 hétnél régebben"], key: "diagDays" },
    { text: "Mennyi a cefre hőmérséklete?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
    QUINCE_FU.ph, QUINCE_FU.phValue,
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "diagSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, még van benne cukor", "Igen, alacsony", "Nem mértem"], key: "diagSugar" },
    QUINCE_FU.pectin
  ],
  bunda: [
    { text: "Milyen vastag a gyümölcsréteg?", opts: ["Vékony, néhány cm", "Vastag, összefüggő réteg", "Kiszáradt, kemény réteg"], key: "bundaThick" },
    { text: "Mióta van a felszínen?", opts: ["Ma alakult ki", "1–2 napja", "Több napja"], key: "bundaSince" },
    { text: "Milyen gyakran keverted át?", opts: ["Naponta többször", "Naponta egyszer", "Ritkábban", "Még nem kevertem"], key: "bundaStir" },
    { text: "Milyen az erjedési aktivitás?", opts: ["Erős", "Mérsékelt", "Gyenge, alig érzékelhető"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Mekkora szabad helyet hagytál a tartályban?", opts: ["20–25% vagy több", "10–20%", "Kevesebb mint 10%", "Nem tudom"], key: "foamSpace" },
    { text: "Mióta habzik?", opts: ["Ma kezdődött", "1–2 napja", "Több napja"], key: "foamSince" },
    { text: "Milyen intenzív az erjedés?", opts: ["Mérsékelt", "Nagyon heves"], key: "foamIntensity" },
    { text: "Működik a gázelvezetés?", opts: ["Igen, a gáz szabadon távozik", "Nem vagyok benne biztos", "Nem, hab került a kotyogóba / eltömődött"], key: "foamGas" }
  ],
  szag: [
    { text: "Milyen jellegű a szag?", opts: ["Ecetes", "Rothadó", "Penészes", "Kénes, záptojásra emlékeztető", "Oldószeres", "Egyéb"], key: "smellType", stopOn: ["Penészes"] }
  ],
  nemtudomkesz: [
    { text: "Kotyog még az edény?", opts: ["Igen, rendszeresen", "Már csak ritkán", "Nem"], key: "doneBubbling" },
    { text: "Érezhető még édesség?", opts: ["Igen", "Alig", "Nem"], key: "doneSweet" },
    { text: "Mértél maradékcukrot?", opts: ["Igen, alacsony", "Igen, még magas", "Nem mértem"], key: "doneSugar" },
    { text: "Mennyi ideje erjed?", opts: ["Kevesebb mint 10 napja", "10–30 napja", "Több mint 30 napja"], key: "doneStart" },
    { text: "Mennyi a cefre hőmérséklete?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
    QUINCE_FU.consistency
  ]
};

function quinceBuildFollowups(s, pid) {
  const processed = ["cefrekesz", "ferjed", "kierjedt", "problem"].indexOf(s.stage) > -1;
  const active = ["cefrekesz", "ferjed", "problem"].indexOf(s.stage) > -1;
  let list = [QUINCE_FU.type, QUINCE_FU.variety];
  if (processed || s.stage === "prep") {
    list.push(QUINCE_FU.fuzz);
    if (pid !== "belso") list.push(QUINCE_FU.interior);
    list.push(QUINCE_FU.grinding);
  }
  if (active) {
    list.push(QUINCE_FU.consistency);
    list.push(QUINCE_FU.pectin); list.push(QUINCE_FU.pectinDetail);
    list.push(QUINCE_FU.water); list.push(QUINCE_FU.waterAmount);
    list.push(QUINCE_FU.ph); list.push(QUINCE_FU.phValue);
  }
  if (processed || s.stage === "prep") { list.push(QUINCE_FU.sugar); list.push(QUINCE_FU.sugarValue); }
  list = list.concat(QUINCE_PROBLEM_FOLLOWUPS[pid] || []);
  const seen = new Set();
  return list.filter(q => seen.has(q.key) ? false : (seen.add(q.key), true));
}

function quinceVeryThick(s) {
  const c = s.followups.quinceConsistency;
  return c === "Nagyon sűrű, ragacsos" || c === "Nehezen keverhető" || c === "Szivattyúzhatatlan";
}
function quinceThick(s) { return quinceVeryThick(s) || s.followups.quinceConsistency === "Sűrű, pépes"; }
function quinceWaterAdded(s) { return (s.followups.quinceWater || "").indexOf("Igen") === 0; }
function quinceBadGrinding(s) {
  const g = s.followups.quinceGrinding;
  return g === "Nem megfelelő eszközzel próbáltam" || g === "Kézi feldolgozással";
}
function quincePhBand(s) {
  const v = numVal(s.followups.quincePhValue);
  if (v !== null) return v > 3.5 ? "high" : (v < 2.8 ? "low" : "ok");
  const p = s.followups.quincePh;
  if (p === "Igen, 3,5 fölött van") return "high";
  if (p === "Igen, 2,8 alatt van") return "low";
  if (p === "Igen, 2,8–3,5 között van") return "ok";
  return null;
}
function quincePhText(s) {
  const v = numVal(s.followups.quincePhValue);
  return v !== null ? `${fmtNum(v)} (mért érték)` : nv(s.followups.quincePh);
}

const QUINCE_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "A birs kiválasztása és előkészítése",
    mit: `<p>Válassz teljesen érett, egészséges, rothadásmentes és megfelelő aromájú birsalmát vagy birskörtét.</p>
<p>A birs esetében a megfelelő érettség különösen fontos, mert a gyümölcs még érett állapotban is kemény és tömör húsú lehet.</p>`,
    miert: `<p>A birs kivételesen intenzív, jellegzetes illatú és aromájú gyümölcs, minősége jelentősen befolyásolja a későbbi párlat karakterét. A nem megfelelő érettségű gyümölcs:</p>
<ul>
<li>alacsonyabb cukortartalmú lehet;</li>
<li>kevésbé aromás;</li>
<li>keményebb, nehezebben feldolgozható;</li>
<li>eltérő sav-cukor arányú lehet.</li>
</ul>
<p>A birs természetes cukortartalma általában nem különösebben magas. A Nagykunsági Birspálinka hivatalos termékleírása átlagosan 7–13% cukortartalmat említ, és legalább 12 refrakciós százalékos szárazanyag-tartalmú gyümölcsöt határoz meg.</p>
<p>A gyümölcs keménysége önmagában nem jelenti azt, hogy éretlen — ez a birs természetes tulajdonsága. A rothadt, penészes vagy belül hibás gyümölcs viszont minőségi és higiéniai problémát okozhat.</p>
<p><b>Birsalma vagy birskörte?</b> A két elnevezés ugyanannak a fajnak (Cydonia oblonga) eltérő alakú változatait jelöli. A cefrézés alapvető technológiája azonos — a tényleges gyümölcsállapot (méret, keménység, érettség, pektintartalom) a mérvadó, nem az alak.</p>`,
    hogyan: `<ol>
<li>Válogasd át a birset.</li>
<li>Távolítsd el a rothadt, penészes és erősen sérült gyümölcsöket.</li>
<li>Távolítsd el a leveleket, ágakat és egyéb idegen szennyeződéseket.</li>
<li>Ellenőrizd a gyümölcs érettségét.</li>
<li>Vizsgáld meg a gyümölcs külsejét, színét és illatát.</li>
<li>Lehetőség szerint mérd meg a szárazanyag-tartalmát refraktométerrel.</li>
<li>Ha a birs még nem megfelelően érett, mérlegeld az utóérlelést hűvös, tiszta helyen.</li>
<li>Az utóérlelés után mielőbb kezdd meg a tisztítást és a feldolgozást.</li>
</ol>
<h4>Utóérlelés</h4>
<p>A Madarasi birspálinka hivatalos termékleírása szerint szükség esetén az utóérlelés akár 5 napig is tarthat. Célja az egyenletesebb érettségi állapot, a gyümölcs aromáinak koncentrálása és a feldolgozásra alkalmas állapot kialakítása. Az utóérlelést hűvös helyen kell végezni, hogy a gyümölcs ne induljon romlásnak. Ez nem jelenti azt, hogy minden birsnek kötelezően 5 napig kell utóérnie.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "eretlen") extra = "<p><b>A te esetedben:</b> még éretlen birset jelöltél — mérlegeld a hűvös, tiszta helyen végzett utóérlelést.</p>";
      else if (s.condition === "kemeny") extra = "<p><b>A te esetedben:</b> kemény, de érett birssel dolgozol — ez a birs természetes tulajdonsága, nem az éretlenség jele. A feldolgozáshoz megfelelő daráló kell.</p>";
      else if (s.condition === "serult") extra = "<p><b>A te esetedben:</b> sérült vagy ütődött birset jelöltél — vágd fel és ellenőrizd a belsejét is, a hibás részeket távolítsd el.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>A te esetedben:</b> túlérett birssel dolgozol — ne tárold szükségtelenül sokáig, és ellenőrizd a belsejét.</p>";
      return extra + `<ul>
<li>A birs legyen teljesen érett, de ne legyen rothadt.</li>
<li>A nagyon kemény hús önmagában nem feltétlenül jelent éretlenséget.</li>
<li>Az utóérlelést ne végezd meleg, párás helyen.</li>
<li>A penészes gyümölcsöt ne próbáld segédanyagokkal megmenteni.</li>
<li>A rothadt vagy belül hibás gyümölcsöt távolítsd el.</li>
<li>A szárazanyag-tartalmat lehetőség szerint mérd.</li>
<li>Ne hagyd a már megfelelően érett gyümölcsöt szükségtelenül sokáig tárolni.</li>
</ul>`;
    },
    honnan: `<p>A megfelelő birs:</p>
<ul>
<li>teljesen érett;</li>
<li>egészséges;</li>
<li>rothadásmentes;</li>
<li>jellegzetes, intenzív birsillatú;</li>
<li>fajtájára jellemző színű;</li>
<li>idegen szennyeződésektől mentes;</li>
<li>feldolgozásra alkalmas állapotú.</li>
</ul>
<p>A Nagykunsági Birspálinka dokumentációjában legalább 12 refrakciós százalékos szárazanyag-tartalom szerepel. Ez az adott termékleírás alapanyag-követelménye, nem minden birsre kötelező általános minimum.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "A birs tisztítása és aprítása",
    mit: s => `<p>A birs feldolgozása előtt alaposan tisztítsd meg a gyümölcsöt, távolítsd el a külső molyhos réteget, majd megfelelő darálóval aprítsd fel${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — ${s.quantityLabel} mennyiségnél ipari, kemény gyümölcsre alkalmas daráló javasolt` : ""}.</p>
<p>A cél az, hogy a rendkívül kemény gyümölcshús megfelelően feltáródjon, és az élesztő számára hozzáférhetővé váljon a gyümölcscukor.</p>`,
    miert: `<p>A birs még teljes érettségben is kemény, tömör húsú gyümölcs. Ha túl nagy darabokban kerül az erjesztőedénybe:</p>
<ul>
<li>nehezebben indulhat meg az erjedés;</li>
<li>a gyümölcshús belsejében lévő cukor nehezebben válik hozzáférhetővé;</li>
<li>egyenetlenebbé válhat a feldolgozás;</li>
<li>a cefre kezelése nehezebb lesz.</li>
</ul>
<p>A birs felületét finom, molyhos réteg borítja. A Madarasi birspálinka hivatalos termékleírása szerint ezt a feldolgozás előtt el kell távolítani, mert nagy mennyiségben kellemetlen, fanyar vagy csípős karaktert adhat a kész párlatnak.</p>`,
    hogyan: s => `<h4>1. A molyhos réteg eltávolítása</h4>
<ol>
<li>A gyümölcsöt mosd meg.</li>
<li>Kefével, dörzsöléssel vagy tiszta törlőkendővel távolítsd el a molyhos réteget.</li>
<li>Öblítsd le a gyümölcsöt.</li>
<li>Ellenőrizd, hogy nem maradt-e rajta jelentős mennyiségű szőrös, molyhos rész.</li>
<li>Hagyd lecsepegni.</li>
</ol>
<p>Nagyobb mennyiségeknél megfelelő élelmiszeripari gyümölcstisztító berendezés használata lehet célszerű.</p>
<h4>2. A gyümölcs belső ellenőrzése</h4>
<p>A birset szükség esetén vágd félbe vagy negyedeld fel, hogy ellenőrizni tudd a belsejét: a magházat, a gyümölcshús elszíneződéseit, a rothadt vagy penészes részeket és a belső sérüléseket. A beteg, penészes vagy rothadt részeket távolítsd el.</p>
<p>A magház teljes eltávolítása nem általános követelmény — a Nagykunsági Birspálinka technológiája a tiszta birs ledarálását írja le. Az egészséges magházat tehát nem kell automatikusan eltávolítani, de a belül hibás, penészes részeket igen.</p>
<h4>3. Aprítás és darálás</h4>
<ol>
<li>A megtisztított birset vágd kisebb darabokra, ha szükséges.</li>
<li>Használj megfelelő, kemény gyümölcs feldolgozására alkalmas darálót.</li>
<li>A gyümölcsöt egyenletesen, finomra aprítsd.</li>
<li>Törekedj a pépes, jól keverhető állagra.</li>
<li>A kész birsmasszát mielőbb helyezd az erjesztőedénybe.</li>
</ol>
<p>A cél a gyümölcsszövet és a sejtfalak megfelelő feltárása.</p>` +
      ((s.followups.quinceFuzz || s.followups.quinceGrinding) ? `<p><b>A saját válaszod szerint:</b> ${[s.followups.quinceFuzz ? "molyhos réteg — " + s.followups.quinceFuzz.toLowerCase() : "", s.followups.quinceGrinding ? "aprítás — " + s.followups.quinceGrinding.toLowerCase() : ""].filter(Boolean).join("; ")}.</p>` : ""),
    mire: `<ul>
<li>A birs rendkívül kemény, ezért nem minden gyümölcsdaráló alkalmas a feldolgozására.</li>
<li>Ne próbáld kézzel vagy nem megfelelő géppel nagy erővel összezúzni a gyümölcsöt.</li>
<li>A darálás legyen egyenletes.</li>
<li>A molyhos réteg nagy részét távolítsd el.</li>
<li>A belső penészes és rothadt részeket távolítsd el.</li>
<li>A magházban lévő hibákat is ellenőrizd.</li>
<li>A darálót minden használat előtt ellenőrizd és tisztítsd meg.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített birs:</p>
<ul>
<li>tiszta;</li>
<li>molyhos rétegétől megtisztított;</li>
<li>belül is egészséges;</li>
<li>megfelelően aprított;</li>
<li>pépes vagy finomra darált;</li>
<li>nem tartalmaz rothadt vagy penészes részeket;</li>
<li>könnyen továbbítható az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "A birscefre megfelelő állaga",
    mit: `<p>Ellenőrizd, hogy a feldolgozott birsből megfelelően homogén, jól kezelhető cefre keletkezett-e.</p>
<p>A birs magas pektintartalma miatt különösen fontos, hogy ne maradjon túl sűrű, nehezen keverhető gyümölcsmassza az erjesztőedényben.</p>`,
    miert: `<p>A birs rendkívül pektindús, kemény gyümölcs. A megfelelő aprítás után is kialakulhat:</p>
<ul>
<li>sűrű, pépes állag;</li>
<li>ragacsos cefre;</li>
<li>nehezen keverhető massza;</li>
<li>nehezen szivattyúzható közeg.</li>
</ul>
<p>A túl sűrű cefre akadályozhatja az élesztő egyenletes munkáját, és megnehezítheti a hőmérséklet ellenőrzését, valamint a későbbi feldolgozást. A birsnél ezért a finom aprítás és a pektinbontás különösen fontos.</p>`,
    hogyan: s => `<ol>
<li>Ellenőrizd, hogy a birs megfelelően finomra lett-e darálva.</li>
<li>Keverd át a cefrét.</li>
<li>Vizsgáld meg, hogy mennyire homogén.</li>
<li>Ellenőrizd, hogy a cefre szivattyúzható vagy legalább jól keverhető-e.</li>
<li>Ha túlságosan sűrű, mérlegeld a megfelelő pektinbontó enzim alkalmazását.</li>
<li>Ha az enzimkezelés után is túl sűrű, mérlegeld a megfelelő mennyiségű ivóvíz hozzáadását.</li>
<li>Víz hozzáadása esetén mindig dokumentáld a mennyiséget, és számolj azzal, hogy a cukorkoncentráció csökken.</li>
</ol>
<p>A Madarasi birspálinka hivatalos termékleírása lehetővé teszi ivóvíz hozzáadását a megfelelő cefreállag elérése érdekében. Ez azonban nem jelenti azt, hogy minden birscefrét automatikusan hígítani kell.</p>` +
      (s.followups.quinceConsistency ? `<p><b>A saját válaszod szerint a cefréd:</b> ${s.followups.quinceConsistency.toLowerCase()}${s.followups.quinceWater ? `; víz hozzáadása — ${s.followups.quinceWater.toLowerCase()}${s.followups.quinceWaterAmount ? ` (${escapeHtml(s.followups.quinceWaterAmount)})` : ""}` : ""}.</p>` : ""),
    mire: `<ul>
<li>A túl sűrű cefre nehezen keverhető.</li>
<li>A túl híg cefre csökkentett természetes cukorkoncentrációt eredményezhet.</li>
<li>A víz hozzáadása befolyásolja az alkoholképződés várható mértékét.</li>
<li>Az enzimkezelés után is vizsgáld meg az állagot.</li>
<li>Ne adj automatikusan nagy mennyiségű vizet.</li>
<li>Kizárólag ivóvíz minőségű vizet használj.</li>
<li>A víz hozzáadása után ismét ellenőrizd a cefre cukortartalmát és pH-ját.</li>
</ul>`,
    honnan: `<p>A megfelelő birscefre:</p>
<ul>
<li>finomra darált;</li>
<li>homogén;</li>
<li>jól keverhető;</li>
<li>megfelelően folyós;</li>
<li>nem tartalmaz nagy, feldolgozatlan gyümölcsdarabokat;</li>
<li>megfelelően továbbítható az erjesztőedénybe.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Mi az a pektin, és miért különösen fontos a birsnél?",
    mit: "<p>A birscefre magas pektintartalma miatt különösen nagy figyelmet fordíts a pektinbontásra. Vizsgáld meg a cefre állagát, és válassz megfelelő, gyümölcspéphez alkalmas enzimes kezelést.</p>",
    miert: `<p>A pektin a gyümölcs sejtfalának egyik természetes összetevője, és a birsben kifejezetten magas a mennyisége. A pektin:</p>
<ul>
<li>hozzájárul a kemény gyümölcsszerkezethez;</li>
<li>megköti a vizet;</li>
<li>sűrűvé és ragacsossá teszi a cefrét;</li>
<li>nehezíti a lé feltárását;</li>
<li>lassíthatja a gyümölcshús feldolgozását;</li>
<li>megnehezítheti az erjedő cefre kezelését.</li>
</ul>
<p>A pektin megfelelő bontása javíthatja a cefre kezelhetőségét, és segítheti a cukrok, valamint az aromaanyagok feltárását. A Nagykunsági Birspálinka hivatalos termékleírása kifejezetten megemlíti az aromaanyagok és cukrok feltárására, valamint a pektin bontására alkalmas enzimek használatát.</p>`,
    hogyan: s => `<ol>
<li>Először ellenőrizd a birscefre állagát.</li>
<li>Válassz birs vagy kemény, magas pektintartalmú gyümölcs kezelésére alkalmas enzimkészítményt.</li>
<li>Ellenőrizd a termék enzimaktivitását és felhasználási területét.</li>
<li>A megfelelő adagolást az aktuális gyártói termékismertető alapján határozd meg.</li>
<li>Az enzimet a gyártói előírás szerint készítsd elő.</li>
<li>Add a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
<li>Ellenőrizd a cefre állagának változását.</li>
</ol>
<p>Hogy egy pektinbontó enzim metanolcsökkentő hatású-e, az a pontos enzimösszetételtől függ — ezt az aktuális gyártói dokumentációban külön kell ellenőrizni.</p>` +
      (s.followups.quincePectin ? `<p><b>A saját válaszod:</b> pektinbontó használata — ${s.followups.quincePectin.toLowerCase()}${s.followups.quincePectinDetail ? ` (${escapeHtml(s.followups.quincePectinDetail)})` : ""}.</p>` : ""),
    extra: {
      label: "Fontos: a pektinbontó enzim és a metanol kapcsolata",
      text: `<p>A különböző pektinbontó készítmények eltérő enzimaktivitással rendelkeznek. Egyes pektinbontó aktivitások a pektin metilészter-kötéseinek bontásán keresztül metanolt szabadíthatnak fel, más enzimek — például bizonyos pektin-lyázok — eltérő mechanizmussal működnek.</p>
<p>A tudományos kutatások szerint a megfelelően kiválasztott pektin-lyáz alkalmazása bizonyos birscefréknél csökkentheti a metanolképződést. Ez azonban nem jelenti azt, hogy bármelyik kereskedelmi pektinbontó ugyanilyen hatással rendelkezik — ezért fontos az enzimkészítmény pontos típusa és gyártói dokumentációja.</p>`
    },
    mire: `<ul>
<li>A birs magas pektintartalma miatt az enzimkezelés különösen hasznos lehet.</li>
<li>Ne adagolj automatikusan többszörös enzimdózist.</li>
<li>Az adagolás nem attól lesz megfelelő, hogy minél több enzimet használsz.</li>
<li>A különböző készítmények nem felcserélhetők.</li>
<li>A pektinbontó nem helyettesíti a megfelelő darálást.</li>
<li>Nem minden enzim csökkenti a metanoltartalmat.</li>
<li>A metanoltartalom a kész párlatban laboratóriumi vizsgálattal ellenőrizhető.</li>
</ul>`,
    honnan: `<p>A megfelelő enzimkezelés után:</p>
<ul>
<li>csökkenhet a cefre viszkozitása;</li>
<li>könnyebbé válhat a keverés;</li>
<li>folyósabbá válhat a gyümölcsmassza;</li>
<li>könnyebben feltáródhat a gyümölcshús;</li>
<li>javulhat az erjesztőedénybe történő betöltés és a cefre kezelhetősége.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Az erjesztés előkészítése – pH, cukortartalom és hőmérséklet",
    mit: `<p>Az erjesztés előtt mérd meg a birscefre pH-értékét és szárazanyag-tartalmát, ellenőrizd az állagát és a hőmérsékletét.</p>
<p>A birsnél a pektintartalom mellett a megfelelő savvédelem is fontos.</p>`,
    miert: `<p>A birs cukortartalma nem feltétlenül magas. A Nagykunsági Birspálinka hivatalos dokumentációja legalább 12 refrakciós százalékos szárazanyag-tartalmat és átlagosan 7–13% közötti cukortartalmat említ. A megfelelő érettség és cukortartalom fontos a későbbi alkoholképződés szempontjából.</p>
<p>A pH befolyásolja az élesztő működését, a mikrobiológiai stabilitást, a nem kívánt baktériumok elszaporodásának kockázatát és a cefre tárolhatóságát.</p>
<p>A Nagykunsági Birspálinka hivatalos termékleírása <b>2,8–3,5</b> közötti optimális cefre-pH-t határoz meg. A Madarasi birspálinka dokumentációja ennél szűkebb, <b>3,0–3,2</b> körüli célértéket alkalmaz. Ezek meghatározott termékleírásokból származó technológiai értékek, nem minden birscefrére automatikusan érvényes kötelező beállítások.</p>`,
    hogyan: s => `<h4>1. Szárazanyag-tartalom és cukortartalom mérése</h4>
<ol>
<li>Vegyél reprezentatív mintát.</li>
<li>Ha szükséges, megfelelő módon nyerd ki a gyümölcs levét.</li>
<li>Mérd meg a refrakciós értéket.</li>
<li>Jegyezd fel az eredményt.</li>
</ol>
<p>A refrakciós érték nem mindig azonos a tiszta fermentálható cukortartalommal, ezért a mért értéket technológiai tájékoztatóként kezeld.</p>` +
      (numVal(s.followups.quinceBrix) !== null ? `<p><b>A saját méréseid:</b> ${fmtNum(numVal(s.followups.quinceBrix))}% Brix.</p>` : "") + `
<h4>2. pH-mérés</h4>
<p>Mérd meg a cefre pH-értékét kalibrált pH-mérővel. A Nagykunsági technológia 2,8–3,5 közötti cefre-pH-t ír le. Ha a pH megfelelő, ne adj hozzá automatikusan savat.</p>` +
      (s.followups.quincePh ? `<p><b>A saját válaszod:</b> ${quincePhText(s)}.</p>` : "") + `
<h4>3. Savbeállítás</h4>
<p>Ha a mért pH a választott technológiai céltartomány fölött van, mérlegeld a savkorrekciót.</p>
<ul>
<li>Kizárólag élelmiszeripari célú savat használj.</li>
<li>A savat a gyártó útmutatója alapján készítsd elő.</li>
<li>Kis lépésekben adagolj.</li>
<li>Minden adagolás után keverd el.</li>
<li>Ismételd meg a pH-mérést.</li>
</ul>
<p>Ne állíts be automatikus savmennyiséget kizárólag a gyümölcs tömege alapján.</p>
<h4>4. Hőmérséklet ellenőrzése</h4>
<p>A Nagykunsági Birspálinka technológiája 18–22 °C-os, a Madarasi birspálinka dokumentációja 16–22 °C-os irányított erjesztést ír le. Általános kiindulási támpontként a <b>18–22 °C</b> javasolt — a pontos hőmérsékletet az adott élesztő és technológia szerint válaszd meg.</p>
<h4>5. Erjesztőedény előkészítése</h4>
<ul>
<li>Az edény legyen tiszta és élelmiszeripari felhasználásra alkalmas.</li>
<li>A cefrét ne töltsd teljesen tele.</li>
<li>Hagyj megfelelő szabad helyet.</li>
<li>Biztosíts megfelelő gázelvezetést.</li>
<li>Használj kotyogót vagy vízzáras rendszert.</li>
<li>Gondoskodj a szén-dioxid biztonságos elvezetéséről.</li>
</ul>`,
    mire: `<ul>
<li>A pH-t mindig mérd, ne íz alapján becsüld.</li>
<li>A refrakciós érték nem azonos automatikusan a tiszta cukortartalommal.</li>
<li>A pH-mérőt kalibráld.</li>
<li>A savat fokozatosan adagold.</li>
<li>Ne használj háztartási vagy ismeretlen eredetű savat.</li>
<li>A hőmérsékletet a cefre belsejében is ellenőrizd.</li>
<li>A túl sűrű cefre miatt különösen fontos a keverhetőség ellenőrzése.</li>
<li>Ha vizet adtál hozzá, ismételd meg a méréseket.</li>
</ul>`,
    honnan: `<p>Az erjesztés előkészítése megfelelő, ha:</p>
<ul>
<li>a szárazanyag-tartalom mérve van;</li>
<li>a pH-érték dokumentált;</li>
<li>a savkorrekció indokolt, vagy nem szükséges;</li>
<li>a cefre hőmérséklete megfelelő;</li>
<li>az edény tiszta;</li>
<li>a gázelvezetés biztosított;</li>
<li>a cefre megfelelően keverhető.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Fajélesztő és élesztőtápanyag",
    mit: "<p>A birscefre erjesztéséhez válassz megfelelő, gyümölcscefrékhez alkalmas fajélesztőt. Szükség esetén egészítsd ki az élesztő tápanyagellátását.</p>",
    miert: `<p>A birs beltartalmi értékei és kemény, magas pektintartalmú szerkezete miatt az erjesztés megfelelő előkészítése különösen fontos. A fajélesztő:</p>
<ul>
<li>segítheti az erjedés gyorsabb indulását;</li>
<li>egyenletesebbé teheti az erjedési folyamatot;</li>
<li>javíthatja a cukrok megfelelő kierjedésének esélyét;</li>
<li>hozzájárulhat a tiszta, gyümölcsös aromaprofil kialakulásához.</li>
</ul>
<p>Az élesztő megfelelő működéséhez elegendő tápanyagra is szükség van. A Nagykunsági Birspálinka hivatalos technológiai leírása kifejezetten megemlíti a préselt vagy szárított élesztő, valamint az élesztő számára szükséges tápsó használatát.</p>`,
    hogyan: `<h4>Fajélesztő alkalmazása</h4>
<p>Olyan fajélesztőt válassz, amely az aktuális gyártói dokumentáció alapján alkalmas a birscefre erjesztésére. A rehidratálást mindig az aktuális gyártói útmutató alapján végezd. Általános folyamat:</p>
<ol>
<li>Készítsd elő az előírt mennyiségű vizet.</li>
<li>Ellenőrizd a hőmérsékletét.</li>
<li>Add hozzá az élesztőt a gyártói előírás alapján.</li>
<li>Hagyd megfelelő ideig rehidratálódni.</li>
<li>Kerüld a nagy hőmérséklet-különbséget a cefre és az élesztőoldat között.</li>
<li>Add az előkészített élesztőt a cefréhez.</li>
<li>Keverd el egyenletesen.</li>
</ol>
<h4>Élesztőtápanyag alkalmazása</h4>
<p>Komplex élesztőtápanyag használata indokolt lehet:</p>
<ul>
<li>alacsonyabb természetes tápanyagellátású alapanyagnál;</li>
<li>magasabb cukortartalom esetén;</li>
<li>lassan induló erjedésnél;</li>
<li>korábbi erjedési problémák esetén;</li>
<li>ha az alapanyag vizsgálata alapján szükséges a pótlás.</li>
</ul>
<p>Az adagolást és az időzítést mindig a termék aktuális gyártói dokumentációja alapján határozd meg.</p>`,
    mire: `<ul>
<li>Ne adagolj automatikusan nagy mennyiségű tápanyagot.</li>
<li>Ne használj találomra élesztőmennyiséget.</li>
<li>Tartsd be a rehidratálás előírásait.</li>
<li>Kerüld a hirtelen hőmérséklet-különbséget.</li>
<li>A fajélesztő és a tápanyag különböző feladatot lát el.</li>
<li>Ne próbáld a sűrű cefre problémáját további élesztővel megoldani.</li>
<li>A megfelelő feltárás és pektinbontás továbbra is fontos.</li>
</ul>`,
    honnan: `<p>A megfelelően előkészített erjedésnél:</p>
<ul>
<li>az élesztő megfelelően rehidratált;</li>
<li>egyenletesen elkeveredett a cefrében;</li>
<li>a hőmérséklet megfelelő;</li>
<li>a pH megfelelő;</li>
<li>a tápanyagpótlás indokolt;</li>
<li>az erjedés fokozatosan elindul.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "Mit figyelj erjedés közben?",
    mit: "<p>Az erjedés alatt naponta ellenőrizd a birscefre hőmérsékletét, aktivitását, illatát, állagát és felszíni állapotát.</p>",
    miert: `<p>A birs magas pektintartalma miatt a cefre az erjedés során is sűrű maradhat. A megfelelő enzimkezelés és az egyenletes erjedés fontos a jó feldolgozhatóság szempontjából. A folyamat során:</p>
<ul>
<li>az élesztő alkoholt és szén-dioxidot termel;</li>
<li>hő képződik;</li>
<li>a cefre felszínén gyümölcsbunda alakulhat ki;</li>
<li>az erjedési aktivitás fokozatosan változik;</li>
<li>a cukortartalom folyamatosan csökken.</li>
</ul>
<p>A Nagykunsági Birspálinka technológiája az erjedés közben a hőmérséklet ellenőrzését és az állandó hőmérséklet fenntartását írja elő.</p>`,
    hogyan: `<p>Naponta ellenőrizd a következőket:</p>
<ol>
<li><b>Hőmérséklet:</b> mérd meg a cefre belső hőmérsékletét. A Nagykunsági technológia 18–22 °C-os erjesztést alkalmaz.</li>
<li><b>Erjedési aktivitás:</b> figyeld a kotyogást, a buborékképződést, a habzást és a cefre felszínét.</li>
<li><b>Bunda kialakulása:</b> ha összefüggő gyümölcsréteg alakul ki, ellenőrizd az állapotát, szükség esetén higiénikusan, kíméletesen keverd vissza, törekedj arra, hogy a gyümölcsrészek megfelelően érintkezzenek a folyadékkal, és kerüld a felesleges levegőbevitelt.</li>
<li><b>Cefreállag:</b> figyeld, hogy javult-e a keverhetőség, megfelelően működött-e az enzimes kezelés, és nem alakult-e ki túlzottan sűrű, ragacsos állag.</li>
<li><b>Illat:</b> a cefre illata legyen tiszta, intenzív, a birsre és az erjedésre jellemző. Figyelj az ecetes, penészes, rothadó vagy egyéb szokatlan szagokra.</li>
<li><b>pH:</b> szükség esetén ismételd meg a pH-mérést.</li>
<li><b>Cukortartalom:</b> az erjedés előrehaladását megfelelő méréssel kövesd. A Brix-refraktométer alkoholt tartalmazó erjedő cefrében nem ad közvetlenül megbízható cukorértéket.</li>
<li><b>Dokumentálás:</b> vezess egyszerű erjedési naplót — dátum, hőmérséklet, pH, cukortartalom vagy maradékcukor, erjedési aktivitás, illat, bunda állapota, cefreállag, esetleges beavatkozások.</li>
</ol>`,
    mire: `<h4>Lassú vagy elmaradó erjedés</h4>
<p>Lehetséges okok: nem megfelelő hőmérséklet; nem megfelelő pH; nem megfelelő élesztő-előkészítés; tápanyaghiány; túlzottan sűrű cefre; nem megfelelő gyümölcsfeltárás.</p>
<h4>A cefre nem válik folyósabbá</h4>
<p>Lehetséges okok: nem megfelelő aprítás; nem megfelelő enzimkészítmény vagy enzimmennyiség; túl magas pektintartalom; nem megfelelő keverés. Ellenőrizd az aprítási és enzimes kezelési folyamatot, és ne adagolj automatikusan újabb enzimet a gyártói előírás ellenőrzése nélkül.</p>
<h4>Túlzott habzás</h4>
<p>Ellenőrizd az edény töltöttségét, a gázelvezetést és az erjedési aktivitást. Habzásgátlót csak indokolt esetben használj, a termék előírása szerint.</p>
<h4>Ecetes vagy rothadó illat</h4>
<p>Minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyagokkal megoldani.</p>
<h4>Penészesedés</h4>
<p>Ha penészt észlelsz, ne folytasd automatikusan az erjesztést. A tétel szakmai elbírálást igényel.</p>`,
    honnan: `<p>Az egészségesen erjedő birscefre:</p>
<ul>
<li>egyenletes aktivitást mutat;</li>
<li>hőmérséklete ellenőrzött;</li>
<li>pH-értéke megfelelő;</li>
<li>állaga megfelelően kezelhető;</li>
<li>illata tiszta, birsre jellemző és erjedésre jellemző;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>fokozatosan csökken a maradékcukor-tartalma.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "Honnan tudod, hogy kész az erjedés?",
    mit: "<p>Ellenőrizd, hogy a birscefre valóban kierjedt-e. Ne kizárólag a kotyogás megszűnéséből vagy az erjedés eltelt napjainak számából indulj ki.</p>",
    miert: `<p>A kotyogás megszűnése önmagában nem bizonyítja a teljes kierjedést. Előfordulhat, hogy:</p>
<ul>
<li>az erjedés lelassult;</li>
<li>a cefre hőmérséklete megváltozott;</li>
<li>a gázelvezetés nem megfelelő;</li>
<li>a cefre még tartalmaz fermentálható cukrot.</li>
</ul>
<p>A birs magas pektintartalma és a sűrű cefre miatt különösen fontos az erjedés megfelelő ellenőrzése. A Nagykunsági Birspálinka dokumentációjának ellenőrzési pontjai: <b>5–10% V/V alkoholtartalom</b> és <b>5 g/liternél kisebb maradékcukor-tartalom</b>. Ezek az adott földrajzi árujelző technológiai ellenőrzési értékei, nem minden birscefrére kötelező általános követelmények.</p>`,
    hogyan: `<ol>
<li>Figyeld meg, megszűnt-e az aktív gázképződés.</li>
<li>Ellenőrizd a cefre illatát.</li>
<li>Vizsgáld meg, érzékelhető-e még jelentős édesség.</li>
<li>Végezz megfelelő maradékcukor-mérést.</li>
<li>Ismételd meg a mérést később, hogy stabil értéket mutat-e.</li>
<li>Az eredményt a teljes cefre állapotával együtt értékeld.</li>
</ol>
<p>A maradékcukor ellenőrzésére megfelelő laboratóriumi vagy más, az alkoholt tartalmazó erjedő közeghez alkalmas módszert használj.</p>
<p><b>Fontos a mérőeszközöknél:</b> a Brix-refraktométer alkoholt tartalmazó erjedő cefrében már nem ad közvetlenül megbízható maradékcukor-értéket. A refraktométer elsősorban az erjedés előtti alapanyag cukortartalmának becslésére alkalmas.</p>`,
    mire: `<ul>
<li>A kotyogás megszűnése nem elegendő bizonyíték.</li>
<li>Az édes íz maradék fermentálható cukorra utalhat.</li>
<li>A sűrű cefréből vett minta legyen reprezentatív.</li>
<li>Ne használj egyetlen mérési adatot a teljes tétel megítélésére.</li>
<li>Ne állíts be minden birscefrére azonos erjedési időt.</li>
<li>A birs erjedése a gyümölcs beltartalmi értékeitől, a hőmérséklettől, a pH-tól, az élesztőtől és az enzimes kezeléstől is függ.</li>
</ul>
<p>A Nagykunsági Birspálinka dokumentációja <b>10–30 napos</b> optimális erjedési időt jelöl meg — a birscefre erjedése tehát hosszabb lehet, mint sok más gyümölcsé. Az időtartam azonban nem helyettesíti a kierjedés mérését.</p>`,
    honnan: `<p>A kierjedésre utalhat:</p>
<ul>
<li>az aktív gázképződés megszűnése;</li>
<li>az édesség eltűnése;</li>
<li>alacsony maradékcukor-tartalom;</li>
<li>stabil mérési eredmények;</li>
<li>tiszta, birsre jellemző erjedési illat;</li>
<li>megfelelően ellenőrzött cefreállapot.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Kierjedt birscefre — mi történik ezután?",
    mit: "<p>A kierjedt birscefrét lehetőleg mielőbb dolgozd fel és készítsd elő a lepárlásra.</p>",
    miert: `<p>A kierjedt cefre már nem rendelkezik az aktív erjedés teljes mikrobiológiai védelmével. A hosszú ideig tárolt cefrében:</p>
<ul>
<li>oxidációs folyamatok indulhatnak;</li>
<li>ecetsavbaktériumok szaporodhatnak el;</li>
<li>romolhatnak az aromák;</li>
<li>nem kívánt íz- és illatanyagok alakulhatnak ki.</li>
</ul>
<p>A birscefre magas pektintartalma és sűrű állaga miatt a megfelelő tárolás különösen fontos. A Nagykunsági Birspálinka hivatalos termékleírása a kierjedt cefre mielőbbi lepárlását írja elő. Ha a lepárlás késik, minél alacsonyabb hőmérsékletet, vízzár alkalmazását, a tartályok lehetőség szerinti telítését és élelmiszeripari minősítésű tartályok használatát írja le.</p>`,
    hogyan: `<ol>
<li>Ellenőrizd a teljes kierjedést.</li>
<li>Ellenőrizd a maradékcukor-tartalmat.</li>
<li>Vizsgáld meg a cefre illatát.</li>
<li>Ellenőrizd, hogy a cefre megfelelően kezelhető-e.</li>
<li>Készítsd elő a lepárlóberendezést.</li>
<li>A kierjedt cefrét lehetőleg mielőbb dolgozd fel.</li>
<li>Ha nem tudod azonnal lepárolni, biztosíts megfelelő tárolást.</li>
<li>Használj megfelelően lezárt, élelmiszeripari célú edényt.</li>
<li>Korlátozd a levegő bejutását.</li>
<li>Törekedj alacsony, stabil tárolási hőmérsékletre.</li>
<li>Ellenőrizd rendszeresen a tárolt cefre állapotát.</li>
</ol>`,
    mire: `<ul>
<li>Ne hagyd a kierjedt cefrét hosszú ideig nyitott edényben.</li>
<li>Ne tárold meleg helyen.</li>
<li>Kerüld a felesleges levegőbevitelt.</li>
<li>Ne hagyatkozz kizárólag a kotyogás megszűnésére.</li>
<li>A cefrét ne tárold hosszú ideig a lepárlás előtt.</li>
<li>A sűrű birscefre kezelhetőségét tárolás előtt is ellenőrizd.</li>
<li>Ha ecetes, rothadó vagy penészes szagot tapasztalsz, ne tekintsd automatikusan megfelelőnek a cefrét.</li>
</ul>`,
    honnan: `<p>A lepárlásra előkészített birscefre:</p>
<ul>
<li>megfelelően kierjedt;</li>
<li>maradékcukor-tartalma alacsony;</li>
<li>tiszta, intenzív birsre jellemző erjedési illatú;</li>
<li>nem penészes;</li>
<li>nem mutat erős ecetes vagy rothadó szagot;</li>
<li>megfelelően lezárt és tárolt;</li>
<li>jól kezelhető és feldolgozható.</li>
</ul>`,
    ezutanKey: null
  }
];

function quinceProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    daralas: "Nem tudod megfelelően ledarálni a birset",
    suru: "Túl sűrű, ragacsos a birscefréd",
    folyosodik: "Nem folyósodik a cefre",
    nemindul: "Nem indul az erjedés",
    megallt: "Megállt az erjedés",
    bunda: "Vastag bunda alakult ki a cefre tetején",
    belso: "Penészes vagy hibás a birs belseje",
    fanyar: "Kellemetlen, fanyar vagy csípős íz",
    habzik: "Túlzottan habzik a birscefréd",
    szag: "Furcsa szaga van a birscefrédnek",
    nemtudomkesz: "Nem tudod, hogy kierjedt-e"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = quincePhBand(s);

  if (p === "daralas") {
    checks = [
      `Daráló: <b>${nv(f.quinceGrinding)}</b>`,
      `Darabméret: <b>${nv(f.quincePieces)}</b>`,
      `Keménység: <b>${nv(f.quinceHardness)}</b>`,
      `Ipari daráló elérhető: <b>${nv(f.quinceIndustrial)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő daráló, túl nagy gyümölcsdarabok, nem megfelelő előkészítés, valamint a birs természetes keménysége.");
    if (f.quincePieces === "Egészben próbálom darálni" || f.quincePieces === "Félbe vágom") g.push("Vágd a birset kisebb darabokra — legalább negyedekre — a darálás előtt.");
    if (quinceBadGrinding(s)) g.push("Ne próbáld nem erre készült eszközzel vagy kézzel erőltetni a darálást: kemény gyümölcs feldolgozására alkalmas berendezés kell.");
    if (f.quinceIndustrial === "Igen") g.push("Ha van lehetőséged ipari vagy nagyobb teljesítményű daráló használatára, élj vele — a birsnél ez sokat számít.");
    g.push("Törekedj finom, homogén állagra.");
  }

  else if (p === "suru") {
    checks = [
      `Aprítás: <b>${nv(f.quinceGrinding)}</b>`,
      `Pektinbontó: <b>${nv(f.quincePectin)}${f.quincePectinDetail ? " — " + escapeHtml(f.quincePectinDetail) : ""}</b>`,
      `Víz hozzáadása: <b>${nv(f.quinceWater)}${f.quinceWaterAmount ? " — " + escapeHtml(f.quinceWaterAmount) : ""}</b>`,
      `Keverhetőség: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("Lehetséges okok: magas természetes pektintartalom, nem megfelelő aprítás, elégtelen enzimes kezelés, túl kevés folyadék a cefrében.");
    g.push("Ellenőrizd az aprítás minőségét.");
    if (f.quincePectin !== "Igen") g.push("Vizsgáld meg a megfelelő pektinbontó alkalmazását, a gyártói előírás szerinti adagolással (04. fejezet).");
    else g.push("Már használtál pektinbontót — ne adagolj automatikusan többet; ellenőrizd a termék előírását és az alkalmazás körülményeit.");
    g.push("Ha az enzimkezelés után is túl sűrű, mérlegelheted ivóvíz hozzáadását — ellenőrzött mennyiségben, dokumentálva. A víz csökkenti a cukorkoncentrációt, ezért utána mérd újra a cukortartalmat és a pH-t.");
    g.push("Nagy mennyiségű enzimet vagy vizet ne adj hozzá automatikusan.");
  }

  else if (p === "folyosodik") {
    checks = [
      `Pektinbontó: <b>${nv(f.quincePectin)}${f.quincePectinDetail ? " — " + escapeHtml(f.quincePectinDetail) : ""}</b>`,
      `Mikor adtad hozzá: <b>${nv(f.pectinWhen)}</b>`,
      `Hőmérséklet a kezeléskor: <b>${nv(f.pectinTemp)}</b>`,
      `Elkeverés: <b>${nv(f.pectinMixed)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő enzimaktivitás vagy adagolás, túl nagy gyümölcsdarabok, nem megfelelő keverés vagy nagyon magas pektintartalom.");
    if (f.quincePectin === "Nem" || f.pectinWhen === "Nem adtam hozzá") g.push("Nem alkalmaztál pektinbontót — a birs magas pektintartalma miatt ez lehet az ok (04. fejezet).");
    if (f.pectinWhen === "Ma") g.push("Az enzimet ma adtad hozzá — a hatáshoz idő kell; a termékismertető szerinti hatásidőt várd ki.");
    if (f.pectinMixed === "Részben" || f.pectinMixed === "Nem") g.push("Az enzimet egyenletesen el kell keverni a teljes cefremennyiségben.");
    if (f.pectinTemp === "18 °C alatt") g.push("Hideg cefrében az enzim lassabban működhet — nézd meg a termékismertetőben az alkalmazási hőmérsékletet.");
    g.push("Ellenőrizd az enzim termékismertetőjét és az alkalmazási körülményeket. Ne adagolj automatikusan újabb mennyiséget.");
  }

  else if (p === "nemindul") {
    checks = [
      `Mikor készült a cefre: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${quincePhText(s)}</b>`,
      `Fajélesztő: <b>${nv(f.diagYeast)}</b>`,
      `Élesztőtápanyag: <b>${nv(f.diagNutrient)}</b>`,
      `Cefre állaga: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("Lehetséges okok: nem megfelelő hőmérséklet vagy pH, élesztő-előkészítési probléma, tápanyaghiány, túlságosan sűrű cefre vagy nem megfelelő gyümölcsfeltárás.");
    g.push("Mérési adatok nélkül ne adj automatikusan újabb élesztőt vagy tápanyagot.");
    if (f.diagTemp === "18 °C alatt") g.push("A cefréd 18 °C alatt van — a Nagykunsági technológia 18–22 °C-os erjesztést ír le.");
    if (band === "high") g.push("A pH 3,5 fölött van — a savvédelem nem megfelelő; indokolt esetben fokozatos savkorrekció mérlegelhető.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túl savas közeg akadályozhatja az élesztőt.");
    if (band === null) g.push("Mérd meg a cefre pH-ját kalibrált pH-mérővel.");
    if (quinceVeryThick(s)) g.push("A cefre nagyon sűrű — ez önmagában akadályozhatja az élesztő egyenletes munkáját. A sűrűség problémáját ne több élesztővel próbáld megoldani (03–04. fejezet).");
    if (f.diagYeast === "Igen, de rehidratálás nélkül") g.push("A fajélesztőt az aktuális gyártói útmutató szerint rehidratálni kell.");
    if (f.diagYeast === "Nem") g.push("Nem használtál fajélesztőt — kontrolláltabb indításhoz gyümölcscefréhez alkalmas fajélesztő javasolt.");
  }

  else if (p === "megallt") {
    checks = [
      `Erjedés indulása: <b>${nv(f.diagStart)}</b>`,
      `Mióta nincs aktivitás: <b>${nv(f.diagDays)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${quincePhText(s)}</b>`,
      `Édesség: <b>${nv(f.diagSweet)}</b>`,
      `Maradékcukor: <b>${nv(f.diagSugar)}</b>`,
      `Pektinbontó: <b>${nv(f.quincePectin)}</b>`
    ];
    g.push("Ellenőrizd a hőmérsékletet, a pH-t, a cefre állagát és a maradékcukrot. Ne adagolj automatikusan újabb élesztőt vagy enzimet.");
    if (f.diagTemp === "18 °C alatt" || f.diagTemp === "22 °C felett") g.push("A hőmérséklet kívül esik a 18–22 °C-os támponton — ez lassíthatja vagy leállíthatja az erjedést.");
    if (band === "low") g.push("A pH 2,8 alatt van — a túl savas közeg is lehet az oka.");
    if (f.quincePectin === "Nem") g.push("Nem használtál pektinbontót — ha a cefre sűrű, a nehezen feltáruló gyümölcshús is lassíthatja az erjedést.");
    if (f.diagSweet === "Nem" && f.diagSugar === "Igen, alacsony") g.push("Nem édes és alacsony a maradékcukor — lehet, hogy a cefre valójában kierjedt (08. fejezet).");
    if (f.diagSugar === "Nem mértem") g.push("Végezz maradékcukor-mérést alkoholos közeghez alkalmas módszerrel. A Brix-refraktométer itt nem ad megbízható értéket.");
    g.push("Ne feledd: a birs erjedése hosszabb lehet — a Nagykunsági dokumentáció 10–30 napot jelöl meg.");
  }

  else if (p === "bunda") {
    checks = [
      `A réteg vastagsága: <b>${nv(f.bundaThick)}</b>`,
      `Mióta van a felszínen: <b>${nv(f.bundaSince)}</b>`,
      `Keverés gyakorisága: <b>${nv(f.bundaStir)}</b>`,
      `Erjedési aktivitás: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("Ellenőrizd a felszíni réteget, szükség esetén higiénikusan, kíméletesen keverd vissza, és kerüld a felesleges levegőbevitelt.");
    if (f.bundaStir === "Ritkábban" || f.bundaStir === "Még nem kevertem") g.push("Ritkán vagy egyáltalán nem kevertél — ne hagyd, hogy a felszíni réteg tartósan elkülönüljön.");
    if (f.bundaThick === "Kiszáradt, kemény réteg") g.push("A kiszáradt bundát visszakeverés előtt alaposan nézd meg és szagold meg. Ha penészt vagy rothadó szagot észlelsz, ne keverd vissza: a tétel szakmai elbírálást igényel.");
    g.push("Ellenőrizd az illatot és a cefre állapotát.");
  }

  else if (p === "belso") {
    checks = [
      `Felvágtad a gyümölcsöt: <b>${nv(f.quinceCut)}</b>`,
      `Penész a magház körül: <b>${nv(f.quinceCoreMold)}</b>`,
      `Elszíneződés a gyümölcshúsban: <b>${nv(f.quinceFleshSpot)}</b>`,
      `Érintett mennyiség: <b>${nv(f.quinceAffected)}</b>`
    ];
    if (f.quinceCut === "Nem" || f.quinceCut === "Néhányat") g.push("Vágd fel a gyümölcsöket, és ellenőrizd a belsejüket — a magház körüli penészesedés kívülről nem látszik.");
    g.push("A penészes és rothadt részeket távolítsd el.");
    if (f.quinceCoreMold === "Igen" || f.quinceFleshSpot === "Igen") g.push("A súlyosan érintett gyümölcsöt ne dolgozd fel.");
    if (f.quinceAffected === "A tétel jelentős része") g.push("<b>A tétel jelentős része érintett:</b> az ilyen alapanyag felhasználhatóságát szakmailag külön kell megítélni, mielőtt bármit tennél vele.");
    g.push("Ne próbáld a hibát adalékanyagokkal elfedni.");
  }

  else if (p === "fanyar") {
    checks = [
      `Molyhos réteg eltávolítása: <b>${nv(f.quinceFuzz)}</b>`,
      `Szösz a cefrében: <b>${nv(f.quinceFuzzAmount)}</b>`,
      `Penészes / rothadt rész: <b>${nv(f.quinceBadParts)}</b>`
    ];
    g.push("Lehetséges okok: nagy mennyiségű molyhos réteg a cefrében, hibás, belül penészes gyümölcs vagy nem megfelelő alapanyag-előkészítés.");
    if (f.quinceFuzz === "Nem tisztítottam meg" || f.quinceFuzz === "Részben távolítottam el" || f.quinceFuzzAmount === "Jelentős") g.push("A molyhos réteg nagy mennyiségben kellemetlen, fanyar vagy csípős karaktert adhat — a Madarasi termékleírás ezért írja elő az eltávolítását. Következő alkalommal alaposan tisztítsd meg a gyümölcsöt.");
    if (f.quinceBadParts === "Igen, néhány" || f.quinceBadParts === "Igen, sok") g.push("Penészes vagy rothadt rész is volt az alapanyagban — vizsgáld meg a tétel állapotát; erősen érintett tételnél szakmai elbírálás szükséges.");
    g.push("Ne próbáld automatikusan további adalékanyaggal elfedni az ízhibát.");
  }

  else if (p === "habzik") {
    checks = [
      `Szabad hely a tartályban: <b>${nv(f.foamSpace)}</b>`,
      `Mióta habzik: <b>${nv(f.foamSince)}</b>`,
      `Erjedés intenzitása: <b>${nv(f.foamIntensity)}</b>`,
      `Gázelvezetés: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Ellenőrizd a tartály töltöttségét és a gázelvezetést.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Kevesebb mint 10%") g.push("Kevés szabad helyet hagytál — a habzásnak elegendő hely kell a tartályban.");
    if (f.foamGas === "Nem, hab került a kotyogóba / eltömődött") g.push("A gázelvezetés nem működik megfelelően — ezt azonnal rendezd.");
    if (f.foamIntensity === "Nagyon heves") g.push("Nagyon heves erjedésnél ellenőrizd a hőmérsékletet is (18–22 °C).");
    g.push("Habzásgátlót csak indokolt esetben, a termék előírása szerint használj.");
  }

  else if (p === "szag") {
    checks = [`Szag jellege: <b>${nv(f.smellType)}</b>`];
    const map = {
      "Ecetes": "Az ecetes jelleg minőségi problémára utalhat. Ne próbáld automatikusan újabb segédanyaggal megoldani — csökkentsd a levegőbevitelt, ellenőrizd a zárást és a bunda állapotát.",
      "Rothadó": "Rothadó jellegű szag esetén nem ajánlunk további segédanyagot: a tétel szakmai elbírálást igényel.",
      "Kénes, záptojásra emlékeztető": "A kénes szag élesztőstresszel és tápanyaghiánnyal is összefügghet. Ellenőrizd a hőmérsékletet, a pH-t és a tápanyagellátást — mérés nélkül ne adagolj automatikusan.",
      "Oldószeres": "Az oldószeres jelleg túl magas erjedési hőmérsékletre vagy nem kívánt mikroorganizmusokra utalhat. Ellenőrizd a hőmérsékletet (18–22 °C) és a higiéniát.",
      "Egyéb": "Ha nem egyértelmű a szag jellege, néhány napig rendszeresen figyeld és dokumentáld a változást."
    };
    g.push(map[f.smellType] || "Érdemes alaposabban megfigyelni a szag jellegét.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Kotyogás: <b>${nv(f.doneBubbling)}</b>`,
      `Édesség: <b>${nv(f.doneSweet)}</b>`,
      `Maradékcukor-mérés: <b>${nv(f.doneSugar)}</b>`,
      `Erjedés ideje: <b>${nv(f.doneStart)}</b>`,
      `Hőmérséklet: <b>${nv(f.diagTemp)}</b>`,
      `Cefre állaga: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("A kierjedést megfelelő mérési adatokkal ellenőrizd, ne kizárólag a kotyogás vagy az eltelt napok alapján.");
    if (f.doneStart === "Kevesebb mint 10 napja") g.push("A birs erjedése hosszabb lehet — a Nagykunsági dokumentáció 10–30 napos optimális erjedési időt jelöl meg. Ez támpont, nem helyettesíti a mérést.");
    if (f.doneBubbling === "Igen, rendszeresen") g.push("Az edény még rendszeresen kotyog — az erjedés valószínűleg még aktív.");
    if (f.doneSweet === "Igen") g.push("Az édes íz maradék fermentálható cukorra utal — valószínűleg még nem kész.");
    if (f.doneSugar === "Igen, még magas") g.push("A mért maradékcukor még magas — ne kezdj bele a lepárlásba. A Nagykunsági támpont: 5 g/liternél kevesebb.");
    if (f.doneSugar === "Nem mértem") g.push("Végezz maradékcukor-mérést alkoholos közeghez alkalmas módszerrel; a Brix-refraktométer itt nem megbízható.");
    if (quinceThick(s)) g.push("Sűrű cefréből különösen ügyelj a reprezentatív mintavételre.");
    if (f.doneSugar === "Igen, alacsony" && f.doneSweet === "Nem" && f.doneBubbling === "Nem") g.push("A jelek együtt a kierjedésre utalnak — ha a mérés stabil, készülhetsz a lepárlásra (09. fejezet).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function quinceNotices(s) {
  const f = s.followups, out = [];
  if (f.quinceFuzz === "Nem tisztítottam meg" || f.quinceFuzz === "Részben távolítottam el") out.push({ tone: "warn", title: "⚠️ A molyhos réteg nincs (teljesen) eltávolítva",
    text: "A birs felületét borító molyhos réteg nagy mennyiségben kellemetlen, fanyar vagy csípős karaktert adhat a kész párlatnak. A feldolgozás előtt mosd meg a gyümölcsöt, és kefével vagy dörzsöléssel távolítsd el a molyhot (02. fejezet)." });
  if (f.quinceInterior === "Nem vágtam fel a gyümölcsöt" || f.quinceInterior === "Nem tudom") out.push({ tone: "info", title: "Ellenőrizd a birs belsejét",
    text: "A magház körüli penészesedés kívülről nem látszik. Vágj fel néhány gyümölcsöt, és a belül hibás, penészes részeket távolítsd el. Az egészséges magházat nem kell eltávolítani." });
  if (quinceBadGrinding(s)) out.push({ tone: "info", title: "Kemény gyümölcshöz való daráló kell",
    text: "A birs rendkívül kemény, ezért kézzel vagy nem megfelelő géppel nehéz megfelelően feltárni. Kisebb darabokra vágva, kemény gyümölcs feldolgozására alkalmas darálóval érhető el a finom, pépes állag." });
  if (quinceVeryThick(s)) out.push({ tone: "info", title: "Nagyon sűrű cefre — pektinbontás és szabályozott hígítás",
    text: (f.quincePectin === "Igen" ? "Már használtál pektinbontót — ellenőrizd a termékismertető szerinti hatásidőt és alkalmazási körülményeket, mielőtt újabb adagot adnál. " : "A birs magas pektintartalma miatt első lépésként a megfelelő pektinbontó enzim alkalmazása javasolt, a gyártói előírás szerint. ") +
      "Ha az enzimkezelés után is túl sűrű, ellenőrzött mennyiségű ivóvíz hozzáadása is lehetséges (a Madarasi termékleírás ezt megengedi) — a mennyiséget dokumentáld, és utána mérd újra a cukortartalmat és a pH-t." });
  if (quinceWaterAdded(s)) out.push({ tone: "info", title: "Vizet adtál a cefréhez",
    text: (f.quinceWaterAmount ? `Megadott mennyiség: ${escapeHtml(f.quinceWaterAmount)}. ` : "") + "A víz hozzáadása csökkenti a cefre cukorkoncentrációját és befolyásolja az alkoholkihozatalt — ezért a cukortartalmat és a pH-t ismét ellenőrizni kell. Kizárólag ivóvíz minőségű vizet használj, és ne adj hozzá automatikusan nagy mennyiséget." });
  if (f.quinceConsistency === "Túl híg") out.push({ tone: "info", title: "Túl híg a cefre",
    text: "A túl híg cefre csökkentett természetes cukorkoncentrációt eredményezhet. Ellenőrizd, nem történt-e szükségtelen hígítás, és mérd meg a cukortartalmat." });
  if (f.quincePectin === "Igen" && !quinceVeryThick(s)) out.push({ tone: "info", title: "Pektinbontót már használtál",
    text: (f.quincePectinDetail ? `Megadott adat: ${escapeHtml(f.quincePectinDetail)}. ` : "") + "Ne adagolj automatikusan többszörös dózist — az adagolás nem attól lesz megfelelő, hogy minél több enzimet használsz. A metanolra gyakorolt hatás az enzim típusától függ." });
  const band = quincePhBand(s);
  const phv = numVal(f.quincePhValue);
  if (band && ["nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `Mért pH: ${fmtNum(phv)}` : "A cefre pH-ja";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Az érték a Nagykunsági Birspálinka 2,8–3,5-ös tartományán belül van (a Madarasi dokumentáció szűkebb, 3,0–3,2 körüli célt alkalmaz). Ilyenkor nincs szükség további savra." });
    if (band === "high") out.push({ tone: "info", title: head + " — 3,5 fölött", text: "Ez a Nagykunsági tartomány (2,8–3,5) felett van. Ismételd meg a mérést, és indokolt esetben fokozatos savkorrekciót mérlegelhetsz élelmiszeripari savval, minden lépés után újramérve." });
    if (band === "low") out.push({ tone: "info", title: head + " — 2,8 alatt", text: "Ez a Nagykunsági tartomány (2,8–3,5) alatt van. Ne adj további savat, és ellenőrizd a pH-mérő kalibrálását." });
  }
  const brix = numVal(f.quinceBrix);
  if (brix !== null) out.push({ tone: "info", title: `Mért érték: ${fmtNum(brix)}% Brix`,
    text: "A Nagykunsági Birspálinka dokumentációjában legalább 12 refrakciós százalékos szárazanyag-tartalom szerepel — ez annak a termékleírásnak a követelménye, nem általános minimum. " +
      (brix < 12 ? "A mért érték ennél alacsonyabb. " : "") + "A refrakciós érték nem azonos automatikusan a tiszta fermentálható cukortartalommal, és csak az erjedés előtti állapotra vonatkozik." + (quinceWaterAdded(s) ? " Ha a mérés a víz hozzáadása előtt történt, ismételd meg." : "") });
  if (s.condition === "eretlen" && ["starting", "prep", "nemtudom"].indexOf(s.stage) > -1) out.push({ tone: "info", title: "Utóérlelés",
    text: "A még éretlen birsnél mérlegeld az utóérlelést hűvös, tiszta helyen. A Madarasi termékleírás szerint ez szükség esetén akár 5 napig is tarthat — ez nem kötelező időtartam." });
  if (s.stage === "ferjed" && ["nemtudomkesz", "megallt", "bunda"].indexOf(s.problem) === -1) out.push({ tone: "info", title: "A birs erjedése hosszabb lehet",
    text: "A Nagykunsági dokumentáció 10–30 napos optimális erjedési időt jelöl meg. Figyeld a bundát és a cefre állagát, és a kierjedést mérési adatokkal ellenőrizd." });
  return out;
}

function quinceFocusExtra(s, focus) {
  if (s.problem === "daralas") { focus.add(1); focus.add(2); }
  if (s.problem === "suru" || quinceVeryThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "folyosodik") { focus.add(3); focus.add(6); }
  if (s.problem === "belso") { focus.add(0); focus.add(1); }
  if (s.problem === "fanyar") { focus.add(1); }
  if (s.problem === "bunda") focus.add(6);
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (quinceWaterAdded(s)) { focus.add(2); focus.add(4); }
  const b = quincePhBand(s);
  if (b === "high" || b === "low") focus.add(4);
}

const QUINCE_SOURCES = [
  { t: "Nagykunsági Birspálinka – hivatalos műszaki dokumentáció", u: "https://gi.kormany.hu/download/f/b7/91000/20161013_Nagykuns%C3%A1gi%20BIRS%20p%C3%A1linka%20term%C3%A9kle%C3%ADr%C3%A1s%20m%C3%B3dos%C3%ADtott%20%28Szicsek%29%20-jav.pdf" },
  { t: "Nagykunsági Birspálinka – Európai Bizottság hivatalos termékleírása", u: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv%3AOJ.C_.2021.184.01.0019.01.ENG" },
  { t: "Madarasi Birspálinka – Európai Bizottság hivatalos műszaki dokumentációja", u: "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52021XC0531%2802%29" },
  { t: "Changes in Physicochemical and Bioactive Properties of Quince (Cydonia oblonga Mill.) and Its Products (2023)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10096434/" },
  { t: "Methanol Mitigation during Manufacturing of Fruit Spirits with Special Consideration of Novel Coffee Cherry Spirits (2021)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8125215/" },
  { t: "Bükkábrányi Birsültetvény – Birs pálinka készítése lépésről lépésre", u: "https://birs.hu/birs-palinka-keszitese-lepesrol-lepesre/" }
];

/* Gyümölcsspecifikus extra probléma-opciók az "Egyéb" elé */
function problemOptionsFor() {
  const extra = mod().extraProblems || [];
  const base = PROBLEM_OPTIONS.filter(o => o.id !== "egyeb");
  return base.concat(extra, PROBLEM_OPTIONS.filter(o => o.id === "egyeb"));
}

const MODULES = {
  apple: {
    icon: "🍎", gen: "alma", acc: "almát", ins: "almával", adj: "almás",
    conditionQ: "Milyen állapotban van az almád?",
    conditionOptions: APPLE_CONDITION_OPTIONS,
    chapters: APPLE_CHAPTERS,
    buildFollowups: (s, pid) => (APPLE_PROBLEM_FOLLOWUPS[pid] ? APPLE_PROBLEM_FOLLOWUPS[pid].slice() : []).concat(s.stage === "cefrekesz" ? [APPLE_CEFREALLAG_FOLLOWUP] : []),
    problemBlock: appleProblemBlock,
    notices: () => [],
    focusExtra: () => {},
    sources: []
  },
  pear: {
    icon: "🍐", gen: "körte", acc: "körtét", ins: "körtével", adj: "körtés",
    conditionQ: "Milyen állapotban van a körtéd?",
    conditionOptions: PEAR_CONDITION_OPTIONS,
    chapters: PEAR_CHAPTERS,
    buildFollowups: pearBuildFollowups,
    problemBlock: pearProblemBlock,
    notices: pearNotices,
    focusExtra: pearFocusExtra,
    sources: PEAR_SOURCES
  },
  plum: {
    icon: "🟣", gen: "szilva", acc: "szilvát", ins: "szilvával", adj: "szilvás",
    conditionQ: "Milyen állapotú a szilva?",
    conditionOptions: PLUM_CONDITION_OPTIONS,
    chapters: PLUM_CHAPTERS,
    buildFollowups: plumBuildFollowups,
    problemBlock: plumProblemBlock,
    notices: plumNotices,
    focusExtra: plumFocusExtra,
    sources: PLUM_SOURCES,
    extraProblems: [{ label: "Nem megfelelő a magozás", id: "magozas" }]
  },
  apricot: {
    icon: "🟠", gen: "kajszi", acc: "kajszit", ins: "kajszival", adj: "kajszis",
    conditionQ: "Milyen állapotú a kajszi?",
    conditionOptions: APRICOT_CONDITION_OPTIONS,
    chapters: APRICOT_CHAPTERS,
    buildFollowups: apricotBuildFollowups,
    problemBlock: apricotProblemBlock,
    notices: apricotNotices,
    focusExtra: apricotFocusExtra,
    sources: APRICOT_SOURCES,
    extraProblems: [{ label: "A kajszi túl gyorsan puhul vagy romlik", id: "puhul" }, { label: "Nem megfelelő a magozás", id: "magozas" }]
  },
  cherry: {
    icon: "🔴", gen: "meggy", acc: "meggyet", ins: "meggyel", adj: "meggyes",
    conditionQ: "Milyen állapotú a meggy?",
    conditionOptions: CHERRY_CONDITION_OPTIONS,
    chapters: CHERRY_CHAPTERS,
    buildFollowups: cherryBuildFollowups,
    problemBlock: cherryProblemBlock,
    notices: cherryNotices,
    focusExtra: cherryFocusExtra,
    sources: CHERRY_SOURCES,
    extraProblems: [
      { label: "A cefre túl savas", id: "savas" },
      { label: "A cefre pH-ja túl magas", id: "phmagas" },
      { label: "Vastag bunda alakult ki a cefre tetején", id: "bunda" },
      { label: "Nem megfelelő a magozás", id: "magozas" }
    ]
  },
  sweet: {
    icon: "🍒", gen: "cseresznye", acc: "cseresznyét", ins: "cseresznyével", adj: "cseresznyés",
    conditionQ: "Milyen állapotú a cseresznye?",
    conditionOptions: SWEET_CONDITION_OPTIONS,
    chapters: SWEET_CHAPTERS,
    buildFollowups: sweetBuildFollowups,
    problemBlock: sweetProblemBlock,
    notices: sweetNotices,
    focusExtra: sweetFocusExtra,
    sources: SWEET_SOURCES,
    extraProblems: [
      { label: "A cefre cukortartalma alacsony", id: "cukoralacsony" },
      { label: "A cefre pH-ja túl magas", id: "phmagas" },
      { label: "A cefre túl savas", id: "savas" },
      { label: "Vastag bunda alakult ki a cefre tetején", id: "bunda" },
      { label: "Nem megfelelő a magozás", id: "magozas" }
    ]
  },
  grape: {
    icon: "🍇", gen: "szőlő", acc: "szőlőt", ins: "szőlővel", adj: "szőlős", planWord: "szőlőcefrézési",
    conditionQ: "Milyen állapotban van a szőlő?",
    conditionOptions: GRAPE_CONDITION_OPTIONS,
    chapters: GRAPE_CHAPTERS,
    buildFollowups: grapeBuildFollowups,
    problemBlock: grapeProblemBlock,
    notices: grapeNotices,
    focusExtra: grapeFocusExtra,
    sources: GRAPE_SOURCES,
    extraProblems: [
      { label: "A szőlő cukortartalma alacsony", id: "cukoralacsony" },
      { label: "A cefre pH-ja túl magas", id: "phmagas" },
      { label: "A cefre túl savas", id: "savas" },
      { label: "A cefre túl sok szilárd részt tartalmaz", id: "szilard" },
      { label: "Vastag bunda alakult ki a cefre tetején", id: "bunda" },
      { label: "Herbális vagy keserű íz jelentkezett", id: "keseru" }
    ]
  },
  quince: {
    icon: "🌳", gen: "birs", acc: "birset", ins: "birssel", adj: "birses", planWord: "birscefrézési",
    conditionQ: "Milyen állapotban van a birs?",
    conditionOptions: QUINCE_CONDITION_OPTIONS,
    chapters: QUINCE_CHAPTERS,
    buildFollowups: quinceBuildFollowups,
    problemBlock: quinceProblemBlock,
    notices: quinceNotices,
    focusExtra: quinceFocusExtra,
    sources: QUINCE_SOURCES,
    extraProblems: [
      { label: "Nem tudom megfelelően ledarálni a birset", id: "daralas" },
      { label: "Nem folyósodik a cefre", id: "folyosodik" },
      { label: "Vastag bunda alakult ki a cefre tetején", id: "bunda" },
      { label: "Penészes vagy hibás a birs belseje", id: "belso" },
      { label: "Kellemetlen, fanyar vagy csípős íz", id: "fanyar" }
    ]
  }
};

/* =========================================================
   KÉRDÉSEK (gyümölcsfüggő szövegekkel)
   ========================================================= */
const FRUITS = ["🍎 Alma","🍐 Körte","🟣 Szilva","🟠 Kajszi","🔴 Meggy","🍒 Cseresznye","🍇 Szőlő","🌳 Birs"];

const QUESTIONS = [
  {
    tag: "Gyümölcs", text: "Milyen gyümölcsből készíted a cefrét?",
    options: FRUITS.map(f => ({ label: f, apply: s => {
      s.fruitLabel = f;
      s.fruit = f.indexOf("Alma") > -1 ? "apple" : (f.indexOf("Körte") > -1 ? "pear" : (f.indexOf("Szilva") > -1 ? "plum" : (f.indexOf("Kajszi") > -1 ? "apricot" : (f.indexOf("Meggy") > -1 ? "cherry" : (f.indexOf("Cseresznye") > -1 ? "sweet" : (f.indexOf("Szőlő") > -1 ? "grape" : (f.indexOf("Birs") > -1 ? "quince" : "other")))))));
    } })),
  },
  {
    tag: "Mennyiség", text: s => `Körülbelül mennyi ${MODULES[s.fruit].ins} dolgozol?`,
    options: [
      { label: "1–20 kg", apply: s => { s.quantityLabel = "1–20 kg"; s.quantityBucket = "xs"; } },
      { label: "20–50 kg", apply: s => { s.quantityLabel = "20–50 kg"; s.quantityBucket = "s"; } },
      { label: "50–100 kg", apply: s => { s.quantityLabel = "50–100 kg"; s.quantityBucket = "m"; } },
      { label: "100–250 kg", apply: s => { s.quantityLabel = "100–250 kg"; s.quantityBucket = "l"; } },
      { label: "250–500 kg", apply: s => { s.quantityLabel = "250–500 kg"; s.quantityBucket = "xl"; } },
      { label: "500 kg+", apply: s => { s.quantityLabel = "500 kg feletti"; s.quantityBucket = "xxl"; } },
      { label: "Nem tudom pontosan", apply: s => { s.quantityLabel = "közelebbről meg nem határozott mennyiségű"; s.quantityBucket = "unknown"; } }
    ],
  },
  {
    tag: "Alapanyag állapota", text: s => MODULES[s.fruit].conditionQ,
    options: s => MODULES[s.fruit].conditionOptions,
  },
  {
    tag: "Hol tartasz?", text: "Hol tartasz most?",
    options: [
      { label: "🌱 Még csak most kezdeném", apply: s => { s.stage = "starting"; } },
      { label: "🪣 Már előkészítem a gyümölcsöt", apply: s => { s.stage = "prep"; } },
      { label: "🧪 Már kész a cefrém", apply: s => { s.stage = "cefrekesz"; } },
      { label: "🫧 Már erjed", apply: s => { s.stage = "ferjed"; } },
      { label: "✅ Szerintem már kierjedt", apply: s => { s.stage = "kierjedt"; } },
      { label: "⚠️ Valami problémám van", apply: s => { s.stage = "problem"; } },
      { label: "❓ Nem tudom, mit kellene most csinálnom", apply: s => { s.stage = "nemtudom"; } }
    ],
  }
];

const PROBLEM_OPTIONS = [
  { label: "Nincs, most kezdem / minden rendben", id: "nincs" },
  { label: "Nem indul az erjedés", id: "nemindul" },
  { label: "Megállt az erjedés", id: "megallt" },
  { label: "Nagyon habzik", id: "habzik" },
  { label: "Túl sűrű a cefrém", id: "suru" },
  { label: "Furcsa szaga van", id: "szag" },
  { label: "Penészt látok", id: "penesz" },
  { label: "Nem tudom, hogy elkészült-e", id: "nemtudomkesz" },
  { label: "Egyéb", id: "egyeb" }
];

/* =========================================================
   PENÉSZES VAGY ROMLOTT ALAPANYAG – itt megáll az útmutató
   ========================================================= */
const MOLD_STOP = {
  title: "Állj meg egy pillanatra — ez fontos.",
  text: "A megfelelő minőségű cefre alapja az egészséges alapanyag. Penészes vagy erősen romlott gyümölcsnél/cefrénél ne indulj el (vagy folytasd) automatikusan egy adalékanyaggal — az ilyen alapanyag/cefre felhasználhatóságát szakmailag külön kell megítélni."
};

/* =========================================================
   MELYIK FEJEZET FONTOS MOST A VÁLASZOK ALAPJÁN
   ========================================================= */
function computeFocusIndices(s) {
  let focus = new Set();
  const stageFocusMap = {
    starting: [0,1,2,3], nemtudom: [0,1,2,3], prep: [1,2,3],
    cefrekesz: [2,3,4,5], ferjed: [5,6,7], kierjedt: [7,8], problem: []
  };
  (stageFocusMap[s.stage] || [0,1,2,3]).forEach(i => focus.add(i));
  if (s.problem === "suru") focus.add(3);
  if (s.problem === "nemindul" || s.problem === "megallt") { focus.add(4); focus.add(5); focus.add(6); }
  if (s.problem === "habzik") focus.add(6);
  if (s.problem === "szag") { focus.add(6); focus.add(7); }
  if (s.problem === "nemtudomkesz") focus.add(7);
  mod().focusExtra(s, focus);
  if (focus.size === 0) [0,1,2,3].forEach(i => focus.add(i));
  return focus;
}

/* =========================================================
   AZ ÚTMUTATÓ CÍME ÉS BEVEZETŐJE
   ========================================================= */
function planTitle() {
  const M = mod();
  const planWord = M.planWord || `${M.adj} cefrézési`;
  return `A te ${planWord} útmutatód`;
}
function planSituation() {
  const M = mod();
  let situation = `${state.quantityLabel || "meg nem határozott mennyiségű"} ${M.ins} dolgozol`;
  if (state.conditionLabel) situation += `, az alapanyag ${state.conditionLabel}`;
  const variety = state.followups && (state.followups.pearVariety || state.followups.plumVariety || state.followups.apricotVariety || state.followups.cherryVariety || state.followups.sweetVariety || state.followups.grapeVariety || state.followups.quinceVariety);
  if (variety && variety !== "Nem tudom") situation += ` (fajta: ${variety})`;
  situation += ". ";
  const stageText = {
    starting: `Még az előkészítés előtt állsz — az alábbi útmutató végigvezet a${M.gen === "alma" ? "z" : ""} ${M.gen} feldolgozásának és erjesztésének legfontosabb lépésein.`,
    prep: `Éppen a${M.gen === "alma" ? "z" : ""} ${M.acc} készíted elő — az aprítástól kezdve részletesen bemutatjuk a következő lépéseket.`,
    cefrekesz: "A cefréd már készen van — az állagtól az erjesztés elindításáig részletezzük a teendőket.",
    ferjed: "A cefréd már erjed — a folyamat követésére és az erjedés lezárásának felismerésére fókuszálunk.",
    kierjedt: "Szerinted az erjedés már befejeződött — megmutatjuk, hogyan ellenőrizd ezt biztosan, és mi jön ezután.",
    problem: "Most elsősorban egy konkrét problémára van szükséged — ezt vesszük górcső alá elsőként.",
    nemtudom: "Még nem vagy biztos benne, mi legyen a következő lépés — ez teljesen rendben van, az alapoktól indulva végigvezetünk."
  }[state.stage] || "";
  return situation + stageText;
}

return { T, MODULES, QUESTIONS, MOLD_STOP, resolve, problemOptionsFor, computeFocusIndices, planTitle, planSituation, use(s) { state = s; } };
})();
