/* =========================================================
   PATINA ACADEMY – CEFREMESTER, ROMÁN TARTALOM
   Ezt a fájlt a patina-academy.html tölti be, ugyanabban a mappában legyen.
   Itt vannak a szövegek, a kérdések és a döntési szabályok. A kinézetet és a
   működést a patina-academy.html adja.
   ========================================================= */
window.Cefremester = window.Cefremester || {};
window.Cefremester.ro = (function () {
"use strict";

/* =========================================================
   FELÜLET SZÖVEGEI (gombok, feliratok)
   ========================================================= */
const T = {
  nev: "Maestrul Borhotului",
  bevezeto: "Răspunde la câteva întrebări, iar noi îți oferim un ghid de specialitate detaliat și personalizat pentru prepararea borhotului tău de fructe — de la mere până la gutui.",
  tovabb: "Continuă",
  vissza: "Întrebarea anterioară",
  elolrol: "Încep de la capăt",
  kieg: "Întrebare suplimentară rapidă",
  kihagyom: "Sar peste",
  kellErtek: "Introdu o valoare sau alege opțiunea „Sar peste”.",
  kozott: (a, b) => "Introdu o valoare între " + a + " și " + b + ".",
  problema: { tag: "Problemă", text: "Există ceva pentru care ai nevoie în mod special de ajutor?" },
  aProblemad: "Problema ta: ",
  blokkok: { mit: "Ce să faci?", miert: "De ce este important?", hogyan: "Cum să faci?", mire: "La ce să fii atent?", honnan: "De unde știi că este bine?" },
  fontos: "Important pentru tine acum",
  elolvasva: "capitole citite",
  elozo: "Înapoi",
  kovetkezo: "Următorul",
  lepar: "Mai departe, la distilare",
  forrasok: "Surse de specialitate",
  uj: "Creează un ghid nou",
  modosit: "Îmi modific răspunsurile",
  legutobbi: "Ultimul tău ghid",
  folytatom: "Continui"
};

/* =========================================================
   ÁLLAPOT
   ========================================================= */
let state = {};

function has(list, label) { return list && list.indexOf(label) > -1; }
function nv(v) { return v || "nespecificat"; }
function resolve(field, s) { return typeof field === 'function' ? field(s) : field; }
function mod() { return MODULES[state.fruit] || MODULES.apple; }

/* =========================================================
   ===================  ALMA MODUL  ========================
   (tartalom és logika változatlan)
   ========================================================= */
const APPLE_CONDITION_OPTIONS = [
  { label: "Fructe coapte și sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Fructe în stări diferite", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe în stări diferite"; } },
  { label: "Sunt și fructe stricate", apply: s => { s.condition = "romlott"; } },
  { label: "Sunt și fructe mucegăite", apply: s => { s.condition = "peneszes"; } },
  { label: "Nu știu", apply: s => { s.condition = "unknown"; s.conditionLabel = "neprecizată"; } }
];

const APPLE_CEFREALLAG_FOLLOWUP = { text: "Cât de dens este borhotul tău?", opts: ["Fluid", "Dens", "Foarte dens / păstos", "Nu știu"], key: "cefreAllag" };

const APPLE_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "De cât timp stă borhotul fără să fermenteze?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Ce temperatură are borhotul?", opts: ["Pare rece", "Pare potrivită", "Pare cald", "Nu știu"], key: "diagTemp" },
    { text: "Ai folosit drojdie selecționată?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Ce miros are borhotul acum?", opts: ["Normal, fructat", "Neplăcut, rânced", "Nu pot aprecia"], key: "diagSmell" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Ai adăugat drojdie selecționată și nutrient la pornire?", opts: ["Pe amândouă", "Doar drojdie", "Niciuna", "Nu-mi amintesc"], key: "diagYeastNutrient" }
  ],
  habzik: [
    { text: "Cât de puternică este spumarea?", opts: ["Ușoară, sub control", "Puternică, ajunge la marginea vasului"], key: "foamSeverity" }
  ],
  suru: [
    { text: "Cât de dens este borhotul tău?", opts: ["Doar puțin dens", "Foarte dens / păstos, abia se poate amesteca"], key: "densitySeverity" }
  ],
  szag: [
    { text: "Care dintre variante descrie cel mai bine mirosul?", opts: ["De oțet", "Sulfuros", "De putregai", "De mucegai", "Altul, greu de spus"], key: "smellType", stopOn: ["De mucegai"] }
  ]
};

const APPLE_CHAPTERS = [
  {
    key: "alapanyag", num: "01", title: "Pregătirea materiei prime",
    mit: "Sortează cu atenție merele. Îndepărtează bucățile putrede, mucegăite sau puternic lovite, precum și frunzele, crengile, pietrele și alte impurități. Dacă este nevoie, spală-le.",
    miert: "Calitatea borhotului este determinată deja de materia primă. Din fructe sănătoase, coapte corespunzător, se obțin o fermentație mai ușor de controlat și un caracter de fruct mai curat — ceea ce fermentația sau distilarea ulterioară nu poate „repara” automat.",
    hogyan: "Întinde merele astfel încât să le vezi bine și verifică-le una câte una (sau în grămezi mai mici). Spălarea este importantă pentru a reduce pătrunderea impurităților și a microorganismelor nedorite.",
    mire: "Nu porni de la ideea că „puțin putregai oricum se duce la fiert” — în acest punct e mai bine să fii prea precaut decât prea îngăduitor.",
    honnan: "Ești gata când pentru prelucrare a rămas doar materie primă în stare corespunzătoare, fără impurități.",
    ezutanKey: "aprítás"
  },
  {
    key: "aprítás", num: "02", title: "Mărunțire / zdrobire",
    mit: s => `Mărunțește sau zdrobește corespunzător merele${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești un utilaj` : ""}, astfel încât fructul să se desfacă, iar sucul să devină mai accesibil pentru fermentație.`,
    miert: "Fructele întregi sau rămase în bucăți mari sunt mai puțin desfăcute. Mărunțirea mărește suprafața accesibilă și ajută procesul de fermentație să cuprindă o parte mai mare din masa de fructe.",
    hogyan: "Scopul nu este un piure complet omogen — caută o consistență în care fructul este bine desfăcut, dar borhotul rămâne ușor de manipulat și de amestecat.",
    mire: "O mărunțire prea grosieră duce la o desfacere mai slabă. În schimb, o pasare excesivă poate da un borhot foarte dens, greu de manipulat.",
    honnan: "Este bine dacă bucățile mari de fructe întregi au dispărut, fructul este desfăcut, iar borhotul rămâne ușor de manipulat.",
    ezutanKey: "cefreallag"
  },
  {
    key: "cefreallag", num: "03", title: "Consistența borhotului",
    mit: "Pune merele mărunțite într-un vas de fermentație curat, potrivit pentru contactul cu alimentele, apoi verifică ce consistență au: mai fluidă, mai densă sau mai păstoasă.",
    miert: "Din cauza conținutului de pectină al merelor, borhotul poate fi mai vâscos decât la alte fructe. Scopul nu este o singură „consistență magică”, ci un borhot bine desfăcut și ușor de manipulat.",
    hogyan: s => "Dacă este prea dens: se amestecă mai greu, se manipulează mai greu și nici pentru procesul de fermentație nu se formează un mediu ideal." + (s.followups && s.followups.cefreAllag ? ` Conform răspunsului tău, consistența borhotului: ${s.followups.cefreAllag.toLowerCase()}.` : ""),
    mire: "Vasul trebuie să fie curat și să se închidă corespunzător, dar totodată trebuie să permită evacuarea gazelor formate în timpul fermentației.",
    honnan: "Dacă merele sunt desfăcute, borhotul este ușor de manipulat, iar vasul, pregătit corespunzător, așteaptă fermentația.",
    ezutanKey: "pektin"
  },
  {
    key: "pektin", num: "04", title: "Ce este pectina și de ce ne ocupăm de ea?",
    mit: "Pectina este o substanță vegetală naturală, prezentă în structura peretelui celular al fructelor, iar la mere poate avea un rol important în structura fructului și în vâscozitatea borhotului.",
    miert: "Conținutul de pectină al merelor poate contribui la un borhot dens, gelatinos sau vâscos — de aceea, la mere merită să fii deosebit de atent la consistența borhotului.",
    hogyan: "Dacă borhotul tău este foarte dens, greu de amestecat sau puternic vâscos, enzima pectolitică poate fi un ajutor tehnologic: prin descompunerea structurii pectice ajută la fluidizarea borhotului și la o mai bună desfacere a fructului.",
    mire: "Nu adăuga enzimă pectolitică „doar așa”, dacă borhotul tău este de fapt fluid sau doar ușor dens — acolo nu este necesară din punct de vedere tehnologic.",
    honnan: "Dacă, după folosirea enzimei, borhotul se amestecă mai ușor și devine mai puțin gelatinos.",
    ezutanKey: "erjesztes_elokeszitese"
  },
  {
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației",
    mit: "În borhotul de fructe pregătit începe fermentația alcoolică: drojdia transformă zaharurile fermentescibile disponibile în alcool și dioxid de carbon.",
    miert: "Condițiile de fermentație influențează viteza fermentației, stabilitatea procesului, formarea aromelor și riscul apariției unor produse secundare nedorite — de aceea contează cum o pornești.",
    hogyan: "Cei mai importanți factori: temperatura, pH-ul, drojdia, nutrientul, consistența borhotului, igiena și contactul cu oxigenul. Temperatura este deosebit de importantă: o temperatură prea scăzută poate încetini fermentația, iar una prea ridicată poate influența negativ activitatea drojdiei și evoluția substanțelor aromatice.",
    mire: "Adaptează întotdeauna temperatura la recomandarea actuală a producătorului drojdiei folosite — nu lucra la întâmplare.",
    honnan: "Dacă temperatura este în intervalul potrivit, consistența borhotului este în regulă, iar vasul, închis și prevăzut cu evacuare a gazelor, așteaptă fermentația.",
    ezutanKey: "fajeleszto_tapanyag"
  },
  {
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient",
    mit: "La fermentația spontană lași procesul pe seama microorganismelor naturale. Cu drojdie selecționată se poate obține o fermentație mai controlată și mai previzibilă — nu este obligatorie, ci o posibilitate tehnologică.",
    miert: "Drojdia nu are nevoie doar de zahăr — un aport corespunzător de nutrienți poate contribui la buna desfășurare a fermentației.",
    hogyan: "Dacă vrei o fermentație dirijată: adaugă drojdia selecționată și, la nevoie, nutrientul conform indicațiilor producătorului, ținând cont de temperatura și consistența borhotului.",
    mire: "Nu considera că drojdia selecționată este obligatorie — dacă alegi fermentația tradițională, spontană, și aceasta este o cale legitimă, doar că mai puțin previzibilă.",
    honnan: "Dacă ai amestecat uniform în borhot drojdia (și nutrientul, dacă folosești).",
    ezutanKey: "mit_figyelj"
  },
  {
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "Urmărește regulat: temperatura, activitatea de fermentație (dacă există o schimbare vizibilă), mirosul (un miros neobișnuit de oțet, de putregai, de mucegai sau alt miros anormal poate fi un semn de avertizare), spumarea (dacă este în limite normale) și, dacă ai instrumentul potrivit, pH-ul și conținutul de zahăr.",
    miert: "Un singur semn rareori oferă o imagine completă — evaluate împreună însă, semnele pot arăta din timp dacă ceva nu evoluează conform așteptărilor.",
    hogyan: "Formează-ți o rutină simplă și regulată (de exemplu zilnică): verifică și notează pe scurt ce observi — așa vei remarca mai ușor dacă se schimbă ceva.",
    mire: "Nu lua decizii doar pe baza activității supapei de fermentație (evacuarea gazelor) — aceasta, singură, nu este o dovadă suficientă despre starea borhotului.",
    honnan: "Dacă procesul decurge conform așteptărilor: activitate care scade treptat, miros normal, spumare sub control.",
    ezutanKey: "honnan_kesz"
  },
  {
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "Nu porni de la ideea că „dacă nu mai bolborosește, e gata”. Încetarea activității supapei de fermentație nu este neapărat suficientă, singură, pentru a stabili că fermentația s-a încheiat.",
    miert: "Analizarea împreună a mai multor semne independente oferă o imagine mai sigură decât urmărirea unui singur semn (de exemplu doar formarea gazelor).",
    hogyan: "Verifică împreună: încetarea activității de fermentație, starea borhotului, mirosul, semnele gustative/senzoriale și — dacă sunt disponibile — rezultatele măsurătorilor (pH, conținut de zahăr).",
    mire: "Nu lua o decizie pripită pe baza unui singur semn, mai ales dacă ceva ți se pare totuși neobișnuit.",
    honnan: "Dacă toate semnele verificate arată împreună că o parte importantă a zahărului s-a transformat și procesul s-a încheiat.",
    ezutanKey: "kierjedt"
  },
  {
    key: "kierjedt", num: "09", title: "Borhot fermentat — ce urmează?",
    mit: "Dacă apreciezi că borhotul tău este gata: nu-l lăsa să stea inutil mult timp. Pregătește-l pentru prelucrarea următoare (distilare).",
    miert: "Scopul este ca riscul de alterare, oxidare sau de alte procese nedorite să fie cât mai mic — borhotul fermentat nu este o stare „stabilă pentru totdeauna”.",
    hogyan: "Dacă îl distilezi în curând: verifică-i încă o dată starea, apoi începe pregătirea. Dacă nu este prelucrat imediat: închide-l corespunzător, ferește-l de aer și păstrează-l, pe cât posibil, la loc răcoros.",
    mire: "Nu amâna inutil prelucrarea — cu cât stă mai mult fără rost, cu atât crește riscul de pierdere a calității.",
    honnan: "Dacă vasul este închis corespunzător, se află la loc răcoros sau ai început deja pregătirea pentru distilare.",
    ezutanKey: null
  }
];

function appleProblemBlock(s) {
  if (!s.problem || s.problem === "nincs" || s.problem === "egyeb" || s.problem === "nemtudomkesz") return null;
  const titles = {
    nemindul: "Fermentația nu pornește", megallt: "Fermentația s-a oprit", habzik: "Borhotul tău face foarte multă spumă",
    suru: "Borhotul tău este prea dens", szag: "Borhotul tău are un miros ciudat"
  };
  if (!titles[s.problem]) return null;
  const checks = {
    nemindul: [
      `De cât timp stă: <b>${nv(s.followups.diagDays)}</b>`,
      `Temperatură: <b>${nv(s.followups.diagTemp)}</b>`,
      `Drojdie selecționată folosită: <b>${nv(s.followups.diagYeast)}</b>`,
      `Nutrient pentru drojdie folosit: <b>${nv(s.followups.diagNutrient)}</b>`,
      `Starea materiei prime: <b>${nv(s.conditionLabel)}</b>`
    ],
    megallt: [
      `Miros: <b>${nv(s.followups.diagSmell)}</b>`,
      `De cât timp nu există activitate: <b>${nv(s.followups.diagDays)}</b>`,
      `Drojdie/nutrient la pornire: <b>${nv(s.followups.diagYeastNutrient)}</b>`
    ],
    habzik: [`Nivelul spumării: <b>${nv(s.followups.foamSeverity)}</b>`],
    suru: [`Densitate: <b>${nv(s.followups.densitySeverity)}</b>`],
    szag: [`Tipul mirosului: <b>${nv(s.followups.smellType)}</b>`]
  };
  let guidance = "";
  if (s.problem === "nemindul") {
    guidance = "Cel mai des, fermentația nu pornește din cauza temperaturii, a lipsei drojdiei sau a lipsei nutrientului care îi susține activitatea. ";
    if (s.followups.diagTemp === "Pare rece") guidance += "Borhotul tău pare rece — merită să-l muți într-un loc mai cald și să urmărești acolo activitatea. ";
    if (s.followups.diagYeast === "Nu") guidance += "Nu ai drojdie selecționată — dacă vrei o fermentație dirijată, acesta este un pas tehnologic posibil, dar nu obligatoriu. ";
    if (s.followups.diagNutrient === "Nu") guidance += "Nu ai folosit nici nutrient pentru drojdie — și acesta poate susține pornirea fermentației, dar singur nu este o soluție garantată.";
  } else if (s.problem === "megallt") {
    if (s.followups.diagSmell === "Neplăcut, rânced") {
      guidance = "Un miros neplăcut, rânced poate indica alterarea. În acest caz, în locul recomandării automate a unui aditiv, merită să examinezi temeinic borhotul (gust, miros, suprafață) înainte de a adăuga orice.";
    } else {
      guidance = "În spatele unei fermentații oprite stau cel mai des temperatura, lipsa nutrienților sau starea drojdiei. ";
      guidance += (s.followups.diagYeastNutrient === "Niciuna" || s.followups.diagYeastNutrient === "Doar drojdie")
        ? "Cu nutrient pentru drojdie procesul poate fi repornit în multe cazuri, dar nu este o soluție garantată — în paralel este importantă și verificarea temperaturii."
        : "Deoarece ai folosit și drojdie, și nutrient, merită mai degrabă să verifici temperatura înainte de a apela la orice aditiv.";
    }
  } else if (s.problem === "habzik") {
    guidance = s.followups.foamSeverity === "Puternică, ajunge la marginea vasului"
      ? "La o spumare puternică verifică în primul rând dacă nu sunt puse în pericol închiderea sigură a vasului și evacuarea gazelor."
      : "La o spumare ușoară este deocamdată suficient să o urmărești — dacă se intensifică, revino aici.";
  } else if (s.problem === "suru") {
    guidance = "Din cauza conținutului de pectină al merelor, borhotul poate deveni ușor dens — este o situație explicată în detaliu în capitolul 04 (Pectina și descompunerea ei) și rezolvabilă tehnologic.";
  } else if (s.problem === "szag") {
    const map = {
      "De oțet": "Caracterul de oțet indică adesea o fermentație prea îndelungată și necontrolată.",
      "Sulfuros": "Mirosul sulfuros poate apărea la anumite tulpini de drojdie și la lipsa nutrienților — merită să verifici temperatura și aportul de nutrienți.",
      "De putregai": "Mirosul de putregai poate indica alterarea — merită să examinezi temeinic borhotul înainte de a continua cu orice aditiv.",
      "Altul, greu de spus": "Dacă natura mirosului nu este clară, merită să urmărești regulat evoluția timp de câteva zile."
    };
    guidance = map[s.followups.smellType] || "Merită să observi mai atent natura mirosului.";
  }
  return { title: titles[s.problem], checks: checks[s.problem] || [], guidance };
}

/* =========================================================
   ===================  KÖRTE MODUL  =======================
   ========================================================= */
const PEAR_CONDITION_OPTIONS = [
  { label: "Complet coapte, aromate, ușor moi", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, aromate, ușor moi"; } },
  { label: "Coapte, foarte moi", apply: s => { s.condition = "nagyonpuha"; s.conditionLabel = "fructe coapte, foarte moi"; } },
  { label: "Tari, încă necoapte", apply: s => { s.condition = "kemeny"; s.conditionLabel = "fructe tari, încă necoapte"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Grad de coacere diferit", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe cu grad de coacere diferit"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } }
];

/* Körte – dinamikus kiegészítő kérdések */
const PEAR_FU = {
  variety: { text: "Cu ce soi de pere lucrezi?", opts: ["Williams", "Conference", "Bosc / Alexander Lucas", "Pere pădurețe", "Pere amestecate", "Altceva", "Nu știu"], key: "pearVariety" },
  processing: { text: "Cum ai prelucrat perele?", opts: ["Le-am mărunțit cu zdrobitorul", "Le-am pasat cu grijă", "Le-am tăiat cu mâna", "Le-am pus în vas întregi sau în bucăți mari", "Prin altă metodă"], key: "pearProcessing" },
  seeds: { text: "Ce s-a întâmplat cu cotorul și cu semințele?", opts: ["Am îndepărtat cotorul", "Am îndepărtat semințele, dar o parte din cotor a rămas", "Am prelucrat fructul întreg", "Este posibil ca zdrobitorul să fi sfărâmat semințele", "Nu știu"], key: "pearSeeds" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Ușor de amestecat, omogen", "Dens, păstos", "Foarte lipicios, greu de amestecat", "Conține bucăți mari de fructe", "Prea subțire", "Nu știu"], key: "pearConsistency" },
  starch: { text: "Ai verificat conținutul de amidon al perelor?", opts: ["Da, testul a fost negativ", "Da, testul a fost pozitiv", "Nu am făcut test", "Nu știu ce este"], key: "pearStarch" }
};

const PEAR_TEMP_OPTS = ["Sub 15 °C", "Între 15 și 20 °C", "Peste 20 °C", "Nu am măsurat"];

const PEAR_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: PEAR_TEMP_OPTS, key: "diagTemp" },
    { text: "Ai măsurat pH-ul?", opts: ["Da, cca 3,0–3,3", "Da, mai mare de atât", "Da, mai mic de atât", "Nu am măsurat"], key: "diagPh" },
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu observi activitate?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Ce temperatură este?", opts: PEAR_TEMP_OPTS, key: "diagTemp" },
    { text: "Ce miros are borhotul?", opts: ["Fructat, caracteristic fermentației", "De oțet", "De putregai, rânced", "Nu pot aprecia"], key: "diagSmell" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" },
    { text: "Ai folosit drojdie selecționată și nutrient?", opts: ["Pe amândouă", "Doar drojdie", "Niciuna", "Nu-mi amintesc"], key: "diagYeastNutrient" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în vas?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Există spumă la supapa de fermentație sau la evacuarea gazelor?", opts: ["Da", "Nu"], key: "foamAirlock" }
  ],
  suru: [], // az állagot a körte saját állag-kérdése rögzíti
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gust dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Există sediment?", opts: ["Da, s-a separat", "Nu", "Nu știu"], key: "doneSediment" },
    { text: "Când a început fermentația?", opts: ["Acum mai puțin de 1 săptămână", "Acum 1–3 săptămâni", "Acum mai mult de 3 săptămâni"], key: "doneStart" }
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
  return c === "Dens, păstos" || c === "Foarte lipicios, greu de amestecat";
}
function seedsCrushed(s) { return s.followups.pearSeeds === "Este posibil ca zdrobitorul să fi sfărâmat semințele"; }

const PEAR_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea perelor",
    mit: "<p>Alege pere complet coapte, sănătoase și curate. Perele sunt potrivite pentru un borhot cu adevărat bun atunci când și-au format deja mirosul caracteristic, iar pulpa s-a înmuiat corespunzător.</p>",
    miert: `<p>Aroma perelor depinde mult de gradul de coacere. Fructele culese prea devreme, tari, se prelucrează mai greu, iar amidonul din ele poate crea probleme și la distilarea ulterioară.</p>
<p>Perele răscoapte, dar încă sănătoase, nu sunt neapărat o materie primă rea. Fructele putrede, mucegăite sau care au început să fermenteze reprezintă însă un risc serios pentru calitate.</p>
<p>Aciditatea naturală a perelor poate varia semnificativ în funcție de soi și de gradul de coacere. De aceea nu merită să judeci doar după gust dacă materia primă este potrivită pentru fermentație.</p>`,
    hogyan: `<ol>
<li>Sortează fructele.</li>
<li>Îndepărtează bucățile mucegăite, putrede și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile și alte impurități.</li>
<li>Spală temeinic perele murdare sau culese de pe jos.</li>
<li>Lasă fructele spălate să se scurgă.</li>
<li>Dacă este posibil, îndepărtează codițele și cotorul.</li>
<li>Începe prelucrarea cât mai repede după sortare.</li>
</ol>
<p>Semințele de pere conțin amigdalină. Sfărâmarea sau măcinarea intenționată a semințelor trebuie evitată. De aceea este avantajos să îndepărtezi cotorul, dacă tehnologia de prelucrare permite.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "kemeny") extra = "<p><b>În cazul tău:</b> ai indicat pere tari, încă necoapte — ia în calcul coacerea ulterioară și gândește-te și la problema amidonului (capitolul 04).</p>";
      else if (s.condition === "nagyonpuha") extra = "<p><b>În cazul tău:</b> ai indicat pere foarte moi — acestea se transformă repede în pastă, nu amâna prelucrarea.</p>";
      else if (s.condition === "hullott") extra = "<p><b>În cazul tău:</b> lucrezi cu pere căzute — sortează și spală cu deosebită atenție fructele culese de pe jos.</p>";
      return extra + `<ul>
<li>Nu încerca să „salvezi” fructele mucegăite cu drojdie sau cu alt auxiliar.</li>
<li>Fructele putrede nu sunt o materie primă corespunzătoare.</li>
<li>Înainte de a prelucra pere tari, necoapte, ia în calcul posibilitatea coacerii ulterioare.</li>
<li>Perele foarte moi se transformă repede în pastă, așa că nu amâna prelucrarea.</li>
<li>Nu măcina intenționat semințele și cotoarele.</li>
<li>După spălare nu lăsa fructele să stea mult timp neprelucrate.</li>
</ul>`;
    },
    honnan: `<p>Perele potrivite:</p>
<ul>
<li>sunt coapte, cu miros plăcut, caracteristic;</li>
<li>au pulpa suficient de moale;</li>
<li>nu sunt mucegăite și nu sunt putrede;</li>
<li>sunt curate, fără impurități;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>
<p><b>Important:</b> calitatea perelor nu se poate stabili doar după aspect. Trebuie luate în considerare și soiul, și gradul de coacere.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Mărunțirea și desfacerea perelor",
    mit: s => `<p>Mărunțește perele astfel încât pulpa să se desfacă bine, iar zaharurile din ea să devină accesibile pentru drojdie${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești un utilaj` : ""}.</p>
<p>Scopul este un borhot de pere uniform, ușor de manipulat, nu o masă de fructe complet lichidă, pasată excesiv.</p>`,
    miert: `<p>Pulpa perelor poate fi foarte moale și zemoasă, în funcție de gradul de coacere. De aceea, la mărunțire se formează ușor o pastă densă, lipicioasă.</p>
<p>Dacă fructele rămân în bucăți prea mari, eliberarea zaharurilor și fermentația pot fi mai neuniforme. În schimb, dacă le zdrobim prea intens, borhotul poate deveni prea păstos și greu de manipulat.</p>
<p>Desfacerea corespunzătoare a perelor este importantă deoarece zaharurile din fruct trebuie să devină uniform accesibile pentru drojdie.</p>`,
    hogyan: s => `<ol>
<li>Introdu perele curățate într-un zdrobitor de fructe potrivit.</li>
<li>În timpul prelucrării urmărește o granulație și o consistență uniforme.</li>
<li>La perele moi, coapte, nu folosi o zdrobire nejustificat de intensă sau de lungă.</li>
<li>Verifică să nu fi rămas bucăți mari, întregi, de fructe.</li>
<li>Evită sfărâmarea intenționată a semințelor.</li>
<li>Pune cât mai repede fructele prelucrate în vasul de fermentație.</li>
</ol>
<p>La prelucrarea industrială a perelor Williams foarte moi și coapte nu este neapărat necesară o zdrobire la fel de puternică precum la fructele tari. Desfacerea corespunzătoare se poate realiza și printr-un procedeu blând, cu pompă sau prin pasare.</p>` +
      (s.followups.pearProcessing ? `<p><b>Conform răspunsului tău:</b> ${s.followups.pearProcessing.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Să nu rămână în borhot bucăți mari, întregi, de fructe.</li>
<li>Nu prelucra excesiv fructele.</li>
<li>Evită introducerea inutilă de aer și prelucrarea îndelungată în vase deschise.</li>
<li>Nu măcina semințele.</li>
<li>Curăță și verifică zdrobitorul înainte de fiecare utilizare.</li>
<li>Perele foarte moi pot înfunda ușor utilajele nepotrivite.</li>
</ul>`,
    honnan: `<p>Perele mărunțite corespunzător:</p>
<ul>
<li>au o consistență uniformă;</li>
<li>nu conțin bucăți mari, întregi, de fructe;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>se amestecă ușor;</li>
<li>se transferă bine în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de pere",
    mit: "<p>Verifică consistența borhotului de pere. Scopul este o masă în care pulpa s-a desfăcut uniform și pe care, la nevoie, o poți amesteca sau transfera ușor.</p>",
    miert: `<p>Din cauza conținutului ridicat de apă și de pectină al perelor, la anumite soiuri și grade de coacere se poate forma un borhot deosebit de dens și lipicios. Acesta poate crea probleme:</p>
<ul>
<li>în uniformitatea fermentației;</li>
<li>la amestecarea borhotului;</li>
<li>prin diferențele de temperatură apărute în timpul fermentației;</li>
<li>la prelucrarea ulterioară.</li>
</ul>
<p>Un borhot prea dens nu înseamnă neapărat că ai lucrat greșit, dar merită să verifici dacă este nevoie de o enzimă pectolitică.</p>`,
    hogyan: s => `<ol>
<li>Verifică dacă pulpa s-a desfăcut corespunzător.</li>
<li>Amestecă borhotul și observă cât de omogen este.</li>
<li>Verifică dacă borhotul poate fi mișcat și manipulat.</li>
<li>Dacă este prea dens, analizează mai întâi cauzele legate de conținutul de pectină și de modul de mărunțire.</li>
<li>Dacă este justificat, folosește un preparat pectolitic potrivit pentru borhot de fructe.</li>
</ol>
<p>Nu adăuga automat apă în borhot doar pentru că pare dens. Apa diluează conținutul natural de zahăr și modifică compoziția materiei prime.</p>` +
      (s.followups.pearConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.pearConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Borhotul prea dens se amestecă greu.</li>
<li>Bucățile mari de fructe pot indica o prelucrare neuniformă.</li>
<li>La un borhot prea subțire verifică dacă nu a avut loc o diluare inutilă.</li>
<li>Enzima pectolitică nu este necesară automat la orice borhot de pere.</li>
<li>La cantități mai mari de borhot este deosebit de important să se poată amesteca uniform.</li>
</ul>`,
    honnan: `<p>Borhotul de pere cu o consistență potrivită:</p>
<ul>
<li>este omogen;</li>
<li>se amestecă bine;</li>
<li>nu conține bucăți mari, neprelucrate, de fructe;</li>
<li>nu este prea subțire;</li>
<li>este ușor de manipulat și de introdus în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la pere?",
    mit: "<p>Observă cât de dens și de lipicios este borhotul de pere și evaluează dacă este nevoie de o enzimă pectolitică.</p>",
    miert: `<p>Pectina este un carbohidrat complex, prezent natural în peretele celular al fructelor. Are un rol important în formarea structurii țesutului fructului. Pectina:</p>
<ul>
<li>leagă apa;</li>
<li>poate crește vâscozitatea borhotului;</li>
<li>poate îngreuna desfacerea pulpei;</li>
<li>poate face borhotul mai dens și mai greu de manipulat.</li>
</ul>
<p>La prelucrarea perelor, pectina poate fi deosebit de importantă, deoarece din fructele coapte se formează ușor o consistență densă, păstoasă. Enzimele pectolitice pot ajuta la fluidizarea borhotului și la desfacerea pulpei.</p>
<p>Este important de știut că, în legătură cu descompunerea pectinei, se poate forma și metanol. Cantitatea de metanol este influențată de mai mulți factori, de aceea nu este adevărat că orice preparat pectolitic reduce sau elimină automat formarea metanolului.</p>`,
    hogyan: `<ol>
<li>Verifică consistența borhotului.</li>
<li>Dacă este ușor de manipulat și nu este prea dens, nu este neapărat necesar să folosești o enzimă.</li>
<li>Dacă borhotul este vizibil dens, poți folosi o enzimă pectolitică potrivită pentru borhot de fructe.</li>
<li>Dozează întotdeauna preparatul ales conform indicațiilor producătorului.</li>
<li>Dacă este necesar, dizolvă în prealabil enzima, în modul stabilit în instrucțiunile de utilizare ale produsului.</li>
<li>Amestec-o uniform în întreaga cantitate de borhot.</li>
</ol>`,
    extra: {
      label: "Avertisment separat: amidonul din perele necoapte",
      text: s => `<p>În fructele semințoase culese devreme, necoapte, deci și în pere, poate exista amidon. Acest lucru este important, deoarece amidonul poate provoca lipirea borhotului și probleme tehnologice în timpul distilării.</p>
<p>La o materie primă suspectă, tare sau culeasă devreme, poate fi justificat testul cu iod pentru amidon. Colorarea în albastru închis sau negru indică prezența amidonului.</p>
<p>În cazul unui test pozitiv se poate lua în calcul o enzimă care descompune amidonul, de exemplu amilaza, dar exclusiv conform indicațiilor preparatului respectiv. Aceasta nu este același lucru cu tratamentul cu enzimă pectolitică.</p>` +
        (s.followups.pearStarch ? `<p><b>Răspunsul tău:</b> ${s.followups.pearStarch.toLowerCase()}.</p>` : "")
    },
    mire: `<ul>
<li>Nu folosi enzimă pectolitică doar pentru că fructul este para.</li>
<li>Enzimele nu sunt interschimbabile.</li>
<li>Enzima pectolitică și cea care descompune amidonul au roluri diferite.</li>
<li>Nu stabili doza la întâmplare.</li>
<li>Folosirea excesivă sau nepotrivită a enzimelor poate provoca probleme tehnologice și de calitate.</li>
<li>Metanolul nu poate fi identificat după mirosul sau gustul borhotului.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>vâscozitatea borhotului poate scădea;</li>
<li>borhotul se poate amesteca mai ușor;</li>
<li>pulpa se poate desface mai uniform;</li>
<li>borhotul poate fi mai ușor de manipulat și de prelucrat mai departe.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației",
    mit: "<p>Înainte de a porni fermentația verifică temperatura, pH-ul și consistența borhotului de pere, precum și curățenia și închiderea corespunzătoare a vasului de fermentație.</p>",
    miert: `<p>Aciditatea naturală a perelor poate fi relativ scăzută, de aceea un pH potrivit este deosebit de important pentru procesul de fermentație. Un pH prea mare poate crea condiții favorabile pentru microorganismele nedorite.</p>
<p>Temperatura este, de asemenea, hotărâtoare. O temperatură de fermentație prea ridicată poate duce la o fermentație mai rapidă, dar o parte din substanțele aromatice valoroase ale perelor se poate pierde. Pentru păstrarea aromei de pere merită să fermentezi la o temperatură moderată, controlată.</p>`,
    hogyan: `<h4>1. Verifică pH-ul</h4>
<p>Măsoară pH-ul borhotului cu un pH-metru calibrat. Ghidurile de specialitate pentru prepararea borhotului destinat distilatelor din fructe indică, drept valoare-țintă generală pentru protecția prin aciditate, un pH de aproximativ 3,0–3,3. Într-o cercetare din 2025, dedicată producerii de distilat din pere Williams, s-a folosit un pH între 3,1 și 3,2.</p>
<p>Acesta este un reper tehnologic, nu o valoare obligatorie, valabilă automat pentru orice soi de pere și orice condiții. Dacă pH-ul este prea mare, corectează-l cu un preparat acid adecvat, destinat uzului alimentar, treptat, cu amestecare temeinică și măsurare repetată. <b>Nu adăuga acid la întâmplare!</b></p>
<h4>2. Verifică temperatura</h4>
<p>Pentru păstrarea aromei de pere merită să urmărești o temperatură de fermentație de aproximativ 15–20 °C. Pe cât posibil, nu lăsa temperatura borhotului să urce în mod constant peste 20 °C.</p>
<h4>3. Pregătește vasul de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat și potrivit pentru contactul cu alimentele.</li>
<li>Nu-l umple complet.</li>
<li>Lasă aproximativ 20–25% spațiu liber pentru spumarea și modificarea de volum din timpul fermentației.</li>
<li>Asigură o închidere corespunzătoare, care lasă să iasă dioxidul de carbon, dar limitează pătrunderea aerului.</li>
<li>Folosește o supapă de fermentație sau un sistem adecvat de evacuare a gazelor.</li>
</ul>`,
    mire: `<ul>
<li>Măsoară întotdeauna pH-ul, nu-l estima după gust.</li>
<li>Calibrează regulat pH-metrul.</li>
<li>Distribuie întotdeauna acidul uniform în borhot.</li>
<li>Nu folosi produse chimice de uz casnic sau acizi de proveniență necunoscută.</li>
<li>Verifică temperatura și în interiorul borhotului.</li>
<li>Nu umple complet vasul de fermentație.</li>
<li>Din cauza dioxidului de carbon, asigură o ventilație corespunzătoare.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>pH-ul borhotului este măsurat și notat;</li>
<li>temperatura este potrivită;</li>
<li>vasul este curat;</li>
<li>borhotul se amestecă uniform;</li>
<li>există un sistem adecvat de evacuare a gazelor;</li>
<li>în vasul de fermentație a rămas suficient spațiu liber.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: `<p>Decide dacă vrei să pornești fermentația borhotului de pere prin fermentație spontană sau prin adăugare de drojdie selecționată.</p>
<p>Pentru un proces mai previzibil și mai controlat se recomandă o drojdie selecționată potrivită pentru borhot de fructe.</p>`,
    miert: `<p>Folosirea drojdiei selecționate poate ajuta:</p>
<ul>
<li>la pornirea mai rapidă a fermentației;</li>
<li>la o fermentație mai uniformă;</li>
<li>la limitarea microorganismelor nedorite;</li>
<li>la o formare mai previzibilă a aromelor;</li>
<li>la reducerea riscului de probleme de fermentație.</li>
</ul>
<p>Compoziția nutritivă a perelor nu asigură neapărat suficient azot, vitamine și minerale pentru drojdie. Folosirea corectă a nutrientului pentru drojdie poate susține activitatea sănătoasă a drojdiei și fermentația completă.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată potrivită pentru fermentarea borhotului de fructe.</p>
<p>La utilizare respectă întotdeauna dozajul și temperatura din instrucțiunile actuale ale producătorului. De exemplu, fișa unei drojdii selecționate uscate descrie dizolvarea într-o cantitate de aproximativ zece ori mai mare de apă fără clor, la 35–40 °C, și un repaus de circa 15 minute. După aceea, drojdia rehidratată se adaugă în borhot și se amestecă uniform.</p>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată mai ales dacă:</p>
<ul>
<li>aportul de nutrienți al borhotului este nesigur;</li>
<li>conținutul de zahăr este ridicat;</li>
<li>fermentația pornește lent;</li>
<li>au mai existat probleme de fermentație;</li>
<li>măsurătorile tehnologice arată că este nevoie de completarea nutrienților.</li>
</ul>
<p>Stabilește întotdeauna doza pe baza indicațiilor actuale ale produsului respectiv. Nutrienții complecși pot asigura azot, vitamine, minerale și alte componente necesare activității drojdiei.</p>`,
    mire: `<ul>
<li>Nu pune drojdia selecționată direct în apă fierbinte.</li>
<li>Respectă întotdeauna instrucțiunile de rehidratare ale producătorului.</li>
<li>Evită diferența mare de temperatură dintre soluția de drojdie și borhot.</li>
<li>Nu adăuga automat cantități mari de nutrient.</li>
<li>Nu folosi drojdie de panificație în locul unei drojdii potrivite pentru distilate.</li>
<li>Fermentația spontană nu este neapărat greșită, dar este mai puțin previzibilă.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia selecționată este rehidratată corect;</li>
<li>drojdia este distribuită uniform în borhot;</li>
<li>folosirea nutrientului este justificată și notată;</li>
<li>fermentația pornește;</li>
<li>în primele zile se observă o activitate treptată.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic starea, temperatura, mirosul și activitatea borhotului de pere.</p>",
    miert: `<p>În timpul fermentației, drojdia transformă zahărul din fructe în alcool și dioxid de carbon. Procesul generează și căldură, de aceea temperatura borhotului poate crește după pornire.</p>
<p>Din cauza consistenței mai dense, păstoase, a perelor sunt deosebit de importante temperatura uniformă și verificarea stării borhotului. O temperatură prea ridicată, un pH nepotrivit sau lipsa nutrienților pot duce la o fermentație lentă sau defectuoasă.</p>`,
    hogyan: `<p>Verifică zilnic următoarele:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului. Urmărește un interval de aproximativ 15–20 °C.</li>
<li><b>Activitatea de fermentație:</b> urmărește supapa de fermentație, formarea bulelor și suprafața borhotului.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros fructat, caracteristic fermentației.</li>
<li><b>Spumarea:</b> verifică să nu se formeze o cantitate excesivă de spumă.</li>
<li><b>pH-ul:</b> la nevoie, repetă măsurarea pH-ului.</li>
<li><b>Consistența:</b> urmărește ca borhotul să nu devină excesiv de dens și să nu se formeze la suprafață un strat nedorit.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu — data, temperatura, pH-ul, activitatea de fermentație, mirosul, eventualele intervenții.</li>
</ol>
<p>Dacă la suprafața borhotului se formează un strat solid, în faza timpurie a fermentației poate fi justificată reamestecarea lui igienică și blândă. În faza târzie însă, evită introducerea inutilă de aer și deschiderea repetată a vasului.</p>`,
    mire: `<h4>Fermentație lentă</h4>
<p>Cauze posibile: temperatură prea scăzută; pH nepotrivit; drojdie puțină sau pregătită greșit; lipsa nutrienților; borhot prea dens.</p>
<h4>Spumare excesivă</h4>
<p>Verifică permanent nivelul spumării. Nu folosi automat antispumant. Dacă este necesar, folosește doar un preparat potrivit pentru acest tip de fermentație, conform indicațiilor producătorului.</p>
<h4>Miros neobișnuit</h4>
<p>Mirosul de putregai, de mucegai sau puternic de oțet poate semnala o problemă de calitate.</p>
<h4>Mucegăire</h4>
<p>Dacă vezi mucegai pe borhot, nu încerca să-l tratezi automat cu aditivi. Lotul necesită o evaluare de specialitate.</p>`,
    honnan: `<p>Borhotul de pere care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un miros fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de putregai sau de oțet;</li>
<li>își reduce treptat conținutul de zahăr rămas.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de pere a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura să se fi schimbat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Pentru a stabili că fermentația este completă, trebuie evaluate împreună mai multe semne și, pe cât posibil, rezultate de măsurare.</p>`,
    hogyan: `<ol>
<li>Observă dacă formarea activă a gazelor a încetat.</li>
<li>Verifică dacă borhotul nu mai are gust dulce.</li>
<li>Verifică dacă părțile solide și sedimentul se separă corespunzător.</li>
<li>Dacă ai posibilitatea, măsoară zahărul rezidual.</li>
<li>Pentru măsurare folosește, pe cât posibil, o probă reprezentativă, pregătită corespunzător.</li>
</ol>
<p>Pentru o verificare mai sigură a fermentației complete poți folosi un test de glucoză sau de zahăr rezidual. La un borhot dens ai grijă ca proba să nu conțină doar stratul superior de lichid.</p>
<p><b>Important:</b> într-un mediu de fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului. Măsurarea Brix se folosește în primul rând la analiza materiei prime înainte de fermentație. Starea de după fermentație verific-o cu un test adecvat de zahăr rezidual sau cu o altă metodă potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>O distilare prea timpurie poate provoca probleme de calitate.</li>
<li>Proba luată dintr-un borhot dens nu reprezintă neapărat întregul lot.</li>
<li>Nu folosi o singură valoare măsurată pentru a evalua întregul proces.</li>
</ul>`,
    honnan: `<p>Fermentația completă poate fi indicată de următoarele:</p>
<ul>
<li>formarea activă a gazelor a încetat;</li>
<li>borhotul nu mai este dulce;</li>
<li>conținutul de zahăr este suficient de scăzut;</li>
<li>măsurătorile arată valori stabile;</li>
<li>borhotul are un miros curat, caracteristic fermentației.</li>
</ul>
<p>Durata fermentației complete depinde și de gradul de coacere și conținutul de zahăr al fructelor, de temperatură, de pH, de drojdie și de aportul de nutrienți. Nu stabili aceeași durată obligatorie de fermentație pentru orice borhot de pere.</p>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de pere fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de pere fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are aceeași protecție microbiologică precum mediul aflat în fermentație activă. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aroma de fruct se poate deteriora;</li>
<li>pot apărea gusturi și mirosuri nedorite.</li>
</ul>
<p>Aroma perelor este deosebit de valoroasă, de aceea este important ca timpul dintre încheierea fermentației și distilare să fie cât mai scurt.</p>`,
    hogyan: `<ol>
<li>Asigură-te că fermentația este completă.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai curând posibil.</li>
<li>Dacă nu îl poți distila imediat, păstrează-l într-un vas bine închis, ferit de aer.</li>
<li>Temperatura de păstrare trebuie să fie cât mai scăzută, în funcție de starea borhotului și de tehnologia disponibilă.</li>
<li>În timpul păstrării verifică regulat să nu apară semne de alterare.</li>
</ol>`,
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Nu te baza doar pe încetarea activității supapei de fermentație.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Dacă apare un miros acru, de oțet, de putregai sau de mucegai, nu considera automat că borhotul este corespunzător.</li>
<li>Redu timpul de păstrare la minimum.</li>
</ul>`,
    honnan: `<p>Borhotul de pere pregătit pentru distilare:</p>
<ul>
<li>este complet fermentat;</li>
<li>are un conținut suficient de scăzut de zahăr rezidual;</li>
<li>are un miros curat, fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis și păstrat corespunzător.</li>
</ul>`,
    ezutanKey: null
  }
];

function pearProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    habzik: "Borhotul tău de pere face prea multă spumă",
    suru: "Borhotul tău de pere este prea dens, lipicios",
    szag: "Borhotul tău de pere are un miros ciudat",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Măsurarea pH-ului: <b>${nv(f.diagPh)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`,
      `Gradul de coacere al perelor: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Cauze posibile: temperatură prea scăzută, pH nepotrivit, lipsa drojdiei sau rehidratare incorectă, lipsa nutrienților ori borhot prea dens.");
    if (f.diagTemp === "Sub 15 °C") g.push("Borhotul tău are sub 15 °C — în acest caz fermentația poate porni lent. Urmărește un interval de aproximativ 15–20 °C.");
    if (f.diagTemp === "Nu am măsurat") g.push("Măsoară temperatura și în interiorul borhotului.");
    if (f.diagPh === "Nu am măsurat") g.push("Măsoară pH-ul cu un pH-metru calibrat — aciditatea perelor poate fi scăzută, iar acest lucru nu se poate aprecia după gust.");
    if (f.diagPh === "Da, mai mare de atât") g.push("pH-ul măsurat este peste reperul tehnologic de cca 3,0–3,3. Se poate lua în calcul o corecție treptată cu un preparat acid de uz alimentar, cu amestecare temeinică și măsurare repetată — niciodată la întâmplare.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform indicațiilor producătorului — de exemplu, fișa unei drojdii selecționate uscate descrie o cantitate de apă fără clor de cca zece ori mai mare, la 35–40 °C, și un repaus de cca 15 minute.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai controlată se recomandă o drojdie selecționată potrivită pentru borhot de fructe, conform indicațiilor producătorului.");
    if (f.diagNutrient === "Nu") g.push("Nu ai folosit nici nutrient pentru drojdie — când aportul de nutrienți este nesigur, acesta poate susține fermentația, dar nu este o soluție garantată.");
    if (s.condition === "kemeny") g.push("La un borhot făcut din pere tari, necoapte merită verificată și problema amidonului (capitolul 04).");
    if (isThick(s)) g.push("Borhotul tău este dens — și acest lucru poate încetini fermentația uniformă (capitolele 03–04).");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Miros: <b>${nv(f.diagSmell)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`,
      `Drojdie/nutrient: <b>${nv(f.diagYeastNutrient)}</b>`
    ];
    if (f.diagSmell === "De putregai, rânced") {
      g.push("Mirosul de putregai, rânced, poate indica alterarea. În acest caz nu facem o recomandare automată de aditivi: lotul necesită o evaluare de specialitate.");
    } else {
      if (f.diagSmell === "De oțet") g.push("Mirosul de oțet poate semnala o problemă de calitate — redu introducerea de aer și verifică închiderea vasului.");
      g.push("Nu adăuga automat din nou drojdie sau nutrient: mai întâi măsoară temperatura și zahărul rezidual și evaluează starea borhotului.");
      if (f.diagTemp === "Sub 15 °C") g.push("Temperatura este sub 15 °C — doar acest lucru poate opri sau încetini puternic fermentația.");
      if (f.diagTemp === "Peste 20 °C") g.push("Temperatura este peste 20 °C — borhotul prea cald solicită drojdia și poate duce la pierderi de aromă.");
      if (f.diagSugar === "Da, este scăzut") g.push("Dacă zahărul rezidual este scăzut, este posibil ca borhotul să fi fermentat deja complet — vezi capitolul 08.");
      if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, aflat în fermentație, refractometrul Brix nu oferă direct o valoare sigură a zahărului.");
    }
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în vas: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Spumă la evacuarea gazelor: <b>${nv(f.foamAirlock)}</b>`
    ];
    g.push("Verifică mai întâi cât de plin este vasul și asigură o evacuare corespunzătoare a gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — se recomandă cca 20–25% pentru spumare și pentru modificarea de volum.");
    if (f.foamAirlock === "Da") g.push("Spuma a ajuns la supapa de fermentație sau la evacuarea gazelor — aceasta se poate înfunda, verifică imediat dacă gazul poate ieși liber.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura: borhotul de peste 20 °C poate fermenta mai intens.");
    g.push("Folosește antispumant doar dacă este justificat, un preparat potrivit pentru acest tip de fermentație, conform indicațiilor producătorului.");
  }

  else if (p === "suru") {
    checks = [
      `Starea perelor: <b>${nv(s.conditionLabel)}</b>`,
      `Modul de mărunțire: <b>${nv(f.pearProcessing)}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.pearConsistency)}</b>`
    ];
    g.push("Cauze posibile: conținut ridicat de pectină, fructe foarte coapte, păstoase, mărunțire prea fină sau desfacere insuficientă.");
    g.push("Recomandare: ia în calcul folosirea unei enzime pectolitice potrivite pentru borhot de fructe, exclusiv conform indicațiilor actuale ale produsului (capitolul 04).");
    g.push("Nu adăuga automat apă în borhot: apa diluează conținutul natural de zahăr.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica activitatea bacteriilor acetice și contactul cu aerul și poate semnala o problemă de calitate. Redu introducerea de aer, verifică închiderea și urmărește evoluția.",
      "De putregai": "În cazul unui miros de putregai nu facem o recomandare automată de aditivi: lotul necesită o evaluare de specialitate înainte de a face orice cu el.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura și aportul de nutrienți — dar nu doza automat, fără măsurare și fără evaluarea stării borhotului.",
      "De solvent": "Mirosul de solvent poate fi semnul unei temperaturi de fermentație prea ridicate sau al unor microorganisme nedorite. Verifică temperatura (15–20 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Sediment: <b>${nv(f.doneSediment)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`
    ];
    g.push("Verifică fermentația completă cu date măsurate, nu doar după barbotare.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual dintr-o probă reprezentativă. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function pearNotices(s) {
  const f = s.followups, out = [];
  if (seedsCrushed(s)) out.push({ tone: "warn", title: "⚠️ Este posibil ca semințele să fi fost sfărâmate",
    text: "Semințele de pere conțin amigdalină, de aceea sfărâmarea lor intenționată trebuie evitată. Aceasta nu înseamnă automat că întregul borhot este periculos sau trebuie distrus — cazul trebuie evaluat individual din punct de vedere tehnologic. La următorul lot, pe cât posibil, îndepărtează cotorul și evită măcinarea semințelor." });
  if (f.pearSeeds === "Am prelucrat fructul întreg") out.push({ tone: "info", title: "Cotorul a rămas în borhot",
    text: "Când prelucrezi fructul întreg, ai grijă să nu sfărâmi intenționat semințele. Dacă tehnologia permite, îndepărtarea cotorului este avantajoasă." });
  if (f.pearStarch === "Da, testul a fost pozitiv") out.push({ tone: "warn", title: "Amidon în pere",
    text: "Testul cu iod pozitiv indică prezența amidonului, care poate provoca lipirea borhotului și probleme tehnologice în timpul distilării. În acest caz se poate lua în calcul o enzimă de tip amilază, care descompune amidonul, exclusiv conform indicațiilor preparatului respectiv. Aceasta nu este același lucru cu tratamentul cu enzimă pectolitică — enzima pectolitică nu rezolvă această problemă." });
  if ((f.pearStarch === "Nu am făcut test" || f.pearStarch === "Nu știu ce este") && s.condition === "kemeny") out.push({ tone: "info", title: "Merită să faci un test pentru amidon",
    text: "La perele tari, culese devreme, poate fi justificat testul cu iod pentru amidon: colorarea în albastru închis sau negru indică prezența amidonului. Detalii în capitolul 04." });
  if (f.pearConsistency === "Foarte lipicios, greu de amestecat" || f.pearConsistency === "Dens, păstos") out.push({ tone: "info", title: "Borhot dens, lipicios — gândește-te la pectină",
    text: "Din cauza conținutului de pectină al perelor, o astfel de consistență apare des. O enzimă pectolitică potrivită pentru borhot de fructe poate fi un ajutor tehnologic, conform indicațiilor actuale ale produsului. Nu adăuga automat apă." });
  if (f.pearConsistency === "Conține bucăți mari de fructe" || f.pearProcessing === "Le-am pus în vas întregi sau în bucăți mari") out.push({ tone: "info", title: "Bucăți mari de fructe în borhot",
    text: "În fructele rămase în bucăți mari, întregi, eliberarea zaharurilor și fermentația pot fi mai neuniforme. Înainte de începerea fermentației merită să desfaci corespunzător fructele (capitolul 02)." });
  if (f.pearConsistency === "Prea subțire") out.push({ tone: "info", title: "Borhotul este prea subțire",
    text: "Verifică dacă nu a avut loc o diluare inutilă: apa adăugată reduce conținutul natural de zahăr și modifică compoziția materiei prime." });
  return out;
}

function pearFocusExtra(s, focus) {
  if (s.problem === "suru" || isThick(s)) { focus.add(2); focus.add(3); }
  if (s.followups.pearStarch === "Da, testul a fost pozitiv" || s.condition === "kemeny") { focus.add(0); focus.add(3); }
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
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe coapte, dar cu pulpa mai tare", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "fructe coapte, dar cu pulpa mai tare"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Grad de coacere diferit", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe cu grad de coacere diferit"; } },
  { label: "Fructe lovite sau strivite", apply: s => { s.condition = "serult"; s.conditionLabel = "fructe lovite sau strivite"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } }
];

const PLUM_TEMP_OPTS = ["Sub 18 °C", "Între 18 și 22 °C", "Peste 22 °C", "Nu am măsurat"];

const PLUM_FU = {
  variety: { text: "Cu ce soi de prune lucrezi?", opts: ["Bistrițene (Besztercei)", "Prune roșii (Vörös szilva)", "Stanley", "Cacanska Lepotica", "Cacanska Rodna", "Renclod (Ringló)", "Mirabele", "Prune amestecate", "Altceva", "Nu știu"], key: "plumVariety" },
  freestone: { text: "Cât de ușor se desprinde sâmburele de pulpă?", opts: ["Sâmburele se desprinde ușor de pulpă", "Sâmburele se desprinde greu", "La o parte din fructe se desprinde, la alta nu", "Nu știu"], key: "plumFreestone" },
  pitting: { text: "Cum ai scos sâmburii?", opts: ["I-am scos complet, cu o mașină de scos sâmburi", "I-am scos cu mâna", "Sâmburi scoși parțial", "Am prelucrat fructele întregi, cu sâmburi", "Nu știu"], key: "plumPitting" },
  seeds: { text: "Au rămas sâmburi în borhot?", opts: ["Nu, sâmburii au fost scoși complet", "Da, dar sâmburii sunt intacți", "Da, este posibil ca unii sâmburi să fie deteriorați", "Da, este posibil să fi ajuns și sâmburi sfărâmați", "Nu știu"], key: "plumSeeds" },
  grinding: { text: "Prin ce metodă ai mărunțit prunele?", opts: ["După scoaterea sâmburilor, cu zdrobitorul de fructe", "După scoaterea sâmburilor, le-am pasat cu grijă", "Am mărunțit prunele întregi", "Am lucrat cu un zdrobitor puternic", "Prin altă metodă"], key: "plumGrinding" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Ușor de amestecat, omogen", "Dens, păstos", "Lipicios, greu de amestecat", "Conține bucăți mari de fructe", "Prea subțire", "Nu știu"], key: "plumConsistency" },
  ph: { text: "Ai măsurat pH-ul?", opts: ["Da, este între 2,8 și 3,5", "Da, este peste 3,5", "Da, este sub 2,8", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "plumPh" }
};

const PLUM_PROBLEM_FOLLOWUPS = {
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: PLUM_TEMP_OPTS, key: "diagTemp" },
    PLUM_FU.ph,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: PLUM_TEMP_OPTS, key: "diagTemp" },
    PLUM_FU.ph,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în recipient?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  magozas: [
    { text: "Când a avut loc prelucrarea?", opts: ["Astăzi", "Acum 1–3 zile", "Acum mai mult de 3 zile"], key: "seedProcessed" },
    { text: "De cât timp stă borhotul?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "seedStanding" }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Când a început fermentația?", opts: ["Acum mai puțin de 1 săptămână", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "doneStart" },
    { text: "Care este temperatura borhotului?", opts: PLUM_TEMP_OPTS, key: "diagTemp" }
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
  return s.followups.plumSeeds === "Da, este posibil să fi ajuns și sâmburi sfărâmați";
}
function plumSeedsInMash(s) {
  const f = s.followups;
  return (f.plumSeeds && f.plumSeeds.indexOf("Da") === 0) || f.plumPitting === "Am prelucrat fructele întregi, cu sâmburi" || f.plumPitting === "Sâmburi scoși parțial";
}
function plumThick(s) {
  const c = s.followups.plumConsistency;
  return c === "Dens, păstos" || c === "Lipicios, greu de amestecat";
}

const PLUM_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea prunelor",
    mit: `<p>Alege prune complet coapte sau moderat răscoapte, sănătoase și curate.</p>
<p>La baza unui borhot bun de prune stau fructele cu un grad de coacere potrivit, cu conținut natural de zahăr și cu miros și aromă caracteristice.</p>`,
    miert: `<p>Gradul de coacere al prunelor influențează direct conținutul de zahăr, aroma și ușurința de prelucrare a borhotului, precum și rezultatul fermentației.</p>
<p>Fructele tari, necoapte, sunt mai puțin potrivite pentru borhot. Prunele coapte corespunzător se desfac mai ușor, iar aromele caracteristice se pot pune mai bine în valoare.</p>
<p>Fructele putrede, mucegăite sau puternic lovite nu sunt o materie primă corespunzătoare. Fructele sâmburoase deteriorate mecanic și alterate pot fi deosebit de problematice, deoarece poate crește și riscul eliberării compușilor cianogeni din sâmburi.</p>`,
    hogyan: `<ol>
<li>Sortează prunele.</li>
<li>Îndepărtează fructele mucegăite, putrede și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile, codițele și alte corpuri străine.</li>
<li>Spală fructele foarte murdare.</li>
<li>După spălare lasă-le să se scurgă.</li>
<li>Verifică dacă fructele sunt coapte corespunzător.</li>
<li>După sortare începe cât mai repede scoaterea sâmburilor și prelucrarea.</li>
</ol>
<p>Materia primă potrivită poate fi, de exemplu: Bistrițene (Besztercei), Prune roșii (Vörös szilva), Stanley, Cacanska Lepotica, Cacanska Rodna, Renclod (Ringló), Mirabele, precum și alte soiuri de prune coapte corespunzător.</p>
<p>Conținutul de zahăr, aciditatea, textura pulpei și ușurința desprinderii sâmburelui pot diferi de la un soi la altul.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat prune lovite sau strivite — sortează-le cu deosebită atenție, deoarece la fructele sâmburoase deteriorate poate fi mai mare și riscul eliberării compușilor din sâmburi.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu prune răscoapte — se pot prelucra, dar nu le lăsa să stea mult timp.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>În cazul tău:</b> ai indicat prune cu pulpa mai tare — verifică gradul de coacere, deoarece fructele tari se desfac mai greu.</p>";
      else if (s.condition === "hullott") extra = "<p><b>În cazul tău:</b> lucrezi cu prune căzute — sortează cu deosebită atenție fructele culese de pe jos și, la nevoie, spală-le.</p>";
      return extra + `<ul>
<li>Nu încerca să salvezi fructele mucegăite cu auxiliari.</li>
<li>Fructele putrede nu sunt potrivite pentru un borhot de bună calitate.</li>
<li>Prunele răscoapte, dar sănătoase, se pot prelucra, dar nu le lăsa să stea mult timp.</li>
<li>Verifică deosebit de atent fructele lovite.</li>
<li>Nu amâna scoaterea sâmburilor.</li>
<li>În timpul prelucrării păstrează curate uneltele și vasele.</li>
</ul>`;
    },
    honnan: `<p>Prunele potrivite:</p>
<ul>
<li>sunt coapte sau moderat răscoapte;</li>
<li>au un miros de fruct plăcut, caracteristic;</li>
<li>nu este mucegăit;</li>
<li>nu sunt putrede;</li>
<li>sunt fără impurități străine;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>
<p>Pentru evaluarea conținutului de zahăr și a pH-ului fă, pe cât posibil, măsurători, nu decide doar după gust.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Scoaterea sâmburilor și desfacerea prunelor",
    mit: s => `<p>Pe cât posibil, scoate sâmburii prunelor, apoi desfă corespunzător pulpa${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești utilaje pentru scoaterea sâmburilor și desfacerea pulpei` : ""}.</p>
<p>Scopul prelucrării este ca zahărul din fruct să devină accesibil pentru drojdie, evitând totodată deteriorarea și sfărâmarea sâmburilor.</p>`,
    miert: `<p>Sâmburele de prună și miezul lui pot conține glicozide cianogene, printre care amigdalină.</p>
<p>La sfărâmarea miezului, din acești compuși se poate elibera acid cianhidric. Nu este doar o chestiune de siguranță alimentară: acidul cianhidric poate fi unul dintre precursorii formării carbamatului de etil.</p>
<p>Conform recomandării Comisiei Europene privind producerea distilatelor, sâmburii fructelor sâmburoase trebuie scoși, pe cât posibil. Dacă acest lucru nu se poate realiza, fructele trebuie mărunțite cu grijă, evitând sfărâmarea sâmburilor. Dacă este posibil, sâmburii trebuie îndepărtați din borhot și ulterior.</p>`,
    hogyan: s => `<h4>Metoda principală: scoaterea mecanică a sâmburilor</h4>
<ol>
<li>Introdu fructele curățate în mașina potrivită de scos sâmburi.</li>
<li>Verifică dacă utilajul separă corect pulpa de sâmbure.</li>
<li>După scoaterea sâmburilor verifică borhotul, ca să nu fi rămas în el o cantitate mai mare de sâmburi întregi sau deteriorați.</li>
<li>Prelucrează pulpa fără sâmburi cu un zdrobitor sau cu un utilaj de desfacere potrivit.</li>
<li>Pune cât mai repede borhotul gata făcut în vasul de fermentație.</li>
</ol>
<h4>Metoda secundară: scoaterea manuală a sâmburilor</h4>
<p>La cantități mai mici, sâmburii se pot scoate și cu mâna. Ai grijă ca pulpa să se desfacă bine, iar sâmburii să nu fie deteriorați.</p>
<h4>Dacă sâmburii nu pot fi scoși</h4>
<p>Dacă prunele trebuie prelucrate întregi sau împreună cu sâmburii:</p>
<ul>
<li>aplică doar o mărunțire blândă;</li>
<li>nu folosi un zdrobitor care sfărâmă sâmburii;</li>
<li>dacă este posibil, separă ulterior sâmburii de borhot;</li>
<li>nu păstra nejustificat de mult borhotul care conține sâmburi;</li>
<li>continuă prelucrarea lotului doar cu un control tehnologic și de siguranță alimentară corespunzător.</li>
</ul>` +
      (s.followups.plumPitting ? `<p><b>Conform răspunsului tău:</b> ${s.followups.plumPitting.toLowerCase()}${s.followups.plumGrinding ? `; mărunțire: ${s.followups.plumGrinding.toLowerCase()}` : ""}.</p>` : ""),
    mire: s => (s.followups.plumFreestone === "Sâmburele se desprinde greu" || s.followups.plumFreestone === "La o parte din fructe se desprinde, la alta nu"
        ? "<p><b>În cazul tău:</b> sâmburii nu se desprind ușor sau nu la toate fructele — aici sunt deosebit de importante tehnologia potrivită de scoatere a sâmburilor și verificarea ulterioară.</p>" : "") + `<ul>
<li>Reglarea corectă a mașinii de scos sâmburi este extrem de importantă.</li>
<li>Sâmburii deteriorați sau sparți reprezintă un risc separat.</li>
<li>La soiurile cu sâmbure aderent, îndepărtarea completă a sâmburilor poate fi mai dificilă.</li>
<li>Nu folosi sfărâmarea sâmburilor ca truc casnic pentru intensificarea aromei.</li>
<li>Nu confunda desfacerea pulpei cu sfărâmarea sâmburilor.</li>
<li>Curăță mașina de scos sâmburi înainte și după fiecare utilizare.</li>
</ul>`,
    honnan: `<p>Prunele prelucrate corespunzător:</p>
<ul>
<li>au sâmburii scoși în mare parte sau complet;</li>
<li>au pulpa bine desfăcută;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>se transferă ușor în vasul de fermentație;</li>
<li>au o consistență uniformă.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de prune",
    mit: "<p>Verifică dacă din prelucrarea prunelor a rezultat un borhot cu consistență potrivită, ușor de manipulat și de amestecat.</p>",
    miert: `<p>Prunele sunt fructe cărnoase, zemoase, care se prelucrează ușor când sunt coapte corespunzător. O mărunțire nepotrivită poate însă crea două tipuri de probleme:</p>
<ul>
<li>dacă este prea grosieră, pulpa nu se desface corespunzător;</li>
<li>dacă este prea intensă, borhotul poate deveni excesiv de păstos și lipicios.</li>
</ul>
<p>Borhotul dens se amestecă, se pompează și se manipulează mai greu. Și conținutul de pectină influențează consistența.</p>`,
    hogyan: s => `<ol>
<li>După scoaterea sâmburilor verifică consistența pulpei.</li>
<li>La nevoie, desfă pulpa cu un zdrobitor de fructe potrivit.</li>
<li>Amestecă borhotul.</li>
<li>Observă cât de omogen și de ușor de mișcat este.</li>
<li>Dacă este prea dens, verifică dacă este justificată folosirea unei enzime pectolitice.</li>
<li>Dacă rămân bucăți mari în el, verifică procesul de mărunțire.</li>
</ol>
<p>Nu adăuga automat apă în borhot pentru a-i reduce densitatea. Apa diluează conținutul natural de zahăr și modifică compoziția borhotului.</p>` +
      (s.followups.plumConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.plumConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Borhotul nu trebuie să conțină bucăți mari, neprelucrate, de fructe.</li>
<li>Pasarea excesivă poate îngreuna prelucrarea ulterioară.</li>
<li>La un borhot foarte dens analizează cauzele legate de conținutul de pectină.</li>
<li>Verifică și după scoaterea sâmburilor dacă au rămas sâmburi în borhot.</li>
<li>Nu încerca să rezolvi problema adăugând automat apă.</li>
</ul>`,
    honnan: `<p>Borhotul de prune potrivit:</p>
<ul>
<li>este omogen;</li>
<li>se amestecă bine;</li>
<li>nu conțin bucăți mari, întregi, de fructe;</li>
<li>nu este prea subțire;</li>
<li>se transferă ușor;</li>
<li>nu conține sâmburi de prune sfărâmați intenționat.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la prune?",
    mit: "<p>Evaluează consistența borhotului de prune și ușurința de prelucrare legată de conținutul de pectină. Folosește enzimă pectolitică doar dacă este cu adevărat necesară, iar preparatul ales este potrivit pentru acest scop.</p>",
    miert: `<p>Pectina este un carbohidrat complex natural, aflat în peretele celular al fructelor. În borhot:</p>
<ul>
<li>poate crește vâscozitatea;</li>
<li>poate face masa de fructe mai densă;</li>
<li>poate îngreuna amestecarea și pomparea;</li>
<li>poate influența desfacerea pulpei.</li>
</ul>
<p>Enzimele pectolitice pot ajuta la fluidizarea masei de fructe.</p>
<p><b>Aspect important legat de metanol:</b> la descompunerea pectinei se poate elibera și metanol, în funcție de tipul preparatului enzimatic și de activitatea lui pectin-metilesterazică. De aceea nu este corect să se afirme că orice enzimă pectolitică reduce automat conținutul de metanol al borhotului sau al distilatului finit.</p>
<p>Cantitatea de metanol depinde de mai mulți factori: conținutul de pectină al fructelor, gradul lor de coacere, proprietățile enzimei folosite, condițiile tratamentului enzimatic, precum și tehnologia de fermentare și distilare.</p>`,
    hogyan: `<ol>
<li>Verifică consistența borhotului.</li>
<li>Dacă este ușor de manipulat, nu este neapărat necesar să folosești o enzimă.</li>
<li>Dacă este prea dens sau greu de pompat, ia în calcul folosirea unei enzime pectolitice potrivite.</li>
<li>Folosește exclusiv un preparat de uz alimentar, potrivit pentru tratarea borhotului de fructe.</li>
<li>Stabilește întotdeauna doza exactă pe baza prezentării de produs a producătorului.</li>
<li>Amestecă enzima în borhot conform instrucțiunilor producătorului.</li>
</ol>
<p>Nu există o singură doză de enzimă valabilă pentru toate soiurile de prune.</p>`,
    extra: {
      label: "Sâmburii și pectina nu sunt aceeași problemă tehnologică",
      text: `<p>Descompunerea pectinei și gestionarea sâmburilor de prune sunt două lucruri separate.</p>
<p>Enzima pectolitică nu rezolvă riscul de siguranță alimentară provenit din sâmburii sfărâmați rămași în borhot.</p>
<p>Nu încerca să rezolvi cu enzime problema legată de sâmburi.</p>`
    },
    mire: `<ul>
<li>Nu folosi automat enzimă pectolitică la orice borhot de prune.</li>
<li>Nu te aștepta ca enzima să reducă conținutul de metanol.</li>
<li>Preparatele enzimatice au activități diferite.</li>
<li>Enzima pectolitică și cea care descompune amidonul nu sunt interschimbabile.</li>
<li>Borhotul care conține sâmburi necesită o evaluare tehnologică separată.</li>
<li>Stabilește întotdeauna doza conform documentației producătorului.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>borhotul poate deveni mai ușor de manipulat;</li>
<li>amestecarea poate deveni mai ușoară;</li>
<li>vâscozitatea poate scădea;</li>
<li>desfacerea pulpei poate deveni mai uniformă.</li>
</ul>
<p>Tratamentul enzimatic nu dovedește singur fermentația corespunzătoare a borhotului sau siguranța alimentară a distilatului finit.</p>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației",
    mit: "<p>Înainte de fermentație verifică pH-ul, temperatura și consistența borhotului, precum și curățenia vasului de fermentație.</p>",
    miert: `<p>Aciditatea și pH-ul borhotului de prune pot varia în funcție de soi, de gradul de coacere și de locul de cultivare. Un pH prea mare poate favoriza înmulțirea microorganismelor nedorite, ceea ce poate provoca defecte de calitate.</p>
<p>O protecție corespunzătoare prin aciditate și o fermentație dirijată pot ajuta la păstrarea aromelor fructului și la o fermentație uniformă.</p>
<p>Reperul tehnologic din documentațiile maghiare ale pălincii de prune: <b>pH 2,8–3,5</b>, <b>temperatură de fermentație 18–22 °C</b>. Acestea sunt valori din specificațiile de producție ale anumitor indicații geografice, nu rețete obligatorii automat pentru toate soiurile de prune. Ghidul general C. Schliessmann pentru distilate din fructe indică, pentru protecția prin aciditate, un pH de aproximativ 3,0–3,3.</p>`,
    hogyan: s => `<h4>1. Măsurarea pH-ului</h4>
<p>Măsoară pH-ul borhotului cu un pH-metru calibrat. La prune, un bun reper tehnologic de pornire poate fi intervalul 2,8–3,5, în funcție de fructele și de tehnologia concretă.</p>
<p>Dacă pH-ul este prea mare, corectează-l cu un acid potrivit, destinat uzului alimentar. Adaugă acidul treptat:</p>
<ul>
<li>folosește o soluție diluată corespunzător, dacă indicațiile producătorului recomandă acest lucru;</li>
<li>amestecă uniform;</li>
<li>măsoară din nou după fiecare intervenție;</li>
<li>nu folosi o cantitate de acid stabilită la întâmplare.</li>
</ul>` + (s.followups.plumPh ? `<p><b>Răspunsul tău:</b> ${s.followups.plumPh.toLowerCase()}.</p>` : "") + `
<h4>2. Verificarea temperaturii</h4>
<p>Pentru o fermentație dirijată a prunelor, intervalul 18–22 °C poate fi un punct de pornire tehnologic potrivit. Menține temperatura cât mai constantă și evită variațiile excesive.</p>
<h4>3. Pregătirea vasului de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat.</li>
<li>Folosește exclusiv un recipient potrivit pentru uz alimentar.</li>
<li>Nu-l umple complet.</li>
<li>Lasă suficient spațiu liber pentru spumare și pentru mișcarea borhotului.</li>
<li>Asigură o evacuare corespunzătoare a gazelor cu supapă de fermentație sau cu închidere cu apă.</li>
</ul>`,
    mire: `<ul>
<li>Măsoară pH-ul, nu-l estima după gust.</li>
<li>Calibrează regulat pH-metrul.</li>
<li>Adaugă acidul treptat.</li>
<li>Nu folosi acizi de proveniență necunoscută sau care nu sunt de uz alimentar.</li>
<li>Măsoară și temperatura borhotului, nu doar pe cea a încăperii.</li>
<li>La un borhot care conține sâmburi acordă o atenție sporită igienei și unui timp de păstrare cât mai scurt.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>pH-ul borhotului este măsurat și notat;</li>
<li>temperatura este potrivită;</li>
<li>vasul este curat;</li>
<li>borhotul este ușor de manipulat;</li>
<li>evacuarea gazelor este asigurată;</li>
<li>ai verificat rezultatul scoaterii sâmburilor.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: `<p>Pentru fermentarea borhotului de prune alege o drojdie selecționată potrivită pentru borhoturi de fructe și pentru fructe sâmburoase.</p>
<p>O drojdie selecționată potrivită poate ajuta la o pornire mai rapidă și mai uniformă a fermentației.</p>`,
    miert: `<p>La fermentația spontană, fermentarea este realizată de microorganismele proprii ale fructelor. Este mai puțin previzibilă și poate duce la variații mai mari de calitate. Drojdia selecționată:</p>
<ul>
<li>poate accelera pornirea fermentației;</li>
<li>poate favoriza o fermentație uniformă;</li>
<li>poate ajuta la fermentarea corespunzătoare a zahărului;</li>
<li>poate da un profil aromatic mai previzibil.</li>
</ul>
<p>Drojdia poate avea nevoie și de un aport corespunzător de nutrienți. Compoziția nutritivă naturală a fructelor nu este suficientă în toate cazurile.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea borhotului de prune. Fă întotdeauna rehidratarea conform prezentării de produs a producătorului. Procesul general:</p>
<ol>
<li>Pregătește cantitatea necesară de apă.</li>
<li>Verifică temperatura apei.</li>
<li>Adaugă drojdia uscată conform instrucțiunilor produsului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită diferența mare de temperatură dintre soluția de drojdie și borhot.</li>
<li>Adaugă în borhot drojdia pregătită corespunzător.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la o materie primă cu compoziție nutritivă nesigură;</li>
<li>la un borhot cu conținut ridicat de zahăr;</li>
<li>la o fermentație lentă sau care pornește greu;</li>
<li>dacă au existat anterior probleme de fermentație;</li>
<li>dacă măsurătorile tehnologice arată că este necesară completarea nutrienților.</li>
</ul>
<p>Dozajul corect și eventuala adăugare în mai multe tranșe sunt stabilite întotdeauna de indicațiile actuale ale produsului.</p>`,
    mire: `<ul>
<li>Nu folosi automat prea mult nutrient.</li>
<li>Nu doza drojdia la întâmplare.</li>
<li>La rehidratare respectă instrucțiunile producătorului.</li>
<li>O diferență prea mare de temperatură poate afecta drojdia.</li>
<li>Drojdia selecționată și nutrientul au roluri diferite.</li>
<li>Tipul drojdiei nu garantează singur un anumit conținut de alcool.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, activitatea, mirosul și starea borhotului de prune.</p>",
    miert: `<p>Drojdia transformă zaharurile din fructe în alcool și dioxid de carbon. Procesul generează căldură, o parte din pulpă se poate ridica la suprafață, iar deasupra borhotului se poate forma așa-numita căciulă.</p>
<p>Pentru o fermentație corespunzătoare sunt importante: temperatura uniformă, protecția prin aciditate, igiena, buna funcționare a drojdiei și evacuarea controlată a gazelor.</p>`,
    hogyan: `<p>Verifică zilnic următoarele:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului. La o fermentație dirijată a prunelor, intervalul 18–22 °C se poate folosi ca reper tehnologic.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și schimbările de la suprafața borhotului.</li>
<li><b>Formarea căciulii:</b> părțile solide ale fructelor se pot ridica la suprafață. Dacă deasupra borhotului se formează o căciulă compactă, în funcție de tehnologie poate fi justificată reamestecarea blândă a părților de fruct. Intervino igienic și evită introducerea inutilă de aer.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros caracteristic prunelor și fructelor în fermentație. Fii atent la mirosurile neobișnuite, de oțet, de putregai sau de mucegai.</li>
<li><b>pH-ul:</b> la nevoie, repetă măsurarea pH-ului.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, activitatea de fermentație, mirosul, eventualele intervenții.</li>
</ol>`,
    mire: `<h4>Fermentație lentă</h4>
<p>Cauze posibile: temperatură nepotrivită; pH prea mare; pregătire incorectă a drojdiei; lipsa nutrienților; problemă de igienă.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al vasului și evacuarea gazelor. Folosește antispumant doar dacă este justificat, conform indicațiilor produsului respectiv.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu alți aditivi.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>
<h4>Sâmburi în borhot</h4>
<p>Dacă sâmburii nu au fost scoși complet sau au ajuns în borhot sâmburi deteriorați, evaluează separat cazul. Nu confunda aroma tradițională de sâmbure cu noțiunea de borhot care poate fi prelucrat în siguranță.</p>`,
    honnan: `<p>Borhotul de prune care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un miros fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rămas.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de prune a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura să se fi modificat;</li>
<li>evacuarea gazelor din vas să fie problematică;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Fermentația completă trebuie apreciată pe baza mai multor semne și, pe cât posibil, a datelor măsurate.</p>`,
    hogyan: `<ol>
<li>Verifică dacă formarea activă a gazelor a încetat.</li>
<li>Verifică mirosul borhotului.</li>
<li>Verifică să nu se mai simtă un gust dulce pronunțat.</li>
<li>Dacă ai posibilitatea, măsoară zahărul rezidual.</li>
<li>Repetă măsurătoarea mai târziu, ca să vezi dacă valoarea este stabilă.</li>
<li>Evaluează rezultatele împreună cu starea întregului borhot.</li>
</ol>
<p>Pentru măsurare folosește o probă reprezentativă, pregătită corespunzător.</p>
<p><b>Important:</b> într-un mediu de fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului rezidual. Măsurarea Brix este potrivită în primul rând pentru estimarea conținutului de zahăr al fructelor și al borhotului înainte de fermentație. La sfârșitul fermentației folosește un test adecvat de zahăr rezidual sau o altă metodă analitică potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Nu folosi o singură măsurătoare pentru a evalua întregul lot.</li>
<li>Schimbarea temperaturii poate influența activitatea de fermentație.</li>
<li>Durata exactă a fermentației depinde de compoziția fructelor și de tehnologie.</li>
</ul>
<p>În documentațiile maghiare ale pălincii de prune din Nagykunság și Békés apare o durată optimă de fermentație de aproximativ 10–14 zile, dar aceasta nu este o durată obligatorie pentru orice lot.</p>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros curat, caracteristic fermentației.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de prune fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de prune fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are protecția microbiologică completă a fermentației active. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aroma fructelor se poate deteriora;</li>
<li>se pot forma gusturi și mirosuri nedorite.</li>
</ul>
<p>La borhotul de prune, prezența sâmburilor este deosebit de importantă. Conform recomandării Comisiei Europene, borhotul fermentat de fructe sâmburoase care conține sâmburi poate fi păstrat înainte de distilare doar cât mai puțin timp posibil, deoarece la o păstrare mai lungă acidul cianhidric se poate elibera și din sâmburi intacți.</p>`,
    hogyan: s => `<ol>
<li>Verifică stadiul fermentației complete.</li>
<li>Verifică dacă sâmburii au fost scoși corespunzător.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai curând posibil.</li>
<li>Dacă nu îl poți distila imediat, păstrează-l într-un vas bine închis, potrivit pentru uz alimentar.</li>
<li>Ai grijă să limitezi pătrunderea aerului.</li>
<li>Urmărește o temperatură de păstrare scăzută.</li>
<li>În timpul păstrării verifică starea borhotului.</li>
</ol>
<p>Dacă au rămas sâmburi în borhot, timpul de păstrare trebuie redus foarte mult, iar prelucrarea ulterioară trebuie făcută sub un control de specialitate corespunzător.</p>` +
      (plumSeedsInMash(s) ? "<p><b>În cazul tău:</b> conform răspunsurilor tale, în borhot pot fi și sâmburi — fii deosebit de atent la acest punct.</p>" : ""),
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Nu te baza exclusiv pe încetarea barbotării.</li>
<li>Dacă au rămas sâmburi în borhot, nu-l păstra nejustificat de mult timp.</li>
<li>Dacă sâmburii au fost sfărâmați, nu continua automat prelucrarea.</li>
<li>Riscul de acid cianhidric și de carbamat de etil al distilatelor din fructe sâmburoase nu poate fi apreciat doar după miros sau gust.</li>
</ul>
<p>Siguranța alimentară a distilatului finit trebuie verificată prin analize adecvate. Îndepărtarea sâmburilor este un pas preventiv important, dar nu înlocuiește analiza produsului finit.</p>`,
    honnan: `<p>Borhotul de prune pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut suficient de scăzut de zahăr rezidual;</li>
<li>are un miros curat, fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>are verificate scoaterea sâmburilor și starea acestora.</li>
</ul>`,
    ezutanKey: null
  }
];

function plumProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    habzik: "Borhotul tău de prune face prea multă spumă",
    suru: "Borhotul tău de prune este prea dens",
    szag: "Borhotul tău de prune are un miros ciudat",
    magozas: "Sâmburii nu au fost scoși corespunzător",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Măsurarea pH-ului: <b>${nv(f.plumPh)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`,
      `Gradul de coacere al prunelor: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Cauze posibile: temperatură nepotrivită, pH prea mare, problemă la pregătirea drojdiei, lipsa nutrienților sau igienă necorespunzătoare.");
    if (f.diagTemp === "Sub 18 °C") g.push("Borhotul tău are sub 18 °C — pentru o fermentație dirijată a prunelor, reperul tehnologic este intervalul de aproximativ 18–22 °C.");
    if (f.diagTemp === "Nu am măsurat") g.push("Măsoară temperatura borhotului, nu doar pe cea a încăperii.");
    if (f.plumPh === "Da, este peste 3,5") g.push("pH-ul măsurat este peste 3,5 — acest lucru poate favoriza microorganismele nedorite. Îl poți corecta treptat cu un acid de uz alimentar, cu măsurare repetată.");
    if (f.plumPh === "Nu am făcut nicio măsurătoare" || f.plumPh === "Nu știu") g.push("Măsoară pH-ul cu un pH-metru calibrat — nu se poate aprecia după gust.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform prezentării de produs a producătorului, evitând o diferență mare de temperatură.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai previzibilă se recomandă o drojdie selecționată potrivită pentru borhot de fructe, conform indicațiilor producătorului.");
    if (f.diagNutrient === "Nu") g.push("Nu ai folosit nici nutrient pentru drojdie — când este justificat, acesta poate susține fermentația, dar nu este o soluție garantată.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${nv(f.plumPh)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Nu adăuga automat din nou drojdie sau nutrient fără date măsurate: mai întâi măsoară temperatura, pH-ul și zahărul rezidual.");
    if (f.diagTemp === "Sub 18 °C") g.push("O temperatură sub 18 °C poate încetini puternic fermentația chiar și singură.");
    if (f.diagTemp === "Peste 22 °C") g.push("Borhotul de peste 22 °C solicită drojdia și poate duce la pierderi de aromă.");
    if (f.plumPh === "Da, este peste 3,5") g.push("pH-ul este peste 3,5 — protecția prin aciditate nu este corespunzătoare, iar acest lucru poate contribui la problemă.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08).");
    if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, aflat în fermentație, refractometrul Brix nu oferă o valoare sigură.");
    if (plumSeedsInMash(s)) g.push("În borhotul tău pot fi și sâmburi — nu lăsa lotul să stea nejustificat de mult.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în recipient: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — pentru spumare și pentru mișcarea borhotului este nevoie de suficient loc.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat, pentru ca gazul să poată ieși liber.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura (18–22 °C).");
    g.push("Folosește antispumant doar dacă este justificat, conform indicațiilor produsului respectiv.");
  }

  else if (p === "suru") {
    checks = [
      `Gradul de coacere al prunelor: <b>${nv(s.conditionLabel)}</b>`,
      `Modul de mărunțire: <b>${nv(f.plumGrinding)}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.plumConsistency)}</b>`
    ];
    g.push("Cauze posibile: consistență prea păstoasă, vâscozitate ridicată, desfacere insuficientă a fructelor, conținut de pectină.");
    g.push("Recomandare: ia în calcul folosirea unei enzime pectolitice potrivite, exclusiv conform indicațiilor produsului respectiv (capitolul 04).");
    g.push("Nu adăuga automat apă în borhot: apa diluează conținutul natural de zahăr.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate (contact cu aerul, bacterii acetice). Nu încerca să o rezolvi automat cu un alt aditiv — redu introducerea de aer, verifică închiderea și urmărește evoluția.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura și aportul de nutrienți — dar nu doza automat, fără măsurare.",
      "De solvent": "Mirosul de solvent poate fi semnul unei temperaturi de fermentație prea ridicate sau al unor microorganisme nedorite. Verifică temperatura (18–22 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "magozas") {
    checks = [
      `Metoda de scoatere a sâmburilor: <b>${nv(f.plumPitting)}</b>`,
      `Sâmburi în borhot: <b>${nv(f.plumSeeds)}</b>`,
      `Data prelucrării: <b>${nv(f.seedProcessed)}</b>`,
      `De cât timp stă borhotul: <b>${nv(f.seedStanding)}</b>`
    ];
    if (plumCrushed(s)) {
      g.push("<b>Este posibil să fi ajuns în borhot și sâmburi sfărâmați.</b> Interiorul sâmburelui de prună poate conține compuși cianogeni, de exemplu amigdalină. Deteriorarea sâmburilor poate crește riscul eliberării de acid cianhidric. Nu încerca să rezolvi problema cu un alt aditiv. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.");
    } else if (f.plumSeeds === "Da, este posibil ca unii sâmburi să fie deteriorați") {
      g.push("În borhot pot fi și sâmburi deteriorați — aceasta reprezintă un risc separat. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.");
    } else if (plumSeedsInMash(s)) {
      g.push("Dacă este posibil, separă sâmburii de borhot și nu-l păstra nejustificat de mult timp: la o păstrare mai lungă, acidul cianhidric se poate elibera și din sâmburi intacți.");
    } else {
      g.push("Dacă nu ești sigur de rezultatul scoaterii sâmburilor, verifică dacă au rămas în borhot sâmburi întregi sau deteriorați.");
    }
    if (f.seedStanding === "Acum 1–2 săptămâni" || f.seedStanding === "Acum mai mult de 2 săptămâni") g.push("Borhotul stă deja de mai mult timp — la un borhot de fructe sâmburoase care conține sâmburi, timpul de păstrare trebuie redus la minimum.");
    g.push("Nu încerca să rezolvi problema legată de sâmburi cu enzimă pectolitică, cu acid sau adăugând mai multă drojdie.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Verifică fermentația completă cu date de măsurare adecvate, nu doar după barbotare.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual dintr-o probă reprezentativă. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.diagTemp === "Sub 18 °C") g.push("La un borhot rece activitatea poate încetini — aceasta nu înseamnă că fermentația este completă.");
    if (f.doneStart === "Acum mai puțin de 1 săptămână") g.push("În documentațiile maghiare apare o durată optimă de fermentație de cca 10–14 zile — este un reper, nu o durată obligatorie.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function plumNotices(s) {
  const f = s.followups, out = [];
  if (plumCrushed(s)) out.push({ tone: "warn", title: "⚠️ Avertisment de siguranță alimentară: sâmburi sfărâmați",
    text: "Interiorul sâmburelui de prună poate conține compuși cianogeni, de exemplu amigdalină. Deteriorarea sâmburilor poate crește riscul eliberării de acid cianhidric. Nu încerca să rezolvi problema cu un alt aditiv. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate." });
  else if (f.plumSeeds === "Da, este posibil ca unii sâmburi să fie deteriorați") out.push({ tone: "warn", title: "⚠️ În borhot pot fi sâmburi deteriorați",
    text: "Sâmburii deteriorați sau sparți reprezintă un risc separat. Dacă este posibil, îndepărtează sâmburii, nu păstra mult timp borhotul și cere o evaluare de specialitate înainte de a continua prelucrarea." });
  else if (f.plumSeeds === "Da, dar sâmburii sunt intacți" || f.plumPitting === "Am prelucrat fructele întregi, cu sâmburi" || f.plumPitting === "Sâmburi scoși parțial") out.push({ tone: "info", title: "Au rămas sâmburi în borhot",
    text: "Dacă este posibil, separă sâmburii de borhot. Păstrează borhotul care conține sâmburi cât mai puțin timp posibil, deoarece la o păstrare mai lungă acidul cianhidric se poate elibera și din sâmburi intacți. Continuă prelucrarea cu un control tehnologic și de siguranță alimentară corespunzător." });
  if (!plumCrushed(s) && (f.plumGrinding === "Am mărunțit prunele întregi" || f.plumGrinding === "Am lucrat cu un zdrobitor puternic")) out.push({ tone: "warn", title: "Este posibil ca sâmburii să fi fost deteriorați la mărunțire",
    text: "La mărunțirea prunelor întregi sau cu un zdrobitor puternic, sâmburii se pot sfărâma. Verifică borhotul și, dacă găsești sâmburi zdrobiți, nu încerca să rezolvi problema cu aditivi — cere o evaluare de specialitate. Data viitoare scoate mai întâi sâmburii și abia apoi desfă pulpa." });
  if (f.plumFreestone === "Sâmburele se desprinde greu" || f.plumFreestone === "La o parte din fructe se desprinde, la alta nu") out.push({ tone: "info", title: "Prune cu sâmburi mai greu de scos",
    text: "La soiurile cu sâmbure aderent este mai greu să îndepărtezi complet sâmburii, de aceea sunt deosebit de importante reglarea corectă a mașinii de scos sâmburi și verificarea ulterioară (capitolul 02)." });
  if (plumThick(s)) out.push({ tone: "info", title: "Borhot dens, lipicios",
    text: "Analizează cauzele legate de mărunțire și de conținutul de pectină. Dacă este justificat, se poate lua în calcul o enzimă pectolitică, conform indicațiilor produsului. Nu adăuga automat apă." });
  if (f.plumConsistency === "Conține bucăți mari de fructe") out.push({ tone: "info", title: "Bucăți mari de fructe în borhot",
    text: "Pulpa nu s-a desfăcut corespunzător. Verifică procesul de mărunțire — evitând sfărâmarea sâmburilor." });
  if (f.plumConsistency === "Prea subțire") out.push({ tone: "info", title: "Borhotul este prea subțire",
    text: "Verifică dacă nu a avut loc o diluare inutilă: apa adăugată reduce conținutul natural de zahăr și modifică compoziția borhotului." });
  if (f.plumPh === "Da, este peste 3,5" && s.problem !== "nemindul" && s.problem !== "megallt") out.push({ tone: "info", title: "pH-ul este peste 3,5",
    text: "Un pH prea mare poate favoriza microorganismele nedorite. Îl poți corecta cu un acid de uz alimentar, treptat, cu amestecare uniformă și cu o nouă măsurare după fiecare intervenție — fără o cantitate stabilită la întâmplare." });
  if (f.plumPh === "Da, este sub 2,8") out.push({ tone: "info", title: "pH-ul este sub 2,8",
    text: "Această valoare este sub reperul de 2,8–3,5 din documentațiile maghiare. În acest caz nu mai adăuga acid și verifică dacă instrumentul de măsură este calibrat." });
  return out;
}

function plumFocusExtra(s, focus) {
  if (s.problem === "suru" || plumThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || plumSeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (s.followups.plumPh === "Da, este peste 3,5") focus.add(4);
}

const PLUM_SOURCES = [
  { t: "Comisia Europeană – Recomandarea 2016/22/UE (fructe sâmburoase, scoaterea sâmburilor, acid cianhidric, carbamat de etil)", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj/eng" },
  { t: "Nagykunsági Szilvapálinka – documentația oficială a produsului", u: "https://gi.kormany.hu/download/c/b7/91000/20161013_Nagykuns%C3%A1gi%20SZILVA%20p%C3%A1linka%20term%C3%A9kle%C3%ADr%C3%A1s%20m%C3%B3dos%C3%ADtott%20%28Szicsek%29%20_javitott.pdf" },
  { t: "Békési Szilvapálinka – documentația tehnică oficială", u: "https://gi.kormany.hu/download/d/1b/52000/B%C3%A9k%C3%A9si%20Szilvap%C3%A1linka_Technical%20file%20related%20to%20PGI-HU-02053%20B%C3%A9k%C3%A9si%20Szilvap%C3%A1linka.pdf" },
  { t: "C. Schliessmann – Instructions for the production of fruit brandies", u: "https://www.c-schliessmann.de/media/anleitung_zur_herstellung_von_obstbraenden_eng_.pdf" },
  { t: "Kristl et al. (2024) – Dynamics of cyanogenic glycosides in apple and plum fruits, products, and byproducts", u: "https://doi.org/10.1111/1750-3841.17377" },
  { t: "KOKOFERM – Tehnologia de preparare și fermentare a borhotului pentru pălincă și alte distilate", u: "https://www.kokoferm.hu/resources/docs/P%C3%A1linka_%C3%A9s_egy%C3%A9b_p%C3%A1rlat_cefr%C3%A9z%C3%A9s_%C3%A9s_erjeszt%C3%A9s_technol%C3%B3gia.pdf" }
];

/* =========================================================
   ===================  KAJSZI MODUL  ======================
   ========================================================= */
const APRICOT_CONDITION_OPTIONS = [
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe coapte, dar cu pulpa încă mai tare", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "fructe coapte, dar cu pulpa încă mai tare"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Grad de coacere diferit", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe cu grad de coacere diferit"; } },
  { label: "Fructe lovite sau strivite", apply: s => { s.condition = "serult"; s.conditionLabel = "fructe lovite sau strivite"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } }
];

const APRICOT_TEMP_OPTS = ["Sub 18 °C", "Între 18 și 22 °C", "Peste 22 °C", "Nu am măsurat"];
const APRICOT_ROT_SMELL = "Miros care amintește de fermentație sau de alterare";

const APRICOT_FU = {
  variety: { text: "Cu ce soi de caise lucrezi?", opts: ["Gönci magyar kajszi", "Magyar kajszi C 235", "Mandulakajszi", "Bergeron", "Ceglédi Piroska", "Ceglédi bíborkajszi", "Ceglédi arany", "Ceglédi óriás", "Pannónia", "Caise amestecate", "Altceva", "Nu știu"], key: "apricotVariety" },
  aroma: { text: "Cât de intens este mirosul caiselor?", opts: ["Foarte aromat, miros caracteristic de caise", "Miros plăcut, dar discret", "Mai puțin aromat", "Miros de fruct crud, necopt", APRICOT_ROT_SMELL, "Nu știu"], key: "apricotAroma" },
  aromaRot: { text: "Se văd pe fructe părți mucegăite sau putrede?", opts: ["Nu, fructele sunt intacte", "Da, la câteva bucăți", "Da, văd și mucegai", "Nu pot aprecia"], key: "apricotRotCheck",
    showIf: s => s.followups.apricotAroma === APRICOT_ROT_SMELL, stopOn: ["Da, văd și mucegai"] },
  pitting: { text: "Cum ai scos sâmburii?", opts: ["I-am scos complet, cu o mașină de scos sâmburi", "I-am scos cu mâna", "Sâmburi scoși parțial", "Am prelucrat fructele întregi, cu sâmburi", "Nu știu"], key: "apricotPitting" },
  seeds: { text: "Au rămas sâmburi în borhot?", opts: ["Nu, sâmburii au fost scoși complet", "Da, dar sâmburii sunt intacți", "Da, este posibil ca unii sâmburi să fie deteriorați", "Da, este posibil să fi ajuns și sâmburi sfărâmați", "Nu știu"], key: "apricotSeeds" },
  processing: { text: "Cum ai prelucrat pulpa?", opts: ["După scoaterea sâmburilor, cu zdrobitorul de fructe", "După scoaterea sâmburilor, le-am pasat cu grijă", "Le-am tăiat cu mâna", "Am pus fructele întregi în vas", "Prin altă metodă"], key: "apricotProcessing" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Omogen, păstos și ușor de amestecat", "Dens, lipicios", "Foarte subțire", "Conține bucăți mari de fructe", "Greu de amestecat", "Nu știu"], key: "apricotConsistency" },
  ph: { text: "Ai măsurat pH-ul?", opts: ["Da, este între 2,8 și 3,5", "Da, este peste 3,5", "Da, este sub 2,8", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "apricotPh" },
  sugar: { text: "Ai măsurat conținutul de zahăr înainte de fermentație?", opts: ["Da, cu refractometrul Brix", "Da, cu alt instrument", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "apricotSugarMeasured" },
  sugarValue: { type: "number", text: "Ce valoare ai măsurat?", help: "Introdu valoarea în % Brix (% refractometric). Dacă nu-ți amintești exact, poți sări peste.", unit: "% Brix", min: 0, max: 40, step: 0.1, key: "apricotBrix",
    showIf: s => (s.followups.apricotSugarMeasured || "").indexOf("Da") === 0 }
};

const APRICOT_PROBLEM_FOLLOWUPS = {
  puhul: [
    { text: "Când ai cules sau ai cumpărat fructele?", opts: ["Astăzi", "De 1–2 zile", "Acum 3 zile sau mai mult"], key: "pickedWhen" },
    { text: "Cât timp au stat neprelucrate?", opts: ["Câteva ore", "Cam o zi", "2 zile sau mai mult"], key: "unprocessedTime" },
    { text: "La ce temperatură le-ai păstrat?", opts: ["La loc răcoros", "La temperatura camerei", "La căldură / la soare"], key: "storageTemp" },
    { text: "Se văd părți mucegăite sau putrede?", opts: ["Nu", "Da, la câteva bucăți", "Da, la multe bucăți"], key: "visibleRot" }
  ],
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" },
    APRICOT_FU.ph,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" },
    APRICOT_FU.ph,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în vas?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  magozas: [
    { text: "De cât timp stă borhotul?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "seedStanding" },
    { text: "Ai verificat pulpa după scoaterea sâmburilor?", opts: ["Da", "Parțial", "Nu"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Când a început fermentația?", opts: ["De mai puțin de 6 zile", "De 6–14 zile", "De mai mult de 14 zile"], key: "doneStart" },
    { text: "Care este temperatura borhotului?", opts: APRICOT_TEMP_OPTS, key: "diagTemp" }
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

function apricotCrushed(s) { return s.followups.apricotSeeds === "Da, este posibil să fi ajuns și sâmburi sfărâmați"; }
function apricotSeedsInMash(s) {
  const f = s.followups;
  return (f.apricotSeeds && f.apricotSeeds.indexOf("Da") === 0) || f.apricotPitting === "Am prelucrat fructele întregi, cu sâmburi" || f.apricotPitting === "Sâmburi scoși parțial" || f.apricotProcessing === "Am pus fructele întregi în vas";
}
function apricotThick(s) {
  const c = s.followups.apricotConsistency;
  return c === "Dens, lipicios" || c === "Greu de amestecat";
}
function apricotBrixNum(s) {
  const v = parseFloat(String(s.followups.apricotBrix || "").replace(",", "."));
  return isNaN(v) ? null : v;
}
function fmtNum(v) { return String(v).replace(".", ","); }

const APRICOT_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea caiselor",
    mit: `<p>Alege caise complet coapte, sănătoase, cu miros plăcut. Pentru prelucrare sunt potrivite fructele bine coapte, chiar ușor răscoapte, dar încă sănătoase.</p>
<p>La caise este deosebit de important să nu lași fructele culese să stea mult timp neprelucrate.</p>`,
    miert: `<p>Aroma și compoziția caiselor depind mult de gradul de coacere. Fructele culese prea devreme:</p>
<ul>
<li>pot avea un conținut mai scăzut de zahăr;</li>
<li>sunt mai puțin aromate;</li>
<li>au pulpa mai tare;</li>
<li>se prelucrează mai greu.</li>
</ul>
<p>Caisele coapte corespunzător sunt moi, aromate, zemoase și se prelucrează ușor. Fructele răscoapte, dar sănătoase, se pot folosi, însă materia primă excesiv de lovită, putredă sau mucegăită poate crea probleme de calitate și de igienă.</p>
<p>Caisele se înmoaie repede, de aceea merită să reduci la minimum timpul dintre sortare și prelucrare.</p>`,
    hogyan: `<ol>
<li>Sortează fructele.</li>
<li>Îndepărtează bucățile mucegăite, putrede și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile, codițele și alte impurități.</li>
<li>Spală fructele foarte murdare.</li>
<li>După spălare lasă-le să se scurgă.</li>
<li>Verifică gradul de coacere și mirosul fructelor.</li>
<li>După sortare începe cât mai curând scoaterea sâmburilor și prelucrarea.</li>
</ol>
<p>La prelucrarea caiselor este important ca materia primă să nu fie păstrată mult timp la cald, în lăzi deschise sau neprelucrată.</p>
<p><b>Soiuri cunoscute de caise:</b> Gönci magyar kajszi, Magyar kajszi C 235, Mandulakajszi, Bergeron, Ceglédi Piroska, Ceglédi bíborkajszi, Ceglédi arany, Ceglédi óriás, Pannónia, precum și alte soiuri de caise.</p>
<p>Documentația oficială a produsului Gönci Barackpálinka stabilește ca materie primă fructe coapte optim, în stare de la coapte până la răscoapte, sănătoase și fără mucegai. În document apare o valoare refractometrică de cel puțin 15,0%, dar aceasta este o cerință proprie a documentației Gönci, nu un minim general pentru toate caisele.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu caise răscoapte — se pot prelucra, dar nu le păstra mult timp și manevrează-le cu grijă.</p>";
      else if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat caise lovite sau strivite — sortează-le cu deosebită atenție și nu amâna prelucrarea.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>În cazul tău:</b> ai indicat caise cu pulpa mai tare — fructele culese prea devreme pot fi mai puțin aromate și pot avea un conținut mai scăzut de zahăr.</p>";
      else if (s.condition === "hullott") extra = "<p><b>În cazul tău:</b> lucrezi cu caise căzute — sortează cu atenție fructele culese de pe jos și, la nevoie, spală-le.</p>";
      return extra + `<ul>
<li>Nu încerca să salvezi fructele mucegăite cu auxiliari.</li>
<li>Fructele putrede și puternic lovite nu sunt o materie primă corespunzătoare.</li>
<li>Caisele răscoapte, dar sănătoase, se pot prelucra, dar nu le păstra mult timp.</li>
<li>Manevrează cu grijă fructele foarte moi.</li>
<li>Nu amâna prelucrarea.</li>
<li>După spălare nu le lăsa să stea mult timp ude și neprelucrate.</li>
<li>Nu considera automat corespunzătoare o materie primă contaminată cu reziduuri de pesticide sau de proveniență necunoscută.</li>
</ul>`;
    },
    honnan: `<p>Caisele potrivite:</p>
<ul>
<li>sunt coapte sau moderat răscoapte;</li>
<li>au un miros intens, caracteristic de caise;</li>
<li>au pulpa zemoasă și moale;</li>
<li>nu este mucegăit;</li>
<li>nu sunt putrede;</li>
<li>sunt fără impurități străine;</li>
<li>sunt într-o stare care permite prelucrarea rapidă.</li>
</ul>
<p>Pentru evaluarea conținutului de zahăr și a pH-ului fă, pe cât posibil, măsurători, nu decide doar după gust.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Scoaterea sâmburilor și desfacerea caiselor",
    mit: s => `<p>Pe cât posibil, scoate complet sâmburii caiselor, apoi desfă corespunzător pulpa${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești utilaje pentru scoaterea sâmburilor și desfacerea pulpei` : ""}.</p>
<p>Scopul este ca zahărul și substanțele aromatice din fruct să devină accesibile pentru fermentație, păstrând totodată intacți sâmburii și miezul lor.</p>`,
    miert: `<p>Caisele sunt fructe sâmburoase. Miezul aflat în interiorul cojii tari a sâmburelui poate conține amigdalină, adică o glicozidă cianogenă.</p>
<p>La sfărâmarea miezului, din amigdalină se poate elibera, prin procese enzimatice, acid cianhidric. Acesta poate reprezenta un risc de siguranță alimentară, iar la distilatele din fructe sâmburoase acidul cianhidric poate fi și unul dintre precursorii formării carbamatului de etil.</p>
<p>De aceea, scoaterea sâmburilor nu este importantă doar pentru gust și consistență, ci face parte și din prelucrarea în siguranță.</p>`,
    hogyan: s => `<h4>Metoda principală: scoaterea mecanică a sâmburilor</h4>
<ol>
<li>Introdu caisele curățate în mașina potrivită de scos sâmburi.</li>
<li>Verifică dacă mașina separă corect pulpa de sâmbure.</li>
<li>După scoaterea sâmburilor verifică pulpa, ca să nu fi rămas în ea o cantitate mai mare de sâmburi întregi.</li>
<li>Asigură-te că mașina nu a sfărâmat sâmburii.</li>
<li>Prelucrează pulpa fără sâmburi cu un utilaj potrivit de zdrobire și mărunțire.</li>
<li>Pune cât mai repede fructele prelucrate în vasul de fermentație.</li>
</ol>
<h4>La cantități mai mici: scoaterea manuală a sâmburilor</h4>
<ol>
<li>Desfă caisele cu mâna.</li>
<li>Îndepărtează sâmburele.</li>
<li>Verifică să nu fi rămas bucăți de sâmbure în pulpă.</li>
<li>Desfă în mod corespunzător fructele fără sâmburi.</li>
</ol>
<h4>Dacă sâmburii nu au fost scoși complet</h4>
<p>Dacă au rămas sâmburi întregi în borhot:</p>
<ul>
<li>pe cât posibil, îndepărtează-i;</li>
<li>nu folosi un zdrobitor care poate sfărâma sâmburii;</li>
<li>verifică dacă nu au apărut sâmburi deteriorați sau sparți;</li>
<li>continuă prelucrarea ținând cont de starea sâmburilor.</li>
</ul>
<p>Dacă sâmburii au fost sfărâmați, nu încerca să rezolvi problema cu alte enzime, cu acid sau adăugând drojdie. Lotul necesită o evaluare separată, de specialitate și de siguranță alimentară.</p>` +
      (s.followups.apricotPitting ? `<p><b>Conform răspunsului tău:</b> ${s.followups.apricotPitting.toLowerCase()}${s.followups.apricotProcessing ? `; prelucrarea pulpei: ${s.followups.apricotProcessing.toLowerCase()}` : ""}.</p>` : ""),
    mire: `<ul>
<li>Pe cât posibil, scoate toți sâmburii.</li>
<li>Nu sfărâma sâmburii și miezul lor.</li>
<li>Nu folosi un zdrobitor care mărunțește puternic fructele împreună cu sâmburii.</li>
<li>Verifică mașina de scos sâmburi înainte de fiecare utilizare.</li>
<li>După prelucrare verifică pulpa.</li>
<li>Nu încerca să obții acasă aromă de sâmbure prin sfărâmarea sâmburilor.</li>
</ul>`,
    extra: {
      label: "Diferență importantă: aroma de sâmbure de la Gönc nu este o rețetă casnică",
      text: `<p>În documentația oficială a produsului Gönci Barackpálinka, aroma plăcută de sâmbure apare ca parte a profilului senzorial tradițional, iar documentul menționează și readăugarea, la distilare, a sâmburilor uscați, în cadrul unei practici tehnologice speciale și reglementate.</p>
<p>Aceasta este însă o practică specială, legată de o anumită documentație de produs. Maestrul Borhotului nu recomandă readăugarea sau sfărâmarea sâmburilor: prelucrarea generală, în siguranță, se bazează pe scoaterea și separarea sâmburilor.</p>`
    },
    honnan: `<p>Caisele pregătite corespunzător:</p>
<ul>
<li>au sâmburii scoși complet sau în mare parte;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>au pulpa bine desfăcută;</li>
<li>se prelucrează ușor;</li>
<li>se transferă uniform în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de caise",
    mit: "<p>După scoaterea sâmburilor desfă pulpa caiselor și verifică dacă ai obținut un borhot omogen, cu o consistență potrivită și ușor de manipulat.</p>",
    miert: `<p>Caisele coapte sunt moi și zemoase, de aceea se transformă relativ ușor în pastă în timpul prelucrării.</p>
<p>Scopul nu este să faci din fructe un lichid inutil de subțire, ci ca pulpa să se desfacă bine, iar sucul bogat în zahăr să devină accesibil pentru drojdie.</p>
<p>În fructele prelucrate prea grosier pot rămâne bucăți mai mari, iar o mărunțire prea intensă poate face borhotul mai greu de manipulat.</p>`,
    hogyan: s => `<ol>
<li>Introdu caisele fără sâmburi într-un utilaj potrivit de zdrobire și mărunțire.</li>
<li>Prelucrează pulpa până la o consistență uniformă, păstoasă.</li>
<li>Verifică să nu fi rămas bucăți mari, întregi.</li>
<li>Amestecă borhotul.</li>
<li>Verifică dacă este suficient de omogen și de ușor de mișcat.</li>
<li>Pune cât mai repede borhotul gata făcut în vasul de fermentație.</li>
</ol>
<p>Documentația produsului Gönci Barackpálinka descrie fructe prelucrate până la o consistență păstoasă cu un zdrobitor-mărunțitor, după scoaterea sâmburilor. Scopul este deschiderea pereților celulari și facilitarea accesului drojdiei la zahărul din fruct.</p>` +
      (s.followups.apricotConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.apricotConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>După scoaterea sâmburilor verifică din nou borhotul.</li>
<li>Să nu rămână în el bucăți mari, întregi, de fructe.</li>
<li>Evită sfărâmarea sâmburilor.</li>
<li>Nu prelucra inutil de mult caisele foarte moi.</li>
<li>Borhotul trebuie să se amestece bine.</li>
<li>Nu dilua automat cu apă masa densă.</li>
</ul>`,
    honnan: `<p>Borhotul de caise potrivit:</p>
<ul>
<li>este păstos, omogen;</li>
<li>se amestecă bine;</li>
<li>nu conține bucăți mari, neprelucrate, de fructe;</li>
<li>nu conține sâmburi sparți intenționat;</li>
<li>este ușor de introdus în vas și de manipulat.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la caise?",
    mit: "<p>Verifică consistența borhotului de caise și evaluează dacă este nevoie de o enzimă pectolitică.</p>",
    miert: `<p>Pectina este un carbohidrat complex natural, aflat în peretele celular al fructelor. Pectina:</p>
<ul>
<li>contribuie la structura țesutului fructului;</li>
<li>poate crește vâscozitatea borhotului;</li>
<li>poate îngreuna desfacerea pulpei;</li>
<li>poate face borhotul mai dens.</li>
</ul>
<p>La prelucrarea caiselor, enzimele pectolitice pot ajuta la desfacerea pulpei și la obținerea unui borhot mai ușor de manipulat. Documentația oficială a produsului Gönci Barackpálinka menționează și folosirea unei enzime pectolitice la prepararea borhotului.</p>
<p>Este însă important că, la descompunerea pectinei, se poate elibera și metanol, în funcție de proprietățile și de activitatea preparatului enzimatic. De aceea nu este corect să se afirme că orice enzimă pectolitică reduce automat conținutul de metanol al distilatului finit.</p>`,
    hogyan: `<ol>
<li>Verifică consistența borhotului.</li>
<li>Dacă este ușor de manipulat și nu este prea dens, nu este neapărat necesar să folosești o enzimă.</li>
<li>Dacă este justificat, alege un preparat pectolitic potrivit pentru tratarea borhotului de fructe.</li>
<li>Stabilește întotdeauna doza produsului ales pe baza prezentării actuale a producătorului.</li>
<li>Adaugă enzima în borhot în modul stabilit de producător.</li>
<li>Asigură o amestecare uniformă.</li>
</ol>`,
    mire: `<ul>
<li>Nu adăuga automat enzimă pectolitică la orice borhot de caise.</li>
<li>Nu folosi o doză stabilită la întâmplare.</li>
<li>Activitatea și compoziția enzimelor pot fi diferite.</li>
<li>Enzima pectolitică nu elimină riscul formării metanolului.</li>
<li>Enzima pectolitică nu înlocuiește scoaterea sâmburilor.</li>
<li>Enzima pectolitică și cea care descompune amidonul nu sunt același lucru.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>borhotul poate deveni mai ușor de manipulat;</li>
<li>vâscozitatea poate scădea;</li>
<li>borhotul se poate amesteca mai ușor;</li>
<li>pulpa fructelor se poate desface mai uniform.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației",
    mit: `<p>Înainte de fermentație verifică pH-ul, temperatura și consistența borhotului de caise, precum și curățenia vasului de fermentație.</p>
<p>La caise sunt deosebit de importante protecția corespunzătoare prin aciditate și temperatura controlată.</p>`,
    miert: `<p>Aciditatea și pH-ul caiselor pot varia în funcție de soi, de gradul de coacere și de locul de cultivare. Un pH prea mare poate favoriza înmulțirea microorganismelor nedorite, ceea ce poate duce la pierderea calității.</p>
<p>Temperatura este, de asemenea, hotărâtoare. O temperatură de fermentație prea ridicată poate afecta substanțele aromatice valoroase ale caiselor.</p>
<p>Reperele tehnologice din documentația oficială a produsului Gönci Barackpálinka: <b>temperatură de fermentație 18–22 °C</b>, <b>pH 2,8–3,5</b>. Acestea sunt valori din tehnologia Gönci, care pot fi folosite ca repere de pornire, dar nu ca rețetă obligatorie pentru orice soi de caise și orice condiții.</p>`,
    hogyan: s => `<h4>1. Măsoară pH-ul</h4>
<p>Măsoară pH-ul borhotului cu un pH-metru calibrat. La borhotul de caise, intervalul 2,8–3,5 este un reper profesional potrivit, pe baza documentației Gönci.</p>
<p>Dacă pH-ul este prea mare, corectează-l cu un preparat acid adecvat, destinat uzului alimentar. Adaugă acidul treptat:</p>
<ul>
<li>dozează în pași mici;</li>
<li>amestecă temeinic după fiecare adăugare;</li>
<li>repetă măsurătoarea;</li>
<li>nu folosi o cantitate de acid aleasă la întâmplare.</li>
</ul>` + (s.followups.apricotPh ? `<p><b>Răspunsul tău:</b> ${s.followups.apricotPh.toLowerCase()}.</p>` : "") + `
<h4>2. Verifică temperatura</h4>
<p>Tehnologia Gönci pentru caise descrie o temperatură de fermentație între 18 și 22 °C. Urmărește o temperatură stabilă și evită variațiile mari.</p>
<h4>3. Pregătește vasul de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat și potrivit pentru uz alimentar.</li>
<li>Nu-l umple complet.</li>
<li>Lasă suficient spațiu liber pentru spumare.</li>
<li>Asigură o evacuare corespunzătoare a gazelor.</li>
<li>Folosește o supapă de fermentație sau o evacuare a gazelor cu închidere cu apă.</li>
</ul>
<h4>4. Pregătește auxiliarii necesari pentru fermentație</h4>
<p>Dacă este justificat: drojdie selecționată, nutrient pentru drojdie, enzimă pectolitică, un preparat acid potrivit și, la nevoie, antispumant.</p>`,
    mire: `<ul>
<li>Măsoară pH-ul, nu-l estima după gust.</li>
<li>Calibrează pH-metrul.</li>
<li>Adaugă acidul treptat.</li>
<li>Nu folosi acizi de uz casnic sau de proveniență necunoscută.</li>
<li>Măsoară temperatura în interiorul borhotului.</li>
<li>Nu umple complet vasul.</li>
<li>Din cauza dioxidului de carbon, asigură o aerisire corespunzătoare.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>pH-ul borhotului este măsurat și notat;</li>
<li>temperatura este potrivită;</li>
<li>vasul este curat;</li>
<li>borhotul este omogen și ușor de manipulat;</li>
<li>evacuarea gazelor este asigurată;</li>
<li>sunt disponibili auxiliarii necesari.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: `<p>Decide dacă alegi fermentația spontană sau însămânțarea cu drojdie selecționată.</p>
<p>Pentru o fermentație mai controlată și mai previzibilă se recomandă o drojdie selecționată potrivită pentru borhoturi de fructe și pentru caise.</p>`,
    miert: `<p>Pentru păstrarea aromei de caise este important ca fermentația să pornească corect și să se desfășoare uniform. Drojdia selecționată:</p>
<ul>
<li>poate favoriza o pornire mai rapidă a fermentației;</li>
<li>poate ajuta la o fermentație uniformă;</li>
<li>poate reduce riscul înmulțirii microorganismelor nedorite;</li>
<li>poate duce la o fermentație mai previzibilă.</li>
</ul>
<p>Pentru buna funcționare a drojdiei pot fi necesari și nutrienți. Compoziția nutritivă naturală a fructelor nu este suficientă în toate cazurile.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea borhotului de caise. Fă întotdeauna rehidratarea conform instrucțiunilor de utilizare ale produsului. Procesul general:</p>
<ol>
<li>Pregătește cantitatea necesară de apă.</li>
<li>Verifică temperatura apei.</li>
<li>Adaugă drojdia pe baza ghidului producătorului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită o diferență mare de temperatură între borhot și soluția de drojdie.</li>
<li>Adaugă drojdia în borhot.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la un borhot cu conținut mai ridicat de zahăr;</li>
<li>la o materie primă cu compoziție nutritivă nesigură;</li>
<li>la o fermentație care pornește lent;</li>
<li>dacă ai avut anterior probleme de fermentație;</li>
<li>dacă măsurătorile tehnologice arată că este necesară completarea nutrienților.</li>
</ul>
<p>Doza exactă și momentul adăugării sunt stabilite întotdeauna de indicațiile actuale ale produsului respectiv.</p>`,
    mire: `<ul>
<li>Nu folosi automat o cantitate prea mare de nutrient.</li>
<li>Nu doza drojdia la întâmplare.</li>
<li>Respectă indicațiile de rehidratare ale drojdiei.</li>
<li>Evită diferențele mari de temperatură.</li>
<li>Drojdia selecționată și nutrientul îndeplinesc roluri diferite.</li>
<li>Tipul drojdiei nu garantează singur un anumit conținut de alcool.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, activitatea, mirosul și starea borhotului de caise.</p>",
    miert: `<p>Aroma caiselor este sensibilă, de aceea în timpul fermentației sunt importante o temperatură potrivită și un mediu controlat. În timpul fermentației:</p>
<ul>
<li>zahărul se transformă în alcool și dioxid de carbon;</li>
<li>se formează căldură;</li>
<li>pot apărea spumă și un strat de fructe la suprafață;</li>
<li>activitatea de fermentație se schimbă treptat.</li>
</ul>
<p>Temperatura și pH-ul potrivite ajută drojdia să funcționeze sănătos și pot contribui la obținerea unui borhot curat, aromat.</p>`,
    hogyan: `<p>Verifică zilnic cele de mai jos:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului. Intervalul de 18–22 °C din tehnologia Gönci este un bun reper de pornire.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și suprafața borhotului.</li>
<li><b>Mirosul:</b> borhotul în fermentație trebuie să aibă un miros plăcut, fructat, caracteristic fermentației. Fii atent la mirosurile neobișnuite, de oțet, de putregai sau de mucegai.</li>
<li><b>Stratul de la suprafață:</b> părțile din pulpă se pot ridica la suprafața borhotului. Dacă se formează un strat compact de fructe, în funcție de tehnologie poate fi justificată reamestecarea lui igienică și blândă. Evită introducerea inutilă de aer.</li>
<li><b>pH-ul:</b> la nevoie, repetă măsurarea pH-ului.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, activitatea, mirosul, eventualele intervenții.</li>
</ol>
<p>Documentația Gönci subliniază și verificarea zilnică a fermentației și urmărirea continuă a temperaturii.</p>`,
    mire: `<h4>Fermentație lentă sau care nu pornește</h4>
<p>Cauze posibile: temperatură prea scăzută; pH nepotrivit; problemă la pregătirea drojdiei; lipsa nutrienților; igienă necorespunzătoare.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al recipientului și evacuarea gazelor. Folosește antispumant doar dacă este justificat, conform indicațiilor produsului respectiv.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu aditivi suplimentari.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>
<h4>Pierderea aromei</h4>
<p>Dacă borhotul stă mult timp la cald sau nu este gestionat corespunzător, calitatea aromei se poate deteriora. De aceea este important să controlezi temperatura și timpul de prelucrare.</p>`,
    honnan: `<p>Borhotul de caise care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un pH potrivit;</li>
<li>are un miros fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rămas.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de caise a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării.</p>",
    miert: `<p>Încetarea barbotării nu dovedește automat fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura să se fi schimbat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Fermentația completă trebuie apreciată pe baza mai multor semne și, pe cât posibil, pe baza datelor măsurate.</p>`,
    hogyan: `<ol>
<li>Observă dacă a încetat formarea activă a gazelor.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică dacă se mai simte un gust dulce pronunțat.</li>
<li>Dacă ai posibilitatea, măsoară zahărul rezidual.</li>
<li>Repetă măsurătoarea mai târziu, pentru a vedea dacă valoarea este stabilă.</li>
<li>Evaluează rezultatul împreună cu starea întregului borhot.</li>
</ol>
<p>În documentația produsului Gönci Barackpálinka, la sfârșitul fermentației apar ca repere de control un <b>conținut de alcool de 5–9% V/V</b> și un <b>conținut de zahăr rezidual sub 5 g/litru</b>. Acestea sunt valori din documentația acelui produs cu origine protejată, nu cerințe aplicabile automat oricărui borhot de caise.</p>
<p><b>Important la instrumentele de măsură:</b> într-un mediu de fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului rezidual. Măsurarea Brix este mai potrivită pentru estimarea conținutului de zahăr al materiei prime înainte de fermentație. La sfârșitul fermentației folosește un test adecvat de zahăr rezidual sau o altă metodă analitică potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Nu folosi un singur rezultat de măsurare pentru a evalua întregul lot.</li>
<li>Nu stabili aceeași durată de fermentație pentru orice borhot de caise.</li>
<li>Durata fermentației este influențată și de gradul de coacere și conținutul de zahăr al fructelor, de temperatură, de pH și de drojdie.</li>
</ul>
<p>Documentația Gönci indică, în cazul optim, o durată de fermentație de 6–14 zile. Acesta este doar un reper tehnologic, nu o durată obligatorie pentru orice lot.</p>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros curat, caracteristic fermentației.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de caise fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de caise fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are protecția microbiologică completă a fermentației active. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți microorganisme nedorite;</li>
<li>bacteriile acetice pot provoca pierderi de calitate;</li>
<li>intensitatea aromei de fruct poate scădea;</li>
<li>se pot forma gusturi și mirosuri nedorite.</li>
</ul>
<p>Pentru păstrarea aromei valoroase a caiselor este recomandat să reduci la minimum timpul dintre încheierea fermentației și distilare. Din cauza riscurilor de siguranță alimentară legate de sâmburii fructelor sâmburoase este deosebit de important ca scoaterea sâmburilor să fie făcută corespunzător.</p>`,
    hogyan: s => `<ol>
<li>Verifică dacă fermentația este completă.</li>
<li>Verifică dacă sâmburii au fost scoși corespunzător.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai repede.</li>
<li>Dacă nu îl poți distila imediat, păstrează-l într-un vas de uz alimentar, bine închis.</li>
<li>Limitează pătrunderea aerului.</li>
<li>Urmărește o temperatură de păstrare scăzută și stabilă.</li>
<li>Verifică starea borhotului pe durata păstrării.</li>
</ol>
<p>Documentația oficială a produsului Homokháti őszibarack (piersici) descrie, de exemplu, păstrarea borhotului fermentat la 0–5 °C, închidere cu apă și umplerea completă a recipientului. Aceasta este documentația tehnologică a unui alt fruct sâmburos, de aceea la caise poate fi tratată doar ca reper profesional, nu ca prescripție automată.</p>` +
      (apricotSeedsInMash(s) ? "<p><b>În cazul tău:</b> conform răspunsurilor tale, în borhot pot fi și sâmburi — nu-l păstra inutil de mult timp.</p>" : ""),
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Nu te baza exclusiv pe încetarea barbotării.</li>
<li>Nu lăsa să stea inutil de mult borhotul care conține sâmburi.</li>
<li>Dacă au ajuns în borhot sâmburi sfărâmați, nu continua automat prelucrarea.</li>
<li>Riscul de acid cianhidric și de carbamat de etil nu poate fi apreciat după miros sau gust.</li>
</ul>
<p>Siguranța alimentară a distilatului finit trebuie verificată prin analize adecvate.</p>`,
    honnan: `<p>Borhotul de caise pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut suficient de scăzut de zahăr rezidual;</li>
<li>are un miros curat, fructat, caracteristic fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>are verificate scoaterea sâmburilor și starea acestora.</li>
</ul>`,
    ezutanKey: null
  }
];

const APRICOT_CRUSHED_TEXT = "Interiorul sâmburelui de caisă poate conține amigdalină, adică o glicozidă cianogenă. Sfărâmarea miezului poate duce la eliberarea de acid cianhidric, ceea ce reprezintă un risc de siguranță alimentară. Nu încerca să rezolvi problema cu un alt aditiv. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.";

function apricotProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    puhul: "Caisele se înmoaie sau se strică prea repede",
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    habzik: "Borhotul tău de caise face prea multă spumă",
    suru: "Borhotul tău de caise este prea dens sau lipicios",
    szag: "Borhotul tău de caise are un miros ciudat",
    magozas: "Sâmburii nu au fost scoși corespunzător",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];

  if (p === "puhul") {
    checks = [
      `Cules / cumpărare: <b>${nv(f.pickedWhen)}</b>`,
      `Timp de așteptare fără prelucrare: <b>${nv(f.unprocessedTime)}</b>`,
      `Păstrare: <b>${nv(f.storageTemp)}</b>`,
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Părți mucegăite / putrede: <b>${nv(f.visibleRot)}</b>`
    ];
    g.push("Cauze posibile: coacere excesivă, lovituri, păstrare necorespunzătoare sau așteptare prea lungă înainte de prelucrare.");
    if (f.storageTemp === "La căldură / la soare" || f.storageTemp === "La temperatura camerei") g.push("La cald, caisele se înmoaie și se strică repede — păstrează-le la un loc mai răcoros și prelucrează-le cât mai curând.");
    if (f.unprocessedTime === "2 zile sau mai mult") g.push("Fructele stau deja de mai mult timp neprelucrate — nu mai amâna sortarea și prelucrarea.");
    if (f.visibleRot && f.visibleRot !== "Nu") g.push("Nu prelucra bucățile stricate și mucegăite. Alege cât mai repede fructele sănătoase.");
    g.push("Nu încerca să maschezi alterarea cu auxiliari.");
  }

  else if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Măsurarea pH-ului: <b>${nv(f.apricotPh)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`,
      `Gradul de coacere al fructelor: <b>${nv(s.conditionLabel)}</b>`
    ];
    g.push("Cauze posibile: temperatură nepotrivită, pH prea mare sau nepotrivit, problemă la pregătirea drojdiei, lipsa nutrienților sau problemă de igienă.");
    g.push("Fără date măsurate, nu adăuga automat din nou drojdie sau nutrient.");
    if (f.diagTemp === "Sub 18 °C") g.push("Borhotul tău are sub 18 °C — tehnologia Gönci descrie o fermentație la 18–22 °C.");
    if (f.diagTemp === "Nu am măsurat") g.push("Măsoară temperatura interioară a borhotului.");
    if (f.apricotPh === "Da, este peste 3,5") g.push("pH-ul măsurat este peste 3,5 — îl poți corecta cu un preparat acid de uz alimentar, în pași mici, cu măsurare repetată.");
    if (f.apricotPh === "Nu am făcut nicio măsurătoare" || f.apricotPh === "Nu știu") g.push("Măsoară pH-ul cu un pH-metru calibrat — nu se poate aprecia după gust.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform instrucțiunilor de utilizare ale produsului, evitând o diferență mare de temperatură.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai controlată se recomandă o drojdie selecționată potrivită pentru borhot de fructe, conform indicațiilor producătorului.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${nv(f.apricotPh)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Evaluează mai întâi starea borhotului. Nu adăuga automat din nou drojdie sau nutrient.");
    if (f.diagTemp === "Sub 18 °C") g.push("O temperatură sub 18 °C poate încetini puternic fermentația chiar și singură.");
    if (f.diagTemp === "Peste 22 °C") g.push("Borhotul de peste 22 °C solicită drojdia și pot avea de suferit și aromele valoroase ale caiselor.");
    if (f.apricotPh === "Da, este peste 3,5") g.push("pH-ul este peste 3,5 — protecția prin aciditate nu este corespunzătoare.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08).");
    if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, aflat în fermentație, refractometrul Brix nu oferă o valoare sigură.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în vas: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — spuma are nevoie de suficient loc în vas.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat acest lucru.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura (18–22 °C).");
    g.push("Folosește antispumant doar dacă este justificat, conform indicațiilor produsului respectiv.");
  }

  else if (p === "suru") {
    checks = [
      `Gradul de coacere al caiselor: <b>${nv(s.conditionLabel)}</b>`,
      `Modul de mărunțire: <b>${nv(f.apricotProcessing)}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.apricotConsistency)}</b>`
    ];
    g.push("Cauze posibile: vâscozitate mare, desfacere insuficientă a fructelor, conținut de pectină sau tehnologie de mărunțire nepotrivită.");
    g.push("Recomandare: ia în calcul folosirea unei enzime pectolitice potrivite, pe baza indicațiilor producătorului (capitolul 04).");
    g.push("Nu dilua automat masa densă cu apă.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu un aditiv suplimentar — redu introducerea de aer, verifică închiderea și urmărește evoluția.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura și aportul de nutrienți — nu doza automat, fără măsurare.",
      "De solvent": "Mirosul de solvent poate indica o temperatură de fermentație prea ridicată sau microorganisme nedorite. Verifică temperatura (18–22 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "magozas") {
    checks = [
      `Metoda de scoatere a sâmburilor: <b>${nv(f.apricotPitting)}</b>`,
      `Sâmburi în borhot: <b>${nv(f.apricotSeeds)}</b>`,
      `De cât timp stă borhotul: <b>${nv(f.seedStanding)}</b>`,
      `Pulpa a fost verificată: <b>${nv(f.seedInspected)}</b>`
    ];
    if (apricotCrushed(s)) g.push("<b>Este posibil să fi ajuns în borhot și sâmburi sfărâmați.</b> " + APRICOT_CRUSHED_TEXT);
    else if (f.apricotSeeds === "Da, este posibil ca unii sâmburi să fie deteriorați") g.push("În borhot pot fi și sâmburi deteriorați — aceasta reprezintă un risc separat. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.");
    else if (apricotSeedsInMash(s)) g.push("Dacă au rămas în borhot sâmburi întregi, pe cât posibil îndepărtează-i și continuă prelucrarea ținând cont de starea sâmburilor.");
    else g.push("Dacă nu ești sigur de rezultatul scoaterii sâmburilor, verifică pulpa, ca să vezi dacă au rămas în ea sâmburi întregi sau deteriorați.");
    if (f.seedInspected === "Nu" || f.seedInspected === "Parțial") g.push("Verifică pulpa după scoaterea sâmburilor — așa afli dacă au rămas în ea sâmburi sau bucăți de sâmbure.");
    if (f.seedStanding === "Acum 1–2 săptămâni" || f.seedStanding === "Acum mai mult de 2 săptămâni") g.push("Borhotul stă deja de mai mult timp — nu lăsa inutil de mult borhotul care conține sâmburi.");
    g.push("Nu încerca să rezolvi problema legată de sâmburi cu enzimă pectolitică, cu acid sau adăugând mai multă drojdie.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Verificarea fermentației complete trebuie făcută cu date de măsurare adecvate, nu doar după barbotare.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual dintr-o probă reprezentativă. Reperul din documentația Gönci este un zahăr rezidual sub 5 g/litru; într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.diagTemp === "Sub 18 °C") g.push("La un borhot rece activitatea poate încetini — aceasta nu înseamnă că fermentația este completă.");
    if (f.doneStart === "De mai puțin de 6 zile") g.push("Documentația Gönci indică, în cazul optim, o durată de fermentație de 6–14 zile — este un reper, nu o durată obligatorie.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function apricotNotices(s) {
  const f = s.followups, out = [];
  if (apricotCrushed(s)) out.push({ tone: "warn", title: "⚠️ Avertisment de siguranță alimentară: sâmburi sfărâmați", text: APRICOT_CRUSHED_TEXT });
  else if (f.apricotSeeds === "Da, este posibil ca unii sâmburi să fie deteriorați") out.push({ tone: "warn", title: "⚠️ În borhot pot fi sâmburi deteriorați",
    text: "Sâmburii deteriorați sau sparți reprezintă un risc separat. Pe cât posibil, îndepărtează sâmburii, nu păstra mult timp borhotul și cere o evaluare de specialitate înainte de a continua prelucrarea." });
  else if (f.apricotSeeds === "Da, dar sâmburii sunt intacți" || f.apricotPitting === "Am prelucrat fructele întregi, cu sâmburi" || f.apricotPitting === "Sâmburi scoși parțial") out.push({ tone: "info", title: "Au rămas sâmburi în borhot",
    text: "Pe cât posibil, îndepărtează-i și nu folosi un zdrobitor care poate sfărâma sâmburii. Nu lăsa să stea inutil de mult borhotul care conține sâmburi." });
  if (!apricotCrushed(s) && f.apricotProcessing === "Am pus fructele întregi în vas") out.push({ tone: "warn", title: "Caise întregi, cu sâmburi, în vas",
    text: "Fructele întregi nu se desfac corespunzător, iar sâmburii rămân și ei în borhot. Sâmburii caiselor trebuie scoși, apoi pulpa trebuie desfăcută până devine păstoasă — evitând sfărâmarea sâmburilor (capitolele 02–03)." });
  if (f.apricotAroma === APRICOT_ROT_SMELL) out.push({ tone: "warn", title: "Miros care amintește de fermentație sau de alterare",
    text: f.apricotRotCheck === "Da, la câteva bucăți"
      ? "Vezi și părți stricate pe fructe. Nu prelucra bucățile stricate și mucegăite, iar fructele sănătoase alege-le și prelucrează-le cât mai repede. Nu încerca să maschezi alterarea cu auxiliari."
      : "La caisele proaspete, un astfel de miros poate indica o coacere excesivă sau un început de alterare. Sortează cu atenție fructele și începe cât mai repede prelucrarea." });
  if (f.apricotAroma === "Miros de fruct crud, necopt") out.push({ tone: "info", title: "Caise necoapte, cu miros de fruct crud",
    text: "Fructele culese prea devreme pot avea un conținut mai scăzut de zahăr, pot fi mai puțin aromate și cu pulpa mai tare. Dacă poți, așteaptă coacerea completă." });
  if (f.apricotAroma === "Mai puțin aromat") out.push({ tone: "info", title: "Caise mai puțin aromate",
    text: "Aroma caiselor depinde mult de gradul de coacere. Măsoară conținutul de zahăr și ai grijă la controlul temperaturii de fermentație, pentru a păstra aromele existente." });
  if (apricotThick(s)) out.push({ tone: "info", title: "Borhot dens, greu de amestecat",
    text: "Dacă este justificat, se poate lua în calcul o enzimă pectolitică, conform indicațiilor producătorului. Nu dilua automat cu apă." });
  if (f.apricotConsistency === "Conține bucăți mari de fructe") out.push({ tone: "info", title: "Bucăți mari de fructe în borhot",
    text: "Pulpa nu s-a desfăcut corespunzător. Caisele fără sâmburi merită prelucrate până la o consistență uniformă, păstoasă." });
  if (f.apricotConsistency === "Foarte subțire") out.push({ tone: "info", title: "Borhotul este foarte subțire",
    text: "Verifică dacă nu a avut loc o diluare inutilă. Scopul nu este un lichid subțire, ci un borhot păstos, bine desfăcut." });
  if (f.apricotPh === "Da, este peste 3,5" && s.problem !== "nemindul" && s.problem !== "megallt") out.push({ tone: "info", title: "pH-ul este peste 3,5",
    text: "Un pH prea mare poate favoriza microorganismele nedorite. Îl poți corecta cu un preparat acid de uz alimentar, în pași mici, cu amestecare temeinică și măsurare repetată." });
  if (f.apricotPh === "Da, este sub 2,8") out.push({ tone: "info", title: "pH-ul este sub 2,8",
    text: "Această valoare este sub reperul de 2,8–3,5 din documentația Gönci. Nu mai adăuga acid și verifică dacă pH-metrul este calibrat." });
  const brix = apricotBrixNum(s);
  if (brix !== null) out.push({ tone: "info", title: `Conținut de zahăr măsurat: ${fmtNum(brix)}% Brix`,
    text: "În documentația produsului Gönci Barackpálinka apare o valoare refractometrică de cel puțin 15,0% — aceasta este o cerință proprie a acelei documentații, nu un minim general." +
      (brix < 15 ? " Valoarea măsurată de tine este mai mică; aceasta nu înseamnă că acele caise sunt nepotrivite, dar poate indica un conținut mai scăzut de zahăr și mai puțin alcool." : " Valoarea măsurată de tine atinge acest reper.") +
      " Nu uita: măsurarea Brix se referă la starea dinainte de fermentație." });
  if (["tulerett", "serult"].indexOf(s.condition) > -1 && s.problem !== "puhul" && ["starting", "prep", "nemtudom"].indexOf(s.stage) > -1) out.push({ tone: "info", title: "Prelucrează repede",
    text: "Caisele se înmoaie repede. La fructele răscoapte sau lovite este deosebit de important ca între sortare și prelucrare să treacă cât mai puțin timp și ca fructele să nu stea la cald." });
  return out;
}

function apricotFocusExtra(s, focus) {
  if (s.problem === "suru" || apricotThick(s)) { focus.add(2); focus.add(3); }
  if (s.problem === "magozas" || apricotSeedsInMash(s)) { focus.add(1); focus.add(8); }
  if (s.problem === "magozas") focus.add(0);
  if (s.problem === "puhul") { focus.add(0); focus.add(1); }
  if (s.problem === "habzik") focus.add(4);
  if (s.problem === "nemtudomkesz") focus.add(8);
  if (s.followups.apricotPh === "Da, este peste 3,5") focus.add(4);
}

const APRICOT_SOURCES = [
  { t: "Gönci Barackpálinka – documentația tehnică oficială și descrierea produsului", u: "https://gi.kormany.hu/download/4/91/41000/G%C3%B6nci_Barackp%C3%A1linka.pdf" },
  { t: "Comisia Europeană – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj/eng" },
  { t: "EFSA – Apricot kernels pose risk of cyanide poisoning", u: "https://www.efsa.europa.eu/en/press/news/160427" },
  { t: "EFSA Scientific Opinion – Acute health risks related to the presence of cyanogenic glycosides in raw apricot kernels", u: "https://doi.org/10.2903/j.efsa.2016.4424" },
  { t: "Homokháti őszibarack pálinka – documentația tehnică oficială (context suplimentar)", u: "https://gi.kormany.hu/akadalymentes/download/f/28/e2000/Homokh%C3%A1ti%20%C5%91szibarack%20p%C3%A1linka%20m%C5%B1szaki%20dokument%C3%A1ci%C3%B3_2COM.pdf" }
];

/* =========================================================
   ===================  MEGGY MODUL  =======================
   ========================================================= */
const CHERRY_CONDITION_OPTIONS = [
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe coapte, dar cu pulpa mai tare", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "fructe coapte, dar cu pulpa mai tare"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Grad de coacere diferit", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe cu grad de coacere diferit"; } },
  { label: "Fructe lovite sau strivite", apply: s => { s.condition = "serult"; s.conditionLabel = "fructe lovite sau strivite"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } }
];

const CHERRY_TEMP_OPTS = ["Sub 18 °C", "Între 18 și 20 °C", "Peste 20 °C", "Nu am măsurat"];
const CHERRY_ACID_OPTS = ["Acid fosforic", "Acid citric", "Acid lactic", "Alt acid de uz alimentar", "Nu am folosit acid", "Nu știu"];

const CHERRY_FU = {
  variety: { text: "Cu ce soi de vișine lucrezi?", opts: ["Újfehértói fürtös", "Debreceni bőtermő", "Kántorjánosi 3", "Érdi bőtermő", "Pándy", "Cigánymeggy", "Meteor korai", "Érdi jubileum", "Vișine amestecate", "Altceva", "Nu știu"], key: "cherryVariety" },
  taste: { text: "Ce gust au vișinele?", help: "Este doar o întrebare orientativă — pentru stabilirea acidității și a pH-ului este nevoie de măsurare.", opts: ["Plăcut, acrișor-dulce", "Foarte acru", "Mai degrabă dulce", "Mai puțin aromat", "Necopt, astringent", "Nu știu"], key: "cherryTaste" },
  pitting: { text: "Cu ce ai scos sâmburii?", opts: ["Cu o mașină de scos sâmburi", "Cu un dispozitiv manual de scos sâmburi", "Cu mâna, unul câte unul", "Nu am scos sâmburii", "Prin altă metodă"], key: "cherryPitting" },
  seeds: { text: "Au rămas sâmburi în borhot?", opts: ["Nu, sâmburii au fost scoși complet", "Da, dar sâmburii sunt intacți", "Este posibil ca unii sâmburi să fie deteriorați", "Da, este posibil să fi ajuns și sâmburi sfărâmați", "Nu știu"], key: "cherrySeeds" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Zemos, omogen, ușor de amestecat", "Dens, păstos", "Lipicios, greu de amestecat", "Conține bucăți mari de fructe", "Prea subțire", "Nu știu"], key: "cherryConsistency" },
  ph: { text: "Ai măsurat pH-ul?", opts: ["Da, este între 2,8 și 3,2", "Da, este peste 3,2", "Da, este sub 2,8", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "cherryPh" },
  phValue: { type: "number", text: "Care este valoarea exactă a pH-ului măsurat?", help: "Introdu valoarea măsurată pe o probă omogenizată, luată din borhot. Dacă nu-ți amintești exact, poți sări peste.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "de ex. 3,05", key: "cherryPhValue",
    showIf: s => (s.followups.cherryPh || "").indexOf("Da") === 0 },
  sugar: { text: "Ai măsurat conținutul de zahăr înainte de fermentație?", opts: ["Da, cu refractometrul Brix", "Da, cu alt instrument", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "cherrySugarMeasured" },
  sugarValue: { type: "number", text: "Ce valoare ai măsurat?", help: "Introdu valoarea în % Brix (% refractometric). Dacă nu-ți amintești exact, poți sări peste.", unit: "% Brix", min: 0, max: 40, step: 0.1, placeholder: "de ex. 14,5", key: "cherryBrix",
    showIf: s => (s.followups.cherrySugarMeasured || "").indexOf("Da") === 0 },
  pectin: { text: "Ai folosit enzimă pectolitică?", opts: ["Da", "Nu", "Nu știu"], key: "cherryPectin" },
  pectinDetail: { type: "text", text: "Ce produs ai folosit și în ce cantitate?", help: "De exemplu: numele produsului, cantitatea (g) și cantitatea de borhot. Se poate sări peste.", placeholder: "de ex. enzimă pectolitică, 2 g / 100 kg", key: "cherryPectinDetail",
    showIf: s => s.followups.cherryPectin === "Da" }
};

const CHERRY_PROBLEM_FOLLOWUPS = {
  savas: [
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Ce preparat acid ai folosit?", opts: CHERRY_ACID_OPTS, key: "acidType" },
    { text: "Ai adăugat deja acid în borhot?", opts: ["Da", "Nu", "Nu știu"], key: "acidAdded" },
    { text: "La ce temperatură fermentează borhotul?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" }
  ],
  phmagas: [
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Ai măsurat înainte de adăugarea acidului?", opts: ["Da", "Nu", "Nu am adăugat acid"], key: "phBeforeAcid" },
    { text: "Ai folosit un preparat acid? Dacă da, care?", opts: CHERRY_ACID_OPTS, key: "acidType" },
    { type: "text", text: "Ce cantitate ai adăugat?", help: "Dacă ai adăugat acid, introdu cantitatea lui și cantitatea de borhot. Se poate sări peste.", placeholder: "de ex. 150 ml / 100 kg", key: "acidAmount",
      showIf: s => s.followups.acidType && s.followups.acidType !== "Nu am folosit acid" && s.followups.acidType !== "Nu știu" }
  ],
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" },
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" },
    CHERRY_FU.sugar, CHERRY_FU.sugarValue
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" },
    CHERRY_FU.ph, CHERRY_FU.phValue,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" }
  ],
  bunda: [
    { text: "Cât de gros este stratul de fructe de la suprafață?", opts: ["Subțire, câțiva cm", "Strat gros, compact", "Strat uscat, tare"], key: "bundaThick" },
    { text: "De când se află la suprafață?", opts: ["S-a format astăzi", "De 1–2 zile", "De mai multe zile"], key: "bundaSince" },
    { text: "Cât de des l-ai amestecat?", opts: ["De mai multe ori pe zi", "O dată pe zi", "Mai rar", "Încă nu l-am amestecat"], key: "bundaStir" },
    { text: "Cum este activitatea de fermentație?", opts: ["Puternică", "Moderată", "Slabă, abia perceptibilă"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în recipient?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  magozas: [
    { text: "De cât timp stă borhotul?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "seedStanding" },
    { text: "Ai verificat borhotul după scoaterea sâmburilor?", opts: ["Da", "Parțial", "Nu"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Când a început fermentația?", opts: ["De mai puțin de 7 zile", "De 7–10 zile", "De mai mult de 10 zile"], key: "doneStart" },
    { text: "Care este temperatura borhotului?", opts: CHERRY_TEMP_OPTS, key: "diagTemp" }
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

function cherryCrushed(s) { return s.followups.cherrySeeds === "Da, este posibil să fi ajuns și sâmburi sfărâmați"; }
function cherrySeedsInMash(s) {
  const f = s.followups;
  return f.cherrySeeds === "Da, dar sâmburii sunt intacți" || f.cherrySeeds === "Este posibil ca unii sâmburi să fie deteriorați" || cherryCrushed(s) || f.cherryPitting === "Nu am scos sâmburii";
}
function cherryThick(s) {
  const c = s.followups.cherryConsistency;
  return c === "Dens, păstos" || c === "Lipicios, greu de amestecat";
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
  if (p === "Da, este peste 3,2") return "high";
  if (p === "Da, este sub 2,8") return "low";
  if (p === "Da, este între 2,8 și 3,2") return "ok";
  return null;
}
function cherryPhText(s) {
  const v = numVal(s.followups.cherryPhValue);
  return v !== null ? `${fmtNum(v)} (valoare măsurată)` : nv(s.followups.cherryPh);
}

const CHERRY_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea vișinelor",
    mit: `<p>Alege vișine complet coapte, sănătoase, curate și suficient de aromate.</p>
<p>La baza unui distilat bun de vișine stau fructe sănătoase, coapte corespunzător. Începe prelucrarea, pe cât posibil, imediat după sortare și curățare.</p>`,
    miert: `<p>Gustul și aroma vișinelor au în mod natural un caracter acrișor-dulce. Gradul de coacere influențează conținutul de zahăr, aciditatea, cantitatea de suc și evoluția fermentației ulterioare. Vișinele care nu sunt coapte corespunzător:</p>
<ul>
<li>pot avea un conținut mai scăzut de zahăr;</li>
<li>sunt mai puțin aromate;</li>
<li>au un raport diferit între aciditate și zahăr;</li>
<li>se prelucrează mai greu.</li>
</ul>
<p>Vișinele putrede, mucegăite sau puternic lovite nu sunt o materie primă corespunzătoare. La fructele sâmburoase deteriorate este deosebit de importantă și starea sâmburilor.</p>
<p>Documentația oficială a produsului Újfehértói meggypálinka stabilește ca materie primă potrivită fructe complet coapte, sănătoase și curate. Documentul numește soiurile Újfehértói fürtös și Debreceni bőtermő — acestea sunt soiurile din documentația unei anumite indicații geografice, nu o listă exclusivă de soiuri pentru toate distilatele de vișine.</p>`,
    hogyan: `<ol>
<li>Sortează vișinele.</li>
<li>Îndepărtează fructele mucegăite, putrede și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile, codițele și alte impurități străine.</li>
<li>Spală fructele murdare.</li>
<li>După spălare lasă-le să se scurgă bine.</li>
<li>Verifică gradul de coacere și mirosul materiei prime.</li>
<li>Începe cât mai repede scoaterea sâmburilor și prelucrarea.</li>
</ol>
<p>Următoarele semne pot indica vișine coapte corespunzător:</p>
<ul>
<li>fructele au culoarea complet formată;</li>
<li>pulpa este coaptă corespunzător;</li>
<li>codița se desprinde ușor, fără a deteriora fructul;</li>
<li>mirosul este plăcut, caracteristic de vișine.</li>
</ul>
<p><b>Soiuri de vișine:</b> Újfehértói fürtös, Debreceni bőtermő, Kántorjánosi 3, Érdi bőtermő, Pándy, Cigánymeggy, Meteor korai, Érdi jubileum, vișine amestecate și alte soiuri. Perioada de coacere, structura pulpei, aciditatea, conținutul de zahăr și randamentul în suc pot diferi de la un soi la altul.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu vișine răscoapte — nu le păstra mult timp neprelucrate.</p>";
      else if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat vișine lovite sau strivite — verifică-le deosebit de atent și urmărește și starea sâmburilor.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>În cazul tău:</b> ai indicat vișine cu pulpa mai tare — fructele care nu sunt complet coapte pot fi mai puțin aromate și pot avea un raport diferit între aciditate și zahăr.</p>";
      else if (s.condition === "hullott") extra = "<p><b>În cazul tău:</b> lucrezi cu vișine căzute — sortează-le cu atenție și, la nevoie, spală-le.</p>";
      return extra + `<ul>
<li>Nu încerca să salvezi fructele mucegăite cu auxiliari.</li>
<li>Vișinele putrede nu sunt potrivite pentru un borhot de bună calitate.</li>
<li>Verifică deosebit de atent fructele lovite.</li>
<li>Nu păstra mult timp fructele răscoapte fără să le prelucrezi.</li>
<li>Nu lăsa vișinele să stea mult timp la cald.</li>
<li>Îndepărtează codițele, frunzele și alte impurități.</li>
<li>În timpul prelucrării ai grijă la igienă.</li>
</ul>`;
    },
    honnan: `<p>Vișinele potrivite:</p>
<ul>
<li>sunt complet coapte;</li>
<li>sunt sănătoase și fără mucegai;</li>
<li>sunt curate;</li>
<li>au un miros plăcut, caracteristic de vișine;</li>
<li>sunt suficient de zemoase;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>
<p>Pentru evaluarea conținutului de zahăr și a pH-ului fă, pe cât posibil, măsurători, nu decide doar după gust.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Scoaterea sâmburilor și desfacerea vișinelor",
    mit: s => `<p>Pe cât posibil, scoate complet sâmburii vișinelor, apoi desfă corespunzător pulpa${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești un utilaj pentru scoaterea sâmburilor` : ""}.</p>
<p>Scopul este ca zahărul și substanțele aromatice din pulpă să devină accesibile în timpul fermentației, evitând totodată sfărâmarea sâmburilor.</p>`,
    miert: `<p>Vișinele sunt fructe sâmburoase. Glicozidele cianogene prezente natural în sâmbure, printre care amigdalina, se pot transforma, în anumite condiții, în acid cianhidric.</p>
<p>Când sâmburii se sparg, conținutul miezului poate intra în contact cu sistemul enzimatic al borhotului, ceea ce poate favoriza eliberarea de acid cianhidric. Acidul cianhidric poate fi și unul dintre precursorii formării carbamatului de etil. De aceea, gestionarea corectă a sâmburilor nu este doar o chestiune de gust, ci și un aspect de siguranță alimentară.</p>
<p>Recomandarea 2016/22/UE a Comisiei Europene preferă scoaterea sâmburilor din fructele sâmburoase. Dacă aceasta nu este posibilă, recomandă o mărunțire blândă, pentru a evita sfărâmarea sâmburilor.</p>`,
    hogyan: s => `<h4>Metoda principală: scoaterea mecanică a sâmburilor</h4>
<ol>
<li>Introdu vișinele curățate în mașina potrivită de scos sâmburi.</li>
<li>Verifică dacă mașina separă corect pulpa de sâmbure.</li>
<li>La reglarea mașinii ține cont de dimensiunea medie a sâmburilor.</li>
<li>După scoaterea sâmburilor verifică să nu fi rămas în pulpă o cantitate mai mare de sâmburi întregi.</li>
<li>Verifică dacă mașina nu a spart o cantitate semnificativă de sâmburi.</li>
<li>Pune vișinele fără sâmburi în vasul de fermentație pregătit.</li>
</ol>
<h4>La cantități mai mici: scoaterea manuală a sâmburilor</h4>
<ol>
<li>Scoate sâmburii vișinelor cu mâna sau cu un dispozitiv potrivit.</li>
<li>Verifică să nu fi rămas bucăți de sâmbure în pulpă.</li>
<li>Prelucrează mai departe fructele fără sâmburi cu un mărunțitor sau cu un utilaj de preparat borhot potrivit.</li>
</ol>
<h4>Dacă sâmburii nu au fost scoși complet</h4>
<ul>
<li>Dacă au rămas în borhot sâmburi întregi, pe cât posibil îndepărtează-i.</li>
<li>Dacă sâmburii sunt deteriorați sau sfărâmați, lotul trebuie supus unei evaluări separate de specialitate.</li>
<li>Nu încerca să rezolvi problema cu alte enzime, cu acid sau cu drojdie.</li>
<li>Nu păstra nejustificat de mult borhotul care conține sâmburi.</li>
</ul>` + (s.followups.cherryPitting ? `<p><b>Conform răspunsului tău:</b> ${s.followups.cherryPitting.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Reglarea potrivită a mașinii de scos sâmburi este extrem de importantă.</li>
<li>Sâmburii deteriorați sau sfărâmați pot crește riscul eliberării de acid cianhidric.</li>
<li>Nu folosi un zdrobitor care sfărâmă puternic sâmburii împreună cu pulpa.</li>
<li>După scoaterea sâmburilor verifică pulpa.</li>
<li>Nu readăuga sâmburi în borhot.</li>
</ul>`,
    extra: {
      label: "Tehnologie tradițională specială — nu o rețetă generală",
      text: `<p>Documentația oficială a produsului Újfehértói meggypálinka prezintă și o practică tehnologică specială: readăugarea unei cantități limitate de sâmburi sparți și, la nevoie, de sâmburi sparți uscați, pentru a forma o aromă de sâmbure.</p>
<p>Aceasta ține de tehnologia unei indicații geografice concrete, documentate. Maestrul Borhotului nu recomandă spargerea intenționată sau readăugarea sâmburilor: prelucrarea generală, în siguranță, se bazează pe scoaterea și separarea sâmburilor.</p>`
    },
    honnan: `<p>Vișinele pregătite corespunzător:</p>
<ul>
<li>au sâmburii îndepărtați complet sau în mare parte;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>au pulpa bine desfăcută;</li>
<li>se transferă bine în recipientul de fermentație;</li>
<li>se pot prelucra uniform.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de vișine",
    mit: "<p>După scoaterea sâmburilor desfă pulpa vișinelor și verifică dacă ai obținut un borhot suficient de omogen, ușor de amestecat.</p>",
    miert: `<p>Vișinele sunt fructe zemoase, din care sucul se eliberează ușor printr-o mărunțire potrivită. O desfacere corespunzătoare ajută la:</p>
<ul>
<li>accesul la zahăr;</li>
<li>acțiunea enzimelor pectolitice;</li>
<li>activitatea mai uniformă a drojdiei;</li>
<li>extragerea corespunzătoare a substanțelor aromatice.</li>
</ul>
<p>În vișinele prelucrate prea grosier pot rămâne bucăți mari de fructe. Fructele insuficient desfăcute pot duce la o fermentație neuniformă. Un borhot pregătit corespunzător trebuie să fie ușor de manipulat și de amestecat.</p>`,
    hogyan: s => `<ol>
<li>Introdu vișinele fără sâmburi într-un zdrobitor sau într-un utilaj de zdrobire potrivit.</li>
<li>Desfă pulpa cu grijă.</li>
<li>Amestecă fructele prelucrate.</li>
<li>Verifică să nu fi rămas bucăți mari, întregi, de fructe.</li>
<li>Verifică cât de omogen este borhotul.</li>
<li>Dacă este necesar, folosește o enzimă pectolitică potrivită, conform capitolului următor.</li>
<li>Pune cât mai repede borhotul în vasul de fermentație.</li>
</ol>
<p>Scopul nu este neapărat obținerea unui suc complet lichid, filtrat. Pulpa trebuie desfăcută corespunzător, iar borhotul trebuie să rămână ușor de manipulat.</p>` +
      (s.followups.cherryConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.cherryConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Prelucrează fructele după scoaterea sâmburilor.</li>
<li>Evită să sfărâmi sâmburii.</li>
<li>Să nu rămână bucăți mari, neprelucrate, de fructe.</li>
<li>În timpul prelucrării nu introduce inutil mult aer.</li>
<li>Nu dilua automat borhotul cu apă.</li>
<li>La borhotul foarte dens analizează cauzele legate de conținutul de pectină.</li>
</ul>`,
    honnan: `<p>Borhotul de vișine potrivit:</p>
<ul>
<li>este omogen;</li>
<li>este zemos;</li>
<li>se amestecă bine;</li>
<li>nu conține bucăți mari, neprelucrate, de fructe;</li>
<li>nu conține sâmburi sparți intenționat;</li>
<li>se transferă ușor în recipientul de fermentație.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la vișine?",
    mit: "<p>Verifică consistența borhotului de vișine și evaluează dacă este nevoie de o enzimă pectolitică.</p>",
    miert: `<p>Pectina este un carbohidrat complex natural, aflat în peretele celular al fructelor. În borhotul de vișine, pectina:</p>
<ul>
<li>influențează structura pulpei;</li>
<li>poate crește vâscozitatea borhotului;</li>
<li>poate îngreuna eliberarea sucului;</li>
<li>poate încetini prelucrarea corespunzătoare a pulpei.</li>
</ul>
<p>Enzimele pectolitice pot ajuta la eliberarea sucului, la o fermentație mai uniformă și la extragerea substanțelor aromatice. Și documentația oficială a produsului Újfehértói meggypálinka menționează folosirea unei enzime pectolitice la borhotul de vișine fără sâmburi.</p>
<p>Documentul menționează o cantitate de 1–3 g/100 kg, în funcție de anul de recoltă și de lot. Aceasta nu este o doză generală, valabilă pentru orice preparat enzimatic și orice borhot de vișine.</p>`,
    hogyan: s => `<ol>
<li>Verifică consistența borhotului.</li>
<li>Dacă este ușor de manipulat, evaluează dacă este cu adevărat necesar să folosești o enzimă.</li>
<li>Dacă descompunerea pectinei este justificată, alege un preparat potrivit pentru tratarea borhotului de fructe.</li>
<li>Stabilește întotdeauna doza enzimei alese conform ghidului actual al producătorului.</li>
<li>Adaugă enzima în borhot pe baza indicațiilor producătorului.</li>
<li>Amestecă uniform.</li>
</ol>` +
      (s.followups.cherryPectin ? `<p><b>Răspunsul tău:</b> folosirea enzimei pectolitice — ${s.followups.cherryPectin.toLowerCase()}${s.followups.cherryPectinDetail ? ` (${escapeHtml(s.followups.cherryPectinDetail)})` : ""}.</p>` : ""),
    mire: `<ul>
<li>Nu folosi automat enzimă pectolitică la orice vișine.</li>
<li>Preparatele enzimatice pot avea compoziții și activități diferite.</li>
<li>Nu copia dozajul altui produs.</li>
<li>Enzima pectolitică și cea care descompune amidonul nu sunt același lucru.</li>
<li>Enzima pectolitică nu reduce automat conținutul de metanol.</li>
<li>Enzima pectolitică nu rezolvă problemele provocate de sfărâmarea sâmburilor.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>sucul se poate elibera mai bine;</li>
<li>borhotul poate deveni mai ușor de amestecat;</li>
<li>pulpa se poate distribui mai uniform;</li>
<li>prelucrarea poate deveni mai ușoară;</li>
<li>borhotul poate fi mai ușor de gestionat în timpul fermentației.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației – rolul acidității și al pH-ului",
    mit: `<p>Înainte de a porni fermentația măsoară pH-ul borhotului de vișine, verifică-i temperatura și pregătește vasul de fermentație.</p>
<p>La vișine sunt deosebit de importante protecția corespunzătoare prin aciditate și fermentația controlată.</p>`,
    miert: `<p>Aciditatea naturală a vișinelor este, în general, mai mare decât a multor alte fructe folosite pentru borhot. De aceea, la vișine nu trebuie urmată automat aceeași logică de ajustare a acidității ca, de exemplu, la mere sau la pere.</p>
<p>Aciditatea ridicată și pH-ul scăzut nu înseamnă exact același lucru. Valoarea reală a pH-ului trebuie întotdeauna măsurată. Un pH prea mare poate favoriza microorganismele nedorite, iar o acidulare excesivă poate afecta și activitatea drojdiei.</p>
<p>Documentația produsului Újfehértói meggypálinka menționează două valori măsurate diferite:</p>
<ul>
<li>pH-ul fructelor livrate: <b>4–5</b>;</li>
<li>pH-ul borhotului ajustat: <b>3,0</b>.</li>
</ul>
<p>Este o diferență importantă: pH-ul fructelor crude nu trebuie confundat cu pH-ul borhotului ajustat prin protecție cu acid. Ca punct de control, documentul indică și un pH al borhotului între 2,8 și 3,2. Acestea sunt valori din tehnologia Újfehértó, nu valori de rețetă obligatorii pentru orice soi de vișine și orice condiții.</p>`,
    hogyan: s => `<h4>1. Măsoară pH-ul</h4>
<p>Folosește un pH-metru calibrat. Fă măsurătoarea, pe cât posibil, pe o probă luată direct din borhot și bine omogenizată.</p>` +
      (s.followups.cherryPh ? `<p><b>Răspunsul tău:</b> ${cherryPhText(s)}.</p>` : "") + `
<h4>2. Evaluează rezultatul</h4>
<p>Dacă pH-ul este corespunzător, nu mai adăuga automat acid. Dacă pH-ul este mai mare decât valoarea-țintă tehnologică, ia în calcul corectarea acidității.</p>
<h4>3. Ajustarea acidității</h4>
<p>Tehnologia Újfehértói meggypálinka folosește acid fosforic pentru a aduce pH-ul borhotului la o valoare de aproximativ 3,0. Ca ghid general pentru utilizatori:</p>
<ul>
<li>folosește exclusiv un preparat acid potrivit, destinat uzului alimentar;</li>
<li>pregătește acidul conform indicațiilor producătorului;</li>
<li>adaugă treptat, în cantități mici;</li>
<li>amestecă temeinic după fiecare adăugare;</li>
<li>repetă măsurarea pH-ului.</li>
</ul>
<p>Nu stabili cantitatea exactă de acid doar pe baza kilogramelor de fructe. Cantitatea necesară depinde de rezultatele măsurătorilor la materia primă și la borhot.</p>
<h4>4. Verificarea temperaturii</h4>
<p>Documentația Újfehértói meggypálinka descrie o fermentație dirijată la <b>18–20 °C</b> — acesta este un bun punct de pornire tehnologic.</p>
<h4>5. Pregătirea vasului de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat.</li>
<li>Folosește exclusiv un recipient potrivit pentru uz alimentar.</li>
<li>Lasă suficient spațiu liber pentru spumare.</li>
<li>Asigură o evacuare corespunzătoare a gazelor.</li>
<li>Folosește o supapă de fermentație sau un sistem potrivit cu închidere cu apă.</li>
<li>Asigură evacuarea în siguranță a dioxidului de carbon.</li>
</ul>`,
    mire: `<ul>
<li>pH-ul inițial al vișinelor și pH-ul ajustat al borhotului sunt valori diferite.</li>
<li>Aciditatea ridicată nu înseamnă automat că pH-ul este potrivit în toate cazurile.</li>
<li>Nu acidula fără măsurare.</li>
<li>Nu folosi acizi de uz casnic sau cu proveniență necunoscută.</li>
<li>Adaugă acidul în mod treptat.</li>
<li>O acidulare excesivă poate încetini fermentația.</li>
<li>Calibrează regulat pH-metrul.</li>
<li>Măsoară temperatura în interiorul borhotului, nu doar în încăpere.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>pH-ul borhotului este măsurat și notat;</li>
<li>corectarea acidității este justificată sau nu mai este necesară nicio intervenție;</li>
<li>temperatura este potrivită;</li>
<li>vasul este curat;</li>
<li>evacuarea gazelor este asigurată;</li>
<li>borhotul este omogen și se amestecă bine.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: "<p>Pentru fermentarea borhotului de vișine folosește o drojdie selecționată potrivită pentru borhot de fructe și, la nevoie, completează aportul de nutrienți al drojdiei.</p>",
    miert: `<p>La borhoturile din fructe cu aciditate mai mare este deosebit de important ca drojdia să lucreze într-un mediu potrivit și cu nutrienți suficienți. Drojdia selecționată:</p>
<ul>
<li>poate ajuta fermentația să pornească mai rapid;</li>
<li>poate face procesul mai previzibil;</li>
<li>poate favoriza consumul uniform al zahărului;</li>
<li>poate ajuta la limitarea microorganismelor nedorite.</li>
</ul>
<p>Nutrientul pentru drojdie poate asigura substanțele necesare bunei funcționări a drojdiei. Tehnologia Újfehértói meggypálinka folosește drojdie selecționată rehidratată, pregătită corespunzător, iar completarea nutrienților se face în funcție de compoziția fructelor, la începutul fermentației principale și într-o etapă ulterioară a acesteia.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea borhotului de vișine. Fă întotdeauna rehidratarea conform indicațiilor actuale ale producătorului. Procesul general:</p>
<ol>
<li>Pregătește cantitatea de apă prescrisă.</li>
<li>Verifică temperatura apei.</li>
<li>Adaugă drojdia uscată conform ghidului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită o diferență mare de temperatură între borhot și soluția de drojdie.</li>
<li>Adaugă în borhot drojdia rehidratată.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la un borhot cu conținut mai ridicat de zahăr;</li>
<li>la o materie primă cu compoziție nutritivă nesigură;</li>
<li>la o fermentație care pornește lent;</li>
<li>dacă au existat anterior probleme de fermentație;</li>
<li>dacă, pe baza măsurătorilor tehnologice, este nevoie de completarea nutrienților.</li>
</ul>
<p>Stabilește întotdeauna doza de nutrient și momentul adăugării conform indicațiilor produsului respectiv. Nu adăuga automat aceeași cantitate la orice borhot de vișine.</p>`,
    mire: `<ul>
<li>Nu adăuga prea mult nutrient.</li>
<li>Nu folosi o cantitate de drojdie stabilită la întâmplare.</li>
<li>Respectă temperatura și timpul de rehidratare.</li>
<li>Evită diferențele bruște de temperatură.</li>
<li>Drojdia selecționată și nutrientul au roluri diferite.</li>
<li>Tipul drojdiei nu garantează singur un conținut stabilit de alcool.</li>
<li>Nu încerca să corectezi un pH nepotrivit doar adăugând mai multă drojdie.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>pH-ul este potrivit;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește în mod treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, pH-ul, activitatea, mirosul și starea suprafeței borhotului de vișine.</p>",
    miert: `<p>În timpul fermentației borhotului de vișine, zaharurile se transformă în alcool și dioxid de carbon. Pe parcursul procesului:</p>
<ul>
<li>se formează căldură;</li>
<li>o parte din pulpă se poate ridica la suprafață;</li>
<li>la suprafața borhotului se poate forma o căciulă de fructe;</li>
<li>conținutul de zahăr se schimbă continuu;</li>
<li>activitatea de fermentație scade treptat.</li>
</ul>
<p>La vișine este deosebit de importantă verificarea căciulii. Gestionarea necorespunzătoare a pulpei adunate la suprafață poate provoca pierderi de aromă și de randament. Documentația produsului Újfehértói meggypálinka descrie amestecarea de mai multe ori pe zi, pentru ca pulpa de la suprafață (căciula) să fie scufundată în suc și să se dizolve în borhot.</p>`,
    hogyan: `<p>Verifică zilnic următoarele:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului. Tehnologia Újfehértó folosește o fermentație dirijată între 18 și 20 °C.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și suprafața borhotului.</li>
<li><b>Formarea căciulii:</b> o parte din pulpă se poate ridica la suprafața borhotului. Dacă se formează o căciulă compactă, verifică-i starea, la nevoie reamestec-o igienic și cu grijă, urmărește ca părțile de fruct să intre din nou în contact cu sucul și evită introducerea inutilă de aer. Stabilește frecvența reamestecării în funcție de stadiul fermentației și de tehnologia folosită.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros plăcut, curat, caracteristic de vișine. Fii atent la mirosurile neobișnuite, de oțet, de putregai, de mucegai sau de solvent.</li>
<li><b>pH-ul:</b> verifică pH-ul la nevoie și notează eventualele schimbări.</li>
<li><b>Conținutul de zahăr și de alcool:</b> urmărește evoluția fermentației prin măsurători adecvate. Tehnologia Újfehértó menționează verificarea valorii refractometrice, a zahărului, a conținutului de alcool și a pH-ului. Într-un borhot în fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului — folosește o metodă de măsurare potrivită pentru acest mediu.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, conținutul de zahăr sau zahărul rezidual, activitatea de fermentație, mirosul, starea căciulii, eventualele intervenții.</li>
</ol>`,
    mire: `<h4>Fermentație lentă sau care nu pornește</h4>
<p>Cauze posibile: temperatură nepotrivită; pH prea mic sau nepotrivit; pregătire incorectă a drojdiei; lipsa nutrienților; problemă de igienă.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al vasului, evacuarea gazelor și activitatea de fermentație. Folosește antispumant doar dacă este justificat, pe baza indicațiilor producătorului.</p>
<h4>Căciula se usucă sau devine prea groasă</h4>
<p>Verifică reamestecarea și starea borhotului. Nu lăsa stratul de fructe de la suprafață să rămână separat de lichid mult timp.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu alți auxiliari.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>`,
    honnan: `<p>Borhotul de vișine care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un pH potrivit;</li>
<li>are un miros curat, fructat și caracteristic fermentației;</li>
<li>are căciula de la suprafață gestionată corespunzător;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rezidual.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de vișine a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării sau pe numărul de zile trecute de la începutul fermentației.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura să se fi modificat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Fermentația completă trebuie stabilită pe baza mai multor semne și, pe cât posibil, a datelor măsurate.</p>`,
    hogyan: `<ol>
<li>Observă dacă a încetat formarea activă a gazelor.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică dacă se mai simte gust dulce.</li>
<li>Fă o măsurare adecvată a zahărului rezidual.</li>
<li>Repetă măsurătoarea mai târziu, pentru a vedea dacă valoarea este stabilă.</li>
<li>Evaluează rezultatul împreună cu starea întregului borhot.</li>
</ol>
<p>Documentația produsului Újfehértói meggypálinka stabilește conținutul maxim de zahăr reducător al borhotului fermentat la <b>4 g/litru</b>. Aceasta este o cerință din documentația acelei indicații geografice — aici apare ca reper tehnologic, nu ca limită generală, obligatorie în orice condiții.</p>
<p><b>Important la instrumentele de măsură:</b> într-un borhot în fermentație care conține alcool, refractometrul Brix nu este potrivit pentru determinarea directă și sigură a zahărului rezidual. Măsurarea Brix se poate folosi în primul rând la estimarea conținutului de zahăr al fructelor și al borhotului înainte de fermentație. La sfârșitul fermentației folosește un test adecvat de zahăr rezidual sau o altă metodă analitică potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Măsurătorile trebuie făcute pe o probă reprezentativă.</li>
<li>Nu folosi o singură valoare măsurată pentru a evalua întregul lot.</li>
<li>Nu stabili aceeași durată de fermentație pentru orice borhot de vișine.</li>
<li>Compoziția vișinelor, drojdia, temperatura și pH-ul influențează toate fermentația.</li>
</ul>
<p>În documentația Újfehértói meggypálinka apare o durată de fermentație de aproximativ 7–10 zile. Acesta este un reper pentru tehnologia respectivă, nu o durată obligatorie pentru orice borhot de vișine.</p>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros curat și caracteristic fermentației;</li>
<li>starea borhotului, verificată corespunzător.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de vișine fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de vișine fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are protecția microbiologică completă a fermentației active. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aroma fructelor se poate deteriora;</li>
<li>pot apărea gusturi și mirosuri nedorite.</li>
</ul>
<p>Vișinele sunt fructe sâmburoase, de aceea starea sâmburilor este importantă și în această etapă. Conform recomandării Comisiei Europene, borhotul fermentat de fructe sâmburoase care conține sâmburi trebuie păstrat cât mai puțin timp înainte de distilare, deoarece la o păstrare mai lungă acidul cianhidric se poate elibera și din sâmburi intacți.</p>
<p>Documentația Újfehértó recomandă distilarea cât mai rapidă a borhotului fermentat. Dacă distilarea întârzie, menționează umplerea completă a recipientului sau protecția cu gaz inert.</p>`,
    hogyan: s => `<ol>
<li>Verifică dacă borhotul a fermentat complet.</li>
<li>Verifică conținutul de zahăr rezidual.</li>
<li>Verifică dacă sâmburii au fost scoși corespunzător.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai curând posibil.</li>
<li>Dacă nu îl poți distila imediat, asigură o păstrare corespunzătoare.</li>
<li>Folosește un recipient de uz alimentar, bine închis.</li>
<li>Limitează pătrunderea aerului.</li>
<li>Dacă tehnologia folosită permite, utilizează un sistem potrivit cu închidere cu apă sau o protecție profesională cu gaz inert.</li>
<li>Verifică starea borhotului păstrat.</li>
</ol>` + (cherrySeedsInMash(s) ? "<p><b>În cazul tău:</b> conform răspunsurilor tale, în borhot pot fi și sâmburi — acordă o atenție sporită prelucrării rapide.</p>" : ""),
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Timpul de păstrare trebuie să fie cât mai scurt posibil.</li>
<li>Dacă au rămas sâmburi în borhot, acordă o atenție sporită prelucrării rapide.</li>
<li>Dacă au ajuns în borhot sâmburi sfărâmați, nu continua automat prelucrarea.</li>
<li>Prezența acidului cianhidric și a carbamatului de etil nu poate fi apreciată după miros sau gust.</li>
</ul>
<p>Siguranța alimentară a distilatului finit trebuie verificată, la nevoie, prin analize de laborator.</p>`,
    honnan: `<p>Borhotul de vișine pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut scăzut de zahăr rezidual;</li>
<li>are un miros de fermentație curat, fructat, caracteristic de vișine;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>are verificate scoaterea sâmburilor și starea acestora.</li>
</ul>`,
    ezutanKey: null
  }
];

const CHERRY_CRUSHED_TEXT = "Sâmburele de vișină conține glicozide cianogene, printre care amigdalină. La sfărâmarea sâmburilor se poate elibera acid cianhidric, care poate reprezenta un risc de siguranță alimentară și poate contribui la formarea carbamatului de etil. Nu încerca să rezolvi problema cu un aditiv suplimentar. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.";

function escapeHtml(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function cherryProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    savas: "Borhotul tău de vișine este prea acid",
    phmagas: "pH-ul borhotului de vișine este prea mare",
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    bunda: "S-a format o căciulă groasă deasupra borhotului",
    habzik: "Borhotul tău de vișine face prea multă spumă",
    suru: "Borhotul tău de vișine este prea dens",
    szag: "Borhotul tău de vișine are un miros ciudat",
    magozas: "Sâmburii nu au fost scoși corespunzător",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = cherryPhBand(s);

  if (p === "savas") {
    checks = [
      `pH: <b>${cherryPhText(s)}</b>`,
      `Preparat acid: <b>${nv(f.acidType)}</b>`,
      `Ai adăugat deja acid: <b>${nv(f.acidAdded)}</b>`,
      `Temperatura de fermentație: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Cauze posibile: aciditatea natural ridicată a vișinelor, borhot ajustat necorespunzător, adăugare excesivă de acid sau măsurare greșită.");
    g.push("Verifică dacă pH-metrul este calibrat și repetă măsurătoarea pe o probă de borhot bine omogenizată.");
    if (band === "ok") g.push("pH-ul măsurat se află în intervalul de control Újfehértó de 2,8–3,2 — gustul acru, singur, nu înseamnă că pH-ul este nepotrivit.");
    if (band === "low") g.push("pH-ul este sub 2,8: nu mai adăuga acid. O acidulare excesivă poate încetini fermentația.");
    if (band === null) g.push("Fără o măsurare exactă a pH-ului nu se poate stabili dacă borhotul este într-adevăr prea acid — gustul este doar orientativ.");
    if (f.acidAdded === "Da") g.push("Ai adăugat deja acid în borhot — nu mai adăuga până când măsurătoarea nu confirmă că este necesar.");
    g.push("Nu adăuga automat mai mult acid și nu dilua automat borhotul cu apă.");
    g.push("<b>Important:</b> pH-ul și aciditatea totală sunt parametri de măsurare diferiți — cele două valori nu se înlocuiesc una pe alta.");
  }

  else if (p === "phmagas") {
    checks = [
      `pH: <b>${cherryPhText(s)}</b>`,
      `Măsurare înainte de adăugarea acidului: <b>${nv(f.phBeforeAcid)}</b>`,
      `Preparat acid: <b>${nv(f.acidType)}</b>`,
      `Cantitatea adăugată: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nespecificat"}</b>`
    ];
    g.push("Cauze posibile: particularitățile fructelor, protecție insuficientă prin aciditate, măsurare greșită sau inexactă.");
    g.push("Repetă măsurătoarea cu un pH-metru calibrat. Nu uita: pH-ul vișinelor crude (4–5, conform documentației Újfehértó) nu este același cu pH-ul borhotului ajustat (valoare-țintă cca 3,0; interval de control 2,8–3,2).");
    if (band === "ok" || band === "low") g.push("Valoarea introdusă nu depășește limita superioară de 3,2 — în acest caz nu este nevoie de o altă corectare a acidității.");
    else g.push("Dacă este justificat, ia în calcul corectarea acidității: cu un preparat acid de uz alimentar, treptat, pe baza indicațiilor producătorului, cu amestecare temeinică și o nouă măsurare după fiecare adăugare.");
    g.push("Nu calcula cantitatea de acid după masa borhotului — contează întotdeauna rezultatul măsurătorii și indicațiile produsului.");
  }

  else if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${cherryPhText(s)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`,
      `Conținut inițial de zahăr: <b>${f.cherryBrix ? fmtNum(f.cherryBrix) + "% Brix" : nv(f.cherrySugarMeasured)}</b>`
    ];
    g.push("Cauze posibile: temperatură nepotrivită, pH prea mic sau prea mare, problemă la pregătirea drojdiei, lipsa nutrienților sau problemă de igienă.");
    g.push("Fără date măsurate, nu adăuga automat din nou drojdie sau nutrient.");
    if (f.diagTemp === "Sub 18 °C") g.push("Borhotul tău are sub 18 °C — tehnologia Újfehértó descrie o fermentație dirijată la 18–20 °C.");
    if (band === "low") g.push("pH-ul este sub 2,8 — o acidulare excesivă poate împiedica pornirea fermentației.");
    if (band === "high") g.push("pH-ul este peste 3,2 — protecția prin aciditate nu este corespunzătoare; dacă este justificat, se poate lua în calcul o corectare treptată a acidității.");
    if (band === null) g.push("Măsoară pH-ul borhotului cu un pH-metru calibrat.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform indicațiilor actuale ale producătorului.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai controlată se recomandă o drojdie selecționată potrivită pentru borhot de fructe.");
    g.push("Nu încerca să corectezi pH-ul nepotrivit doar adăugând mai multă drojdie.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${cherryPhText(s)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Verifică temperatura, analizează pH-ul și zahărul rezidual și vezi dacă ai folosit drojdie și nutrient. Nu adăuga automat alți auxiliari.");
    if (f.diagTemp === "Sub 18 °C") g.push("O temperatură sub 18 °C poate încetini sau opri fermentația.");
    if (f.diagTemp === "Peste 20 °C") g.push("Borhotul de peste 20 °C solicită drojdia și pot avea de suferit și aromele vișinelor.");
    if (band === "low") g.push("pH-ul este sub 2,8 — cauza poate fi și mediul prea acid.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08). Reperul Újfehértó: cel mult 4 g/l zahăr reducător.");
    if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
  }

  else if (p === "bunda") {
    checks = [
      `Grosimea stratului: <b>${nv(f.bundaThick)}</b>`,
      `De când se află la suprafață: <b>${nv(f.bundaSince)}</b>`,
      `Frecvența amestecării: <b>${nv(f.bundaStir)}</b>`,
      `Activitatea de fermentație: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("Căciula se formează din pulpa ridicată la suprafață de dioxidul de carbon — este un fenomen frecvent la vișine.");
    g.push("La nevoie, reamestecă igienic și cu grijă părțile de fruct și evită introducerea inutilă de aer. Documentația Újfehértó descrie amestecarea de mai multe ori pe zi.");
    if (f.bundaStir === "Mai rar" || f.bundaStir === "Încă nu l-am amestecat") g.push("Ai amestecat rar sau deloc — un strat de suprafață separat mult timp poate provoca pierderi de aromă și de randament.");
    if (f.bundaThick === "Strat uscat, tare") g.push("Căciula uscată nu mai este în contact cu sucul — verifică temeinic mirosul și starea suprafeței înainte de a o reamesteca. Dacă observi mucegai sau miros de putregai, nu o reamesteca: lotul necesită o evaluare de specialitate.");
    g.push("Verifică mirosul borhotului și starea suprafeței.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în recipient: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — spuma are nevoie de suficient loc în recipient.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat acest lucru.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura (18–20 °C).");
    g.push("Folosește antispumant doar dacă este justificat, pe baza indicațiilor producătorului.");
  }

  else if (p === "suru") {
    checks = [
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Consistență: <b>${nv(f.cherryConsistency)}</b>`,
      `Enzimă pectolitică: <b>${nv(f.cherryPectin)}</b>`
    ];
    g.push("La un borhot foarte dens analizează cauzele legate de conținutul de pectină și de mărunțire.");
    if (f.cherryPectin === "Da") g.push("Ai folosit deja enzimă pectolitică — nu adăuga automat mai mult; contează indicațiile producătorului și starea borhotului.");
    else g.push("Dacă este justificat, ia în calcul folosirea unei enzime pectolitice potrivite, pe baza indicațiilor producătorului (capitolul 04).");
    g.push("Nu dilua automat borhotul cu apă.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu un alt auxiliar — redu introducerea de aer, verifică închiderea și starea căciulii.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura, pH-ul și aportul de nutrienți — nu doza automat, fără măsurare.",
      "De solvent": "Mirosul de solvent poate indica o temperatură de fermentație prea ridicată sau microorganisme nedorite. Verifică temperatura (18–20 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "magozas") {
    checks = [
      `Cu ce ai scos sâmburii: <b>${nv(f.cherryPitting)}</b>`,
      `Sâmburi în borhot: <b>${nv(f.cherrySeeds)}</b>`,
      `De cât timp stă borhotul: <b>${nv(f.seedStanding)}</b>`,
      `Ai verificat după scoaterea sâmburilor: <b>${nv(f.seedInspected)}</b>`
    ];
    if (cherryCrushed(s)) g.push("<b>Este posibil să fi ajuns în borhot și sâmburi sfărâmați.</b> " + CHERRY_CRUSHED_TEXT);
    else if (f.cherrySeeds === "Este posibil ca unii sâmburi să fie deteriorați") g.push("În borhot pot fi și sâmburi deteriorați — lotul trebuie supus unei evaluări separate de specialitate.");
    else if (cherrySeedsInMash(s)) g.push("Dacă au rămas în borhot sâmburi întregi, pe cât posibil îndepărtează-i și nu păstra nejustificat de mult borhotul.");
    else g.push("Dacă nu ești sigur de rezultatul scoaterii sâmburilor, controlează borhotul, ca să vezi dacă au rămas în el sâmburi întregi sau deteriorați.");
    if (f.seedInspected === "Nu" || f.seedInspected === "Parțial") g.push("Verifică pulpa după scoaterea sâmburilor — așa afli dacă a rămas în ea vreun sâmbure sau vreo bucată de sâmbure.");
    if (f.seedStanding === "Acum 1–2 săptămâni" || f.seedStanding === "Acum mai mult de 2 săptămâni") g.push("Borhotul stă deja de mai mult timp — păstrează cât mai puțin timp posibil borhotul care conține sâmburi.");
    g.push("Nu încerca să rezolvi problema legată de sâmburi cu enzimă pectolitică, cu acid sau cu drojdie suplimentară.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Verifică fermentația completă cu date de măsurare adecvate, nu doar după barbotare.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual dintr-o probă reprezentativă. Reperul Újfehértó este de cel mult 4 g/l zahăr reducător; într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.diagTemp === "Sub 18 °C") g.push("La un borhot rece activitatea poate încetini — aceasta nu înseamnă că fermentația este completă.");
    if (f.doneStart === "De mai puțin de 7 zile") g.push("În documentația Újfehértó apare o durată de fermentație de cca 7–10 zile — este un reper, nu o durată obligatorie.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function cherryNotices(s) {
  const f = s.followups, out = [];
  if (cherryCrushed(s)) out.push({ tone: "warn", title: "⚠️ Avertisment de siguranță alimentară: sâmburi sfărâmați", text: CHERRY_CRUSHED_TEXT });
  else if (f.cherrySeeds === "Este posibil ca unii sâmburi să fie deteriorați") out.push({ tone: "warn", title: "⚠️ În borhot pot fi sâmburi deteriorați",
    text: "Sâmburii deteriorați pot crește riscul eliberării de acid cianhidric. Pe cât posibil, îndepărtează sâmburii, nu păstra mult timp borhotul și supune lotul unei evaluări de specialitate." });
  else if (f.cherrySeeds === "Da, dar sâmburii sunt intacți" || f.cherryPitting === "Nu am scos sâmburii") out.push({ tone: "info", title: "Au rămas sâmburi în borhot",
    text: "Pe cât posibil, îndepărtează-i și nu folosi un zdrobitor care poate sfărâma sâmburii. Nu păstra nejustificat de mult borhotul care conține sâmburi." });
  if (f.cherryTaste) out.push({ tone: "info", title: `Gustul vișinelor: ${f.cherryTaste.toLowerCase()}`,
    text: (f.cherryTaste === "Foarte acru" ? "Vișinele sunt fructe natural acide — gustul foarte acru, singur, nu înseamnă că pH-ul borhotului este nepotrivit. "
      : f.cherryTaste === "Necopt, astringent" ? "Vișinele necoapte pot avea un conținut mai scăzut de zahăr și pot fi mai puțin aromate; dacă poți, așteaptă coacerea completă. "
      : f.cherryTaste === "Mai puțin aromat" ? "Aroma vișinelor depinde de gradul de coacere — o temperatură de fermentație moderată, controlată, ajută la păstrarea aromelor existente. " : "") +
      "Gustul este doar orientativ: pentru stabilirea acidității și a pH-ului este nevoie de măsurare." });
  const band = cherryPhBand(s);
  const phv = numVal(f.cherryPhValue);
  if (band && s.problem !== "savas" && s.problem !== "phmagas" && s.problem !== "nemindul" && s.problem !== "megallt") {
    const head = phv !== null ? `pH măsurat: ${fmtNum(phv)}` : "pH-ul borhotului";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Valoarea se află în intervalul 2,8–3,2, adică în intervalul de control al borhotului din documentația tehnologică Újfehértói meggypálinka (valoare-țintă cca 3,0). În acest caz nu mai este nevoie de acid." });
    if (band === "high") out.push({ tone: "info", title: head + " — peste 3,2", text: "Această valoare este peste intervalul de control Újfehértó (2,8–3,2). Repetă măsurătoarea și, dacă este justificat, poți lua în calcul o corectare treptată a acidității cu un preparat acid de uz alimentar, conform indicațiilor producătorului, măsurând din nou după fiecare pas. Nu uita: pH-ul fructelor crude (4–5) nu este același cu cel al borhotului." });
    if (band === "low") out.push({ tone: "info", title: head + " — sub 2,8", text: "Această valoare este sub intervalul de control Újfehértó (2,8–3,2). Nu mai adăuga acid, deoarece o acidulare excesivă poate încetini fermentația. Verifică dacă pH-metrul este calibrat." });
  }
  const brix = numVal(f.cherryBrix);
  if (brix !== null) out.push({ tone: "info", title: `Conținut de zahăr măsurat: ${fmtNum(brix)}% Brix`,
    text: "Aceasta se referă la starea dinainte de fermentație. Într-un borhot alcoolic, aflat în fermentație, măsurarea Brix nu mai oferă o valoare sigură a zahărului." });
  if (f.cherryPectin === "Da") out.push({ tone: "info", title: "Ai folosit deja enzimă pectolitică",
    text: (f.cherryPectinDetail ? `Date introduse: ${escapeHtml(f.cherryPectinDetail)}. ` : "") + "Documentația Újfehértó menționează o cantitate de 1–3 g/100 kg, dar aceasta nu este o doză generală: contează întotdeauna indicațiile actuale ale producătorului pentru preparatul respectiv. Nu adăuga automat mai mult." });
  if (cherryThick(s) && f.cherryPectin !== "Da") out.push({ tone: "info", title: "Borhot dens, greu de amestecat",
    text: "Analizează cauzele legate de conținutul de pectină. Dacă este justificat, se poate lua în calcul o enzimă pectolitică, conform indicațiilor producătorului. Nu dilua automat cu apă." });
  if (f.cherryConsistency === "Conține bucăți mari de fructe") out.push({ tone: "info", title: "Bucăți mari de fructe în borhot",
    text: "Fructele insuficient desfăcute pot duce la o fermentație neuniformă. Desfă cu grijă vișinele fără sâmburi." });
  if (f.cherryConsistency === "Prea subțire") out.push({ tone: "info", title: "Borhotul este prea subțire",
    text: "Verifică dacă nu a avut loc o diluare inutilă. Nu dilua borhotul cu apă." });
  if (s.stage === "ferjed" && s.problem !== "bunda") out.push({ tone: "info", title: "Fii atent la căciulă",
    text: "În timpul fermentației, pulpa ridicată la suprafață poate forma o căciulă. Verific-o regulat și, la nevoie, reamestec-o igienic și cu grijă (capitolul 07)." });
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
  { t: "Újfehértói meggypálinka – documentația oficială a produsului (cu prezentarea soiului Újfehértói fürtös)", u: "https://elelmiszerlanc.kormany.hu/download/1/3e/40000/15_ujfehertoi_meggypalinka.pdf" },
  { t: "Comisia Europeană – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj" },
  { t: "Codex Alimentarius Hungaricus (Magyar Élelmiszerkönyv) – Vin de vișine, directiva 2-703/5 (se referă la vinul de vișine, doar context suplimentar)", u: "https://elelmiszerlanc.kormany.hu/download/3/5b/a2000/2-703-5_2016-12-15.pdf" }
];

/* =========================================================
   =================  CSERESZNYE MODUL  ====================
   ========================================================= */
const SWEET_CONDITION_OPTIONS = [
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Fructe coapte, dar cu pulpa mai tare", apply: s => { s.condition = "kemenyebb"; s.conditionLabel = "fructe coapte, dar cu pulpa mai tare"; } },
  { label: "Fructe căzute, dar sănătoase", apply: s => { s.condition = "hullott"; s.conditionLabel = "fructe căzute, dar sănătoase"; } },
  { label: "Grad de coacere diferit", apply: s => { s.condition = "vegyes"; s.conditionLabel = "fructe cu grad de coacere diferit"; } },
  { label: "Fructe lovite sau crăpate", apply: s => { s.condition = "serult"; s.conditionLabel = "fructe lovite sau crăpate"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } }
];

const SWEET_TEMP_OPTS = ["Sub 16 °C", "Între 16 și 23 °C", "Peste 23 °C", "Nu am măsurat"];
const SWEET_ACID_OPTS = ["Acid fosforic", "Acid citric", "Acid lactic", "Alt acid de uz alimentar", "Nu am folosit acid", "Nu știu"];

const SWEET_FU = {
  variety: { text: "Cu ce soi de cireșe lucrezi?", opts: ["Germersdorfi óriás", "Bigarreau Burlat", "Badacsonyi óriás", "Petrovay ropogós", "Carmen", "Jaboulay", "Hedelfingeni óriás", "Van", "Katalin", "Linda", "Regina", "Cireșe amestecate", "Altceva", "Nu știu"], key: "sweetVariety" },
  taste: { text: "Ce gust au cireșele?", help: "Este doar o întrebare orientativă — pentru stabilirea acidității și a pH-ului este nevoie de măsurare.", opts: ["Foarte dulce", "Dulce-acrișor", "Ușor acid", "Puternic acrișor", "Mai puțin aromat", "Astringent, necopt", "Nu știu"], key: "sweetTaste" },
  brixBand: { text: "Ce conținut de zahăr au cireșele?", help: "Pe baza unei măsurători cu refractometrul, înainte de fermentație.", opts: ["Sub 14 °Brix", "14–16 °Brix", "16–18 °Brix", "18–20 °Brix", "Peste 20 °Brix", "Nu am măsurat"], key: "sweetBrixBand" },
  brixValue: { type: "number", text: "Care a fost valoarea exactă măsurată?", help: "Introdu valoarea în °Brix (% refractometric). Se poate sări peste.", unit: "°Brix", min: 0, max: 40, step: 0.1, placeholder: "de ex. 16,5", key: "sweetBrix",
    showIf: s => s.followups.sweetBrixBand && s.followups.sweetBrixBand !== "Nu am măsurat" },
  pitting: { text: "Cum ai îndepărtat codițele și sâmburii?", opts: ["Cu utilaj de îndepărtat codițe și sâmburi", "Am scos sâmburii manual", "Am scos doar sâmburii, codițele le-am îndepărtat separat", "Nu am scos sâmburii", "Prin altă metodă"], key: "sweetPitting" },
  seeds: { text: "Au rămas sâmburi în borhot?", opts: ["Nu, sâmburii au fost scoși complet", "Da, dar sâmburii sunt intacți", "Este posibil ca unii sâmburi să fie deteriorați", "Da, este posibil să fi ajuns și sâmburi sfărâmați", "Nu știu"], key: "sweetSeeds" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Zemos, omogen, ușor de amestecat", "Dens, păstos", "Lipicios, greu de amestecat", "Conține bucăți mari de fructe", "Prea subțire", "Nu știu"], key: "sweetConsistency" },
  ph: { text: "Ai măsurat pH-ul?", opts: ["Da, este între 2,8 și 3,2", "Da, este peste 3,2", "Da, este sub 2,8", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "sweetPh" },
  phValue: { type: "number", text: "Care este valoarea exactă a pH-ului măsurat?", help: "Introdu valoarea măsurată pe o probă omogenizată, luată din borhot. Se poate sări peste.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "de ex. 3,1", key: "sweetPhValue",
    showIf: s => (s.followups.sweetPh || "").indexOf("Da") === 0 },
  pectin: { text: "Ai folosit enzimă pectolitică?", opts: ["Da", "Nu", "Nu știu"], key: "sweetPectin" },
  pectinDetail: { type: "text", text: "Ce produs ai folosit și în ce cantitate?", help: "Numele produsului și cantitatea. Se poate sări peste.", placeholder: "de ex. enzimă pectolitică, 2 g / 100 kg", key: "sweetPectinDetail",
    showIf: s => s.followups.sweetPectin === "Da" }
};

const SWEET_ACID_FU = [
  { text: "Ai măsurat înainte de adăugarea acidului?", opts: ["Da", "Nu", "Nu am adăugat acid"], key: "phBeforeAcid" },
  { text: "Ce preparat acid ai folosit?", opts: SWEET_ACID_OPTS, key: "acidType" },
  { type: "text", text: "Cât acid ai adăugat?", help: "Cantitatea de acid și cantitatea de borhot. Se poate sări peste.", placeholder: "de ex. 120 ml / 100 kg", key: "acidAmount",
    showIf: s => s.followups.acidType && s.followups.acidType !== "Nu am folosit acid" && s.followups.acidType !== "Nu știu" }
];

const SWEET_PROBLEM_FOLLOWUPS = {
  cukoralacsony: [
    SWEET_FU.brixBand, SWEET_FU.brixValue,
    { text: "Cât timp au stat fructele înainte de prelucrare?", opts: ["Câteva ore", "Cam o zi", "2 zile sau mai mult"], key: "preStanding" }
  ],
  phmagas: [SWEET_FU.ph, SWEET_FU.phValue].concat(SWEET_ACID_FU),
  savas: [SWEET_FU.ph, SWEET_FU.phValue].concat(SWEET_ACID_FU, [
    { text: "Cum este activitatea de fermentație?", opts: ["Puternică", "Moderată", "Slabă, abia perceptibilă", "Încă nu a pornit"], key: "ferActivity" }
  ]),
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: SWEET_TEMP_OPTS, key: "diagTemp" },
    SWEET_FU.ph, SWEET_FU.phValue,
    SWEET_FU.brixBand, SWEET_FU.brixValue,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: SWEET_TEMP_OPTS, key: "diagTemp" },
    SWEET_FU.ph, SWEET_FU.phValue,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" }
  ],
  bunda: [
    { text: "Cât de gros este stratul de fructe de la suprafață?", opts: ["Subțire, câțiva cm", "Strat gros, compact", "Strat uscat, tare"], key: "bundaThick" },
    { text: "De când se află la suprafață?", opts: ["S-a format astăzi", "De 1–2 zile", "De mai multe zile"], key: "bundaSince" },
    { text: "Cât de des l-ai amestecat?", opts: ["De mai multe ori pe zi", "O dată pe zi", "Mai rar", "Încă nu l-am amestecat"], key: "bundaStir" },
    { text: "Cum este activitatea de fermentație?", opts: ["Puternică", "Moderată", "Slabă, abia perceptibilă"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în recipient?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  suru: [],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  magozas: [
    { text: "De cât timp stă borhotul?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "seedStanding" },
    { text: "Ai verificat borhotul după scoaterea sâmburilor?", opts: ["Da", "Parțial", "Nu"], key: "seedInspected" }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Când a început fermentația?", opts: ["De mai puțin de 10 zile", "De 10–14 zile", "De mai mult de 14 zile"], key: "doneStart" },
    { text: "Care este temperatura borhotului?", opts: SWEET_TEMP_OPTS, key: "diagTemp" }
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

function sweetCrushed(s) { return s.followups.sweetSeeds === "Da, este posibil să fi ajuns și sâmburi sfărâmați"; }
function sweetSeedsInMash(s) {
  const f = s.followups;
  return f.sweetSeeds === "Da, dar sâmburii sunt intacți" || f.sweetSeeds === "Este posibil ca unii sâmburi să fie deteriorați" || sweetCrushed(s) || f.sweetPitting === "Nu am scos sâmburii";
}
function sweetThick(s) {
  const c = s.followups.sweetConsistency;
  return c === "Dens, păstos" || c === "Lipicios, greu de amestecat";
}
function sweetPhBand(s) {
  const v = numVal(s.followups.sweetPhValue);
  if (v !== null) return v > 3.2 ? "high" : (v < 2.8 ? "low" : "ok");
  const p = s.followups.sweetPh;
  if (p === "Da, este peste 3,2") return "high";
  if (p === "Da, este sub 2,8") return "low";
  if (p === "Da, este între 2,8 și 3,2") return "ok";
  return null;
}
function sweetPhText(s) {
  const v = numVal(s.followups.sweetPhValue);
  return v !== null ? `${fmtNum(v)} (valoare măsurată)` : nv(s.followups.sweetPh);
}
/* Brix: a pontos érték felülírja a sávot; null = nincs adat */
function sweetBrixLow(s) {
  const v = numVal(s.followups.sweetBrix);
  if (v !== null) return v < 14;
  const b = s.followups.sweetBrixBand;
  if (!b || b === "Nu am măsurat") return null;
  return b === "Sub 14 °Brix";
}
function sweetBrixText(s) {
  const v = numVal(s.followups.sweetBrix);
  return v !== null ? `${fmtNum(v)} °Brix (valoare măsurată)` : nv(s.followups.sweetBrixBand);
}

const SWEET_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea cireșelor",
    mit: `<p>Alege cireșe complet coapte, sănătoase, curate și cu aromă bună.</p>
<p>Conținutul natural de zahăr și aroma bine formată a cireșelor de calitate oferă o bază bună pentru un distilat de fructe.</p>`,
    miert: `<p>Gradul de coacere al cireșelor influențează semnificativ:</p>
<ul>
<li>conținutul de zahăr;</li>
<li>intensitatea aromei;</li>
<li>consistența pulpei;</li>
<li>cantitatea de suc;</li>
<li>raportul dintre aciditate și zahăr;</li>
<li>rezultatul fermentației ulterioare.</li>
</ul>
<p>Cireșele culese prea devreme pot fi mai tari, mai puțin aromate și cu un conținut mai scăzut de zahăr. Fructele coapte corespunzător se desfac mai ușor, iar zaharurile naturale din ele devin mai accesibile pentru drojdie.</p>
<p>Fructele putrede, mucegăite sau puternic lovite nu sunt o materie primă corespunzătoare. La fructele sâmburoase deteriorate mecanic trebuie urmărită și starea sâmburilor.</p>
<p>Documentația tehnică oficială a produsului Nagykörűi Cseresznyepálinka stabilește fructe complet coapte, sănătoase, cu un conținut de zahăr de cel puțin 14 procente refractometrice. Aceasta este o cerință din documentația unei anumite indicații geografice, nu un minim general obligatoriu pentru orice soi de cireșe.</p>`,
    hogyan: `<ol>
<li>Sortează cireșele.</li>
<li>Îndepărtează fructele mucegăite, putrede și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile, codițele și celelalte impurități.</li>
<li>Spală fructele.</li>
<li>După spălare lasă-le să se scurgă bine.</li>
<li>Verifică gradul de coacere și mirosul cireșelor.</li>
<li>Pe cât posibil, măsoară conținutul de zahăr cu refractometrul.</li>
<li>După sortare începe cât mai repede îndepărtarea codițelor, scoaterea sâmburilor și prelucrarea.</li>
</ol>
<p><b>Soiuri cunoscute de cireșe:</b> Germersdorfi óriás, Bigarreau Burlat, Badacsonyi óriás, Carmen, Jaboulay, Hedelfingeni óriás, Petrovay ropogós, Van, Katalin, Linda, Regina, cireșe amestecate și alte soiuri.</p>
<p>Documentația oficială a produsului Nagykörűi Cseresznyepálinka numește soiul local Petrovay ropogós și soiurile Badacsonyi óriás, Bigarreau Burlat, Carmen, Jaboulay, Hedelfingeni óriás și Germersdorfi. Gradul de coacere, conținutul de zahăr, aciditatea și structura pulpei pot diferi de la un soi la altul.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat cireșe lovite sau crăpate — verifică deosebit de atent fructele deteriorate și urmărește și starea sâmburilor.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu cireșe răscoapte — nu le lăsa mult timp neprelucrate.</p>";
      else if (s.condition === "kemenyebb") extra = "<p><b>În cazul tău:</b> ai indicat cireșe cu pulpa mai tare — acestea pot fi mai puțin aromate și cu un conținut mai scăzut de zahăr; merită să măsori conținutul de zahăr.</p>";
      else if (s.condition === "hullott") extra = "<p><b>În cazul tău:</b> lucrezi cu cireșe căzute — sortează-le și spală-le cu atenție.</p>";
      return extra + `<ul>
<li>Nu încerca să salvezi fructele mucegăite cu auxiliari.</li>
<li>Cireșele putrede nu sunt o materie primă corespunzătoare.</li>
<li>Verifică deosebit de atent fructele lovite sau crăpate.</li>
<li>Nu lăsa mult timp neprelucrate fructele răscoapte, dar sănătoase.</li>
<li>Îndepărtează codițele și celelalte părți vegetale.</li>
<li>Nu păstra fructele mult timp la cald.</li>
<li>Pe cât posibil, verifică prin măsurare conținutul de zahăr.</li>
<li>Nu presupune că toate soiurile de cireșe au același conținut de zahăr.</li>
</ul>`;
    },
    honnan: `<p>Cireșele potrivite:</p>
<ul>
<li>sunt complet coapte;</li>
<li>sunt sănătoase și curate;</li>
<li>au un miros plăcut, caracteristic de cireșe;</li>
<li>nu este mucegăit;</li>
<li>nu sunt putrede;</li>
<li>sunt fără impurități străine;</li>
<li>sunt suficient de zemoase;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>
<p>Pentru evaluarea conținutului de zahăr și a pH-ului fă, pe cât posibil, măsurători.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Îndepărtarea codițelor, scoaterea sâmburilor și desfacerea cireșelor",
    mit: s => `<p>Înainte de prelucrare îndepărtează codițele cireșelor, apoi, pe cât posibil, scoate complet sâmburii${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești utilaje pentru îndepărtarea codițelor și a sâmburilor` : ""}.</p>
<p>Desfă corespunzător pulpa fără sâmburi, pentru ca zaharurile și substanțele aromatice să devină accesibile în timpul fermentației.</p>`,
    miert: `<p>Cireșele sunt fructe sâmburoase. Miezul din sâmbure poate conține în mod natural glicozide cianogene, printre care amigdalină. La sfărâmarea sâmburilor, din acești compuși se poate elibera acid cianhidric.</p>
<p>Acidul cianhidric poate fi unul dintre precursorii formării carbamatului de etil. De aceea, scoaterea sâmburilor nu este doar o chestiune de gust, ci este importantă și pentru siguranța alimentară.</p>
<p>Recomandarea 2016/22/UE a Comisiei Europene preferă scoaterea sâmburilor din fructele sâmburoase. Dacă sâmburii nu pot fi scoși, prevede o mărunțire blândă, pentru a evita sfărâmarea lor.</p>`,
    hogyan: s => `<h4>Metoda principală: îndepărtarea mecanică a codițelor și a sâmburilor</h4>
<ol>
<li>Introdu cireșele curățate în utilajul potrivit de îndepărtat codițe și sâmburi.</li>
<li>Verifică dacă utilajul separă corect fructele de codițe și de sâmburi.</li>
<li>Verifică dacă pulpa nu a fost deteriorată excesiv.</li>
<li>Verifică să nu fi rămas în borhot o cantitate semnificativă de sâmburi întregi.</li>
<li>Asigură-te că mașina nu a sfărâmat sâmburii.</li>
<li>Pune pulpa fără sâmburi în vasul de fermentație pregătit sau în următorul utilaj de prelucrare.</li>
</ol>
<h4>La cantități mai mici: scoaterea manuală a sâmburilor</h4>
<ol>
<li>Îndepărtează codițele cireșelor curățate.</li>
<li>Scoate sâmburele cu un dispozitiv potrivit.</li>
<li>Verifică să nu fi rămas bucăți de sâmbure în pulpă.</li>
<li>Desfă în mod corespunzător fructele fără sâmburi.</li>
</ol>
<h4>Dacă sâmburii nu au fost scoși complet</h4>
<ul>
<li>Dacă au rămas în borhot sâmburi întregi, pe cât posibil îndepărtează-i.</li>
<li>Dacă au ajuns în borhot sâmburi deteriorați sau sfărâmați, lotul trebuie supus unei evaluări separate de specialitate.</li>
<li>Nu încerca să rezolvi problema cu alte enzime, cu acid sau cu drojdie.</li>
<li>Nu păstra nejustificat de mult borhotul care conține sâmburi.</li>
</ul>` + (s.followups.sweetPitting ? `<p><b>Conform răspunsului tău:</b> ${s.followups.sweetPitting.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Reglarea potrivită a mașinii de scos sâmburi este extrem de importantă.</li>
<li>Sâmburii deteriorați sau sfărâmați pot crește riscul eliberării de acid cianhidric.</li>
<li>Nu folosi un zdrobitor care sfărâmă puternic fructele împreună cu sâmburii.</li>
<li>După scoaterea sâmburilor verifică pulpa.</li>
<li>Nu readăuga sâmburi în borhot.</li>
<li>Nu uita nici de îndepărtarea codițelor.</li>
</ul>`,
    extra: {
      label: "Tehnologie tradițională specială – Nagykörű",
      text: `<p>Documentația oficială a produsului Nagykörűi Cseresznyepálinka prezintă și o practică tehnologică specială: aproximativ 80% din sâmburi sunt îndepărtați, iar sâmburii îndepărtați pot fi readăugați în borhot după 1–2 zile de uscare; scopul este formarea unei arome plăcute de sâmbure.</p>
<p>Aceasta este o practică tehnologică reglementată, legată de o indicație geografică concretă. Maestrul Borhotului nu recomandă readăugarea intenționată sau sfărâmarea sâmburilor: prelucrarea generală, în siguranță, se bazează pe scoaterea și separarea sâmburilor.</p>`
    },
    honnan: `<p>Cireșele pregătite corespunzător:</p>
<ul>
<li>sunt curățate de codițe;</li>
<li>au sâmburii îndepărtați complet sau în mare parte;</li>
<li>nu conține sâmburi sparți intenționat;</li>
<li>au pulpa bine desfăcută;</li>
<li>se transferă și se prelucrează bine.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de cireșe",
    mit: "<p>După scoaterea sâmburilor desfă pulpa cireșelor și verifică dacă ai obținut un borhot suficient de omogen, ușor de amestecat.</p>",
    miert: `<p>În funcție de soi, pulpa cireșelor poate fi mai moale și mai zemoasă sau mai tare și mai crocantă. De aceea, modul de prelucrare trebuie adaptat la starea fructelor. O desfacere corespunzătoare:</p>
<ul>
<li>face accesibile zaharurile naturale;</li>
<li>favorizează o fermentație uniformă;</li>
<li>poate îmbunătăți extragerea substanțelor aromatice;</li>
<li>ușurează manipularea borhotului.</li>
</ul>
<p>La o prelucrare prea grosieră pot rămâne în borhot bucăți mari de fructe. În schimb, o mărunțire prea intensă poate îngreuna manipularea și poate crește riscul ca sâmburii încă prezenți să fie deteriorați.</p>`,
    hogyan: s => `<ol>
<li>Introdu cireșele fără sâmburi într-un zdrobitor sau într-un utilaj de zdrobire potrivit.</li>
<li>Desfă cu grijă pulpa.</li>
<li>Amestecă fructele prelucrate.</li>
<li>Verifică să nu fi rămas bucăți mari, întregi, de fructe.</li>
<li>Verifică cât de omogen este borhotul.</li>
<li>Dacă este necesar, folosește o enzimă pectolitică potrivită, conform capitolului următor.</li>
<li>Pune cât mai repede borhotul în vasul de fermentație.</li>
</ol>
<p>Scopul nu este obținerea unui suc complet lichid, filtrat, ci a unui borhot bine desfăcut, ușor de manipulat.</p>` +
      (s.followups.sweetConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.sweetConsistency.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Prelucrează fructele, pe cât posibil, după scoaterea sâmburilor.</li>
<li>Evită să sfărâmi sâmburii.</li>
<li>Să nu rămână bucăți mari, neprelucrate, de fructe.</li>
<li>La soiurile cu pulpa mai tare ai grijă la desfacerea corespunzătoare.</li>
<li>Nu dilua automat borhotul cu apă.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>La borhotul foarte dens analizează cauzele legate de conținutul de pectină.</li>
</ul>`,
    honnan: `<p>Borhotul de cireșe potrivit:</p>
<ul>
<li>este omogen;</li>
<li>este zemos;</li>
<li>se amestecă bine;</li>
<li>nu conține bucăți mari, neprelucrate, de fructe;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>se transferă corespunzător în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la cireșe?",
    mit: "<p>Verifică consistența borhotului de cireșe și evaluează dacă este nevoie de o enzimă pectolitică.</p>",
    miert: `<p>Pectina este un carbohidrat complex natural, aflat în peretele celular al fructelor. Pectina din cireșe:</p>
<ul>
<li>contribuie la structura pulpei;</li>
<li>poate crește vâscozitatea borhotului;</li>
<li>influențează cât de ușor se eliberează sucul;</li>
<li>poate îngreuna prelucrarea uniformă a pulpei.</li>
</ul>
<p>Enzimele pectolitice pot ajuta la eliberarea sucului, la prelucrarea pulpei, la accesul la substanțele aromatice și la zaharuri, precum și la obținerea unui borhot mai ușor de manipulat.</p>
<p>Documentația tehnologică oficială Nagykörűi Cseresznyepálinka menționează și folosirea unor enzime potrivite pentru descompunerea pectinei și pentru eliberarea zaharurilor și a substanțelor aromatice.</p>`,
    hogyan: s => `<ol>
<li>Verifică consistența borhotului.</li>
<li>Dacă pulpa s-a desfăcut corespunzător și borhotul este ușor de manipulat, nu este neapărat necesar să folosești o enzimă.</li>
<li>Dacă descompunerea pectinei este justificată, alege un preparat enzimatic potrivit pentru tratarea borhotului de fructe.</li>
<li>Stabilește dozajul pe baza prezentării actuale a producătorului.</li>
<li>Adaugă enzima în borhot în modul prescris de producător.</li>
<li>Asigură o amestecare uniformă.</li>
</ol>` +
      (s.followups.sweetPectin ? `<p><b>Răspunsul tău:</b> folosirea enzimei pectolitice — ${s.followups.sweetPectin.toLowerCase()}${s.followups.sweetPectinDetail ? ` (${escapeHtml(s.followups.sweetPectinDetail)})` : ""}.</p>` : ""),
    mire: `<ul>
<li>Nu folosi automat enzimă pectolitică la orice cireșe.</li>
<li>Compoziția și activitatea enzimelor pot diferi.</li>
<li>Nu copia dozajul altui produs.</li>
<li>Enzima pectolitică și cea care descompune amidonul nu sunt același lucru.</li>
<li>Enzima pectolitică nu reduce automat conținutul de metanol.</li>
<li>Enzima pectolitică nu înlocuiește scoaterea sâmburilor.</li>
<li>Enzima pectolitică nu rezolvă problema provocată de sfărâmarea sâmburilor.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>sucul se poate elibera mai bine;</li>
<li>borhotul poate deveni mai ușor de amestecat;</li>
<li>pulpa se poate distribui mai uniform;</li>
<li>borhotul poate deveni mai ușor de manipulat;</li>
<li>pregătirea fermentației poate deveni mai ușoară.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației – conținutul de zahăr și pH-ul",
    mit: `<p>Înainte de fermentație măsoară conținutul de zahăr și pH-ul borhotului de cireșe, verifică-i temperatura și pregătește vasul de fermentație.</p>
<p>La cireșe este deosebit de important să nu aplici automat logica de ajustare a acidității de la vișine.</p>`,
    miert: `<p>Cireșele sunt, în general, mai dulci și mai puțin acide decât vișinele. Conținutul de zahăr și aciditatea pot însă diferi semnificativ în funcție de soi și de an. Un conținut natural mai ridicat de zahăr poate fi favorabil fermentației alcoolice, dar nu garantează singur o stare corespunzătoare a borhotului.</p>
<p>pH-ul natural al cireșelor poate fi, de regulă, mai mare decât cel al vișinelor, de aceea sunt importante verificarea pH-ului și protecția prin aciditate, când este justificată.</p>
<p>pH-ul și aciditatea totală sunt doi parametri de măsurare diferiți: <b>pH-ul</b> arată reacția mediului, iar <b>aciditatea totală</b> oferă informații despre cantitatea de acizi titrabili. Nu le trata ca înlocuindu-se una pe alta.</p>
<p>Documentația oficială a produsului Nagykörűi Cseresznyepálinka descrie, pentru fermentația dirijată, un interval de pH al borhotului de <b>2,8–3,2</b> și o temperatură între <b>16 și 23 °C</b>. Acestea sunt repere tehnologice din documentația respectivă.</p>`,
    hogyan: s => `<h4>1. Măsurarea conținutului de zahăr</h4>
<p>Conținutul de zahăr al cireșelor îl poți estima înainte de fermentație cu refractometrul Brix. Documentația Nagykörűi Cseresznyepálinka stabilește fructe cu cel puțin 14 grade Brix — aceasta este cerința acelei indicații geografice, nu un minim obligatoriu pentru orice soi de cireșe. La măsurare:</p>
<ul>
<li>ia o probă reprezentativă;</li>
<li>măsoară conținutul de zahăr al sucului;</li>
<li>notează valoarea;</li>
<li>ține cont de diferențele dintre soiuri și dintre gradele de coacere.</li>
</ul>` + (s.followups.sweetBrixBand ? `<p><b>Răspunsul tău:</b> ${sweetBrixText(s)}.</p>` : "") + `
<h4>2. Măsurarea pH-ului</h4>
<p>Măsoară pH-ul borhotului cu un pH-metru calibrat. Documentația tehnologică maghiară respectivă indică un interval-țintă între 2,8 și 3,2. Dacă pH-ul este corespunzător, nu mai adăuga automat acid.</p>` +
      (s.followups.sweetPh ? `<p><b>Răspunsul tău:</b> ${sweetPhText(s)}.</p>` : "") + `
<h4>3. Ajustarea acidității</h4>
<p>Dacă pH-ul este peste ținta tehnologică aleasă, ia în calcul o corectare justificată a acidității.</p>
<ul>
<li>Folosește exclusiv un acid potrivit pentru uz alimentar.</li>
<li>Pregătește acidul pe baza ghidului producătorului.</li>
<li>Adaugă treptat, în cantități mici.</li>
<li>Amestecă borhotul după fiecare adăugare.</li>
<li>Repetă măsurarea pH-ului.</li>
</ul>
<p>Nu stabili cantitatea de acid doar pe baza kilogramelor de fructe.</p>
<h4>4. Verificarea temperaturii</h4>
<p>Documentația Nagykörűi Cseresznyepálinka descrie o fermentație dirijată între 16 și 23 °C. Urmărește o temperatură stabilă și evită variațiile mari.</p>
<h4>5. Pregătirea vasului de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat și destinat uzului alimentar.</li>
<li>Nu-l umple complet.</li>
<li>Lasă suficient spațiu liber pentru spumare.</li>
<li>Asigură o evacuare corespunzătoare a gazelor.</li>
<li>Folosește o supapă de fermentație sau alt sistem potrivit cu închidere cu apă.</li>
<li>Asigură evacuarea în siguranță a dioxidului de carbon.</li>
</ul>`,
    mire: `<ul>
<li>Măsoară pH-ul, nu-l aprecia după gust.</li>
<li>Nu prelua automat ajustarea acidității de la vișine.</li>
<li>Nu estima nici conținutul de zahăr al cireșelor doar după gust.</li>
<li>pH-ul fructelor inițiale și pH-ul ajustat al borhotului sunt valori diferite.</li>
<li>Calibrează regulat pH-metrul.</li>
<li>Nu acidula fără măsurare.</li>
<li>Nu folosi acizi de uz casnic sau de proveniență necunoscută.</li>
<li>Măsoară temperatura borhotului și în interiorul lui.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>conținutul de zahăr este notat;</li>
<li>pH-ul borhotului este măsurat;</li>
<li>corectarea acidității este justificată sau nu mai este necesară nicio intervenție;</li>
<li>temperatura este potrivită;</li>
<li>vasul este curat;</li>
<li>evacuarea gazelor este asigurată;</li>
<li>borhotul este omogen și se manipulează ușor.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: "<p>Pentru fermentarea borhotului de cireșe folosește o drojdie selecționată potrivită pentru borhoturi de fructe și, la nevoie, completează aportul de nutrienți al drojdiei.</p>",
    miert: `<p>Folosirea drojdiei selecționate poate face fermentația mai previzibilă și poate ajuta ca zahărul natural din fructe să fermenteze corespunzător. Drojdia selecționată:</p>
<ul>
<li>poate favoriza o pornire mai rapidă a fermentației;</li>
<li>poate ajuta la un proces de fermentație uniform;</li>
<li>poate reduce incertitudinea fermentației spontane;</li>
<li>poate favoriza formarea corespunzătoare a aromelor de fruct.</li>
</ul>
<p>Un aport corespunzător de drojdie și nutrienți poate fi important și din cauza conținutului mai ridicat de zahăr al cireșelor. Necesarul de nutrienți depinde însă de compoziția fructelor și de condițiile de fermentație. Documentația Nagykörűi Cseresznyepálinka menționează atât însămânțarea cu drojdie selecționată, cât și folosirea nutrientului pentru drojdie.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea borhotului de cireșe. Fă întotdeauna rehidratarea pe baza indicațiilor actuale ale producătorului. Procesul general:</p>
<ol>
<li>Pregătește cantitatea de apă prescrisă.</li>
<li>Verifică-i temperatura.</li>
<li>Adaugă drojdia conform ghidului producătorului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită o diferență mare de temperatură între borhot și soluția de drojdie.</li>
<li>Adaugă drojdia în borhot.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la un borhot cu conținut mai ridicat de zahăr;</li>
<li>la o materie primă cu compoziție nutritivă nesigură;</li>
<li>la o fermentație care pornește lent;</li>
<li>dacă au existat anterior probleme de fermentație;</li>
<li>dacă măsurătorile tehnologice arată că este necesară completarea nutrienților.</li>
</ul>
<p>Stabilește întotdeauna dozajul și momentul adăugării pe baza documentației actuale a producătorului pentru produsul respectiv.</p>`,
    mire: `<ul>
<li>Nu folosi automat cantități mari de nutrient.</li>
<li>Nu doza drojdia la întâmplare.</li>
<li>Respectă indicațiile de rehidratare.</li>
<li>Evită diferențele bruște de temperatură.</li>
<li>Drojdia selecționată și nutrientul au roluri diferite.</li>
<li>Tipul drojdiei nu garantează singur un conținut stabilit de alcool.</li>
<li>Nu încerca să corectezi un pH nepotrivit adăugând mai multă drojdie.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>pH-ul este potrivit;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește în mod treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, activitatea, mirosul, pH-ul și starea suprafeței borhotului de cireșe.</p>",
    miert: `<p>În timpul fermentației borhotului de cireșe, zaharurile din fructe se transformă în alcool și dioxid de carbon. Pe parcursul procesului:</p>
<ul>
<li>se formează căldură;</li>
<li>o parte din pulpă se poate ridica la suprafață;</li>
<li>la suprafață se poate forma o căciulă;</li>
<li>conținutul de zahăr scade continuu;</li>
<li>activitatea de fermentație se schimbă.</li>
</ul>
<p>Pentru o fermentație corespunzătoare sunt importante: temperatura stabilă, pH-ul potrivit, igiena, buna funcționare a drojdiei, verificarea căciulii și evacuarea corespunzătoare a gazelor.</p>`,
    hogyan: `<p>Verifică zilnic următoarele:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului. Tehnologia Nagykörű descrie o fermentație între 16 și 23 °C; scopul este o temperatură stabilă, controlată.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și suprafața borhotului.</li>
<li><b>Formarea căciulii:</b> dacă se formează un strat compact de fructe, verifică-i starea, la nevoie reamestecă-l igienic și cu grijă, urmărește ca părțile de fruct să intre din nou în contact cu lichidul și evită introducerea inutilă de aer.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros curat, fructat, caracteristic de cireșe. Fii atent la mirosurile de oțet, de putregai, de mucegai și de solvent.</li>
<li><b>pH-ul:</b> la nevoie, verifică din nou pH-ul și notează eventualele schimbări.</li>
<li><b>Conținutul de zahăr și de alcool:</b> urmărește evoluția fermentației prin măsurători adecvate. Într-un mediu de fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, conținutul de zahăr sau zahărul rezidual, activitatea de fermentație, mirosul, starea căciulii, eventualele intervenții.</li>
</ol>
<p>Documentația Nagykörű descrie o inspecție vizuală zilnică și verificarea regulată a conținutului de zahăr și de alcool.</p>`,
    mire: `<h4>Fermentație lentă sau care nu pornește</h4>
<p>Cauze posibile: temperatură nepotrivită; pH nepotrivit; pregătire incorectă a drojdiei; lipsa nutrienților; problemă de igienă.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al vasului, evacuarea gazelor și activitatea de fermentație. Folosește antispumant doar dacă este justificat, conform indicațiilor producătorului.</p>
<h4>Căciula se îngroașă</h4>
<p>Verifică starea stratului de fructe de la suprafață. La nevoie, reamestecă-l în borhot igienic și cu grijă.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu alți auxiliari.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>`,
    honnan: `<p>Borhotul de cireșe care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un pH potrivit;</li>
<li>are un miros fructat, caracteristic fermentației;</li>
<li>are căciula de la suprafață gestionată corespunzător;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rezidual.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de cireșe a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării sau pe numărul de zile trecute de la începutul fermentației.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura să se fi modificat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Fermentația completă trebuie stabilită pe baza mai multor semne și, pe cât posibil, a datelor măsurate.</p>`,
    hogyan: `<ol>
<li>Observă dacă a încetat formarea activă a gazelor.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică dacă se mai simte un gust dulce pronunțat.</li>
<li>Fă o măsurare adecvată a zahărului rezidual.</li>
<li>Repetă măsurătoarea mai târziu, pentru a vedea dacă valoarea este stabilă.</li>
<li>Evaluează rezultatul împreună cu starea întregului borhot.</li>
</ol>
<p>Documentația produsului Nagykörűi Cseresznyepálinka verifică și conținutul inițial de zahăr, și conținutul de alcool, și stadiul fermentației complete.</p>
<p><b>Important la instrumentele de măsură:</b> într-un borhot în fermentație care conține alcool, refractometrul Brix nu mai este potrivit pentru determinarea directă și sigură a zahărului rezidual. Măsurarea Brix se poate folosi în primul rând la estimarea conținutului de zahăr al fructelor și al borhotului înainte de fermentație. La sfârșitul fermentației folosește un test adecvat de zahăr rezidual sau o altă metodă analitică potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Nu folosi un singur rezultat de măsurare pentru a evalua întregul lot.</li>
<li>Nu stabili aceeași durată de fermentație pentru orice borhot de cireșe.</li>
<li>Și soiul, și conținutul de zahăr, temperatura, pH-ul și drojdia influențează procesul.</li>
</ul>
<p>Documentația Nagykörűi Cseresznyepálinka descrie, în cazul optim, o fermentație de 10–14 zile. Acesta este un reper pentru tehnologia respectivă, nu o durată obligatorie pentru orice borhot de cireșe.</p>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros curat, fructat, caracteristic fermentației;</li>
<li>starea borhotului, verificată corespunzător.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de cireșe fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de cireșe fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are protecția microbiologică completă a fermentației active. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aroma fructelor se poate deteriora;</li>
<li>se pot forma gusturi și mirosuri nedorite.</li>
</ul>
<p>Cireșele sunt fructe sâmburoase, de aceea starea sâmburilor este importantă și după fermentația completă. Conform recomandării Comisiei Europene, borhotul fermentat de fructe sâmburoase care conține sâmburi trebuie păstrat cât mai puțin timp înainte de distilare, deoarece la o păstrare mai lungă acidul cianhidric se poate elibera și din sâmburi intacți.</p>
<p>Conform documentației Nagykörűi Cseresznyepálinka, borhotul fermentat trebuie distilat cât mai repede. Dacă distilarea întârzie, documentația descrie păstrarea la 0–5 °C, folosirea închiderii cu apă și umplerea completă a recipientelor.</p>`,
    hogyan: s => `<ol>
<li>Verifică dacă borhotul a fermentat complet.</li>
<li>Verifică conținutul de zahăr rezidual.</li>
<li>Verifică dacă sâmburii au fost scoși corespunzător.</li>
<li>Înainte de distilare îndepărtează din borhot sâmburii rămași eventual în el.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai curând posibil.</li>
<li>Dacă nu îl poți distila imediat, asigură condiții potrivite de păstrare.</li>
<li>Folosește un recipient de uz alimentar, bine închis.</li>
<li>Limitează pătrunderea aerului.</li>
<li>Urmărește o temperatură de păstrare scăzută și stabilă.</li>
</ol>` + (sweetSeedsInMash(s) ? "<p><b>În cazul tău:</b> conform răspunsurilor tale, în borhot pot fi și sâmburi — îndepărtează-i înainte de distilare și nu păstra mult timp borhotul.</p>" : ""),
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Timpul de păstrare trebuie să fie cât mai scurt posibil.</li>
<li>Înainte de distilare verifică dacă există sâmburi.</li>
<li>Dacă au ajuns în borhot sâmburi sfărâmați, nu continua automat prelucrarea.</li>
<li>Riscul de acid cianhidric și de carbamat de etil nu poate fi apreciat după miros sau gust.</li>
</ul>
<p>Pentru siguranța alimentară, distilatul finit trebuie verificat, la nevoie, și prin analize de laborator.</p>`,
    honnan: `<p>Borhotul de cireșe pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut scăzut de zahăr rezidual;</li>
<li>are un miros de fermentație curat, fructat, caracteristic de cireșe;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>are verificate scoaterea sâmburilor și starea acestora.</li>
</ul>`,
    ezutanKey: null
  }
];

const SWEET_CRUSHED_TEXT = "Interiorul sâmburelui de cireașă poate conține glicozide cianogene, printre care amigdalină. La sfărâmarea sâmburilor se poate elibera acid cianhidric, care poate reprezenta un risc de siguranță alimentară și poate contribui la formarea carbamatului de etil. Nu încerca să rezolvi problema cu un aditiv suplimentar. Înainte de a continua prelucrarea lotului cere o evaluare de specialitate.";

function sweetProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    cukoralacsony: "Conținutul de zahăr al borhotului este scăzut",
    phmagas: "pH-ul borhotului de cireșe este prea mare",
    savas: "Borhotul tău de cireșe este prea acid",
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    bunda: "S-a format o căciulă groasă deasupra borhotului",
    habzik: "Borhotul tău de cireșe face prea multă spumă",
    suru: "Borhotul tău de cireșe este prea dens",
    szag: "Borhotul tău de cireșe are un miros ciudat",
    magozas: "Sâmburii nu au fost scoși corespunzător",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = sweetPhBand(s);
  const acidChecks = [
    `pH: <b>${sweetPhText(s)}</b>`,
    `Măsurare înainte de adăugarea acidului: <b>${nv(f.phBeforeAcid)}</b>`,
    `Preparat acid: <b>${nv(f.acidType)}</b>`,
    `Cantitatea adăugată: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nespecificat"}</b>`
  ];

  if (p === "cukoralacsony") {
    checks = [
      `Conținut de zahăr: <b>${sweetBrixText(s)}</b>`,
      `Soi: <b>${nv(f.sweetVariety)}</b>`,
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Timp de așteptare înainte de prelucrare: <b>${nv(f.preStanding)}</b>`,
      `Cantitate: <b>${nv(s.quantityLabel)}</b>`
    ];
    g.push("Cauze posibile: coacere insuficientă, soi cu un conținut natural mai scăzut de zahăr, an nefavorabil sau probă nereprezentativă.");
    g.push("Repetă măsurătoarea pe o probă reprezentativă, luată din mai multe fructe, și verifică dacă refractometrul este calibrat.");
    if (f.sweetBrixBand === "Nu am măsurat" || !f.sweetBrixBand) g.push("Fără măsurare nu se poate stabili dacă conținutul de zahăr este într-adevăr scăzut.");
    if (sweetBrixLow(s)) g.push("Valoarea de 14 °Brix din documentația Nagykörűi Cseresznyepálinka este o cerință a acelei documentații, nu un minim general pentru orice soi de cireșe.");
    if (["kemenyebb", "vegyes"].indexOf(s.condition) > -1) g.push("Fructele care nu sunt complet coapte pot avea un conținut mai scăzut de zahăr.");
    g.push("Un conținut mai scăzut de zahăr poate duce la mai puțin alcool, dar un anumit conținut de alcool nu poate fi garantat dinainte.");
    g.push("<b>Nu recomandăm automat adăugarea de zahăr:</b> conformitatea ei juridică și tehnologică trebuie evaluată separat.");
  }

  else if (p === "phmagas") {
    checks = acidChecks;
    g.push("Cauze posibile: compoziția naturală a cireșelor, protecție insuficientă prin aciditate, măsurare greșită sau corectare nepotrivită a acidității.");
    g.push("Verifică dacă pH-metrul este calibrat și repetă măsurătoarea pe o probă omogenizată de borhot. pH-ul fructelor crude și pH-ul borhotului ajustat nu sunt același lucru.");
    if (band === "ok" || band === "low") g.push("Valoarea introdusă nu depășește limita superioară a intervalului-țintă Nagykörű de 2,8–3,2 — în acest caz nu este nevoie de o altă corectare a acidității.");
    else g.push("Dacă este justificat, corectează treptat aciditatea cu un acid de uz alimentar, pe baza indicațiilor producătorului, cu amestecare temeinică și o nouă măsurare după fiecare pas.");
    g.push("Nu calcula cantitatea de acid după masa borhotului. Nici nu prelua automat ajustarea acidității de la vișine.");
  }

  else if (p === "savas") {
    checks = acidChecks.concat([`Activitatea fermentației: <b>${nv(f.ferActivity)}</b>`]);
    g.push("Verifică măsurătoarea cu un pH-metru calibrat, pe o probă adecvată.");
    if (band === "ok") g.push("pH-ul măsurat se află în intervalul-țintă Nagykörű de 2,8–3,2 — gustul acrișor, singur, nu înseamnă că pH-ul este nepotrivit.");
    if (band === "low") g.push("pH-ul este sub 2,8 — probabil corectarea acidității a fost prea puternică. Acest lucru poate încetini și fermentația.");
    if (band === null) g.push("Fără o măsurare exactă a pH-ului nu se poate stabili dacă borhotul este într-adevăr prea acid.");
    if (f.acidType && f.acidType !== "Nu am folosit acid" && f.acidType !== "Nu știu") g.push("Verifică dacă ajustarea acidității a fost corectă: dacă ai măsurat înainte de adăugarea acidului și dacă l-ai adăugat treptat.");
    if (f.ferActivity === "Slabă, abia perceptibilă" || f.ferActivity === "Încă nu a pornit") g.push("Fermentația este slabă sau nu a pornit — cauza poate fi și mediul prea acid.");
    g.push("Nu mai adăuga acid și nu încerca să diluezi automat borhotul cu apă.");
    g.push("<b>Important:</b> pH-ul și aciditatea totală sunt parametri de măsurare diferiți.");
  }

  else if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${sweetPhText(s)}</b>`,
      `Conținutul de zahăr al materiei prime: <b>${sweetBrixText(s)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`
    ];
    g.push("Cauze posibile: temperatură nepotrivită, pH nepotrivit, problemă la pregătirea drojdiei, lipsa nutrienților sau problemă de igienă.");
    g.push("Fără date măsurate, nu adăuga automat mai multă drojdie sau mai mult nutrient.");
    if (f.diagTemp === "Sub 16 °C") g.push("Borhotul tău are sub 16 °C — tehnologia Nagykörű descrie o fermentație dirijată la 16–23 °C.");
    if (f.diagTemp === "Peste 23 °C") g.push("Borhotul tău are peste 23 °C — acest lucru poate solicita drojdia.");
    if (band === "low") g.push("pH-ul este sub 2,8 — mediul prea acid poate împiedica pornirea fermentației.");
    if (band === "high") g.push("pH-ul este peste 3,2 — protecția prin aciditate nu este corespunzătoare; dacă este justificat, se poate lua în calcul o corectare treptată a acidității.");
    if (band === null) g.push("Măsoară pH-ul borhotului cu un pH-metru calibrat.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform indicațiilor actuale ale producătorului.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai controlată se recomandă o drojdie selecționată potrivită pentru borhot de fructe.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${sweetPhText(s)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Verifică temperatura, analizează pH-ul și zahărul rezidual și vezi dacă ai folosit drojdie și nutrient. Nu adăuga automat auxiliari suplimentari.");
    if (f.diagTemp === "Sub 16 °C") g.push("O temperatură sub 16 °C poate încetini sau opri fermentația.");
    if (f.diagTemp === "Peste 23 °C") g.push("Borhotul de peste 23 °C solicită drojdia și poate duce la pierderi de aromă.");
    if (band === "low") g.push("pH-ul este sub 2,8 — cauza poate fi și mediul prea acid.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08).");
    if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
  }

  else if (p === "bunda") {
    checks = [
      `Grosimea stratului: <b>${nv(f.bundaThick)}</b>`,
      `De când se află la suprafață: <b>${nv(f.bundaSince)}</b>`,
      `Frecvența amestecării: <b>${nv(f.bundaStir)}</b>`,
      `Activitatea de fermentație: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("Căciula se formează din pulpa ridicată la suprafață de dioxidul de carbon.");
    g.push("Verifică starea stratului de la suprafață, la nevoie reamestecă-l igienic și cu grijă și evită introducerea inutilă de aer.");
    if (f.bundaStir === "Mai rar" || f.bundaStir === "Încă nu l-am amestecat") g.push("Ai amestecat rar sau deloc — nu lăsa stratul de la suprafață să rămână separat de lichid mult timp.");
    if (f.bundaThick === "Strat uscat, tare") g.push("Înainte de a reamesteca o căciulă uscată, examineaz-o atent și miroase-o. Dacă observi mucegai sau miros de putregai, nu o reamesteca: lotul necesită o evaluare de specialitate.");
    g.push("Verifică mirosul borhotului.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în recipient: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — spuma are nevoie de suficient loc în recipient.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat acest lucru.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura (16–23 °C).");
    g.push("Folosește antispumant doar dacă este justificat, conform indicațiilor producătorului.");
  }

  else if (p === "suru") {
    checks = [
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Consistență: <b>${nv(f.sweetConsistency)}</b>`,
      `Enzimă pectolitică: <b>${nv(f.sweetPectin)}</b>`
    ];
    g.push("La un borhot foarte dens analizează cauzele legate de conținutul de pectină și de desfacerea fructelor.");
    if (f.sweetPectin === "Da") g.push("Ai folosit deja enzimă pectolitică — nu adăuga automat mai mult; contează indicațiile producătorului și starea borhotului.");
    else g.push("Dacă este justificat, ia în calcul folosirea unei enzime pectolitice potrivite, pe baza indicațiilor producătorului (capitolul 04).");
    g.push("Nu dilua automat borhotul cu apă.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu un alt auxiliar — redu introducerea de aer, verifică închiderea și starea căciulii.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura, pH-ul și aportul de nutrienți — nu doza automat, fără măsurare.",
      "De solvent": "Mirosul de solvent poate indica o temperatură de fermentație prea ridicată sau microorganisme nedorite. Verifică temperatura (16–23 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "magozas") {
    checks = [
      `Îndepărtarea codițelor și a sâmburilor: <b>${nv(f.sweetPitting)}</b>`,
      `Sâmburi în borhot: <b>${nv(f.sweetSeeds)}</b>`,
      `De cât timp stă borhotul: <b>${nv(f.seedStanding)}</b>`,
      `Ai verificat după scoaterea sâmburilor: <b>${nv(f.seedInspected)}</b>`
    ];
    if (sweetCrushed(s)) g.push("<b>Este posibil să fi ajuns în borhot și sâmburi sfărâmați.</b> " + SWEET_CRUSHED_TEXT);
    else if (f.sweetSeeds === "Este posibil ca unii sâmburi să fie deteriorați") g.push("În borhot pot fi și sâmburi deteriorați — lotul trebuie supus unei evaluări separate de specialitate.");
    else if (sweetSeedsInMash(s)) g.push("Dacă au rămas în borhot sâmburi întregi, pe cât posibil îndepărtează-i — cel târziu înainte de distilare — și nu păstra nejustificat de mult borhotul.");
    else g.push("Dacă nu ești sigur de rezultatul scoaterii sâmburilor, controlează borhotul, ca să vezi dacă au rămas în el sâmburi întregi sau deteriorați.");
    if (f.seedInspected === "Nu" || f.seedInspected === "Parțial") g.push("Verifică pulpa după scoaterea sâmburilor — așa afli dacă a rămas în ea vreun sâmbure sau vreo bucată de sâmbure.");
    if (f.seedStanding === "Acum 1–2 săptămâni" || f.seedStanding === "Acum mai mult de 2 săptămâni") g.push("Borhotul stă deja de mai mult timp — păstrează cât mai puțin timp posibil borhotul care conține sâmburi.");
    g.push("Nu încerca să rezolvi problema legată de sâmburi cu enzimă pectolitică, cu acid sau cu drojdie suplimentară.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`
    ];
    g.push("Verifică fermentația completă cu date de măsurare adecvate, nu doar după barbotare.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual dintr-o probă reprezentativă. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.diagTemp === "Sub 16 °C") g.push("La un borhot rece activitatea poate încetini — aceasta nu înseamnă că fermentația este completă.");
    if (f.doneStart === "De mai puțin de 10 zile") g.push("Documentația Nagykörű descrie, în cazul optim, o fermentație de 10–14 zile — este un reper, nu o durată obligatorie.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function sweetNotices(s) {
  const f = s.followups, out = [];
  if (sweetCrushed(s)) out.push({ tone: "warn", title: "⚠️ Avertisment de siguranță alimentară: sâmburi sfărâmați", text: SWEET_CRUSHED_TEXT });
  else if (f.sweetSeeds === "Este posibil ca unii sâmburi să fie deteriorați") out.push({ tone: "warn", title: "⚠️ În borhot pot fi sâmburi deteriorați",
    text: "Sâmburii deteriorați pot crește riscul eliberării de acid cianhidric. Pe cât posibil, îndepărtează sâmburii, nu păstra mult timp borhotul și supune lotul unei evaluări de specialitate." });
  else if (f.sweetSeeds === "Da, dar sâmburii sunt intacți" || f.sweetPitting === "Nu am scos sâmburii") out.push({ tone: "info", title: "Au rămas sâmburi în borhot",
    text: "Pe cât posibil, îndepărtează-i și nu folosi un zdrobitor care poate sfărâma sâmburii. Înainte de distilare sâmburii trebuie îndepărtați, iar borhotul nu trebuie păstrat nejustificat de mult." });
  if (f.sweetTaste) out.push({ tone: "info", title: `Gustul cireșelor: ${f.sweetTaste.toLowerCase()}`,
    text: (f.sweetTaste === "Puternic acrișor" ? "Cireșele sunt, în general, mai puțin acide decât vișinele, dar diferă de la un soi la altul — nu acidula și nici nu renunța la protecția prin aciditate pe baza gustului. "
      : f.sweetTaste === "Astringent, necopt" ? "Cireșele necoapte pot fi mai tari, mai puțin aromate și cu un conținut mai scăzut de zahăr; dacă poți, așteaptă coacerea completă. "
      : f.sweetTaste === "Foarte dulce" ? "Gustul dulce poate indica un conținut mai ridicat de zahăr, dar valoarea exactă trebuie măsurată — iar pH-ul poate fi totuși mare. "
      : f.sweetTaste === "Mai puțin aromat" ? "Aroma depinde de gradul de coacere și de soi — controlul temperaturii de fermentație ajută la păstrarea ei. " : "") +
      "Gustul este doar orientativ: pentru stabilirea acidității și a pH-ului este nevoie de măsurare." });
  const brixV = numVal(f.sweetBrix);
  const brixLow = sweetBrixLow(s);
  if (brixLow !== null && s.problem !== "cukoralacsony") out.push({ tone: "info", title: `Conținut de zahăr: ${brixV !== null ? fmtNum(brixV) + " °Brix" : f.sweetBrixBand}`,
    text: (brixLow ? "Această valoare este sub cei 14 °Brix din documentația Nagykörűi Cseresznyepálinka. " : "Această valoare atinge cei 14 °Brix din documentația Nagykörűi Cseresznyepálinka. ") +
      "Valoarea de 14 °Brix este o cerință a acelei documentații, nu un minim general pentru orice soi de cireșe. Măsurarea Brix se referă la starea dinainte de fermentație." });
  const band = sweetPhBand(s);
  const phv = numVal(f.sweetPhValue);
  if (band && ["savas", "phmagas", "nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `pH măsurat: ${fmtNum(phv)}` : "pH-ul borhotului";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Valoarea se află în intervalul 2,8–3,2, adică în intervalul-țintă din documentația tehnologică Nagykörűi Cseresznyepálinka. În acest caz nu mai este nevoie de acid." });
    if (band === "high") out.push({ tone: "info", title: head + " — peste 3,2", text: "Această valoare este peste intervalul-țintă Nagykörű (2,8–3,2). Repetă măsurătoarea și, dacă este justificat, poți lua în calcul o corectare treptată a acidității cu un acid de uz alimentar, conform indicațiilor producătorului, măsurând din nou după fiecare pas. Nu prelua automat ajustarea acidității de la vișine." });
    if (band === "low") out.push({ tone: "info", title: head + " — sub 2,8", text: "Această valoare este sub intervalul-țintă Nagykörű (2,8–3,2). Nu mai adăuga acid și verifică dacă pH-metrul este calibrat." });
  }
  if (f.sweetPectin === "Da") out.push({ tone: "info", title: "Ai folosit deja enzimă pectolitică",
    text: (f.sweetPectinDetail ? `Date introduse: ${escapeHtml(f.sweetPectinDetail)}. ` : "") + "La dozare contează întotdeauna indicațiile actuale ale producătorului pentru preparatul respectiv. Nu adăuga automat mai mult." });
  if (sweetThick(s) && f.sweetPectin !== "Da") out.push({ tone: "info", title: "Borhot dens, greu de amestecat",
    text: "Analizează cauzele legate de conținutul de pectină. Dacă este justificat, se poate lua în calcul o enzimă pectolitică, conform indicațiilor producătorului. Nu dilua automat cu apă." });
  if (f.sweetConsistency === "Conține bucăți mari de fructe") out.push({ tone: "info", title: "Bucăți mari de fructe în borhot",
    text: "Pulpa nu s-a desfăcut corespunzător — la soiurile cu pulpa mai tare se întâmplă mai des. Desfă cu grijă cireșele fără sâmburi." });
  if (f.sweetConsistency === "Prea subțire") out.push({ tone: "info", title: "Borhotul este prea subțire",
    text: "Verifică dacă nu a avut loc o diluare inutilă. Nu dilua borhotul cu apă." });
  if (s.stage === "ferjed" && s.problem !== "bunda") out.push({ tone: "info", title: "Fii atent la căciulă",
    text: "În timpul fermentației, pulpa ridicată la suprafață poate forma o căciulă. Verific-o regulat și, la nevoie, reamestec-o igienic și cu grijă (capitolul 07)." });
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
  { t: "Nagykörűi Cseresznyepálinka – documentația tehnică oficială", u: "https://gi.kormany.hu/download/e/59/42000/SZTNH_%20Nagyk%C3%B6r%C5%B1i%20Cseresznyep%C3%A1linka_M%C5%B1szaki%20dokument%C3%A1ci%C3%B3.pdf" },
  { t: "Comisia Europeană – Commission Recommendation (EU) 2016/22", u: "https://eur-lex.europa.eu/eli/reco/2016/22/oj" },
  { t: "Factors Affecting Quality and Health Promoting Compounds during Growth and Postharvest Life of Sweet Cherry (Prunus avium L.)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5742238/" },
  { t: "Effects of Ripening Phase and Cultivar under Sustainable Management on Fruit Quality and Antioxidants of Sweet Cherry", u: "https://www.mdpi.com/2311-7524/10/7/720" },
  { t: "KOKOFERM – Tehnologia de preparare și fermentare a borhotului pentru pălincă și alte distilate", u: "https://www.kokoferm.hu/resources/docs/P%C3%A1linka_%C3%A9s_egy%C3%A9b_p%C3%A1rlat_cefr%C3%A9z%C3%A9s_%C3%A9s_erjeszt%C3%A9s_technol%C3%B3gia.pdf" }
];

/* =========================================================
   ===================  SZŐLŐ MODUL  =======================
   ========================================================= */
const GRAPE_CONDITION_OPTIONS = [
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Struguri copți, dar mai acizi", apply: s => { s.condition = "savasabb"; s.conditionLabel = "struguri copți, dar mai acizi"; } },
  { label: "Struguri necopți, cu aciditate ridicată", apply: s => { s.condition = "eretlen"; s.conditionLabel = "struguri necopți, cu aciditate ridicată"; } },
  { label: "Boabe lovite sau crăpate", apply: s => { s.condition = "serult"; s.conditionLabel = "struguri cu boabe lovite sau crăpate"; } },
  { label: "Ciorchini mucegăiți sau putrezi", apply: s => { s.condition = "peneszes"; } },
  { label: "Struguri de calitate diferită", apply: s => { s.condition = "vegyes"; s.conditionLabel = "struguri de calitate diferită"; } },
  { label: "Nu știu", apply: s => { s.condition = "unknown"; s.conditionLabel = "neprecizată"; } }
];

const GRAPE_TEMP_OPTS = ["În intervalul indicat de producătorul drojdiei", "Sub intervalul producătorului", "Peste intervalul producătorului", "Nu am măsurat / nu cunosc intervalul"];
const GRAPE_ACID_OPTS = ["Acid tartric", "Acid citric", "Acid lactic", "Alt acid de uz alimentar", "Nu am folosit acid", "Nu știu"];
const GRAPE_MUST = "Must de struguri";
const GRAPE_POMACE = "Tescovină rezultată din vinificație";
const GRAPE_MODE_FULL = "Cu toată masa de struguri zdrobiți";

const GRAPE_VARIETIES = {
  white: ["Irsai Olivér", "Cserszegi fűszeres", "Muscat Ottonel", "Riesling italian", "Furmint", "Hárslevelű", "Chardonnay", "Sauvignon blanc", "Müller-Thurgau", "Traminer", "Altceva", "Nu știu"],
  blue: ["Kékfrankos (Blaufränkisch)", "Cabernet Sauvignon", "Merlot", "Pinot noir", "Cadarcă", "Zweigelt", "Portugieser", "Syrah", "Altceva", "Nu știu"],
  table: ["Pannónia kincse", "Italia", "Muscat de Hamburg", "Moldova", "Altceva", "Nu știu"],
  all: ["Irsai Olivér", "Cserszegi fűszeres", "Muscat Ottonel", "Riesling italian", "Furmint", "Hárslevelű", "Chardonnay", "Sauvignon blanc", "Kékfrankos (Blaufränkisch)", "Cabernet Sauvignon", "Merlot", "Cadarcă", "Zweigelt", "Altceva", "Nu știu"]
};

function grapeColor(s) {
  const t = s.followups.grapeType;
  if (t === "Struguri albi pentru vin" || t === "Struguri albi aromatici") return "white";
  if (t === "Struguri negri pentru vin") return "blue";
  if (t === "Struguri de masă") return "table";
  return null;
}

const GRAPE_FU = {
  material: { text: "Cu ce materie primă lucrezi?", opts: ["Ciorchini proaspeți, întregi", "Struguri culeși, deja desciorchinați", "Struguri zdrobiți", GRAPE_MUST, "Borhot de struguri deja fermentat", GRAPE_POMACE, "Nu știu"], key: "grapeMaterial",
    stopOn: [GRAPE_POMACE],
    stopScreen: { icon: "ℹ️", title: "Tescovina de struguri necesită un modul separat",
      text: "Tescovina de struguri nu este același lucru cu borhotul din struguri proaspeți. Prelucrarea tescovinei necesită o tehnologie separată. Modulul actual pentru struguri prezintă prelucrarea boabelor proaspete." } },
  type: { text: "Cu ce fel de struguri lucrezi?", opts: ["Struguri albi pentru vin", "Struguri negri pentru vin", "Struguri albi aromatici", "Struguri de masă", "Struguri amestecați", "Altceva", "Nu știu"], key: "grapeType" },
  variety: { text: "Cu ce soi de struguri lucrezi?", opts: s => GRAPE_VARIETIES[grapeColor(s) || "all"], key: "grapeVariety" },
  destem: { text: "Ai desciorchinat strugurii?", opts: ["Da, complet", "Parțial", "Nu, am lucrat cu ciorchini întregi", "Nu știu"], key: "grapeDestem",
    showIf: s => [GRAPE_MUST, "Struguri culeși, deja desciorchinați"].indexOf(s.followups.grapeMaterial) === -1 },
  crush: { text: "Cum ai zdrobit strugurii?", opts: ["Cu un desciorchinător-zdrobitor blând", "Cu mâna", "Cu un zdrobitor mai puternic", "Nu i-am zdrobit, doar i-am presat", "Altceva"], key: "grapeCrush",
    showIf: s => s.followups.grapeMaterial !== GRAPE_MUST },
  mode: { text: "Cum vrei să fermentezi?", opts: ["Mustul, fără pielițe și fără părți solide", "Mustul împreună cu pielițele", GRAPE_MODE_FULL, "Nu știu care este varianta potrivită"], key: "grapeMode",
    showIf: s => s.followups.grapeMaterial !== GRAPE_MUST },
  seedsStems: { text: "În ce stare sunt semințele și ciorchinii?", opts: ["Cea mai mare parte a ciorchinilor a fost îndepărtată, semințele sunt intacte", "Au rămas mulți ciorchini", "Pot exista și semințe deteriorate sau sfărâmate", "Nu știu"], key: "grapeSeedsStems",
    showIf: s => s.followups.grapeMode === GRAPE_MODE_FULL },
  brixBand: { text: "Ce conținut de zahăr au strugurii?", help: "Pe baza unei măsurători cu refractometrul, înainte de fermentație. Sunt categorii orientative, nu minime de calitate.", opts: ["Sub 14 °Brix", "14–16 °Brix", "16–18 °Brix", "18–20 °Brix", "Peste 20 °Brix", "Nu am măsurat"], key: "grapeBrixBand" },
  brixValue: { type: "number", text: "Care a fost valoarea exactă măsurată?", help: "În °Brix (% refractometric). Se poate sări peste.", unit: "°Brix", min: 0, max: 40, step: 0.1, placeholder: "de ex. 19,5", key: "grapeBrix",
    showIf: s => s.followups.grapeBrixBand && s.followups.grapeBrixBand !== "Nu am măsurat" },
  ph: { text: "Ai măsurat pH-ul?", help: "pH-ul nu este același lucru cu aciditatea totală — sunt doi parametri de măsurare diferiți.", opts: ["Da, sub 3,0", "Da, între 3,0 și 3,5", "Da, peste 3,5", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "grapePh" },
  phValue: { type: "number", text: "Care este valoarea exactă a pH-ului măsurat?", help: "Valoare măsurată cu un pH-metru calibrat, pe o probă omogenizată. Se poate sări peste.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "de ex. 3,3", key: "grapePhValue",
    showIf: s => (s.followups.grapePh || "").indexOf("Da") === 0 },
  ta: { text: "Ai măsurat aciditatea totală?", help: "Aciditatea titrabilă — oferă informații despre cantitatea de acizi, nu despre reacția mediului.", opts: ["Da", "Nu", "Nu știu ce este"], key: "grapeTa" },
  taValue: { type: "text", text: "Care a fost rezultatul și în ce unitate de măsură?", help: "De exemplu: 6,5 g/l (exprimată în acid tartric). Se poate sări peste.", placeholder: "de ex. 6,5 g/l", key: "grapeTaValue",
    showIf: s => s.followups.grapeTa === "Da" },
  mix: { text: "Cât de ușor se amestecă borhotul?", opts: ["Ușor de amestecat", "Greu de amestecat", "Abia se poate mișca"], key: "grapeMix" },
  stems: { text: "Câți ciorchini au rămas în borhot?", opts: ["Aproape deloc", "Puțini", "Mulți"], key: "grapeStems" },
  seedDamage: { text: "În ce măsură au fost sfărâmate semințele?", opts: ["Nu au fost sfărâmate", "Câteva semințe sunt deteriorate", "Sunt multe semințe sfărâmate", "Nu știu"], key: "grapeSeedDamage" }
};

const GRAPE_ACID_FU = [
  { text: "Ai folosit un preparat acid? Dacă da, care?", opts: GRAPE_ACID_OPTS, key: "acidType" },
  { type: "text", text: "Ce cantitate ai adăugat?", help: "Cantitatea de acid și cantitatea de borhot/must. Se poate sări peste.", placeholder: "de ex. 100 g / 100 l", key: "acidAmount",
    showIf: s => s.followups.acidType && s.followups.acidType !== "Nu am folosit acid" && s.followups.acidType !== "Nu știu" }
];

const GRAPE_PROBLEM_FOLLOWUPS = {
  cukoralacsony: [
    GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { type: "text", text: "Din ce zonă provin strugurii?", help: "Localitate sau podgorie. Se poate sări peste.", placeholder: "de ex. Etyek", key: "grapeOrigin" }
  ],
  phmagas: [GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.ta, GRAPE_FU.taValue].concat(GRAPE_ACID_FU),
  savas: [GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.ta, GRAPE_FU.taValue,
    { text: "Ai adăugat deja acid în borhot?", opts: ["Da", "Nu", "Nu știu"], key: "acidAdded" }],
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Ce temperatură are borhotul față de indicațiile producătorului drojdiei?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
    GRAPE_FU.ph, GRAPE_FU.phValue, GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" }
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Ce temperatură are borhotul față de indicațiile producătorului drojdiei?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
    GRAPE_FU.ph, GRAPE_FU.phValue,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    GRAPE_FU.brixBand, GRAPE_FU.brixValue,
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" }
  ],
  szilard: [GRAPE_FU.destem, GRAPE_FU.stems, GRAPE_FU.seedDamage, GRAPE_FU.mode, GRAPE_FU.mix],
  bunda: [
    GRAPE_FU.mode,
    { text: "Cât de groasă este căciula?", opts: ["Subțire, câțiva cm", "Strat gros, compact", "Strat uscat, tare"], key: "bundaThick" },
    { text: "De când se află la suprafață?", opts: ["S-a format astăzi", "De 1–2 zile", "De mai multe zile"], key: "bundaSince" },
    { text: "Cât de des l-ai amestecat?", opts: ["De mai multe ori pe zi", "O dată pe zi", "Mai rar", "Încă nu l-am amestecat"], key: "bundaStir" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în recipient?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  keseru: [GRAPE_FU.destem, GRAPE_FU.stems, GRAPE_FU.seedDamage, GRAPE_FU.crush, GRAPE_FU.mode],
  suru: [GRAPE_FU.mode, GRAPE_FU.mix],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "Când a început fermentația?", opts: ["Acum mai puțin de 1 săptămână", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "doneStart" },
    { text: "Ce temperatură are borhotul față de indicațiile producătorului drojdiei?", opts: GRAPE_TEMP_OPTS, key: "diagTemp" },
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
  return s.followups.grapeMaterial === GRAPE_MUST || s.followups.grapeMode === "Mustul, fără pielițe și fără părți solide";
}
function grapeOnSkins(s) {
  const m = s.followups.grapeMode;
  return m === "Mustul împreună cu pielițele" || m === GRAPE_MODE_FULL;
}
function grapeSeedsDamaged(s) {
  const f = s.followups;
  return f.grapeSeedDamage === "Câteva semințe sunt deteriorate" || f.grapeSeedDamage === "Sunt multe semințe sfărâmate" || f.grapeSeedsStems === "Pot exista și semințe deteriorate sau sfărâmate";
}
function grapeManyStems(s) {
  const f = s.followups;
  return f.grapeStems === "Mulți" || f.grapeSeedsStems === "Au rămas mulți ciorchini" || f.grapeDestem === "Nu, am lucrat cu ciorchini întregi";
}
function grapePhBand(s) {
  const v = numVal(s.followups.grapePhValue);
  if (v !== null) return v > 3.5 ? "high" : (v < 3.0 ? "low" : "mid");
  const p = s.followups.grapePh;
  if (p === "Da, peste 3,5") return "high";
  if (p === "Da, sub 3,0") return "low";
  if (p === "Da, între 3,0 și 3,5") return "mid";
  return null;
}
function grapePhText(s) {
  const v = numVal(s.followups.grapePhValue);
  return v !== null ? `${fmtNum(v)} (valoare măsurată)` : nv(s.followups.grapePh);
}
function grapeTaText(s) {
  const f = s.followups;
  if (f.grapeTa === "Da") return f.grapeTaValue ? escapeHtml(f.grapeTaValue) : "măsurat, fără valoare introdusă";
  return nv(f.grapeTa);
}
function grapeBrixText(s) {
  const v = numVal(s.followups.grapeBrix);
  return v !== null ? `${fmtNum(v)} °Brix (valoare măsurată)` : nv(s.followups.grapeBrixBand);
}
function grapeBrixHigh(s) {
  const v = numVal(s.followups.grapeBrix);
  if (v !== null) return v > 20;
  return s.followups.grapeBrixBand === "Peste 20 °Brix";
}

const GRAPE_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea strugurilor",
    mit: `<p>Alege struguri complet copți, sănătoși, curați și cu un conținut potrivit de zahăr. La baza unui borhot de struguri de calitate stau fructe aromate, fără mucegai, coapte corespunzător.</p>
<p>Prelucrează strugurii cât mai repede după recoltare.</p>`,
    miert: `<p>Calitatea strugurilor influențează semnificativ:</p>
<ul>
<li>conținutul natural de zahăr al borhotului;</li>
<li>potențialul de formare a alcoolului;</li>
<li>intensitatea aromei;</li>
<li>aciditatea naturală;</li>
<li>starea microbiologică a borhotului;</li>
<li>uniformitatea fermentației.</li>
</ul>
<p>Strugurii culeși prea devreme pot avea un conținut mai scăzut de zahăr și o aciditate mai mare, pot prezenta arome mai puțin mature și pot da mai greu un distilat cu calități senzoriale corespunzătoare. La strugurii răscopți sau loviți, în schimb, poate crește riscul prezenței microorganismelor nedorite.</p>
<p>Strugurii mucegăiți, putrezi sau oțetiți nu sunt o materie primă corespunzătoare. Practica OIV de prelucrare a strugurilor prevede sortarea ciorchinilor, separarea boabelor verzi, stricate și putrede și, la nevoie, clasificarea după gradul de coacere.</p>`,
    hogyan: `<ol>
<li>Sortează ciorchinii de struguri.</li>
<li>Îndepărtează ciorchinii mucegăiți, putrezi și puternic loviți.</li>
<li>Îndepărtează frunzele, crengile și alte impurități.</li>
<li>Dacă pe ciorchini sunt multe boabe stricate, putrede sau necoapte, alege-le și îndepărtează-le.</li>
<li>Verifică gradul de coacere al strugurilor.</li>
<li>Pe cât posibil, măsoară conținutul de zahăr cu refractometrul.</li>
<li>Verifică pH-ul și, la nevoie, aciditatea totală.</li>
<li>După sortare începe cât mai repede desciorchinarea și prelucrarea.</li>
</ol>
<p><b>Soiuri de struguri albi:</b> Irsai Olivér, Cserszegi fűszeres, Muscat Ottonel, Riesling italian, Furmint, Hárslevelű, Chardonnay, Sauvignon blanc, Müller-Thurgau, Traminer.</p>
<p><b>Soiuri de struguri negri:</b> Kékfrankos (Blaufränkisch), Cabernet Sauvignon, Merlot, Pinot noir, Cadarcă, Zweigelt, Portugieser, Syrah.</p>
<p><b>Struguri de masă:</b> Pannónia kincse, Italia, Muscat de Hamburg, Moldova.</p>
<p>Conținutul de zahăr, aciditatea, structura pielițelor și profilul aromatic pot diferi semnificativ de la un soi la altul.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "eretlen") extra = "<p><b>În cazul tău:</b> ai indicat struguri necopți, cu aciditate ridicată — raportul dintre aciditate și zahăr poate fi nefavorabil; măsoară conținutul de zahăr și aciditatea.</p>";
      else if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat boabe lovite sau crăpate — la acestea riscul de microorganisme nedorite este mai mare; sortează-le cu atenție și prelucrează-le cât mai repede.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu struguri răscopți — verifică dacă sunt sănătoși și nu-i păstra mult timp neprelucrați.</p>";
      else if (s.condition === "vegyes") extra = "<p><b>În cazul tău:</b> lucrezi cu struguri de calitate diferită — alege și îndepărtează boabele putrede și necoapte.</p>";
      return extra + `<ul>
<li>Nu încerca să salvezi ciorchinii mucegăiți cu auxiliari.</li>
<li>Boabele putrede pot reduce calitatea borhotului.</li>
<li>Boabele necoapte pot duce la un raport nefavorabil între aciditate și zahăr.</li>
<li>Prea mulți struguri loviți pot provoca probleme microbiologice.</li>
<li>Nu păstra mult timp neprelucrați strugurii recoltați.</li>
<li>Nu estima conținutul de zahăr doar după gust.</li>
<li>Nu confunda strugurii cu tescovina rezultată din producerea vinului.</li>
</ul>`;
    },
    honnan: `<p>Strugurii potriviți:</p>
<ul>
<li>sunt copți și sănătoși;</li>
<li>sunt curate;</li>
<li>nu este mucegăit;</li>
<li>nu sunt putrede;</li>
<li>au un miros plăcut, caracteristic soiului;</li>
<li>au un conținut potrivit de zahăr;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Desciorchinarea, zdrobirea și desfacerea strugurilor",
    mit: s => `<p>Pe cât posibil, desciorchinează strugurii, apoi zdrobește boabele cu grijă${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} merită să folosești un desciorchinător-zdrobitor` : ""}.</p>
<p>Scopul este ca pielițele să se crape, sucul să se elibereze, iar zahărul din fruct să devină accesibil pentru drojdie. Nu sfărâma ciorchinii și semințele.</p>`,
    miert: `<p>La prelucrarea strugurilor, desciorchinarea și zdrobirea sunt două operații diferite:</p>
<ul>
<li><b>Desciorchinarea:</b> separarea boabelor de ciorchine.</li>
<li><b>Zdrobirea:</b> spargerea pieliței boabelor și eliberarea sucului.</li>
</ul>
<p>În cantități mari, ciorchinii pot da un caracter vegetal, ierbos, nedorit și astringență. Sfărâmarea semințelor poate duce la gusturi amărui, astringente, deoarece compușii fenolici din semințe se pot extrage mai intens.</p>
<p>Recomandarea OIV pentru prelucrarea strugurilor subliniază în mod expres rapiditatea prelucrării, evitarea sfărâmării semințelor și a ciorchinilor, precum și evitarea formării excesive de particule solide.</p>`,
    hogyan: s => `<h4>Metoda principală: desciorchinare și zdrobire mecanică</h4>
<ol>
<li>Introdu ciorchinii curățați în desciorchinătorul-zdrobitor.</li>
<li>Verifică dacă boabele se separă corect de ciorchini.</li>
<li>Reglează valțurile de zdrobire astfel încât pielița boabelor să se spargă.</li>
<li>Evită sfărâmarea sâmburilor.</li>
<li>Ai grijă să nu ajungă în borhot cantități mari de ciorchini.</li>
<li>Pune cât mai repede strugurii prelucrați în vasul de fermentație.</li>
</ol>
<h4>La cantități mai mici: prelucrare manuală</h4>
<ol>
<li>Îndepărtează ciorchinii.</li>
<li>Sparge boabele cu grijă.</li>
<li>Verifică dacă semințele au rămas intacte.</li>
<li>Pune strugurii prelucrați în vasul de fermentație.</li>
</ol>` + ((s.followups.grapeDestem || s.followups.grapeCrush) ? `<p><b>Conform răspunsului tău:</b> ${[s.followups.grapeDestem ? "desciorchinare — " + s.followups.grapeDestem.toLowerCase() : "", s.followups.grapeCrush ? "zdrobire — " + s.followups.grapeCrush.toLowerCase() : ""].filter(Boolean).join("; ")}.</p>` : ""),
    extra: {
      label: "Prelucrarea diferită a strugurilor albi și negri",
      text: s => {
        const c = grapeColor(s);
        const white = `<h4>Struguri albi${c === "white" ? " — acesta este cazul tău" : ""}</h4>
<p>La strugurii albi există posibilitatea de a separa sucul fructelor desfăcute de pielițe și de semințe și de a fermenta apoi mustul. Aceasta poate reduce contactul cu părțile solide, poate oferi un mediu de fermentație mai ușor de gestionat și poate duce la un profil diferit de aromă și gust. Este posibilă și o macerare mai scurtă sau mai lungă pe pielițe, dar durata și scopul prelucrării trebuie stabilite dinainte.</p>`;
        const blue = `<h4>Struguri negri${c === "blue" ? " — acesta este cazul tău" : ""}</h4>
<p>Pielițele strugurilor negri conțin substanțe colorante și compuși fenolici. Dacă scopul este extragerea aromelor și a componentelor din pielițe, mustul și pielițele pot fermenta împreună. În acest caz, la suprafața borhotului se poate forma o căciulă din pielițe și pulpă, sunt importante verificarea căciulii și reamestecarea ei la nevoie, trebuie evitată sfărâmarea semințelor, iar ciorchinii trebuie îndepărtați pe cât posibil.</p>`;
        return (c === "blue" ? blue + white : white + blue) +
          "<p><b>Important:</b> practica vinicolă de macerare pentru strugurii albi și negri nu este automat identică cu tehnologia de producere a distilatelor. Modul de prelucrare trebuie ales în funcție de profilul dorit al distilatului și de utilajul folosit.</p>";
      }
    },
    mire: `<ul>
<li>Nu lăsa strugurii neprelucrați mult timp.</li>
<li>Nu sfărâma semințele.</li>
<li>Evită să ajungă în borhot cantități mari de ciorchini.</li>
<li>Nu folosi prea agresiv desciorchinătorul-zdrobitor.</li>
<li>Strugurii albi și cei negri pot necesita moduri diferite de prelucrare.</li>
<li>Fermentarea mustului împreună cu pielițele necesită o atenție specială.</li>
<li>Nu confunda borhotul din struguri proaspeți cu tescovina de struguri fermentată.</li>
</ul>`,
    honnan: `<p>Strugurii prelucrați corespunzător:</p>
<ul>
<li>au boabele desfăcute;</li>
<li>au sucul eliberat;</li>
<li>au cea mai mare parte a ciorchinilor îndepărtată;</li>
<li>au semințele intacte;</li>
<li>dau un borhot care se amestecă bine;</li>
<li>nu conțin o cantitate inutil de mare de resturi vegetale de ciorchine.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de struguri",
    mit: "<p>Verifică dacă din strugurii prelucrați a rezultat un borhot sau un must cu o consistență potrivită. Stabilește modul de prelucrare în funcție de soiul de struguri și de tehnologia de fermentație aleasă.</p>",
    miert: `<p>Strugurii conțin în mod natural mult suc. La zdrobire, sucul poate ajunge în vasul de fermentație împreună cu pielițele, cu părțile fibroase și, uneori, cu semințele. Modurile diferite de prelucrare pot da rezultate diferite:</p>
<ul>
<li><b>Fermentarea ca must:</b> sucul se fermentează după separarea părților solide.</li>
<li><b>Fermentarea pe pielițe:</b> sucul, pielițele și celelalte părți solide ale strugurilor fermentează împreună.</li>
</ul>
<p>Cele două metode pot duce la o extragere diferită a aromelor și a substanțelor fenolice. Prea multe părți solide pot îngreuna mișcarea borhotului, gestionarea căciulii și pregătirea ulterioară pentru distilare.</p>`,
    hogyan: s => `<ol>
<li>După desciorchinare și zdrobire verifică consistența.</li>
<li>Verifică dacă boabele s-au desfăcut corespunzător.</li>
<li>Decide dacă vrei să fermentezi pielițele împreună cu sucul.</li>
<li>Dacă lucrezi cu must, separă sucul de o parte din părțile solide.</li>
<li>Dacă fermentezi pe pielițe, asigură o amestecare corespunzătoare și verificarea regulată a căciulii.</li>
<li>Verifică să nu fi ajuns în borhot prea mulți ciorchini sau semințe sfărâmate.</li>
<li>Pune cât mai repede strugurii prelucrați în vasul de fermentație.</li>
</ol>` + (s.followups.grapeMaterial === GRAPE_MUST ? "<p><b>În cazul tău:</b> lucrezi cu must de struguri — aceasta este calea fermentării ca must, iar gestionarea pielițelor și a părților solide nu te privește.</p>"
        : s.followups.grapeMode ? `<p><b>Modul de fermentație ales:</b> ${s.followups.grapeMode.toLowerCase()}.</p>` : ""),
    mire: `<ul>
<li>Borhotul nu trebuie să conțină o cantitate mare de ciorchini.</li>
<li>Sfărâmarea semințelor trebuie evitată.</li>
<li>Fermentarea mustului și fermentarea pe pielițe sunt căi tehnologice diferite.</li>
<li>Nu dilua automat cu apă borhotul de struguri.</li>
<li>Prea multe părți solide pot îngreuna gestionarea vasului de fermentație.</li>
<li>La borhotul fermentat pe pielițe verifică regulat căciula de la suprafață.</li>
</ul>`,
    honnan: `<p>Borhotul de struguri potrivit:</p>
<ul>
<li>este prelucrat uniform;</li>
<li>este suficient de lichid sau de păstos, în funcție de tehnologia aleasă;</li>
<li>se amestecă bine;</li>
<li>nu conține prea mulți ciorchini;</li>
<li>nu conțin semințe sfărâmate intenționat;</li>
<li>se introduce ușor în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este importantă la struguri?",
    mit: "<p>Verifică consistența borhotului de struguri și evaluează dacă este nevoie de o enzimă pectolitică.</p>",
    miert: `<p>Pectina este o componentă naturală a peretelui celular vegetal. La prelucrarea strugurilor, pectina:</p>
<ul>
<li>poate influența vâscozitatea mustului;</li>
<li>poate îngreuna extragerea sucului;</li>
<li>poate influența separarea părților solide;</li>
<li>poate avea efect asupra modului în care se manipulează borhotul.</li>
</ul>
<p>Enzimele pectolitice potrivite pot ajuta la extragerea sucului, la tratarea pulpei, la extragerea aromelor și a substanțelor colorante, precum și la obținerea unui borhot mai ușor de manipulat.</p>
<p>La prelucrarea strugurilor nu este însă automat necesară o enzimă pectolitică. Necesitatea reală depinde de soiul de struguri, de modul de prelucrare și de rezultatul dorit.</p>`,
    hogyan: `<ol>
<li>Verifică consistența mustului sau a borhotului.</li>
<li>Dacă este ușor de manipulat, nu este neapărat necesar să folosești o enzimă.</li>
<li>Dacă descompunerea pectinei este justificată, alege un preparat potrivit pentru borhot de struguri sau pentru must.</li>
<li>Verifică dacă produsul ales este potrivit pentru scopul de prelucrare planificat.</li>
<li>Stabilește dozajul pe baza indicațiilor actuale ale producătorului.</li>
<li>Adaugă enzima în borhot în modul stabilit de producător.</li>
<li>Amestecă uniform.</li>
</ol>`,
    mire: `<ul>
<li>Nu folosi automat enzimă pectolitică la orice struguri.</li>
<li>Enzimele pot avea compoziții și activități diferite.</li>
<li>Extragerea mustului și extragerea culorii la vinul roșu nu sunt același scop tehnologic.</li>
<li>Nu copia dozajul de enzimă de la alt fruct.</li>
<li>Enzima pectolitică nu reduce automat conținutul de metanol.</li>
<li>Enzima pectolitică nu înlocuiește desciorchinarea și zdrobirea corespunzătoare.</li>
</ul>`,
    honnan: `<p>După tratamentul enzimatic corespunzător:</p>
<ul>
<li>extragerea sucului se poate îmbunătăți;</li>
<li>mustul poate deveni mai ușor de gestionat;</li>
<li>separarea părților solide se poate îmbunătăți;</li>
<li>consistența borhotului poate deveni mai potrivită;</li>
<li>în funcție de tehnologia aleasă, extragerea substanțelor aromatice se poate îmbunătăți.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației – conținutul de zahăr, aciditatea și pH-ul",
    mit: "<p>Înainte de a porni fermentația măsoară conținutul de zahăr și pH-ul mustului sau al borhotului de struguri. La nevoie, analizează și aciditatea totală.</p>",
    miert: `<p>Conținutul natural de zahăr și aciditatea strugurilor pot diferi semnificativ în funcție de soi, de gradul de coacere și de locul de cultivare. Conținutul de zahăr este important pentru cantitatea de alcool care se poate forma. pH-ul influențează însă:</p>
<ul>
<li>stabilitatea microbiologică;</li>
<li>activitatea drojdiei și a altor microorganisme;</li>
<li>procesele de oxidare și alte procese chimice;</li>
<li>fermentația care are loc în mediul acid.</li>
</ul>
<p><b>Diferență importantă: pH-ul nu este același lucru cu aciditatea totală.</b> pH-ul este o valoare legată de concentrația ionilor de hidrogen din mediu, iar aciditatea titrabilă oferă informații despre cantitatea de acizi. Între cele două valori nu există o relație simplă, directă, pe baza căreia una să poată fi dedusă exact din cealaltă.</p>
<p>Conform sintezei de specialitate UC Davis, pH-ul mustului de struguri este de obicei sub 4, iar o valoare sub 3,5 poate limita înmulțirea multor bacterii. Totuși, un pH prea mic poate influența și activitatea drojdiei. De aceea nu există o singură valoare-țintă universală a pH-ului pentru orice borhot de struguri.</p>`,
    hogyan: s => `<h4>1. Măsurarea conținutului de zahăr</h4>
<p>Conținutul de zahăr al mustului de struguri îl poți estima înainte de fermentație cu refractometrul Brix:</p>
<ol>
<li>Ia o probă reprezentativă.</li>
<li>Dacă este necesar, separă sucul de părțile solide mai mari.</li>
<li>Măsoară conținutul de zahăr.</li>
<li>Notează rezultatul.</li>
<li>Notează și soiul, și gradul de coacere.</li>
</ol>` + (s.followups.grapeBrixBand ? `<p><b>Răspunsul tău:</b> ${grapeBrixText(s)}.</p>` : "") + `
<h4>2. Măsurarea pH-ului</h4>
<p>Măsoară pH-ul borhotului sau al mustului cu un pH-metru calibrat. Înainte de măsurarea pH-ului:</p>
<ul>
<li>verifică dacă instrumentul este calibrat;</li>
<li>curăță electrodul;</li>
<li>folosește, pe cât posibil, o probă bine omogenizată;</li>
<li>măsoară proba la o temperatură apropiată de cea de calibrare.</li>
</ul>` + (s.followups.grapePh ? `<p><b>Răspunsul tău:</b> ${grapePhText(s)}.</p>` : "") + `
<h4>3. Măsurarea acidității totale</h4>
<p>Dacă ai un instrument potrivit, analizează și aciditatea titrabilă. Este util mai ales dacă strugurii sunt foarte acizi, dacă sunt prea copți și cu aciditate scăzută sau dacă pH-ul și aciditatea percepută la gust nu par să fie în concordanță.</p>` +
      (s.followups.grapeTa ? `<p><b>Răspunsul tău:</b> ${grapeTaText(s)}.</p>` : "") + `
<h4>4. Corectarea acidității</h4>
<p>Dacă, pe baza măsurătorilor, este necesară corectarea acidității, folosește exclusiv un preparat potrivit, de uz alimentar.</p>
<ul>
<li>Adaugă acidul treptat.</li>
<li>Amestecă după fiecare adăugare.</li>
<li>Repetă măsurarea pH-ului.</li>
<li>Ține cont și de aciditatea totală.</li>
<li>Nu adăuga automat acid la orice borhot de struguri.</li>
</ul>
<h4>5. Temperatura și pregătirea recipientului</h4>
<ul>
<li>Recipientul trebuie să fie curat și potrivit pentru uz alimentar.</li>
<li>Lasă suficient spațiu liber pentru spumare.</li>
<li>Asigură evacuarea gazelor.</li>
<li>Verifică dacă ai cu ce măsura temperatura.</li>
<li>Ține cont de indicațiile de temperatură ale producătorului drojdiei alese.</li>
</ul>`,
    mire: `<ul>
<li>Măsurarea Brix este cea mai utilă înainte de fermentația borhotului.</li>
<li>Tratează pH-ul și aciditatea totală ca parametri separați.</li>
<li>Nu prelua automat ajustarea acidității de la vișine sau de la cireșe.</li>
<li>Nu adăuga acid doar pe baza gustului.</li>
<li>Nu folosi acizi de uz casnic sau de proveniență necunoscută.</li>
<li>Un pH prea mic poate încetini sau împiedica activitatea anumitor drojdii.</li>
<li>Calibrează regulat pH-metrul.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>conținutul de zahăr este măsurat și notat;</li>
<li>pH-ul este măsurat;</li>
<li>la nevoie, se cunoaște și aciditatea totală;</li>
<li>corectarea acidității este justificată sau nu mai este necesară nicio intervenție;</li>
<li>temperatura este controlată;</li>
<li>recipientul este curat;</li>
<li>evacuarea gazelor este asigurată corespunzător.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: "<p>Pentru fermentarea borhotului sau a mustului de struguri alege o drojdie selecționată potrivită pentru borhoturi de fructe și pentru must de struguri. La nevoie, completează aportul de nutrienți al drojdiei.</p>",
    miert: `<p>Strugurii sunt în mod natural bogați în zahăr, dar drojdia are nevoie și de alți nutrienți ca să funcționeze corect — zahărul singur nu este suficient pentru o fermentație sănătoasă. Drojdia are nevoie de azot, fosfor, sulf, vitamine, minerale și alți micronutrienți.</p>
<p>O drojdie selecționată potrivită:</p>
<ul>
<li>poate ajuta la o pornire mai rapidă a fermentației;</li>
<li>poate duce la o fermentație mai uniformă;</li>
<li>poate crește șansele ca zahărul să fermenteze corespunzător;</li>
<li>poate oferi un profil aromatic mai previzibil.</li>
</ul>
<p>Totuși, o completare excesivă a nutrienților nu este neapărat avantajoasă. Cantitatea potrivită trebuie stabilită în funcție de materia primă și de necesarul drojdiei folosite.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea mustului sau a borhotului de struguri. Fă întotdeauna rehidratarea conform indicațiilor produsului respectiv. Procesul general:</p>
<ol>
<li>Pregătește cantitatea de apă prescrisă.</li>
<li>Verifică temperatura.</li>
<li>Adaugă drojdia pe baza ghidului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită o diferență mare de temperatură între borhot și soluția de drojdie.</li>
<li>Adaugă în borhot drojdia pregătită.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la un must cu conținut mai ridicat de zahăr;</li>
<li>la un aport natural mai scăzut de nutrienți;</li>
<li>la o fermentație care pornește lent;</li>
<li>la probleme anterioare de fermentație;</li>
<li>dacă analiza materiei prime arată că este necesară completarea.</li>
</ul>
<p>Stabilește întotdeauna doza de nutrient și momentul adăugării pe baza indicațiilor actuale ale produsului.</p>`,
    mire: `<ul>
<li>Nu adăuga automat cantități mari de nutrient.</li>
<li>Nu folosi o cantitate de drojdie la întâmplare.</li>
<li>Respectă indicațiile de rehidratare ale producătorului.</li>
<li>Drojdiile diferite pot avea cerințe diferite de temperatură.</li>
<li>Drojdia selecționată și nutrientul au două roluri diferite.</li>
<li>Completarea excesivă a nutrienților nu îmbunătățește neapărat calitatea aromei.</li>
<li>Tipul drojdiei nu garantează singur un anumit conținut de alcool.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>pH-ul este potrivit;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește în mod treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, pH-ul, activitatea, mirosul și starea suprafeței borhotului de struguri.</p>",
    miert: `<p>În timpul fermentației strugurilor, zaharurile se transformă în alcool și dioxid de carbon. Pe parcursul procesului:</p>
<ul>
<li>se formează căldură;</li>
<li>pielițele și alte părți solide se pot ridica la suprafață;</li>
<li>la suprafață se poate forma o căciulă;</li>
<li>conținutul de zahăr scade;</li>
<li>activitatea de fermentație se modifică;</li>
<li>din pielițe se pot extrage arome și substanțe fenolice.</li>
</ul>
<p>La strugurii negri fermentați pe pielițe este deosebit de importantă gestionarea căciulii de la suprafață.</p>`,
    hogyan: `<p>Verifică zilnic cele de mai jos:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura borhotului și regleaz-o pe baza indicațiilor producătorului drojdiei alese și a modului de prelucrare folosit. Nu aplica automat la producerea distilatelor valorile de temperatură din vinificație.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și suprafața borhotului.</li>
<li><b>Formarea căciulii:</b> la strugurii fermentați pe pielițe, pielițele și părțile solide se pot ridica la suprafață. Dacă se formează o căciulă compactă, verifică-i starea, la nevoie reamestec-o igienic și cu grijă, urmărește ca părțile de fruct să fie în contact cu lichidul și evită introducerea inutilă de aer.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros curat, caracteristic soiului și fermentației. Fii atent la mirosurile de oțet, de putregai, de mucegai sau de solvent.</li>
<li><b>pH-ul:</b> la nevoie, repetă măsurătoarea. Este deosebit de important la strugurii negri fermentați pe pielițe, deoarece potasiul și alte substanțe extrase din pielițe pot influența echilibrul chimic al mediului de fermentație.</li>
<li><b>Conținutul de zahăr și de alcool:</b> urmărește evoluția fermentației prin măsurători adecvate. Într-un mediu care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului.</li>
<li><b>Aportul de nutrienți:</b> dacă fermentația încetinește sau se oprește, nu adăuga automat mai mult nutrient. Evaluează mai întâi temperatura, pH-ul, zahărul rezidual și condițiile de fermentație.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, conținutul de zahăr sau zahărul rezidual, activitatea de fermentație, mirosul, starea căciulii, eventualele intervenții.</li>
</ol>`,
    mire: `<h4>Fermentație lentă sau care nu pornește</h4>
<p>Cauze posibile: temperatură nepotrivită; pH prea mare sau prea mic; problemă la pregătirea drojdiei; lipsa nutrienților; stres al drojdiei din cauza concentrației ridicate de zahăr; problemă de igienă.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al vasului, evacuarea gazelor și intensitatea fermentației. Folosește antispumant doar dacă este justificat, conform indicațiilor producătorului.</p>
<h4>Căciula se usucă sau devine prea groasă</h4>
<p>Verifică stratul de fructe de la suprafață. La nevoie, reamestecă-l în borhot igienic și cu grijă.</p>
<h4>Gust ierbos, vegetal sau prea astringent</h4>
<p>Cauză posibilă: au ajuns prea mulți ciorchini în borhot, semințele au fost deteriorate sau extragerea din părțile solide a fost prea intensă. Nu încerca să maschezi automat problema cu alți auxiliari.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu alți auxiliari.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>`,
    honnan: `<p>Borhotul de struguri care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un pH potrivit;</li>
<li>are un miros curat și caracteristic soiului;</li>
<li>are căciula gestionată corespunzător;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rezidual.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul sau mustul de struguri a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării sau pe numărul de zile trecute.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>drojdia să fi ajuns într-o situație de stres;</li>
<li>temperatura să se fi modificat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Conținutul natural de zahăr al strugurilor poate fi deosebit de ridicat, de aceea este important să verifici zahărul rezidual și stadiul fermentației.</p>`,
    hogyan: `<ol>
<li>Observă dacă a încetat formarea activă a gazelor.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică dacă se mai simte gustul dulce.</li>
<li>Fă o măsurare adecvată a zahărului rezidual.</li>
<li>Repetă măsurătoarea mai târziu, pentru a vedea dacă valoarea este stabilă.</li>
<li>Evaluează rezultatul împreună cu starea întregului borhot.</li>
</ol>
<p>Pentru măsurare folosește o probă reprezentativă, pregătită corespunzător — la un borhot dens, fermentat pe pielițe, acest lucru este deosebit de important.</p>
<p><b>Important la instrumentele de măsură:</b> într-un mediu de fermentație care conține alcool, refractometrul Brix nu este potrivit pentru determinarea directă și sigură a zahărului rezidual. Măsurarea Brix se poate folosi înainte de fermentație, pentru estimarea conținutului natural de zahăr al strugurilor. La sfârșitul fermentației folosește un test adecvat de zahăr rezidual sau o altă metodă analitică potrivită.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Un conținut inițial ridicat de zahăr poate duce la o fermentație mai lungă sau mai dificilă.</li>
<li>Nu folosi o singură valoare măsurată pentru a evalua întregul lot.</li>
<li>Fermentația diferitelor soiuri de struguri poate dura diferit.</li>
<li>Verificarea mustului și a borhotului care fermentează pe pielițe poate necesita moduri diferite de prelevare a probei.</li>
</ul>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros curat și caracteristic fermentației;</li>
<li>starea borhotului, verificată corespunzător.</li>
</ul>
<p>Nu există o durată de fermentație identică, valabilă pentru orice borhot de struguri.</p>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de struguri fermentat — ce urmează?",
    mit: "<p>Prelucrează cât mai curând posibil borhotul sau mustul de struguri fermentat și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul de struguri fermentat poate fi deja mai sensibil din punct de vedere microbiologic și oxidativ decât mediul aflat în fermentație activă. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aromele se pot deteriora;</li>
<li>se pot forma gusturi și mirosuri nedorite.</li>
</ul>
<p>Prezența pielițelor, a semințelor și a ciorchinilor poate influența prelucrarea ulterioară și caracterul distilatului. Borhotul din struguri proaspeți și tescovina rămasă după producerea vinului trebuie tratate în continuare ca materii prime diferite.</p>`,
    hogyan: `<ol>
<li>Verifică dacă borhotul a fermentat complet.</li>
<li>Verifică conținutul de zahăr rezidual.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică să nu fi rămas inutil de mulți ciorchini sau semințe deteriorate.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai repede.</li>
<li>Dacă nu îl poți distila imediat, asigură o păstrare corespunzătoare.</li>
<li>Folosește un vas bine închis, potrivit pentru uz alimentar.</li>
<li>Limitează pătrunderea aerului.</li>
<li>Urmărește menținerea unei temperaturi stabile.</li>
<li>Verifică regulat starea borhotului.</li>
</ol>
<p>Stabilește temperatura și durata admisă de păstrare în funcție de tehnologia concretă și de starea materiei prime — nu există o durată universală de păstrare, valabilă pentru orice borhot de struguri.</p>`,
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Nu confunda borhotul din struguri proaspeți cu tescovina fermentată.</li>
<li>La borhotul fermentat pe pielițe fii deosebit de atent la starea părților solide.</li>
<li>Dacă simți un miros puternic de oțet, de putregai sau de mucegai, nu considera automat că borhotul este potrivit.</li>
<li>Nu încerca să maschezi alterarea cu alți aditivi.</li>
</ul>`,
    honnan: `<p>Borhotul de struguri pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut scăzut de zahăr rezidual;</li>
<li>are un miros curat, caracteristic soiului și fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>are verificată starea părților solide.</li>
</ul>`,
    ezutanKey: null
  }
];

function grapeProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    cukoralacsony: "Conținutul de zahăr al strugurilor este scăzut",
    phmagas: "pH-ul borhotului este prea mare",
    savas: "Borhotul tău de struguri este prea acid",
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    szilard: "Borhotul conține prea multe părți solide",
    bunda: "S-a format o căciulă groasă deasupra borhotului",
    habzik: "Borhotul tău de struguri face prea multă spumă",
    keseru: "A apărut un gust ierbos sau amar",
    suru: "Borhotul tău de struguri este prea dens",
    szag: "Borhotul tău de struguri are un miros ciudat",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = grapePhBand(s);

  if (p === "cukoralacsony") {
    checks = [
      `Conținut de zahăr: <b>${grapeBrixText(s)}</b>`,
      `Soi: <b>${nv(f.grapeVariety)}</b>`,
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Zona de proveniență: <b>${f.grapeOrigin ? escapeHtml(f.grapeOrigin) : "nespecificat"}</b>`,
      `Cantitate: <b>${nv(s.quantityLabel)}</b>`
    ];
    g.push("Cauze posibile: recoltare timpurie, soi cu un conținut mai scăzut de zahăr, an nefavorabil sau măsurare insuficient de reprezentativă.");
    g.push("Repetă măsurătoarea pe o probă reprezentativă și verifică dacă refractometrul este calibrat.");
    if (!f.grapeBrixBand || f.grapeBrixBand === "Nu am măsurat") g.push("Fără măsurare nu se poate stabili dacă conținutul de zahăr este într-adevăr scăzut.");
    if (s.condition === "eretlen") g.push("Ai indicat struguri necopți — aceasta este o cauză frecventă a conținutului scăzut de zahăr.");
    g.push("Estimează cantitatea de alcool care se poate forma pe baza conținutului inițial de zahăr — un conținut de alcool garantat nu poate fi promis dinainte.");
    g.push("<b>Nu recomandăm automat adăugarea de zahăr:</b> conformitatea ei juridică și tehnologică trebuie apreciată separat.");
  }

  else if (p === "phmagas") {
    checks = [
      `pH: <b>${grapePhText(s)}</b>`,
      `Aciditate totală: <b>${grapeTaText(s)}</b>`,
      `Preparat acid: <b>${nv(f.acidType)}</b>`,
      `Cantitatea adăugată: <b>${f.acidAmount ? escapeHtml(f.acidAmount) : "nespecificat"}</b>`
    ];
    g.push("Cauze posibile: struguri răscopți, aciditate naturală scăzută, protecție insuficientă prin aciditate sau măsurare inexactă.");
    g.push("Calibrează pH-metrul și repetă măsurătoarea.");
    if (band === "high") g.push("pH-ul este peste 3,5. Conform sintezei UC Davis, o valoare sub 3,5 poate limita înmulțirea multor bacterii — dacă este justificat, corectează treptat aciditatea cu un acid de uz alimentar, măsurând din nou după fiecare pas.");
    else if (band) g.push("pH-ul introdus nu depășește 3,5 — înainte de a adăuga acid, evaluează dacă este cu adevărat necesară corectarea.");
    if (f.grapeTa !== "Da") g.push("Dacă poți, măsoară și aciditatea totală: pH-ul și aciditatea titrabilă sunt doi parametri diferiți, iar la corectare trebuie să ții cont de amândoi.");
    g.push("Nu calcula cantitatea de acid în funcție de masa borhotului.");
  }

  else if (p === "savas") {
    checks = [
      `pH: <b>${grapePhText(s)}</b>`,
      `Aciditate totală: <b>${grapeTaText(s)}</b>`,
      `Soi: <b>${nv(f.grapeVariety)}</b>`,
      `Grad de coacere: <b>${nv(s.conditionLabel)}</b>`,
      `Ai adăugat deja acid: <b>${nv(f.acidAdded)}</b>`
    ];
    g.push("Verifică datele măsurate — tratează separat pH-ul și aciditatea totală.");
    if (band === "low") g.push("pH-ul este sub 3,0 — un pH prea mic poate influența și activitatea drojdiei.");
    if (band === "mid") g.push("pH-ul este în intervalul 3,0–3,5 — senzația puternic acidă este legată în acest caz mai degrabă de aciditatea totală ridicată decât de un pH mic.");
    if (band === null) g.push("Fără o măsurare exactă nu se poate stabili dacă borhotul este într-adevăr prea acid.");
    if (s.condition === "eretlen" || s.condition === "savasabb") g.push("Ai indicat struguri mai acizi sau necopți — aceasta înseamnă adesea o aciditate ridicată.");
    g.push("Nu adăuga automat mai mult acid și nu dilua automat cu apă. La nevoie, cere ajutor de specialitate pentru ajustarea acidității.");
  }

  else if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${grapePhText(s)}</b>`,
      `Conținut inițial de zahăr: <b>${grapeBrixText(s)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`
    ];
    g.push("Cauze posibile: temperatură nepotrivită, pH prea mic, pregătire incorectă a drojdiei, lipsa nutrienților, concentrație inițială prea mare de zahăr sau problemă de igienă.");
    g.push("Fără date măsurate, nu adăuga automat mai multă drojdie sau mai mult nutrient.");
    if (f.diagTemp === "Sub intervalul producătorului") g.push("Borhotul este mai rece decât intervalul indicat de producătorul drojdiei — acest lucru poate încetini pornirea.");
    if (f.diagTemp === "Nu am măsurat / nu cunosc intervalul") g.push("Verifică intervalul de temperatură indicat de producătorul drojdiei folosite și măsoară temperatura interioară a borhotului.");
    if (band === "low") g.push("pH-ul este sub 3,0 — un pH prea mic poate împiedica activitatea anumitor drojdii.");
    if (band === null) g.push("Măsoară pH-ul borhotului cu un pH-metru calibrat.");
    if (grapeBrixHigh(s)) g.push("Conținutul inițial de zahăr este ridicat — acest lucru poate provoca stres drojdiei și poate îngreuna pornirea.");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform indicațiilor produsului.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai previzibilă se recomandă o drojdie selecționată potrivită pentru borhot de fructe și pentru must de struguri.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${grapePhText(s)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Conținut inițial de zahăr: <b>${grapeBrixText(s)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`
    ];
    g.push("Verifică temperatura, măsoară pH-ul și zahărul rezidual și vezi cum ai folosit drojdia și nutrientul. Nu adăuga automat din nou drojdie sau nutrient.");
    if (grapeBrixHigh(s)) g.push("Conținutul inițial de zahăr a fost ridicat — ia în calcul stresul drojdiei provocat de concentrația mare de zahăr.");
    if (f.diagTemp === "Sub intervalul producătorului" || f.diagTemp === "Peste intervalul producătorului") g.push("Temperatura borhotului este în afara intervalului indicat de producătorul drojdiei — doar acest lucru poate opri fermentația.");
    if (band === "low") g.push("pH-ul este sub 3,0 — cauza poate fi și un pH prea mic.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08).");
    if (f.diagSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
  }

  else if (p === "szilard") {
    checks = [
      `Desciorchinare: <b>${nv(f.grapeDestem)}</b>`,
      `Ciorchini în borhot: <b>${nv(f.grapeStems)}</b>`,
      `Starea semințelor: <b>${nv(f.grapeSeedDamage)}</b>`,
      `Modul de fermentație: <b>${nv(f.grapeMode)}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.grapeMix)}</b>`
    ];
    g.push("Verifică rezultatul desciorchinării și ia în calcul separarea corespunzătoare a părților solide.");
    if (grapeManyStems(s)) g.push("În borhot sunt mulți ciorchini — aceștia pot da un caracter ierbos, astringent. Dacă este posibil, îndepărtează cea mai mare parte a ciorchinilor.");
    if (grapeSeedsDamaged(s)) g.push("În borhot sunt și semințe deteriorate sau sfărâmate — nu le zdrobi mai departe și urmărește dacă gustul devine amărui.");
    if (f.grapeMix === "Greu de amestecat" || f.grapeMix === "Abia se poate mișca") g.push("Un borhot greu de amestecat îngreunează gestionarea căciulii și pregătirea pentru distilare.");
    g.push("Urmărește schimbările de gust și de miros.");
  }

  else if (p === "bunda") {
    checks = [
      `Tipul strugurilor: <b>${nv(f.grapeType)}</b>`,
      `Modul de fermentație: <b>${nv(f.grapeMode)}</b>`,
      `Grosimea căciulii: <b>${nv(f.bundaThick)}</b>`,
      `De când se află la suprafață: <b>${nv(f.bundaSince)}</b>`,
      `Frecvența amestecării: <b>${nv(f.bundaStir)}</b>`
    ];
    g.push("La strugurii fermentați pe pielițe, pielițele și părțile solide se ridică la suprafață — este un fenomen natural.");
    g.push("Verifică stratul de la suprafață, la nevoie reamestecă-l igienic și cu grijă, evită introducerea inutilă de aer și verifică mirosul borhotului.");
    if (f.bundaStir === "Mai rar" || f.bundaStir === "Încă nu l-am amestecat") g.push("Ai amestecat rar sau deloc — nu lăsa stratul de la suprafață să rămână separat de lichid mult timp.");
    if (f.bundaThick === "Strat uscat, tare") g.push("Înainte de a reamesteca o căciulă uscată, examineaz-o atent și miroase-o. Dacă observi mucegai sau miros de putregai, nu o reamesteca: lotul necesită o evaluare de specialitate.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în recipient: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — spuma are nevoie de suficient loc în recipient.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat acest lucru.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura, față de intervalul indicat de producătorul drojdiei.");
    g.push("Folosește antispumant doar dacă este justificat, conform indicațiilor producătorului.");
  }

  else if (p === "keseru") {
    checks = [
      `Desciorchinare: <b>${nv(f.grapeDestem)}</b>`,
      `Ciorchini în borhot: <b>${nv(f.grapeStems)}</b>`,
      `Starea semințelor: <b>${nv(f.grapeSeedDamage)}</b>`,
      `Modul de zdrobire: <b>${nv(f.grapeCrush)}</b>`,
      `Modul de fermentație: <b>${nv(f.grapeMode)}</b>`
    ];
    g.push("Cauze posibile: prea mulți ciorchini, semințe de struguri sfărâmate, extragere excesivă sau nepotrivită din părțile solide ori prelucrarea unor struguri necopți.");
    if (grapeManyStems(s)) g.push("Au ajuns mulți ciorchini în borhot — aceasta este una dintre cele mai frecvente cauze ale caracterului ierbos, astringent.");
    if (grapeSeedsDamaged(s) || f.grapeCrush === "Cu un zdrobitor mai puternic") g.push("Semințele au putut fi deteriorate — compușii fenolici extrași din semințe pot da un gust amărui.");
    if (s.condition === "eretlen") g.push("Ai lucrat cu struguri necopți — și acest lucru poate contribui la gustul astringent.");
    g.push("Verifică procesul de prelucrare și redu cantitatea inutilă de părți solide. Nu încerca să maschezi automat defectul cu aditivi suplimentari.");
  }

  else if (p === "suru") {
    checks = [
      `Modul de fermentație: <b>${nv(f.grapeMode)}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.grapeMix)}</b>`
    ];
    g.push("Densitatea poate fi influențată și de proporția părților solide, și de pectină. Verifică desciorchinarea și ia în calcul separarea unei părți din solide.");
    g.push("Dacă este justificat, se poate lua în considerare și o enzimă pectolitică, pe baza indicațiilor producătorului (capitolul 04). Nu dilua automat cu apă.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu un alt auxiliar — redu introducerea de aer, verifică închiderea și starea căciulii.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura, pH-ul și condițiile de fermentație — nu adăuga automat nutrient, fără măsurare.",
      "De solvent": "Mirosul de solvent poate indica o temperatură de fermentație prea ridicată sau microorganisme nedorite. Verifică temperatura față de intervalul indicat de producătorul drojdiei și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Începutul fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Mediul analizat: <b>${f.grapeMaterial === GRAPE_MUST ? "must" : nv(f.grapeMode)}</b>`
    ];
    g.push("Verifică fermentația completă cu date de măsurare adecvate, nu doar după barbotare.");
    if (grapeOnSkins(s)) g.push("La borhotul fermentat pe pielițe este deosebit de important ca proba să fie reprezentativă — nu măsura doar din stratul superior de lichid.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea.");
    if (f.doneSugar === "Nu am măsurat") g.push("Fă un test de zahăr rezidual. Într-un mediu alcoolic, refractometrul Brix nu oferă o valoare sigură.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function grapeNotices(s) {
  const f = s.followups, out = [];
  const c = grapeColor(s);
  if (f.grapeMaterial === GRAPE_MUST) out.push({ tone: "info", title: "Lucrezi cu must de struguri",
    text: "Mustul este sucul extras din struguri, care se fermentează separat. Părțile despre desciorchinare, zdrobire și gestionarea pielițelor nu sunt relevante pentru tine; măsurarea zahărului și a pH-ului, drojdia și verificarea fermentației sunt însă la fel de importante." });
  if (f.grapeMode === "Nu știu care este varianta potrivită") out.push({ tone: "info", title: "Must sau fermentație pe pielițe?",
    text: "Există două căi tehnologice diferite. La fermentarea ca must, sucul fermentează după separarea părților solide — rezultă un mediu mai ușor de gestionat, iar metoda este frecventă la strugurii albi. La fermentarea pe pielițe, sucul, pielițele și părțile solide fermentează împreună — la strugurii negri aceasta extrage aromele din pielițe, dar necesită gestionarea căciulii. Alegerea depinde de profilul dorit al distilatului și de utilajul tău (capitolele 02–03)." });
  if (c === "blue" && grapeIsMustOnly(s) && f.grapeMaterial !== GRAPE_MUST) out.push({ tone: "info", title: "Struguri negri, fără pielițe",
    text: "La strugurii negri, pielițele conțin substanțele colorante și compușii fenolici. Dacă fermentezi mustul fără pielițe, aceste componente nu se extrag — este o alegere legitimă, dar dă un alt caracter." });
  if (c === "white" && grapeOnSkins(s)) out.push({ tone: "info", title: "Struguri albi fermentați pe pielițe",
    text: "La strugurii albi menținerea pe pielițe este posibilă, dar merită să stabilești dinainte durata și scopul. Un contact mai lung cu părțile solide duce la un alt profil de aromă și gust." });
  if (f.grapeSeedsStems === "Au rămas mulți ciorchini" || f.grapeDestem === "Nu, am lucrat cu ciorchini întregi") out.push({ tone: "info", title: "Ciorchini în borhot",
    text: "În cantități mari, ciorchinii pot da un caracter ierbos, vegetal și astringență. Dacă este posibil, îndepărtează-i prin desciorchinare." });
  if (f.grapeSeedsStems === "Pot exista și semințe deteriorate sau sfărâmate" || f.grapeCrush === "Cu un zdrobitor mai puternic") out.push({ tone: "info", title: "Este posibil ca semințele să fi fost deteriorate",
    text: "Sfărâmarea semințelor de struguri poate duce la gusturi amărui, astringente, deoarece compușii fenolici din semințe se extrag mai intens. În locul unui zdrobitor puternic se recomandă o prelucrare blândă, cu un desciorchinător-zdrobitor." });
  if (s.condition === "eretlen") out.push({ tone: "info", title: "Struguri necopți, acizi",
    text: "Boabele necoapte pot duce la un raport nefavorabil între aciditate și zahăr și la arome mai puțin mature. Măsoară conținutul de zahăr, pH-ul și — dacă poți — aciditatea totală." });
  const brixV = numVal(f.grapeBrix);
  if (f.grapeBrixBand && f.grapeBrixBand !== "Nu am măsurat" && s.problem !== "cukoralacsony") out.push({ tone: "info", title: `Conținut de zahăr: ${brixV !== null ? fmtNum(brixV) + " °Brix" : f.grapeBrixBand}`,
    text: "Intervalele sunt categorii orientative, nu minime de calitate valabile pentru orice soi de struguri. " + (grapeBrixHigh(s) ? "La un conținut ridicat de zahăr drojdia poate ajunge într-o situație de stres — sunt deosebit de importante aportul corespunzător de nutrienți și urmărirea fermentației. " : "") + "Măsurarea Brix se referă la starea dinainte de fermentație." });
  const band = grapePhBand(s);
  const phv = numVal(f.grapePhValue);
  if (band && ["savas", "phmagas", "nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `pH măsurat: ${fmtNum(phv)}` : "pH-ul borhotului";
    const tail = " pH-ul nu este același lucru cu aciditatea totală — înainte de corectare merită să ții cont de amândouă. La struguri nu există o singură valoare-țintă universală a pH-ului.";
    if (band === "high") out.push({ tone: "info", title: head + " — peste 3,5", text: "Conform sintezei UC Davis, un pH sub 3,5 poate limita înmulțirea multor bacterii; peste această valoare, protecția prin aciditate poate fi mai slabă. Dacă este justificat, se poate lua în calcul o corectare treptată a acidității." + tail });
    if (band === "low") out.push({ tone: "info", title: head + " — sub 3,0", text: "Un pH prea mic poate influența și activitatea drojdiei. Nu mai adăuga acid." + tail });
    if (band === "mid") out.push({ tone: "info", title: head, text: "Valoarea se află în intervalul 3,0–3,5." + tail });
  }
  if (f.grapeTa === "Nu știu ce este") out.push({ tone: "info", title: "Ce este aciditatea totală?",
    text: "Aciditatea titrabilă (totală) arată cantitatea de acizi din must, iar pH-ul arată reacția mediului. Cele două nu se înlocuiesc una pe alta — la corectarea acidității contează amândouă." });
  if (s.stage === "ferjed" && grapeOnSkins(s) && s.problem !== "bunda") out.push({ tone: "info", title: "Fii atent la căciulă",
    text: "La fermentarea pe pielițe, pielițele ridicate la suprafață formează o căciulă. Verific-o regulat și, la nevoie, reamestec-o igienic și cu grijă (capitolul 07)." });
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
  if (s.followups.grapeMode === "Nu știu care este varianta potrivită") { focus.add(1); focus.add(2); }
  const b = grapePhBand(s);
  if (b === "high" || b === "low") focus.add(4);
}

const GRAPE_SOURCES = [
  { t: "OIV – International Code of Oenological Practices: Grapes", u: "https://oiv.int/index.php/standards/international-code-of-oenological-practices/part-ii-oenological-treatments-and-practices/grapes" },
  { t: "OIV – Crushing", u: "https://www.oiv.int/de/standards/international-code-of-oenological-practices/part-ii-oenological-treatments-and-practices/grapes/crushing" },
  { t: "UC Davis – Fermentation Management Practices", u: "https://wine.ucdavis.edu/industry-info/enology/fermentation-management-guides/wine-fermentation/fermentation-management-practices" },
  { t: "UC Davis – Grape, Juice and Must Processing Impacts on Flora", u: "https://wineserver.ucdavis.edu/industry-info/enology/fermentation-management-guides/wine-fermentation/grape-juice-and-must-processing-impacts-flora" },
  { t: "Australian Wine Research Institute – Acidity and pH", u: "https://www.awri.com.au/industry_support/winemaking_resources/frequently_asked_questions/acidity_and_ph/" },
  { t: "Colecția Hungarikum (Hungarikumok Gyűjteménye) – Törkölypálinka (distilat din tescovină)", u: "https://www.hungarikum.hu/hu/node/7130" }
];

/* =========================================================
   ===================  BIRS MODUL  ========================
   ========================================================= */
const QUINCE_CONDITION_OPTIONS = [
  { label: "Fructe complet coapte, sănătoase", apply: s => { s.condition = "erett"; s.conditionLabel = "fructe complet coapte, sănătoase"; } },
  { label: "Gutui coapte ulterior, sănătoase", apply: s => { s.condition = "utoerlelt"; s.conditionLabel = "gutui coapte ulterior, sănătoase"; } },
  { label: "Tari, dar coapte", apply: s => { s.condition = "kemeny"; s.conditionLabel = "gutui tari, dar coapte"; } },
  { label: "Încă necoapte", apply: s => { s.condition = "eretlen"; s.conditionLabel = "gutui încă necoapte"; } },
  { label: "Fructe răscoapte, dar sănătoase", apply: s => { s.condition = "tulerett"; s.conditionLabel = "fructe răscoapte, dar sănătoase"; } },
  { label: "Gutui lovite sau cu vânătăi", apply: s => { s.condition = "serult"; s.conditionLabel = "gutui lovite sau cu vânătăi"; } },
  { label: "Putrede sau mucegăite", apply: s => { s.condition = "peneszes"; } },
  { label: "Nu știu", apply: s => { s.condition = "unknown"; s.conditionLabel = "neprecizată"; } }
];

const QUINCE_TEMP_OPTS = ["Sub 18 °C", "Între 18 și 22 °C", "Peste 22 °C", "Nu am măsurat"];
const QUINCE_INTERIOR_MOLD = "Am găsit cotoare mucegăite sau putrede";

const QUINCE_FU = {
  type: { text: "Cu ce tip de gutui lucrezi?", opts: ["Gutui-măr (formă rotunjită)", "Gutui-pară (formă alungită)", "Gutui amestecate", "Nu știu"], key: "quinceType" },
  variety: { text: "Cunoști soiul gutuilor?", opts: ["Bereczki", "Champion", "Mezőtúri", "De Angers (Angersi)", "Leskovac (Leskováci)", "De Constantinopol (Konstantinápolyi)", "Soiuri amestecate", "Altceva", "Nu știu"], key: "quinceVariety" },
  fuzz: { text: "Ai îndepărtat puful de pe suprafața gutuilor?", opts: ["Da, le-am curățat complet", "L-am îndepărtat parțial", "Nu le-am curățat", "Nu știu"], key: "quinceFuzz" },
  interior: { text: "Ai verificat interiorul gutuilor?", opts: ["Da, sunt complet sănătoase în interior", "Au existat părți deteriorate, le-am îndepărtat", QUINCE_INTERIOR_MOLD, "Nu am tăiat fructele", "Nu știu"], key: "quinceInterior",
    stopOn: [QUINCE_INTERIOR_MOLD] },
  grinding: { text: "Cum ai mărunțit gutuile?", opts: ["Cu un zdrobitor industrial de fructe", "Cu un zdrobitor pentru fructe tari", "Cu un feliator, apoi cu un pasator", "Prin prelucrare manuală", "Am încercat cu un utilaj nepotrivit", "Altceva"], key: "quinceGrinding" },
  consistency: { text: "Ce consistență are borhotul?", opts: ["Mărunțit fin, omogen", "Dens, păstos", "Foarte dens, lipicios", "Greu de amestecat", "Nu poate fi pompat", "Prea subțire", "Nu știu"], key: "quinceConsistency" },
  pectin: { text: "Ai folosit enzimă pectolitică?", opts: ["Da", "Nu", "Nu știu"], key: "quincePectin" },
  pectinDetail: { type: "text", text: "Ce produs ai folosit, în ce doză și când?", help: "Numele produsului, doza, momentul aplicării. Se poate sări peste.", placeholder: "de ex. enzimă pectolitică, 2 g / 100 kg, după zdrobire", key: "quincePectinDetail",
    showIf: s => s.followups.quincePectin === "Da" },
  water: { text: "Ai adăugat apă în borhot?", opts: ["Nu", "Da, o cantitate mică", "Da, o cantitate mai mare", "Nu știu"], key: "quinceWater" },
  waterAmount: { type: "text", text: "Câtă apă ai adăugat?", help: "Cantitatea de apă și cantitatea de borhot. Se poate sări peste.", placeholder: "de ex. 10 l / 100 kg", key: "quinceWaterAmount",
    showIf: s => (s.followups.quinceWater || "").indexOf("Da") === 0 },
  ph: { text: "Ai măsurat pH-ul?", opts: ["Da, este între 2,8 și 3,5", "Da, este peste 3,5", "Da, este sub 2,8", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "quincePh" },
  phValue: { type: "number", text: "Care este valoarea exactă a pH-ului măsurat?", help: "Cu un pH-metru calibrat, pe o probă omogenizată. Se poate sări peste.", unit: "pH", min: 1.5, max: 6, step: 0.01, placeholder: "de ex. 3,2", key: "quincePhValue",
    showIf: s => (s.followups.quincePh || "").indexOf("Da") === 0 },
  sugar: { text: "Ai măsurat conținutul de zahăr sau de substanță uscată?", opts: ["Da, cu refractometrul", "Da, cu alt instrument", "Nu am făcut nicio măsurătoare", "Nu știu"], key: "quinceSugarMeasured" },
  sugarValue: { type: "number", text: "Ce valoare ai măsurat?", help: "În % refractometric (°Brix). Se poate sări peste.", unit: "% Brix", min: 0, max: 40, step: 0.1, placeholder: "de ex. 13,5", key: "quinceBrix",
    showIf: s => (s.followups.quinceSugarMeasured || "").indexOf("Da") === 0 }
};

const QUINCE_PROBLEM_FOLLOWUPS = {
  daralas: [
    QUINCE_FU.grinding,
    { text: "În bucăți de ce mărime tai fructele?", opts: ["Încerc să le zdrobesc întregi", "Le tai în jumătăți", "Le tai în sferturi sau mai mici"], key: "quincePieces" },
    { text: "Cât de tari sunt gutuile?", opts: ["Extrem de tari", "Tari", "Mediu de tari"], key: "quinceHardness" },
    { text: "Ai posibilitatea să folosești un zdrobitor industrial sau de putere mai mare?", opts: ["Da", "Nu", "Nu știu"], key: "quinceIndustrial" }
  ],
  suru: [QUINCE_FU.grinding, QUINCE_FU.pectin, QUINCE_FU.pectinDetail, QUINCE_FU.water, QUINCE_FU.waterAmount, QUINCE_FU.consistency],
  folyosodik: [
    QUINCE_FU.pectin, QUINCE_FU.pectinDetail,
    { text: "Când ai adăugat enzima pectolitică?", opts: ["Astăzi", "De 1–2 zile", "Acum mai mult de 2 zile", "Nu am adăugat"], key: "pectinWhen" },
    { text: "Ce temperatură avea borhotul la tratament?", opts: QUINCE_TEMP_OPTS, key: "pectinTemp" },
    { text: "Ai amestecat corespunzător enzima?", opts: ["Da, temeinic", "Parțial", "Nu"], key: "pectinMixed" }
  ],
  belso: [
    { text: "Ai tăiat fructele?", opts: ["Da, pe toate", "Câteva", "Nu"], key: "quinceCut" },
    { text: "Ai văzut mucegai în jurul cotorului?", opts: ["Da", "Nu", "Nu știu"], key: "quinceCoreMold" },
    { text: "Există colorări anormale și în pulpă?", opts: ["Da", "Nu", "Nu știu"], key: "quinceFleshSpot" },
    { text: "Ce cantitate este afectată?", opts: ["Câteva fructe", "O parte importantă a lotului", "Nu știu"], key: "quinceAffected" }
  ],
  fanyar: [
    QUINCE_FU.fuzz,
    { text: "Cât puf a ajuns în borhot?", opts: ["Puțini", "O cantitate importantă", "Nu știu"], key: "quinceFuzzAmount" },
    { text: "Au existat părți mucegăite sau putrede în materia primă?", opts: ["Nu", "Da, câteva", "Da, multe", "Nu știu"], key: "quinceBadParts" }
  ],
  nemindul: [
    { text: "Când a fost făcut borhotul?", opts: ["De 1–2 zile", "De 3–7 zile", "De o săptămână sau mai mult"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
    QUINCE_FU.ph, QUINCE_FU.phValue,
    { text: "Ai folosit drojdie selecționată?", opts: ["Da, rehidratată", "Da, dar fără rehidratare", "Nu", "Nu-mi amintesc"], key: "diagYeast" },
    { text: "Ai folosit nutrient pentru drojdie?", opts: ["Da", "Nu", "Nu-mi amintesc"], key: "diagNutrient" },
    QUINCE_FU.consistency
  ],
  megallt: [
    { text: "Când a pornit fermentația?", opts: ["Acum câteva zile", "Acum 1–2 săptămâni", "Acum mai mult de 2 săptămâni"], key: "diagStart" },
    { text: "De cât timp nu mai există activitate de fermentație?", opts: ["De 1–2 zile", "De 3–7 zile", "De peste 1 săptămână"], key: "diagDays" },
    { text: "Care este temperatura borhotului?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
    QUINCE_FU.ph, QUINCE_FU.phValue,
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "diagSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, mai conține zahăr", "Da, este scăzut", "Nu am măsurat"], key: "diagSugar" },
    QUINCE_FU.pectin
  ],
  bunda: [
    { text: "Cât de gros este stratul de fructe?", opts: ["Subțire, câțiva cm", "Strat gros, compact", "Strat uscat, tare"], key: "bundaThick" },
    { text: "De când se află la suprafață?", opts: ["S-a format astăzi", "De 1–2 zile", "De mai multe zile"], key: "bundaSince" },
    { text: "Cât de des l-ai amestecat?", opts: ["De mai multe ori pe zi", "O dată pe zi", "Mai rar", "Încă nu l-am amestecat"], key: "bundaStir" },
    { text: "Cum este activitatea fermentației?", opts: ["Puternică", "Moderată", "Slabă, abia perceptibilă"], key: "bundaActivity" }
  ],
  habzik: [
    { text: "Cât spațiu liber ai lăsat în recipient?", opts: ["20–25% sau mai mult", "10–20%", "Mai puțin de 10%", "Nu știu"], key: "foamSpace" },
    { text: "De când face spumă?", opts: ["A început astăzi", "De 1–2 zile", "De mai multe zile"], key: "foamSince" },
    { text: "Cât de intensă este fermentația?", opts: ["Moderată", "Foarte intensă"], key: "foamIntensity" },
    { text: "Funcționează evacuarea gazelor?", opts: ["Da, gazul iese liber", "Nu sunt sigur", "Nu, a intrat spumă în supapă / s-a înfundat"], key: "foamGas" }
  ],
  szag: [
    { text: "Ce fel de miros este?", opts: ["De oțet", "De putregai", "De mucegai", "Sulfuros, ca de ouă stricate", "De solvent", "Altceva"], key: "smellType", stopOn: ["De mucegai"] }
  ],
  nemtudomkesz: [
    { text: "Mai barbotează vasul?", opts: ["Da, regulat", "Doar rareori", "Nu"], key: "doneBubbling" },
    { text: "Se mai simte gustul dulce?", opts: ["Da", "Foarte puțin", "Nu"], key: "doneSweet" },
    { text: "Ai măsurat zahărul rezidual?", opts: ["Da, este scăzut", "Da, este încă ridicat", "Nu am măsurat"], key: "doneSugar" },
    { text: "De cât timp fermentează?", opts: ["De mai puțin de 10 zile", "De 10–30 de zile", "De mai mult de 30 de zile"], key: "doneStart" },
    { text: "Care este temperatura borhotului?", opts: QUINCE_TEMP_OPTS, key: "diagTemp" },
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
  return c === "Foarte dens, lipicios" || c === "Greu de amestecat" || c === "Nu poate fi pompat";
}
function quinceThick(s) { return quinceVeryThick(s) || s.followups.quinceConsistency === "Dens, păstos"; }
function quinceWaterAdded(s) { return (s.followups.quinceWater || "").indexOf("Da") === 0; }
function quinceBadGrinding(s) {
  const g = s.followups.quinceGrinding;
  return g === "Am încercat cu un utilaj nepotrivit" || g === "Prin prelucrare manuală";
}
function quincePhBand(s) {
  const v = numVal(s.followups.quincePhValue);
  if (v !== null) return v > 3.5 ? "high" : (v < 2.8 ? "low" : "ok");
  const p = s.followups.quincePh;
  if (p === "Da, este peste 3,5") return "high";
  if (p === "Da, este sub 2,8") return "low";
  if (p === "Da, este între 2,8 și 3,5") return "ok";
  return null;
}
function quincePhText(s) {
  const v = numVal(s.followups.quincePhValue);
  return v !== null ? `${fmtNum(v)} (valoare măsurată)` : nv(s.followups.quincePh);
}

const QUINCE_CHAPTERS = [
  { // 01
    key: "alapanyag", num: "01", title: "Alegerea și pregătirea gutuilor",
    mit: `<p>Alege gutui-măr sau gutui-pară complet coapte, sănătoase, fără putregai și cu o aromă potrivită.</p>
<p>La gutui, gradul potrivit de coacere este deosebit de important, deoarece fructele pot fi tari și cu pulpa compactă chiar și când sunt coapte.</p>`,
    miert: `<p>Gutuile sunt fructe cu miros și aromă excepțional de intense și caracteristice, iar calitatea lor influențează semnificativ caracterul distilatului. Fructele care nu sunt coapte corespunzător:</p>
<ul>
<li>pot avea un conținut mai scăzut de zahăr;</li>
<li>sunt mai puțin aromate;</li>
<li>sunt mai tari și se prelucrează mai greu;</li>
<li>pot avea un raport diferit între aciditate și zahăr.</li>
</ul>
<p>Conținutul natural de zahăr al gutuilor nu este, în general, deosebit de ridicat. Documentația oficială a produsului Nagykunsági Birspálinka menționează un conținut mediu de zahăr de 7–13% și stabilește fructe cu un conținut de substanță uscată de cel puțin 12 procente refractometrice.</p>
<p>Tăria fructelor nu înseamnă, singură, că sunt necoapte — este o proprietate naturală a gutuilor. Fructele putrede, mucegăite sau cu defecte în interior pot crea însă probleme de calitate și de igienă.</p>
<p><b>Gutui-măr sau gutui-pară?</b> Cele două denumiri se referă la variante de formă diferită ale aceleiași specii (Cydonia oblonga). Tehnologia de bază a preparării borhotului este aceeași — contează starea reală a fructelor (mărime, tărie, grad de coacere, conținut de pectină), nu forma.</p>`,
    hogyan: `<ol>
<li>Sortează gutuile.</li>
<li>Îndepărtează fructele putrede, mucegăite și puternic lovite.</li>
<li>Îndepărtează frunzele, crengile și alte impurități.</li>
<li>Verifică gradul de coacere al fructelor.</li>
<li>Examinează aspectul, culoarea și mirosul fructelor.</li>
<li>Pe cât posibil, măsoară conținutul de substanță uscată cu refractometrul.</li>
<li>Dacă gutuile nu sunt încă suficient de coapte, ia în calcul coacerea ulterioară într-un loc răcoros și curat.</li>
<li>După coacerea ulterioară începe cât mai repede curățarea și prelucrarea.</li>
</ol>
<h4>Coacerea ulterioară</h4>
<p>Conform documentației oficiale a produsului Madarasi birspálinka, la nevoie coacerea ulterioară poate dura chiar și 5 zile. Scopul ei este un grad de coacere mai uniform, concentrarea aromelor fructului și obținerea unei stări potrivite pentru prelucrare. Coacerea ulterioară trebuie făcută la loc răcoros, ca fructele să nu înceapă să se altereze. Aceasta nu înseamnă că toate gutuile trebuie obligatoriu lăsate 5 zile.</p>`,
    mire: s => {
      let extra = "";
      if (s.condition === "eretlen") extra = "<p><b>În cazul tău:</b> ai indicat gutui încă necoapte — ia în calcul coacerea ulterioară într-un loc răcoros și curat.</p>";
      else if (s.condition === "kemeny") extra = "<p><b>În cazul tău:</b> lucrezi cu gutui tari, dar coapte — este o proprietate naturală a gutuilor, nu un semn că sunt necoapte. Pentru prelucrare este nevoie de un zdrobitor potrivit.</p>";
      else if (s.condition === "serult") extra = "<p><b>În cazul tău:</b> ai indicat gutui lovite sau cu vânătăi — taie-le, verifică și interiorul și îndepărtează părțile cu defecte.</p>";
      else if (s.condition === "tulerett") extra = "<p><b>În cazul tău:</b> lucrezi cu gutui răscoapte — nu le păstra inutil de mult timp și verifică-le interiorul.</p>";
      return extra + `<ul>
<li>Gutuile trebuie să fie complet coapte, dar nu putrede.</li>
<li>Pulpa foarte tare nu înseamnă neapărat, singură, că fructele sunt necoapte.</li>
<li>Nu face coacerea ulterioară într-un loc cald și umed.</li>
<li>Nu încerca să salvezi fructele mucegăite cu auxiliari.</li>
<li>Îndepărtează fructele putrede sau cu defecte în interior.</li>
<li>Pe cât posibil, măsoară conținutul de substanță uscată.</li>
<li>Nu păstra inutil de mult timp fructele deja suficient de coapte.</li>
</ul>`;
    },
    honnan: `<p>Gutuile potrivite:</p>
<ul>
<li>sunt complet coapte;</li>
<li>sunt sănătoase;</li>
<li>nu au putregai;</li>
<li>au un miros intens, caracteristic de gutui;</li>
<li>au culoarea caracteristică soiului;</li>
<li>sunt fără impurități străine;</li>
<li>sunt într-o stare potrivită pentru prelucrare.</li>
</ul>
<p>În documentația Nagykunsági Birspálinka apare un conținut de substanță uscată de cel puțin 12 procente refractometrice. Aceasta este cerința acelei documentații pentru materia primă, nu un minim general obligatoriu pentru orice gutui.</p>`,
    ezutanKey: "aprítás"
  },
  { // 02
    key: "aprítás", num: "02", title: "Curățarea și mărunțirea gutuilor",
    mit: s => `<p>Înainte de prelucrare curăță temeinic gutuile, îndepărtează stratul pufos de la exterior, apoi mărunțește-le cu un zdrobitor potrivit${(["l","xl","xxl"].indexOf(s.quantityBucket) > -1) ? ` — la o cantitate de ${s.quantityLabel} se recomandă un zdrobitor industrial, potrivit pentru fructe tari` : ""}.</p>
<p>Scopul este ca pulpa extrem de tare să se desfacă bine, iar zahărul din fruct să devină accesibil pentru drojdie.</p>`,
    miert: `<p>Gutuile sunt fructe tari, cu pulpa compactă, chiar și când sunt complet coapte. Dacă ajung în vasul de fermentație în bucăți prea mari:</p>
<ul>
<li>fermentația poate porni mai greu;</li>
<li>zahărul din interiorul pulpei devine mai greu accesibil;</li>
<li>prelucrarea poate deveni mai neuniformă;</li>
<li>borhotul se va manipula mai greu.</li>
</ul>
<p>Suprafața gutuilor este acoperită cu un strat fin, pufos. Conform documentației oficiale a produsului Madarasi birspálinka, acesta trebuie îndepărtat înainte de prelucrare, deoarece în cantități mari poate da distilatului finit un caracter neplăcut, astringent sau înțepător.</p>`,
    hogyan: s => `<h4>1. Îndepărtarea stratului pufos</h4>
<ol>
<li>Spală fructele.</li>
<li>Îndepărtează stratul pufos cu o perie, prin frecare sau cu o lavetă curată.</li>
<li>Clătește fructele.</li>
<li>Verifică să nu fi rămas pe ele o cantitate importantă de puf.</li>
<li>Lasă-le să se scurgă.</li>
</ol>
<p>La cantități mai mari poate fi utilă folosirea unui utilaj alimentar potrivit pentru curățarea fructelor.</p>
<h4>2. Verificarea interiorului fructelor</h4>
<p>La nevoie, taie gutuile în jumătăți sau în sferturi, ca să le poți verifica interiorul: cotorul, colorările anormale ale pulpei, părțile putrede sau mucegăite și deteriorările interne. Îndepărtează părțile bolnave, mucegăite sau putrede.</p>
<p>Îndepărtarea completă a cotorului nu este o cerință generală — tehnologia Nagykunsági Birspálinka descrie zdrobirea gutuilor curate. Așadar, cotorul sănătos nu trebuie îndepărtat automat, însă părțile cu defecte sau mucegai în interior, da.</p>
<h4>3. Mărunțire și zdrobire</h4>
<ol>
<li>Taie gutuile curățate în bucăți mai mici, dacă este necesar.</li>
<li>Folosește un zdrobitor potrivit pentru prelucrarea fructelor tari.</li>
<li>Mărunțește fructele uniform și fin.</li>
<li>Urmărește o consistență păstoasă, ușor de amestecat.</li>
<li>Pune cât mai repede masa de gutui în vasul de fermentație.</li>
</ol>
<p>Scopul este desfacerea corespunzătoare a țesutului fructului și a pereților celulari.</p>` +
      ((s.followups.quinceFuzz || s.followups.quinceGrinding) ? `<p><b>Conform răspunsului tău:</b> ${[s.followups.quinceFuzz ? "stratul pufos — " + s.followups.quinceFuzz.toLowerCase() : "", s.followups.quinceGrinding ? "mărunțire — " + s.followups.quinceGrinding.toLowerCase() : ""].filter(Boolean).join("; ")}.</p>` : ""),
    mire: `<ul>
<li>Gutuile sunt extrem de tari, de aceea nu orice zdrobitor de fructe este potrivit pentru prelucrarea lor.</li>
<li>Nu încerca să zdrobești fructele cu forță mare, cu mâna sau cu un utilaj nepotrivit.</li>
<li>Zdrobirea trebuie să fie uniformă.</li>
<li>Îndepărtează cea mai mare parte a stratului pufos.</li>
<li>Îndepărtează părțile mucegăite și putrede din interior.</li>
<li>Verifică și defectele din cotor.</li>
<li>Verifică și curăță zdrobitorul înainte de fiecare utilizare.</li>
</ul>`,
    honnan: `<p>Gutuile pregătite corespunzător:</p>
<ul>
<li>sunt curate;</li>
<li>sunt curățate de stratul pufos;</li>
<li>sunt sănătoase și în interior;</li>
<li>sunt mărunțite corespunzător;</li>
<li>sunt păstoase sau zdrobite fin;</li>
<li>nu conțin părți putrede sau mucegăite;</li>
<li>se transferă ușor în recipientul de fermentație.</li>
</ul>`,
    ezutanKey: "cefreallag"
  },
  { // 03
    key: "cefreallag", num: "03", title: "Consistența potrivită a borhotului de gutui",
    mit: `<p>Verifică dacă din gutuile prelucrate a rezultat un borhot suficient de omogen și ușor de manipulat.</p>
<p>Din cauza conținutului ridicat de pectină al gutuilor este deosebit de important să nu rămână în vasul de fermentație o masă de fructe prea densă, greu de amestecat.</p>`,
    miert: `<p>Gutuile sunt fructe tari, extrem de bogate în pectină. Chiar și după o mărunțire corespunzătoare pot apărea:</p>
<ul>
<li>o consistență densă, păstoasă;</li>
<li>un borhot lipicios;</li>
<li>o masă greu de amestecat;</li>
<li>un mediu greu de pompat.</li>
</ul>
<p>Un borhot prea dens poate împiedica activitatea uniformă a drojdiei și poate îngreuna controlul temperaturii și prelucrarea ulterioară. De aceea, la gutui sunt deosebit de importante mărunțirea fină și descompunerea pectinei.</p>`,
    hogyan: s => `<ol>
<li>Verifică dacă gutuile au fost zdrobite suficient de fin.</li>
<li>Amestecă borhotul.</li>
<li>Verifică cât de omogenă este masa.</li>
<li>Verifică dacă borhotul poate fi pompat sau cel puțin amestecat ușor.</li>
<li>Dacă este excesiv de dens, ia în calcul folosirea unei enzime pectolitice potrivite.</li>
<li>Dacă este prea dens și după tratamentul enzimatic, ia în calcul adăugarea unei cantități potrivite de apă potabilă.</li>
<li>Dacă adaugi apă, notează întotdeauna cantitatea și ține cont că scade concentrația de zahăr.</li>
</ol>
<p>Documentația oficială a produsului Madarasi birspálinka permite adăugarea de apă potabilă pentru a obține consistența potrivită a borhotului. Aceasta nu înseamnă însă că orice borhot de gutui trebuie diluat automat.</p>` +
      (s.followups.quinceConsistency ? `<p><b>Conform răspunsului tău, consistența borhotului:</b> ${s.followups.quinceConsistency.toLowerCase()}${s.followups.quinceWater ? `; adăugare de apă — ${s.followups.quinceWater.toLowerCase()}${s.followups.quinceWaterAmount ? ` (${escapeHtml(s.followups.quinceWaterAmount)})` : ""}` : ""}.</p>` : ""),
    mire: `<ul>
<li>Borhotul prea dens se amestecă greu.</li>
<li>Un borhot prea subțire poate avea o concentrație naturală redusă de zahăr.</li>
<li>Adăugarea de apă influențează cantitatea de alcool care se poate forma.</li>
<li>Verifică consistența și după tratamentul enzimatic.</li>
<li>Nu adăuga automat cantități mari de apă.</li>
<li>Folosește exclusiv apă de calitate potabilă.</li>
<li>După adăugarea apei verifică din nou conținutul de zahăr și pH-ul borhotului.</li>
</ul>`,
    honnan: `<p>Borhotul de gutui potrivit:</p>
<ul>
<li>este zdrobit fin;</li>
<li>este omogen;</li>
<li>se amestecă bine;</li>
<li>este suficient de fluid;</li>
<li>nu conține bucăți mari, neprelucrate, de fructe;</li>
<li>se transferă corespunzător în vasul de fermentație.</li>
</ul>`,
    ezutanKey: "pektin"
  },
  { // 04
    key: "pektin", num: "04", title: "Ce este pectina și de ce este deosebit de importantă la gutui?",
    mit: "<p>Din cauza conținutului ridicat de pectină al borhotului de gutui, acordă o atenție deosebită descompunerii pectinei. Verifică consistența borhotului și alege un tratament enzimatic potrivit pentru pasta de fructe.</p>",
    miert: `<p>Pectina este una dintre componentele naturale ale peretelui celular al fructelor, iar în gutui cantitatea ei este deosebit de mare. Pectina:</p>
<ul>
<li>contribuie la structura tare a fructului;</li>
<li>leagă apa;</li>
<li>face borhotul dens și lipicios;</li>
<li>îngreunează extragerea sucului;</li>
<li>poate încetini prelucrarea pulpei;</li>
<li>poate îngreuna gestionarea borhotului în fermentație.</li>
</ul>
<p>Descompunerea corespunzătoare a pectinei poate face borhotul mai ușor de manipulat și poate ajuta la eliberarea zaharurilor și a substanțelor aromatice. Documentația oficială a produsului Nagykunsági Birspálinka menționează în mod expres folosirea unor enzime potrivite pentru eliberarea substanțelor aromatice și a zaharurilor și pentru descompunerea pectinei.</p>`,
    hogyan: s => `<ol>
<li>Verifică mai întâi consistența borhotului de gutui.</li>
<li>Alege un preparat enzimatic potrivit pentru tratarea gutuilor sau a fructelor tari, cu conținut ridicat de pectină.</li>
<li>Verifică activitatea enzimatică și domeniul de utilizare al produsului.</li>
<li>Stabilește dozajul potrivit pe baza prezentării actuale a producătorului.</li>
<li>Pregătește enzima conform indicațiilor producătorului.</li>
<li>Adaug-o în borhot.</li>
<li>Amestecă uniform.</li>
<li>Verifică schimbarea consistenței borhotului.</li>
</ol>
<p>Dacă o enzimă pectolitică are sau nu efect de reducere a metanolului depinde de compoziția enzimatică exactă — acest lucru trebuie verificat separat în documentația actuală a producătorului.</p>` +
      (s.followups.quincePectin ? `<p><b>Răspunsul tău:</b> folosirea enzimei pectolitice — ${s.followups.quincePectin.toLowerCase()}${s.followups.quincePectinDetail ? ` (${escapeHtml(s.followups.quincePectinDetail)})` : ""}.</p>` : ""),
    extra: {
      label: "Important: legătura dintre enzima pectolitică și metanol",
      text: `<p>Diferitele preparate pectolitice au activități enzimatice diferite. Unele activități pectolitice pot elibera metanol prin desfacerea legăturilor metil-esterice ale pectinei, iar alte enzime — de exemplu anumite pectin-liaze — funcționează printr-un mecanism diferit.</p>
<p>Conform cercetărilor științifice, folosirea unei pectin-liaze alese corespunzător poate reduce formarea metanolului la anumite borhoturi de gutui. Aceasta nu înseamnă însă că orice enzimă pectolitică din comerț are același efect — de aceea sunt importante tipul exact al preparatului enzimatic și documentația producătorului.</p>`
    },
    mire: `<ul>
<li>Din cauza conținutului ridicat de pectină al gutuilor, tratamentul enzimatic poate fi deosebit de util.</li>
<li>Nu adăuga automat o doză multiplă de enzimă.</li>
<li>Dozajul nu devine mai potrivit dacă folosești cât mai multă enzimă.</li>
<li>Preparatele diferite nu sunt interschimbabile.</li>
<li>Enzima pectolitică nu înlocuiește zdrobirea corespunzătoare.</li>
<li>Nu orice enzimă reduce conținutul de metanol.</li>
<li>Conținutul de metanol din distilatul finit poate fi verificat prin analize de laborator.</li>
</ul>`,
    honnan: `<p>După un tratament enzimatic corespunzător:</p>
<ul>
<li>vâscozitatea borhotului poate scădea;</li>
<li>amestecarea poate deveni mai ușoară;</li>
<li>masa de fructe poate deveni mai fluidă;</li>
<li>pulpa se poate desface mai ușor;</li>
<li>introducerea în vasul de fermentație și manipularea borhotului pot deveni mai ușoare.</li>
</ul>`,
    ezutanKey: "erjesztes_elokeszitese"
  },
  { // 05
    key: "erjesztes_elokeszitese", num: "05", title: "Pregătirea fermentației – pH, conținut de zahăr și temperatură",
    mit: `<p>Înainte de fermentație măsoară pH-ul și conținutul de substanță uscată al borhotului de gutui, verifică-i consistența și temperatura.</p>
<p>La gutui, pe lângă conținutul de pectină, este importantă și protecția corespunzătoare prin aciditate.</p>`,
    miert: `<p>Conținutul de zahăr al gutuilor nu este neapărat ridicat. Documentația oficială Nagykunsági Birspálinka menționează un conținut de substanță uscată de cel puțin 12 procente refractometrice și un conținut mediu de zahăr între 7 și 13%. Gradul de coacere și conținutul de zahăr potrivite sunt importante pentru formarea ulterioară a alcoolului.</p>
<p>pH-ul influențează activitatea drojdiei, stabilitatea microbiologică, riscul înmulțirii bacteriilor nedorite și capacitatea de păstrare a borhotului.</p>
<p>Documentația oficială a produsului Nagykunsági Birspálinka stabilește un pH optim al borhotului între <b>2,8 și 3,5</b>. Documentația Madarasi birspálinka aplică o valoare-țintă mai restrânsă, de aproximativ <b>3,0–3,2</b>. Acestea sunt valori tehnologice din anumite documentații de produs, nu reglaje obligatorii, valabile automat pentru orice borhot de gutui.</p>`,
    hogyan: s => `<h4>1. Măsurarea substanței uscate și a zahărului</h4>
<ol>
<li>Ia o probă reprezentativă.</li>
<li>Dacă este necesar, extrage sucul fructelor în mod corespunzător.</li>
<li>Măsoară valoarea refractometrică.</li>
<li>Notează rezultatul.</li>
</ol>
<p>Valoarea refractometrică nu este întotdeauna identică cu conținutul de zahăr fermentescibil pur, de aceea tratează valoarea măsurată ca informație tehnologică orientativă.</p>` +
      (numVal(s.followups.quinceBrix) !== null ? `<p><b>Măsurătoarea ta:</b> ${fmtNum(numVal(s.followups.quinceBrix))}% Brix.</p>` : "") + `
<h4>2. Măsurarea pH-ului</h4>
<p>Măsoară pH-ul borhotului cu un pH-metru calibrat. Tehnologia Nagykunság descrie un pH al borhotului între 2,8 și 3,5. Dacă pH-ul este corespunzător, nu adăuga automat acid.</p>` +
      (s.followups.quincePh ? `<p><b>Răspunsul tău:</b> ${quincePhText(s)}.</p>` : "") + `
<h4>3. Ajustarea acidității</h4>
<p>Dacă pH-ul măsurat este peste intervalul-țintă tehnologic ales, ia în calcul corectarea acidității.</p>
<ul>
<li>Folosește exclusiv acid de uz alimentar.</li>
<li>Pregătește acidul pe baza ghidului producătorului.</li>
<li>Adaugă în pași mici.</li>
<li>Amestecă după fiecare adăugare.</li>
<li>Repetă măsurarea pH-ului.</li>
</ul>
<p>Nu stabili automat cantitatea de acid doar pe baza masei fructelor.</p>
<h4>4. Verificarea temperaturii</h4>
<p>Tehnologia Nagykunsági Birspálinka descrie o fermentație dirijată la 18–22 °C, iar documentația Madarasi birspálinka la 16–22 °C. Ca reper general de pornire se recomandă <b>18–22 °C</b> — alege temperatura exactă în funcție de drojdie și de tehnologie.</p>
<h4>5. Pregătirea vasului de fermentație</h4>
<ul>
<li>Vasul trebuie să fie curat și potrivit pentru uz alimentar.</li>
<li>Nu umple complet vasul cu borhot.</li>
<li>Lasă suficient spațiu liber.</li>
<li>Asigură o evacuare corespunzătoare a gazelor.</li>
<li>Folosește o supapă de fermentație sau un sistem cu închidere cu apă.</li>
<li>Asigură evacuarea în siguranță a dioxidului de carbon.</li>
</ul>`,
    mire: `<ul>
<li>Măsoară întotdeauna pH-ul, nu-l aprecia după gust.</li>
<li>Valoarea refractometrică nu este automat identică cu conținutul de zahăr pur.</li>
<li>Calibrează pH-metrul.</li>
<li>Adaugă acidul treptat.</li>
<li>Nu folosi acizi de uz casnic sau de proveniență necunoscută.</li>
<li>Verifică temperatura și în interiorul borhotului.</li>
<li>Din cauza borhotului prea dens este deosebit de important să verifici dacă se poate amesteca.</li>
<li>Dacă ai adăugat apă, repetă măsurătorile.</li>
</ul>`,
    honnan: `<p>Pregătirea fermentației este corespunzătoare dacă:</p>
<ul>
<li>conținutul de substanță uscată este măsurat;</li>
<li>pH-ul este notat;</li>
<li>corectarea acidității este justificată sau nu este necesară;</li>
<li>temperatura borhotului este potrivită;</li>
<li>vasul este curat;</li>
<li>evacuarea gazelor este asigurată;</li>
<li>borhotul se amestecă corespunzător.</li>
</ul>`,
    ezutanKey: "fajeleszto_tapanyag"
  },
  { // 06
    key: "fajeleszto_tapanyag", num: "06", title: "Drojdie selecționată și nutrient pentru drojdie",
    mit: "<p>Pentru fermentarea borhotului de gutui alege o drojdie selecționată potrivită pentru borhoturi de fructe. La nevoie, completează aportul de nutrienți al drojdiei.</p>",
    miert: `<p>Din cauza compoziției gutuilor și a structurii lor tari, bogate în pectină, pregătirea corespunzătoare a fermentației este deosebit de importantă. Drojdia selecționată:</p>
<ul>
<li>poate ajuta la o pornire mai rapidă a fermentației;</li>
<li>poate face fermentația mai uniformă;</li>
<li>poate crește șansele ca zaharurile să fermenteze corespunzător;</li>
<li>poate contribui la un profil aromatic curat, fructat.</li>
</ul>
<p>Pentru buna funcționare a drojdiei este nevoie și de suficienți nutrienți. Descrierea tehnologică oficială Nagykunsági Birspálinka menționează în mod expres folosirea drojdiei presate sau uscate, precum și a sărurilor nutritive necesare drojdiei.</p>`,
    hogyan: `<h4>Folosirea drojdiei selecționate</h4>
<p>Alege o drojdie selecționată care, pe baza documentației actuale a producătorului, este potrivită pentru fermentarea borhotului de gutui. Fă întotdeauna rehidratarea pe baza ghidului actual al producătorului. Procesul general:</p>
<ol>
<li>Pregătește cantitatea de apă prescrisă.</li>
<li>Verifică-i temperatura.</li>
<li>Adaugă drojdia pe baza indicațiilor producătorului.</li>
<li>Las-o să se rehidrateze timpul necesar.</li>
<li>Evită o diferență mare de temperatură între borhot și soluția de drojdie.</li>
<li>Adaugă în borhot drojdia pregătită.</li>
<li>Amestecă uniform.</li>
</ol>
<h4>Folosirea nutrientului pentru drojdie</h4>
<p>Folosirea unui nutrient complex pentru drojdie poate fi justificată:</p>
<ul>
<li>la o materie primă cu un aport natural mai scăzut de nutrienți;</li>
<li>la un conținut mai ridicat de zahăr;</li>
<li>la o fermentație care pornește lent;</li>
<li>dacă au existat anterior probleme de fermentație;</li>
<li>dacă, pe baza analizei materiei prime, este necesară completarea.</li>
</ul>
<p>Stabilește întotdeauna dozajul și momentul adăugării pe baza documentației actuale a producătorului.</p>`,
    mire: `<ul>
<li>Nu adăuga automat cantități mari de nutrient.</li>
<li>Nu folosi o cantitate de drojdie la întâmplare.</li>
<li>Respectă indicațiile privind rehidratarea.</li>
<li>Evită diferențele bruște de temperatură.</li>
<li>Drojdia selecționată și nutrientul îndeplinesc roluri diferite.</li>
<li>Nu încerca să rezolvi problema borhotului dens adăugând mai multă drojdie.</li>
<li>Desfacerea corespunzătoare și descompunerea pectinei rămân importante.</li>
</ul>`,
    honnan: `<p>La o fermentație pregătită corespunzător:</p>
<ul>
<li>drojdia este rehidratată corespunzător;</li>
<li>drojdia este amestecată uniform în borhot;</li>
<li>temperatura este potrivită;</li>
<li>pH-ul este potrivit;</li>
<li>completarea nutrienților este justificată;</li>
<li>fermentația pornește treptat.</li>
</ul>`,
    ezutanKey: "mit_figyelj"
  },
  { // 07
    key: "mit_figyelj", num: "07", title: "La ce să fii atent în timpul fermentației?",
    mit: "<p>În timpul fermentației verifică zilnic temperatura, activitatea, mirosul, consistența și starea suprafeței borhotului de gutui.</p>",
    miert: `<p>Din cauza conținutului ridicat de pectină al gutuilor, borhotul poate rămâne dens și în timpul fermentației. Tratamentul enzimatic corespunzător și fermentația uniformă sunt importante pentru o prelucrare ușoară. Pe parcursul procesului:</p>
<ul>
<li>drojdia produce alcool și dioxid de carbon;</li>
<li>se formează căldură;</li>
<li>la suprafața borhotului se poate forma o căciulă de fructe;</li>
<li>activitatea fermentației se schimbă treptat;</li>
<li>conținutul de zahăr scade în mod continuu.</li>
</ul>
<p>Tehnologia Nagykunsági Birspálinka prevede, în timpul fermentației, verificarea temperaturii și menținerea ei constantă.</p>`,
    hogyan: `<p>Verifică zilnic următoarele:</p>
<ol>
<li><b>Temperatura:</b> măsoară temperatura interioară a borhotului. Tehnologia Nagykunság folosește o fermentație la 18–22 °C.</li>
<li><b>Activitatea de fermentație:</b> urmărește barbotarea, formarea bulelor, spumarea și suprafața borhotului.</li>
<li><b>Formarea căciulii:</b> dacă se formează un strat compact de fructe, verifică-i starea, la nevoie reamestecă-l igienic și cu grijă, urmărește ca părțile de fruct să fie în contact corespunzător cu lichidul și evită introducerea inutilă de aer.</li>
<li><b>Consistența borhotului:</b> urmărește dacă borhotul se amestecă mai ușor, dacă tratamentul enzimatic a funcționat corespunzător și dacă nu s-a format o consistență prea densă, lipicioasă.</li>
<li><b>Mirosul:</b> borhotul trebuie să aibă un miros curat, intens, caracteristic gutuilor și fermentației. Fii atent la mirosurile de oțet, de mucegai, de putregai sau la alte mirosuri neobișnuite.</li>
<li><b>pH-ul:</b> la nevoie, repetă măsurarea pH-ului.</li>
<li><b>Conținutul de zahăr:</b> urmărește evoluția fermentației printr-o măsurare adecvată. Într-un borhot în fermentație care conține alcool, refractometrul Brix nu oferă direct o valoare sigură a zahărului.</li>
<li><b>Notarea datelor:</b> ține un jurnal simplu de fermentație — data, temperatura, pH-ul, conținutul de zahăr sau zahărul rezidual, activitatea de fermentație, mirosul, starea căciulii, consistența borhotului, eventualele intervenții.</li>
</ol>`,
    mire: `<h4>Fermentație lentă sau care nu pornește</h4>
<p>Cauze posibile: temperatură nepotrivită; pH nepotrivit; pregătire incorectă a drojdiei; lipsa nutrienților; borhot excesiv de dens; desfacere insuficientă a fructelor.</p>
<h4>Borhotul nu devine mai fluid</h4>
<p>Cauze posibile: mărunțire nepotrivită; preparat enzimatic sau cantitate de enzimă nepotrivite; conținut prea mare de pectină; amestecare insuficientă. Verifică procesul de mărunțire și tratamentul enzimatic și nu adăuga automat din nou enzimă fără să verifici indicațiile producătorului.</p>
<h4>Spumare excesivă</h4>
<p>Verifică gradul de umplere al vasului, evacuarea gazelor și activitatea de fermentație. Folosește antispumant doar dacă este justificat, conform indicațiilor produsului.</p>
<h4>Miros de oțet sau de putregai</h4>
<p>Poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu alți auxiliari.</p>
<h4>Mucegăire</h4>
<p>Dacă observi mucegai, nu continua automat fermentația. Lotul necesită o evaluare de specialitate.</p>`,
    honnan: `<p>Borhotul de gutui care fermentează sănătos:</p>
<ul>
<li>are o activitate uniformă;</li>
<li>are temperatura controlată;</li>
<li>are un pH potrivit;</li>
<li>are o consistență ușor de manipulat;</li>
<li>are un miros curat, caracteristic gutuilor și fermentației;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>își reduce treptat conținutul de zahăr rezidual.</li>
</ul>`,
    ezutanKey: "honnan_kesz"
  },
  { // 08
    key: "honnan_kesz", num: "08", title: "De unde știi că fermentația s-a încheiat?",
    mit: "<p>Verifică dacă borhotul de gutui a fermentat cu adevărat complet. Nu te baza doar pe încetarea barbotării sau pe numărul de zile trecute de la începutul fermentației.</p>",
    miert: `<p>Încetarea barbotării nu dovedește singură fermentația completă. Se poate întâmpla ca:</p>
<ul>
<li>fermentația să fi încetinit;</li>
<li>temperatura borhotului să se fi schimbat;</li>
<li>evacuarea gazelor să nu fie corespunzătoare;</li>
<li>borhotul să conțină încă zahăr fermentescibil.</li>
</ul>
<p>Din cauza conținutului ridicat de pectină al gutuilor și a borhotului dens este deosebit de importantă verificarea corespunzătoare a fermentației. Punctele de control din documentația Nagykunsági Birspálinka: <b>conținut de alcool de 5–10% V/V</b> și <b>conținut de zahăr rezidual sub 5 g/litru</b>. Acestea sunt valori de control tehnologic ale acelei indicații geografice, nu cerințe generale obligatorii pentru orice borhot de gutui.</p>`,
    hogyan: `<ol>
<li>Observă dacă a încetat formarea activă a gazelor.</li>
<li>Verifică ce miros are borhotul.</li>
<li>Verifică dacă se mai simte un gust dulce pronunțat.</li>
<li>Fă o măsurare adecvată a zahărului rezidual.</li>
<li>Repetă măsurătoarea mai târziu, pentru a vedea dacă valoarea este stabilă.</li>
<li>Evaluează rezultatul împreună cu starea întregului borhot.</li>
</ol>
<p>Pentru verificarea zahărului rezidual folosește o metodă de laborator adecvată sau o altă metodă potrivită pentru un mediu de fermentație care conține alcool.</p>
<p><b>Important la instrumentele de măsură:</b> într-un borhot în fermentație care conține alcool, refractometrul Brix nu mai oferă direct o valoare sigură a zahărului rezidual. Refractometrul este potrivit în primul rând pentru estimarea conținutului de zahăr al materiei prime înainte de fermentație.</p>`,
    mire: `<ul>
<li>Încetarea barbotării nu este o dovadă suficientă.</li>
<li>Gustul dulce poate indica zahăr fermentescibil rămas.</li>
<li>Proba luată dintr-un borhot dens trebuie să fie reprezentativă.</li>
<li>Nu folosi o singură valoare măsurată pentru a evalua întregul lot.</li>
<li>Nu stabili aceeași durată de fermentație pentru orice borhot de gutui.</li>
<li>Fermentația gutuilor depinde de compoziția fructelor, de temperatură, de pH, de drojdie și de tratamentul enzimatic.</li>
</ul>
<p>Documentația Nagykunsági Birspálinka indică o durată optimă de fermentație de <b>10–30 de zile</b> — așadar fermentația borhotului de gutui poate fi mai lungă decât a multor alte fructe. Durata nu înlocuiește însă măsurarea care confirmă fermentația completă.</p>`,
    honnan: `<p>Fermentația completă poate fi indicată de:</p>
<ul>
<li>încetarea formării active a gazelor;</li>
<li>dispariția gustului dulce;</li>
<li>un conținut scăzut de zahăr rezidual;</li>
<li>rezultate stabile la măsurare;</li>
<li>un miros de fermentație curat, caracteristic gutuilor;</li>
<li>starea borhotului, verificată corespunzător.</li>
</ul>`,
    ezutanKey: "kierjedt"
  },
  { // 09
    key: "kierjedt", num: "09", title: "Borhot de gutui fermentat — ce urmează?",
    mit: "<p>Prelucrează borhotul de gutui fermentat cât mai repede și pregătește-l pentru distilare.</p>",
    miert: `<p>Borhotul fermentat nu mai are protecția microbiologică completă a fermentației active. Într-un borhot păstrat mult timp:</p>
<ul>
<li>pot porni procese de oxidare;</li>
<li>se pot înmulți bacteriile acetice;</li>
<li>aromele se pot deteriora;</li>
<li>pot apărea gusturi și mirosuri nedorite.</li>
</ul>
<p>Din cauza conținutului ridicat de pectină și a consistenței dense a borhotului de gutui, păstrarea corespunzătoare este deosebit de importantă. Documentația oficială a produsului Nagykunsági Birspálinka prevede distilarea cât mai rapidă a borhotului fermentat. Dacă distilarea întârzie, descrie o temperatură cât mai scăzută, folosirea închiderii cu apă, umplerea recipientelor pe cât posibil și folosirea unor recipiente certificate pentru uz alimentar.</p>`,
    hogyan: `<ol>
<li>Verifică dacă fermentația este completă.</li>
<li>Verifică conținutul de zahăr rezidual.</li>
<li>Verifică mirosul borhotului.</li>
<li>Verifică dacă borhotul este suficient de ușor de manipulat.</li>
<li>Pregătește instalația de distilare.</li>
<li>Prelucrează borhotul fermentat cât mai repede.</li>
<li>Dacă nu îl poți distila imediat, asigură condiții potrivite de păstrare.</li>
<li>Folosește un vas de uz alimentar, bine închis.</li>
<li>Limitează pătrunderea aerului.</li>
<li>Urmărește o temperatură de păstrare scăzută și stabilă.</li>
<li>Verifică regulat starea borhotului păstrat.</li>
</ol>`,
    mire: `<ul>
<li>Nu lăsa borhotul fermentat mult timp într-un vas deschis.</li>
<li>Nu-l păstra la loc cald.</li>
<li>Evită introducerea inutilă de aer.</li>
<li>Nu te baza exclusiv pe încetarea barbotării.</li>
<li>Nu păstra mult timp borhotul înainte de distilare.</li>
<li>Verifică și înainte de păstrare dacă borhotul dens de gutui se manipulează ușor.</li>
<li>Dacă simți un miros de oțet, de putregai sau de mucegai, nu considera automat că borhotul este corespunzător.</li>
</ul>`,
    honnan: `<p>Borhotul de gutui pregătit pentru distilare:</p>
<ul>
<li>este fermentat corespunzător;</li>
<li>are un conținut scăzut de zahăr rezidual;</li>
<li>are un miros de fermentație curat, intens, caracteristic gutuilor;</li>
<li>nu este mucegăit;</li>
<li>nu are un miros puternic de oțet sau de putregai;</li>
<li>este închis corespunzător și păstrat corect;</li>
<li>se manipulează și se prelucrează ușor.</li>
</ul>`,
    ezutanKey: null
  }
];

function quinceProblemBlock(s) {
  const p = s.problem, f = s.followups;
  if (!p || p === "nincs" || p === "egyeb") return null;
  const titles = {
    daralas: "Nu poți zdrobi corespunzător gutuile",
    suru: "Borhotul tău de gutui este prea dens, lipicios",
    folyosodik: "Borhotul nu se fluidizează",
    nemindul: "Fermentația nu pornește",
    megallt: "Fermentația s-a oprit",
    bunda: "S-a format o căciulă groasă deasupra borhotului",
    belso: "Interiorul gutuilor este mucegăit sau cu defecte",
    fanyar: "Gust neplăcut, astringent sau înțepător",
    habzik: "Borhotul tău de gutui face prea multă spumă",
    szag: "Borhotul tău de gutui are un miros ciudat",
    nemtudomkesz: "Nu știi dacă a fermentat complet"
  };
  if (!titles[p]) return null;
  let checks = [], g = [];
  const band = quincePhBand(s);

  if (p === "daralas") {
    checks = [
      `Zdrobitor: <b>${nv(f.quinceGrinding)}</b>`,
      `Mărimea bucăților: <b>${nv(f.quincePieces)}</b>`,
      `Tărie: <b>${nv(f.quinceHardness)}</b>`,
      `Zdrobitor industrial disponibil: <b>${nv(f.quinceIndustrial)}</b>`
    ];
    g.push("Cauze posibile: zdrobitor nepotrivit, bucăți de fructe prea mari, pregătire necorespunzătoare, precum și tăria naturală a gutuilor.");
    if (f.quincePieces === "Încerc să le zdrobesc întregi" || f.quincePieces === "Le tai în jumătăți") g.push("Taie gutuile în bucăți mai mici — cel puțin în sferturi — înainte de zdrobire.");
    if (quinceBadGrinding(s)) g.push("Nu încerca să forțezi zdrobirea cu mâna sau cu un utilaj care nu este făcut pentru asta: este nevoie de un utilaj potrivit pentru prelucrarea fructelor tari.");
    if (f.quinceIndustrial === "Da") g.push("Dacă ai posibilitatea să folosești un zdrobitor industrial sau de putere mai mare, profită de ea — la gutui contează mult.");
    g.push("Urmărește o consistență fină, omogenă.");
  }

  else if (p === "suru") {
    checks = [
      `Mărunțire: <b>${nv(f.quinceGrinding)}</b>`,
      `Enzimă pectolitică: <b>${nv(f.quincePectin)}${f.quincePectinDetail ? " — " + escapeHtml(f.quincePectinDetail) : ""}</b>`,
      `Adăugare de apă: <b>${nv(f.quinceWater)}${f.quinceWaterAmount ? " — " + escapeHtml(f.quinceWaterAmount) : ""}</b>`,
      `Cât de ușor se amestecă: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("Cauze posibile: conținut natural ridicat de pectină, mărunțire nepotrivită, tratament enzimatic insuficient, prea puțin lichid în borhot.");
    g.push("Verifică calitatea mărunțirii.");
    if (f.quincePectin !== "Da") g.push("Analizează folosirea unei enzime pectolitice potrivite, cu dozajul indicat de producător (capitolul 04).");
    else g.push("Ai folosit deja enzimă pectolitică — nu adăuga automat mai mult; verifică indicațiile produsului și condițiile de aplicare.");
    g.push("Dacă este prea dens și după tratamentul enzimatic, poți lua în calcul adăugarea de apă potabilă — în cantitate controlată, notată. Apa reduce concentrația de zahăr, de aceea măsoară apoi din nou conținutul de zahăr și pH-ul.");
    g.push("Nu adăuga automat cantități mari de enzimă sau de apă.");
  }

  else if (p === "folyosodik") {
    checks = [
      `Enzimă pectolitică: <b>${nv(f.quincePectin)}${f.quincePectinDetail ? " — " + escapeHtml(f.quincePectinDetail) : ""}</b>`,
      `Când ai adăugat-o: <b>${nv(f.pectinWhen)}</b>`,
      `Temperatura la tratament: <b>${nv(f.pectinTemp)}</b>`,
      `Amestecare: <b>${nv(f.pectinMixed)}</b>`
    ];
    g.push("Cauze posibile: activitate enzimatică sau dozaj nepotrivite, bucăți de fructe prea mari, amestecare insuficientă sau conținut foarte ridicat de pectină.");
    if (f.quincePectin === "Nu" || f.pectinWhen === "Nu am adăugat") g.push("Nu ai folosit enzimă pectolitică — din cauza conținutului ridicat de pectină al gutuilor, aceasta poate fi cauza (capitolul 04).");
    if (f.pectinWhen === "Astăzi") g.push("Ai adăugat enzima astăzi — are nevoie de timp ca să acționeze; așteaptă timpul de acțiune din prezentarea produsului.");
    if (f.pectinMixed === "Parțial" || f.pectinMixed === "Nu") g.push("Enzima trebuie amestecată uniform în întreaga cantitate de borhot.");
    if (f.pectinTemp === "Sub 18 °C") g.push("Într-un borhot rece, enzima poate acționa mai lent — verifică în prezentarea produsului temperatura de aplicare.");
    g.push("Verifică prezentarea enzimei și condițiile de aplicare. Nu adăuga automat o nouă cantitate.");
  }

  else if (p === "nemindul") {
    checks = [
      `Când a fost făcut borhotul: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${quincePhText(s)}</b>`,
      `Drojdie selecționată: <b>${nv(f.diagYeast)}</b>`,
      `Nutrient pentru drojdie: <b>${nv(f.diagNutrient)}</b>`,
      `Consistența borhotului: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("Cauze posibile: temperatură sau pH nepotrivite, problemă la pregătirea drojdiei, lipsa nutrienților, borhot prea dens sau desfacere insuficientă a fructelor.");
    g.push("Fără date măsurate, nu adăuga automat din nou drojdie sau nutrient.");
    if (f.diagTemp === "Sub 18 °C") g.push("Borhotul tău are sub 18 °C — tehnologia Nagykunság descrie o fermentație la 18–22 °C.");
    if (band === "high") g.push("pH-ul este peste 3,5 — protecția prin aciditate nu este corespunzătoare; dacă este justificat, se poate lua în calcul o corectare treptată a acidității.");
    if (band === "low") g.push("pH-ul este sub 2,8 — mediul prea acid poate împiedica activitatea drojdiei.");
    if (band === null) g.push("Măsoară pH-ul borhotului cu un pH-metru calibrat.");
    if (quinceVeryThick(s)) g.push("Borhotul este foarte dens — doar acest lucru poate împiedica activitatea uniformă a drojdiei. Nu încerca să rezolvi problema densității cu mai multă drojdie (capitolele 03–04).");
    if (f.diagYeast === "Da, dar fără rehidratare") g.push("Drojdia selecționată trebuie rehidratată conform ghidului actual al producătorului.");
    if (f.diagYeast === "Nu") g.push("Nu ai folosit drojdie selecționată — pentru o pornire mai controlată se recomandă o drojdie selecționată potrivită pentru borhot de fructe.");
  }

  else if (p === "megallt") {
    checks = [
      `Pornirea fermentației: <b>${nv(f.diagStart)}</b>`,
      `De cât timp nu există activitate: <b>${nv(f.diagDays)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `pH: <b>${quincePhText(s)}</b>`,
      `Gust dulce: <b>${nv(f.diagSweet)}</b>`,
      `Zahăr rezidual: <b>${nv(f.diagSugar)}</b>`,
      `Enzimă pectolitică: <b>${nv(f.quincePectin)}</b>`
    ];
    g.push("Verifică temperatura, pH-ul, consistența borhotului și zahărul rezidual. Nu adăuga automat din nou drojdie sau enzimă.");
    if (f.diagTemp === "Sub 18 °C" || f.diagTemp === "Peste 22 °C") g.push("Temperatura este în afara reperului de 18–22 °C — acest lucru poate încetini sau opri fermentația.");
    if (band === "low") g.push("pH-ul este sub 2,8 — cauza poate fi și mediul prea acid.");
    if (f.quincePectin === "Nu") g.push("Nu ai folosit enzimă pectolitică — dacă borhotul este dens, și pulpa care se desface greu poate încetini fermentația.");
    if (f.diagSweet === "Nu" && f.diagSugar === "Da, este scăzut") g.push("Nu este dulce, iar zahărul rezidual este scăzut — este posibil ca borhotul să fi fermentat deja complet (capitolul 08).");
    if (f.diagSugar === "Nu am măsurat") g.push("Măsoară zahărul rezidual printr-o metodă potrivită pentru un mediu alcoolic. Refractometrul Brix nu oferă aici o valoare sigură.");
    g.push("Nu uita: fermentația gutuilor poate dura mai mult — documentația Nagykunság indică 10–30 de zile.");
  }

  else if (p === "bunda") {
    checks = [
      `Grosimea stratului: <b>${nv(f.bundaThick)}</b>`,
      `De când se află la suprafață: <b>${nv(f.bundaSince)}</b>`,
      `Frecvența amestecării: <b>${nv(f.bundaStir)}</b>`,
      `Activitatea de fermentație: <b>${nv(f.bundaActivity)}</b>`
    ];
    g.push("Verifică stratul de la suprafață, la nevoie reamestecă-l igienic și cu grijă și evită introducerea inutilă de aer.");
    if (f.bundaStir === "Mai rar" || f.bundaStir === "Încă nu l-am amestecat") g.push("Ai amestecat rar sau deloc — nu lăsa stratul de la suprafață să rămână separat mult timp.");
    if (f.bundaThick === "Strat uscat, tare") g.push("Înainte de a reamesteca o căciulă uscată, examineaz-o atent și miroase-o. Dacă observi mucegai sau miros de putregai, nu o reamesteca: lotul necesită o evaluare de specialitate.");
    g.push("Verifică mirosul și starea borhotului.");
  }

  else if (p === "belso") {
    checks = [
      `Ai tăiat fructele: <b>${nv(f.quinceCut)}</b>`,
      `Mucegai în jurul cotorului: <b>${nv(f.quinceCoreMold)}</b>`,
      `Colorări anormale în pulpă: <b>${nv(f.quinceFleshSpot)}</b>`,
      `Cantitatea afectată: <b>${nv(f.quinceAffected)}</b>`
    ];
    if (f.quinceCut === "Nu" || f.quinceCut === "Câteva") g.push("Taie fructele și verifică-le interiorul — mucegaiul din jurul cotorului nu se vede din exterior.");
    g.push("Îndepărtează părțile mucegăite și putrede.");
    if (f.quinceCoreMold === "Da" || f.quinceFleshSpot === "Da") g.push("Nu prelucra fructele grav afectate.");
    if (f.quinceAffected === "O parte importantă a lotului") g.push("<b>O parte importantă a lotului este afectată:</b> posibilitatea de a folosi o astfel de materie primă trebuie evaluată separat de un specialist, înainte de a face orice cu ea.");
    g.push("Nu încerca să maschezi defectul cu aditivi.");
  }

  else if (p === "fanyar") {
    checks = [
      `Îndepărtarea stratului pufos: <b>${nv(f.quinceFuzz)}</b>`,
      `Puf în borhot: <b>${nv(f.quinceFuzzAmount)}</b>`,
      `Părți mucegăite / putrede: <b>${nv(f.quinceBadParts)}</b>`
    ];
    g.push("Cauze posibile: cantitate mare de puf în borhot, fructe cu defecte sau mucegai în interior ori pregătire necorespunzătoare a materiei prime.");
    if (f.quinceFuzz === "Nu le-am curățat" || f.quinceFuzz === "L-am îndepărtat parțial" || f.quinceFuzzAmount === "O cantitate importantă") g.push("În cantități mari, stratul pufos poate da un caracter neplăcut, astringent sau înțepător — de aceea documentația Madaras prevede îndepărtarea lui. Data viitoare curăță temeinic fructele.");
    if (f.quinceBadParts === "Da, câteva" || f.quinceBadParts === "Da, multe") g.push("În materia primă au existat și părți mucegăite sau putrede — verifică starea lotului; la un lot puternic afectat este necesară o evaluare de specialitate.");
    g.push("Nu încerca să maschezi automat defectul de gust cu un aditiv suplimentar.");
  }

  else if (p === "habzik") {
    checks = [
      `Spațiu liber în recipient: <b>${nv(f.foamSpace)}</b>`,
      `De când face spumă: <b>${nv(f.foamSince)}</b>`,
      `Intensitatea fermentației: <b>${nv(f.foamIntensity)}</b>`,
      `Evacuarea gazelor: <b>${nv(f.foamGas)}</b>`
    ];
    g.push("Verifică gradul de umplere al recipientului și evacuarea gazelor.");
    if (f.foamSpace === "10–20%" || f.foamSpace === "Mai puțin de 10%") g.push("Ai lăsat puțin spațiu liber — spuma are nevoie de suficient loc în recipient.");
    if (f.foamGas === "Nu, a intrat spumă în supapă / s-a înfundat") g.push("Evacuarea gazelor nu funcționează corespunzător — rezolvă imediat acest lucru.");
    if (f.foamIntensity === "Foarte intensă") g.push("La o fermentație foarte intensă verifică și temperatura (18–22 °C).");
    g.push("Folosește antispumant doar dacă este justificat, conform indicațiilor produsului.");
  }

  else if (p === "szag") {
    checks = [`Natura mirosului: <b>${nv(f.smellType)}</b>`];
    const map = {
      "De oțet": "Caracterul de oțet poate indica o problemă de calitate. Nu încerca să o rezolvi automat cu un alt auxiliar — redu introducerea de aer, verifică închiderea și starea căciulii.",
      "De putregai": "În cazul unui miros de putregai nu recomandăm alți auxiliari: lotul necesită o evaluare de specialitate.",
      "Sulfuros, ca de ouă stricate": "Mirosul sulfuros poate avea legătură și cu stresul drojdiei, și cu lipsa nutrienților. Verifică temperatura, pH-ul și aportul de nutrienți — nu doza automat, fără măsurare.",
      "De solvent": "Mirosul de solvent poate indica o temperatură de fermentație prea ridicată sau microorganisme nedorite. Verifică temperatura (18–22 °C) și igiena.",
      "Altceva": "Dacă natura mirosului nu este clară, urmărește regulat evoluția timp de câteva zile și noteaz-o."
    };
    g.push(map[f.smellType] || "Merită să observi mai atent natura mirosului.");
  }

  else if (p === "nemtudomkesz") {
    checks = [
      `Barbotare: <b>${nv(f.doneBubbling)}</b>`,
      `Gust dulce: <b>${nv(f.doneSweet)}</b>`,
      `Măsurarea zahărului rezidual: <b>${nv(f.doneSugar)}</b>`,
      `Durata fermentației: <b>${nv(f.doneStart)}</b>`,
      `Temperatură: <b>${nv(f.diagTemp)}</b>`,
      `Consistența borhotului: <b>${nv(f.quinceConsistency)}</b>`
    ];
    g.push("Verifică fermentația completă cu date de măsurare adecvate, nu doar după barbotare sau după zilele trecute.");
    if (f.doneStart === "De mai puțin de 10 zile") g.push("Fermentația gutuilor poate dura mai mult — documentația Nagykunság indică o durată optimă de fermentație de 10–30 de zile. Este un reper, nu înlocuiește măsurarea.");
    if (f.doneBubbling === "Da, regulat") g.push("Vasul încă barbotează regulat — probabil fermentația este încă activă.");
    if (f.doneSweet === "Da") g.push("Gustul dulce indică zahăr fermentescibil rămas — probabil nu este încă gata.");
    if (f.doneSugar === "Da, este încă ridicat") g.push("Zahărul rezidual măsurat este încă ridicat — nu începe distilarea. Reperul Nagykunság: sub 5 g/litru.");
    if (f.doneSugar === "Nu am măsurat") g.push("Măsoară zahărul rezidual printr-o metodă potrivită pentru un mediu alcoolic; refractometrul Brix nu este sigur aici.");
    if (quinceThick(s)) g.push("La un borhot dens ai grijă în mod deosebit să iei o probă reprezentativă.");
    if (f.doneSugar === "Da, este scăzut" && f.doneSweet === "Nu" && f.doneBubbling === "Nu") g.push("Semnele, luate împreună, indică fermentația completă — dacă măsurătoarea este stabilă, te poți pregăti pentru distilare (capitolul 09).");
  }

  return { title: titles[p], checks, guidance: g.map(x => `<p>${x}</p>`).join("") };
}

function quinceNotices(s) {
  const f = s.followups, out = [];
  if (f.quinceFuzz === "Nu le-am curățat" || f.quinceFuzz === "L-am îndepărtat parțial") out.push({ tone: "warn", title: "⚠️ Stratul pufos nu este îndepărtat (complet)",
    text: "Stratul pufos de pe suprafața gutuilor poate da distilatului finit, în cantități mari, un caracter neplăcut, astringent sau înțepător. Înainte de prelucrare spală fructele și îndepărtează puful cu o perie sau prin frecare (capitolul 02)." });
  if (f.quinceInterior === "Nu am tăiat fructele" || f.quinceInterior === "Nu știu") out.push({ tone: "info", title: "Verifică interiorul gutuilor",
    text: "Mucegaiul din jurul cotorului nu se vede din exterior. Taie câteva fructe și îndepărtează părțile cu defecte sau mucegai în interior. Cotorul sănătos nu trebuie îndepărtat." });
  if (quinceBadGrinding(s)) out.push({ tone: "info", title: "Este nevoie de un zdrobitor pentru fructe tari",
    text: "Gutuile sunt extrem de tari, de aceea se desfac greu cu mâna sau cu un utilaj nepotrivit. Consistența fină, păstoasă, se obține tăindu-le în bucăți mai mici și folosind un zdrobitor potrivit pentru fructe tari." });
  if (quinceVeryThick(s)) out.push({ tone: "info", title: "Borhot foarte dens — descompunerea pectinei și diluare controlată",
    text: (f.quincePectin === "Da" ? "Ai folosit deja enzimă pectolitică — verifică timpul de acțiune și condițiile de aplicare din prezentarea produsului înainte de a adăuga o nouă doză. " : "Din cauza conținutului ridicat de pectină al gutuilor, ca prim pas se recomandă folosirea unei enzime pectolitice potrivite, conform indicațiilor producătorului. ") +
      "Dacă este prea dens și după tratamentul enzimatic, este posibilă și adăugarea unei cantități controlate de apă potabilă (documentația Madaras permite acest lucru) — notează cantitatea și măsoară apoi din nou conținutul de zahăr și pH-ul." });
  if (quinceWaterAdded(s)) out.push({ tone: "info", title: "Ai adăugat apă în borhot",
    text: (f.quinceWaterAmount ? `Cantitatea introdusă: ${escapeHtml(f.quinceWaterAmount)}. ` : "") + "Adăugarea de apă reduce concentrația de zahăr a borhotului și influențează randamentul în alcool — de aceea conținutul de zahăr și pH-ul trebuie verificate din nou. Folosește exclusiv apă de calitate potabilă și nu adăuga automat cantități mari." });
  if (f.quinceConsistency === "Prea subțire") out.push({ tone: "info", title: "Borhotul este prea subțire",
    text: "Un borhot prea subțire poate avea o concentrație naturală redusă de zahăr. Verifică dacă nu a avut loc o diluare inutilă și măsoară conținutul de zahăr." });
  if (f.quincePectin === "Da" && !quinceVeryThick(s)) out.push({ tone: "info", title: "Ai folosit deja enzimă pectolitică",
    text: (f.quincePectinDetail ? `Date introduse: ${escapeHtml(f.quincePectinDetail)}. ` : "") + "Nu adăuga automat o doză multiplă — dozajul nu devine mai potrivit dacă folosești cât mai multă enzimă. Efectul asupra metanolului depinde de tipul enzimei." });
  const band = quincePhBand(s);
  const phv = numVal(f.quincePhValue);
  if (band && ["nemindul", "megallt"].indexOf(s.problem) === -1) {
    const head = phv !== null ? `pH măsurat: ${fmtNum(phv)}` : "pH-ul borhotului";
    if (band === "ok") out.push({ tone: "info", title: head, text: "Valoarea se află în intervalul Nagykunsági Birspálinka de 2,8–3,5 (documentația Madaras aplică o țintă mai restrânsă, de aproximativ 3,0–3,2). În acest caz nu mai este nevoie de acid." });
    if (band === "high") out.push({ tone: "info", title: head + " — peste 3,5", text: "Această valoare este peste intervalul Nagykunság (2,8–3,5). Repetă măsurătoarea și, dacă este justificat, poți lua în calcul o corectare treptată a acidității cu un acid de uz alimentar, măsurând din nou după fiecare pas." });
    if (band === "low") out.push({ tone: "info", title: head + " — sub 2,8", text: "Această valoare este sub intervalul Nagykunság (2,8–3,5). Nu mai adăuga acid și verifică dacă pH-metrul este calibrat." });
  }
  const brix = numVal(f.quinceBrix);
  if (brix !== null) out.push({ tone: "info", title: `Valoare măsurată: ${fmtNum(brix)}% Brix`,
    text: "În documentația Nagykunsági Birspálinka apare un conținut de substanță uscată de cel puțin 12 procente refractometrice — aceasta este cerința acelei documentații, nu un minim general. " +
      (brix < 12 ? "Valoarea măsurată este mai mică. " : "") + "Valoarea refractometrică nu este automat identică cu conținutul de zahăr fermentescibil pur și se referă doar la starea dinainte de fermentație." + (quinceWaterAdded(s) ? " Dacă măsurătoarea a fost făcută înainte de adăugarea apei, repet-o." : "") });
  if (s.condition === "eretlen" && ["starting", "prep", "nemtudom"].indexOf(s.stage) > -1) out.push({ tone: "info", title: "Coacere ulterioară",
    text: "La gutuile încă necoapte ia în calcul coacerea ulterioară într-un loc răcoros și curat. Conform documentației Madaras, la nevoie aceasta poate dura chiar și 5 zile — nu este o durată obligatorie." });
  if (s.stage === "ferjed" && ["nemtudomkesz", "megallt", "bunda"].indexOf(s.problem) === -1) out.push({ tone: "info", title: "Fermentația gutuilor poate dura mai mult",
    text: "Documentația Nagykunság indică o durată optimă de fermentație de 10–30 de zile. Urmărește căciula și consistența borhotului și verifică fermentația completă cu date măsurate." });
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
  { t: "Nagykunsági Birspálinka – documentația tehnică oficială", u: "https://gi.kormany.hu/download/f/b7/91000/20161013_Nagykuns%C3%A1gi%20BIRS%20p%C3%A1linka%20term%C3%A9kle%C3%ADr%C3%A1s%20m%C3%B3dos%C3%ADtott%20%28Szicsek%29%20-jav.pdf" },
  { t: "Nagykunsági Birspálinka – descrierea oficială a produsului, Comisia Europeană", u: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv%3AOJ.C_.2021.184.01.0019.01.ENG" },
  { t: "Madarasi Birspálinka – documentația tehnică oficială, Comisia Europeană", u: "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52021XC0531%2802%29" },
  { t: "Changes in Physicochemical and Bioactive Properties of Quince (Cydonia oblonga Mill.) and Its Products (2023)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10096434/" },
  { t: "Methanol Mitigation during Manufacturing of Fruit Spirits with Special Consideration of Novel Coffee Cherry Spirits (2021)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8125215/" },
  { t: "Bükkábrányi Birsültetvény (plantație de gutui) – Prepararea pas cu pas a pălincii de gutui", u: "https://birs.hu/birs-palinka-keszitese-lepesrol-lepesre/" }
];

/* Gyümölcsspecifikus extra probléma-opciók az "Egyéb" elé */
function problemOptionsFor() {
  const extra = mod().extraProblems || [];
  const base = PROBLEM_OPTIONS.filter(o => o.id !== "egyeb");
  return base.concat(extra, PROBLEM_OPTIONS.filter(o => o.id === "egyeb"));
}

const MODULES = {
  apple: {
    icon: "🍎", gen: "merelor", acc: "merele", ins: "mere", adj: "de mere",
    conditionQ: "În ce stare sunt merele?",
    conditionOptions: APPLE_CONDITION_OPTIONS,
    chapters: APPLE_CHAPTERS,
    buildFollowups: (s, pid) => (APPLE_PROBLEM_FOLLOWUPS[pid] ? APPLE_PROBLEM_FOLLOWUPS[pid].slice() : []).concat(s.stage === "cefrekesz" ? [APPLE_CEFREALLAG_FOLLOWUP] : []),
    problemBlock: appleProblemBlock,
    notices: () => [],
    focusExtra: () => {},
    sources: []
  },
  pear: {
    icon: "🍐", gen: "perelor", acc: "perele", ins: "pere", adj: "de pere",
    conditionQ: "În ce stare sunt perele?",
    conditionOptions: PEAR_CONDITION_OPTIONS,
    chapters: PEAR_CHAPTERS,
    buildFollowups: pearBuildFollowups,
    problemBlock: pearProblemBlock,
    notices: pearNotices,
    focusExtra: pearFocusExtra,
    sources: PEAR_SOURCES
  },
  plum: {
    icon: "🟣", gen: "prunelor", acc: "prunele", ins: "prune", adj: "de prune",
    conditionQ: "În ce stare sunt prunele?",
    conditionOptions: PLUM_CONDITION_OPTIONS,
    chapters: PLUM_CHAPTERS,
    buildFollowups: plumBuildFollowups,
    problemBlock: plumProblemBlock,
    notices: plumNotices,
    focusExtra: plumFocusExtra,
    sources: PLUM_SOURCES,
    extraProblems: [{ label: "Sâmburii nu au fost scoși corespunzător", id: "magozas" }]
  },
  apricot: {
    icon: "🟠", gen: "caiselor", acc: "caisele", ins: "caise", adj: "de caise",
    conditionQ: "În ce stare sunt caisele?",
    conditionOptions: APRICOT_CONDITION_OPTIONS,
    chapters: APRICOT_CHAPTERS,
    buildFollowups: apricotBuildFollowups,
    problemBlock: apricotProblemBlock,
    notices: apricotNotices,
    focusExtra: apricotFocusExtra,
    sources: APRICOT_SOURCES,
    extraProblems: [{ label: "Caisele se înmoaie sau se strică prea repede", id: "puhul" }, { label: "Sâmburii nu au fost scoși corespunzător", id: "magozas" }]
  },
  cherry: {
    icon: "🔴", gen: "vișinelor", acc: "vișinele", ins: "vișine", adj: "de vișine",
    conditionQ: "În ce stare sunt vișinele?",
    conditionOptions: CHERRY_CONDITION_OPTIONS,
    chapters: CHERRY_CHAPTERS,
    buildFollowups: cherryBuildFollowups,
    problemBlock: cherryProblemBlock,
    notices: cherryNotices,
    focusExtra: cherryFocusExtra,
    sources: CHERRY_SOURCES,
    extraProblems: [
      { label: "Borhotul este prea acid", id: "savas" },
      { label: "pH-ul borhotului este prea mare", id: "phmagas" },
      { label: "S-a format o căciulă groasă deasupra borhotului", id: "bunda" },
      { label: "Sâmburii nu au fost scoși corespunzător", id: "magozas" }
    ]
  },
  sweet: {
    icon: "🍒", gen: "cireșelor", acc: "cireșele", ins: "cireșe", adj: "de cireșe",
    conditionQ: "În ce stare sunt cireșele?",
    conditionOptions: SWEET_CONDITION_OPTIONS,
    chapters: SWEET_CHAPTERS,
    buildFollowups: sweetBuildFollowups,
    problemBlock: sweetProblemBlock,
    notices: sweetNotices,
    focusExtra: sweetFocusExtra,
    sources: SWEET_SOURCES,
    extraProblems: [
      { label: "Conținutul de zahăr al borhotului este scăzut", id: "cukoralacsony" },
      { label: "pH-ul borhotului este prea mare", id: "phmagas" },
      { label: "Borhotul este prea acid", id: "savas" },
      { label: "S-a format o căciulă groasă deasupra borhotului", id: "bunda" },
      { label: "Sâmburii nu au fost scoși corespunzător", id: "magozas" }
    ]
  },
  grape: {
    icon: "🍇", gen: "strugurilor", acc: "strugurii", ins: "struguri", adj: "de struguri", planWord: "borhot de struguri",
    conditionQ: "În ce stare sunt strugurii?",
    conditionOptions: GRAPE_CONDITION_OPTIONS,
    chapters: GRAPE_CHAPTERS,
    buildFollowups: grapeBuildFollowups,
    problemBlock: grapeProblemBlock,
    notices: grapeNotices,
    focusExtra: grapeFocusExtra,
    sources: GRAPE_SOURCES,
    extraProblems: [
      { label: "Conținutul de zahăr al strugurilor este scăzut", id: "cukoralacsony" },
      { label: "pH-ul borhotului este prea mare", id: "phmagas" },
      { label: "Borhotul este prea acid", id: "savas" },
      { label: "Borhotul conține prea multe părți solide", id: "szilard" },
      { label: "S-a format o căciulă groasă deasupra borhotului", id: "bunda" },
      { label: "A apărut un gust ierbos sau amar", id: "keseru" }
    ]
  },
  quince: {
    icon: "🌳", gen: "gutuilor", acc: "gutuile", ins: "gutui", adj: "de gutui", planWord: "borhot de gutui",
    conditionQ: "În ce stare sunt gutuile?",
    conditionOptions: QUINCE_CONDITION_OPTIONS,
    chapters: QUINCE_CHAPTERS,
    buildFollowups: quinceBuildFollowups,
    problemBlock: quinceProblemBlock,
    notices: quinceNotices,
    focusExtra: quinceFocusExtra,
    sources: QUINCE_SOURCES,
    extraProblems: [
      { label: "Nu pot zdrobi corespunzător gutuile", id: "daralas" },
      { label: "Borhotul nu se fluidizează", id: "folyosodik" },
      { label: "S-a format o căciulă groasă deasupra borhotului", id: "bunda" },
      { label: "Interiorul gutuilor este mucegăit sau cu defecte", id: "belso" },
      { label: "Gust neplăcut, astringent sau înțepător", id: "fanyar" }
    ]
  }
};

/* =========================================================
   KÉRDÉSEK (gyümölcsfüggő szövegekkel)
   ========================================================= */
const FRUITS = ["🍎 Mere","🍐 Pere","🟣 Prune","🟠 Caise","🔴 Vișine","🍒 Cireșe","🍇 Struguri","🌳 Gutui"];

const QUESTIONS = [
  {
    tag: "Fructe", text: "Din ce fructe prepari borhotul?",
    options: FRUITS.map(f => ({ label: f, apply: s => {
      s.fruitLabel = f;
      s.fruit = f.indexOf("Mere") > -1 ? "apple" : (f.indexOf("Pere") > -1 ? "pear" : (f.indexOf("Prune") > -1 ? "plum" : (f.indexOf("Caise") > -1 ? "apricot" : (f.indexOf("Vișine") > -1 ? "cherry" : (f.indexOf("Cireșe") > -1 ? "sweet" : (f.indexOf("Struguri") > -1 ? "grape" : (f.indexOf("Gutui") > -1 ? "quince" : "other")))))));
    } })),
  },
  {
    tag: "Cantitate", text: s => `Cu ce cantitate aproximativă de ${MODULES[s.fruit].ins} lucrezi?`,
    options: [
      { label: "1–20 kg", apply: s => { s.quantityLabel = "1–20 kg"; s.quantityBucket = "xs"; } },
      { label: "20–50 kg", apply: s => { s.quantityLabel = "20–50 kg"; s.quantityBucket = "s"; } },
      { label: "50–100 kg", apply: s => { s.quantityLabel = "50–100 kg"; s.quantityBucket = "m"; } },
      { label: "100–250 kg", apply: s => { s.quantityLabel = "100–250 kg"; s.quantityBucket = "l"; } },
      { label: "250–500 kg", apply: s => { s.quantityLabel = "250–500 kg"; s.quantityBucket = "xl"; } },
      { label: "500 kg+", apply: s => { s.quantityLabel = "peste 500 kg"; s.quantityBucket = "xxl"; } },
      { label: "Nu știu exact", apply: s => { s.quantityLabel = "o cantitate neprecizată"; s.quantityBucket = "unknown"; } }
    ],
  },
  {
    tag: "Starea materiei prime", text: s => MODULES[s.fruit].conditionQ,
    options: s => MODULES[s.fruit].conditionOptions,
  },
  {
    tag: "Unde ai ajuns?", text: "În ce etapă ești acum?",
    options: [
      { label: "🌱 Abia acum vreau să încep", apply: s => { s.stage = "starting"; } },
      { label: "🪣 Pregătesc deja fructele", apply: s => { s.stage = "prep"; } },
      { label: "🧪 Borhotul meu este deja făcut", apply: s => { s.stage = "cefrekesz"; } },
      { label: "🫧 Fermentează deja", apply: s => { s.stage = "ferjed"; } },
      { label: "✅ Cred că a fermentat deja", apply: s => { s.stage = "kierjedt"; } },
      { label: "⚠️ Am o problemă", apply: s => { s.stage = "problem"; } },
      { label: "❓ Nu știu ce ar trebui să fac acum", apply: s => { s.stage = "nemtudom"; } }
    ],
  }
];

const PROBLEM_OPTIONS = [
  { label: "Nu, abia încep / totul este în regulă", id: "nincs" },
  { label: "Fermentația nu pornește", id: "nemindul" },
  { label: "Fermentația s-a oprit", id: "megallt" },
  { label: "Face foarte multă spumă", id: "habzik" },
  { label: "Borhotul meu este prea dens", id: "suru" },
  { label: "Are un miros ciudat", id: "szag" },
  { label: "Văd mucegai", id: "penesz" },
  { label: "Nu știu dacă este gata", id: "nemtudomkesz" },
  { label: "Altceva", id: "egyeb" }
];

/* =========================================================
   PENÉSZES VAGY ROMLOTT ALAPANYAG – itt megáll az útmutató
   ========================================================= */
const MOLD_STOP = {
  title: "Oprește-te o clipă — este important.",
  text: "La baza unui borhot de calitate stă materia primă sănătoasă. La fructe sau borhot mucegăite ori puternic alterate, nu porni (și nu continua) automat cu un aditiv — posibilitatea de a folosi o astfel de materie primă sau un astfel de borhot trebuie evaluată separat de un specialist."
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
  const planWord = M.planWord || `borhot ${M.adj}`;
  return `Ghidul tău pentru ${planWord}`;
}
function planSituation() {
  const M = mod();
  let situation = `Lucrezi cu ${state.quantityLabel || "o cantitate neprecizată"} de ${M.ins}`;
  if (state.conditionLabel) situation += `; starea materiei prime: ${state.conditionLabel}`;
  const variety = state.followups && (state.followups.pearVariety || state.followups.plumVariety || state.followups.apricotVariety || state.followups.cherryVariety || state.followups.sweetVariety || state.followups.grapeVariety || state.followups.quinceVariety);
  if (variety && variety !== "Nu știu") situation += ` (soi: ${variety})`;
  situation += ". ";
  const stageText = {
    starting: `Ești încă înainte de pregătire — ghidul de mai jos te conduce prin cele mai importante etape ale prelucrării și fermentării${M.gen === "merelor" ? "" : ""} ${M.gen}.`,
    prep: `Tocmai pregătești${M.gen === "merelor" ? "" : ""} ${M.acc} — îți prezentăm în detaliu pașii următori, începând cu mărunțirea.`,
    cefrekesz: "Borhotul tău este deja făcut — detaliem ce ai de făcut, de la consistență până la pornirea fermentației.",
    ferjed: "Borhotul tău fermentează deja — ne concentrăm pe urmărirea procesului și pe recunoașterea încheierii fermentației.",
    kierjedt: "Crezi că fermentația s-a încheiat — îți arătăm cum să verifici sigur acest lucru și ce urmează.",
    problem: "Acum ai nevoie în primul rând de ajutor cu o problemă concretă — pe aceasta o analizăm mai întâi.",
    nemtudom: "Încă nu ești sigur care este pasul următor — este perfect în regulă, te conducem pas cu pas, pornind de la bază."
  }[state.stage] || "";
  return situation + stageText;
}

return { T, MODULES, QUESTIONS, MOLD_STOP, resolve, problemOptionsFor, computeFocusIndices, planTitle, planSituation, use(s) { state = s; } };
})();
