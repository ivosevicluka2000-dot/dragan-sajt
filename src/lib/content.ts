export const locales = ["sr", "sr-cyrl", "en", "de"] as const;
export type Locale = (typeof locales)[number];
export const localeLanguages = { sr: "sr-Latn", "sr-cyrl": "sr-Cyrl", en: "en", de: "de" } as const;
export const localeLabels: Record<Locale, string> = { sr: "Latinica", "sr-cyrl": "Ћирилица", en: "EN", de: "DE" };
export const localeNames: Record<Locale, string> = { sr: "Srpski (latinica)", "sr-cyrl": "Српски (ћирилица)", en: "English", de: "Deutsch" };
export const localePath = (locale: Locale) => locale === "sr" ? "/" : `/${locale}`;
export function resolveLocale(segments?: string[]): Locale | null {
  if (!segments?.length) return "sr";
  if (segments.length !== 1) return null;
  return locales.find((locale) => locale !== "sr" && locale === segments[0]) ?? null;
}

export type Content = {
  meta: { title: string; description: string };
  nav: { approach: string; services: string; process: string; language: string; navigation: string; open: string; close: string; skip: string; top: string };
  action: string;
  hero: { label: string; scroll: string; scene: string; summary: string; chapters: { kicker: string; title: string[] }[] };
  factsLabel: string;
  facts: { title: string; detail: string }[];
  statement: { kicker: string; title: string[]; body: string };
  founder: { kicker: string; title: string; body: string; signature: string; imageAlt: string };
  gallery: { kicker: string; title: string; label: string; captions: string[] };
  services: { kicker: string; title: string; items: { title: string; detail: string }[] };
  process: { kicker: string; title: string; body: string; steps: { title: string; body: string }[] };
  feature: { kicker: string; title: string; body: string; points: string[] };
  quote: { text: string; by: string };
  faq: { kicker: string; title: string; items: { question: string; answer: string }[] };
  contact: { location: string; title: string; address: string; form: { name: string; email: string; message: string; submit: string } };
  footer: string;
};

export const contact = { email: "dd@djc-projects.com", phone: "+381 11 404 20 20", phoneHref: "+381114042020" };

export const content: Record<Locale, Content> = {
  sr: {
    meta: { title: "DJC Projects | Integrated Building Systems", description: "DJC Projects — Integrated Building Systems. Tehničko projektovanje, koordinacija i vođenje građevinskih projekata." },
    nav: { approach: "Pristup", services: "Ponuda", process: "Kako radimo", language: "Izaberite jezik", navigation: "Glavna navigacija", open: "Otvori meni", close: "Zatvori meni", skip: "Pređi na sadržaj", top: "Na vrh" },
    action: "Zakaži razgovor",
    hero: {
      label: "DJC Projects uvodna scena", scroll: "Skroluj kroz scenu", scene: "Scena",
      summary: "Poslovno savetovanje za vlasnike i timove kojima su potrebni jasni prioriteti, odgovornosti i plan realizacije.",
      chapters: [
        { kicker: "Poslovno savetovanje", title: ["Strategija koja", "postaje plan."] },
        { kicker: "Od prioriteta do realizacije", title: ["Jasne odluke.", "Jasni rokovi."] },
        { kicker: "DJC Projects · Novi Sad", title: ["Zakažite uvodni", "razgovor."] },
      ],
    },
    factsLabel: "Ključne informacije",
    facts: [{ title: "Jasan plan", detail: "prioriteti i sledeći koraci" }, { title: "Jedan tim", detail: "bez prebacivanja odgovornosti" }, { title: "Redovan pregled", detail: "napredak koji može da se prati" }],
    statement: { kicker: "Kome pomažemo", title: ["Od poslovnog problema", "do primenljivog rešenja."], body: "Pomažemo vlasnicima i timovima da definišu prioritete, podele odgovornosti i pretvore važne odluke u plan koji može odmah da se sprovede." },
    founder: { kicker: "Osnivač DJC Projects", title: "Stručnost koja počinje razgovorom.", body: "Dragan je osnivač DJC Projects. Svoje iskustvo u tehničkom projektovanju i vođenju građevinskih projekata pretvara u jasan savet, pouzdanu koordinaciju i rešenja koja mogu da se sprovedu.", signature: "Dragan · Osnivač i direktor", imageAlt: "Dragan, osnivač i direktor DJC Projects" },
    gallery: { kicker: "Rad izbliza", title: "Razgovori, odluke i planovi u praksi.", label: "Galerija građevinskih fotografija", captions: ["Pregled planova na gradilištu", "Koordinacija tima", "Konstrukcija u izgradnji", "Provera tehničkih crteža", "Pregled oplate i armature", "Betonska konstrukcija iznutra"] },
    services: { kicker: "Od odluke do rezultata", title: "Od pitanja do odluke.", items: [
      { title: "Strategija rasta", detail: "pozicioniranje · tržište · ponuda" },
      { title: "Operativni model", detail: "procesi · odgovornosti · ritam" },
      { title: "Digitalna transformacija", detail: "sistemi · podaci · automatizacija" },
      { title: "Savetovanje uprave", detail: "odluke · rizik · sprovođenje" },
    ] },
    process: { kicker: "Kako radimo", title: "Od prvog razgovora do odluke koja se sprovodi.", body: "Saradnju organizujemo u kratke, pregledne faze. U svakom trenutku znate šta analiziramo, ko donosi odluku i koji je sledeći potez.", steps: [
      { title: "Dijagnoza", body: "Razgovaramo sa ključnim ljudima, pregledamo podatke i precizno definišemo problem." },
      { title: "Opcije i odluka", body: "Poredimo realne pravce, posledice i potrebne resurse, bez nepotrebne teorije." },
      { title: "Plan realizacije", body: "Dogovaramo prioritete, vlasnike zadataka, rokove i ritam praćenja rezultata." },
    ] },
    feature: { kicker: "Najčešći angažman", title: "Radionica poslovnih prioriteta za narednih 90 dana.", body: "Za timove koji imaju mnogo inicijativa, ali nemaju zajednički redosled. Radionica završava jednom listom prioriteta i konkretnim planom rada.", points: ["Priprema sa vlasnikom ili upravom", "Radionica sa ključnim timom", "Dokumentovan plan sa odgovornostima"] },
    quote: { text: "Strategija vredi tek kada svako zna šta radi.", by: "DJC Projects princip" },
    faq: { kicker: "Česta pitanja", title: "Pre prvog razgovora.", items: [
      { question: "Da li radite sa manjim firmama?", answer: "Da. Obim angažmana prilagođavamo veličini tima, problemu i tempu u kome odluke mogu da se sprovedu." },
      { question: "Koliko traje prvi angažman?", answer: "Dijagnostički angažman najčešće traje nekoliko nedelja, dok realizacija zavisi od obima promena." },
      { question: "Da li dobijamo pisani plan?", answer: "Da. Zaključci, prioriteti, odgovornosti i sledeći koraci ostaju dokumentovani." },
      { question: "Kako počinjemo?", answer: "Uvodnim razgovorom u kome proveravamo cilj, kontekst i da li smo pravi partner za problem koji rešavate." },
    ] },
    contact: { location: "Novi Sad · Strategija", title: "Razgovarajmo o sledećem potezu.", address: "Železnička 20, 21.000 Novi Sad", form: { name: "Ime i prezime", email: "Imejl adresa", message: "Poruka", submit: "Pošalji upit" } },
    footer: "Poslovno savetovanje",
  },
  "sr-cyrl": {
    meta: { title: "DJC Projects | Integrated Building Systems", description: "DJC Projects — Integrated Building Systems. Техничко пројектовање, координација и вођење грађевинских пројеката." },
    nav: { approach: "Приступ", services: "Понуда", process: "Како радимо", language: "Изаберите језик", navigation: "Главна навигација", open: "Отвори мени", close: "Затвори мени", skip: "Пређи на садржај", top: "На врх" },
    action: "Закажи разговор",
    hero: {
      label: "DJC Projects уводна сцена", scroll: "Скролуј кроз сцену", scene: "Сцена",
      summary: "Пословно саветовање за власнике и тимове којима су потребни јасни приоритети, одговорности и план реализације.",
      chapters: [
        { kicker: "Пословно саветовање", title: ["Стратегија која", "постаје план."] },
        { kicker: "Од приоритета до реализације", title: ["Јасне одлуке.", "Јасни рокови."] },
        { kicker: "DJC Projects · Нови Сад", title: ["Закажите уводни", "разговор."] },
      ],
    },
    factsLabel: "Кључне информације",
    facts: [{ title: "Јасан план", detail: "приоритети и следећи кораци" }, { title: "Један тим", detail: "без пребацивања одговорности" }, { title: "Редован преглед", detail: "напредак који може да се прати" }],
    statement: { kicker: "Коме помажемо", title: ["Од пословног проблема", "до применљивог решења."], body: "Помажемо власницима и тимовима да дефинишу приоритете, поделе одговорности и претворе важне одлуке у план који може одмах да се спроведе." },
    founder: { kicker: "Оснивач DJC Projects", title: "Стручност која почиње разговором.", body: "Драган је оснивач DJC Projects. Своје искуство у техничком пројектовању и вођењу грађевинских пројеката претвара у јасан савет, поуздану координацију и решења која могу да се спроведу.", signature: "Драган · Оснивач и директор", imageAlt: "Драган, оснивач и директор DJC Projects" },
    gallery: { kicker: "Рад изблиза", title: "Разговори, одлуке и планови у пракси.", label: "Галерија грађевинских фотографија", captions: ["Преглед планова на градилишту", "Координација тима", "Конструкција у изградњи", "Провера техничких цртежа", "Преглед оплате и арматуре", "Бетонска конструкција изнутра"] },
    services: { kicker: "Од одлуке до резултата", title: "Од питања до одлуке.", items: [
      { title: "Стратегија раста", detail: "позиционирање · тржиште · понуда" },
      { title: "Оперативни модел", detail: "процеси · одговорности · ритам" },
      { title: "Дигитална трансформација", detail: "системи · подаци · аутоматизација" },
      { title: "Саветовање управе", detail: "одлуке · ризик · спровођење" },
    ] },
    process: { kicker: "Како радимо", title: "Од првог разговора до одлуке која се спроводи.", body: "Сарадњу организујемо у кратке, прегледне фазе. У сваком тренутку знате шта анализирамо, ко доноси одлуку и који је следећи потез.", steps: [
      { title: "Дијагноза", body: "Разговарамо са кључним људима, прегледамо податке и прецизно дефинишемо проблем." },
      { title: "Опције и одлука", body: "Поредимо реалне правце, последице и потребне ресурсе, без непотребне теорије." },
      { title: "План реализације", body: "Договарамо приоритете, власнике задатака, рокове и ритам праћења резултата." },
    ] },
    feature: { kicker: "Најчешћи ангажман", title: "Радионица пословних приоритета за наредних 90 дана.", body: "За тимове који имају много иницијатива, али немају заједнички редослед. Радионица завршава једном листом приоритета и конкретним планом рада.", points: ["Припрема са власником или управом", "Радионица са кључним тимом", "Документован план са одговорностима"] },
    quote: { text: "Стратегија вреди тек када свако зна шта ради.", by: "DJC Projects принцип" },
    faq: { kicker: "Честа питања", title: "Пре првог разговора.", items: [
      { question: "Да ли радите са мањим фирмама?", answer: "Да. Обим ангажмана прилагођавамо величини тима, проблему и темпу у коме одлуке могу да се спроведу." },
      { question: "Колико траје први ангажман?", answer: "Дијагностички ангажман најчешће траје неколико недеља, док реализација зависи од обима промена." },
      { question: "Да ли добијамо писани план?", answer: "Да. Закључци, приоритети, одговорности и следећи кораци остају документовани." },
      { question: "Како почињемо?", answer: "Уводним разговором у коме проверавамо циљ, контекст и да ли смо прави партнер за проблем који решавате." },
    ] },
    contact: { location: "Нови Сад · Стратегија", title: "Разговарајмо о следећем потезу.", address: "Железничка 20, 21.000 Нови Сад", form: { name: "Име и презиме", email: "Имејл адреса", message: "Порука", submit: "Пошаљи упит" } },
    footer: "Пословно саветовање",
  },
  en: {
    meta: { title: "DJC Projects | Integrated Building Systems", description: "DJC Projects — Integrated Building Systems. Technical design, coordination and construction project management." },
    nav: { approach: "Approach", services: "Services", process: "How we work", language: "Choose language", navigation: "Main navigation", open: "Open menu", close: "Close menu", skip: "Skip to content", top: "Back to top" },
    action: "Book a conversation",
    hero: {
      label: "DJC Projects opening scene", scroll: "Scroll through the scene", scene: "Scene",
      summary: "Business consulting for owners and teams who need clear priorities, responsibilities and a plan to move forward.",
      chapters: [
        { kicker: "Business consulting", title: ["Strategy that", "becomes a plan."] },
        { kicker: "From priorities to action", title: ["Clear decisions.", "Clear deadlines."] },
        { kicker: "DJC Projects · Novi Sad", title: ["Let’s start", "a conversation."] },
      ],
    },
    factsLabel: "At a glance",
    facts: [{ title: "A clear plan", detail: "priorities and next steps" }, { title: "One team", detail: "shared ownership, no passing the buck" }, { title: "Regular reviews", detail: "progress you can track" }],
    statement: { kicker: "Who we help", title: ["From business challenges", "to practical solutions."], body: "We help owners and teams define priorities, assign responsibilities and turn important decisions into a plan they can put into action right away." },
    founder: { kicker: "Founder of DJC Projects", title: "Expertise begins with a conversation.", body: "Dragan is the founder of DJC Projects. He brings his experience in technical design and construction project leadership to every engagement, turning complex requirements into clear advice and practical solutions.", signature: "Dragan · Founder and director", imageAlt: "Dragan, founder and director of DJC Projects" },
    gallery: { kicker: "Our work, up close", title: "Conversations, decisions and plans in practice.", label: "Construction photography gallery", captions: ["Reviewing plans on site", "Team coordination", "Structure under construction", "Checking technical drawings", "Inspecting formwork and rebar", "Inside the concrete structure"] },
    services: { kicker: "From decisions to results", title: "From questions to decisions.", items: [
      { title: "Growth strategy", detail: "positioning · market · offering" },
      { title: "Operating model", detail: "processes · responsibilities · cadence" },
      { title: "Digital transformation", detail: "systems · data · automation" },
      { title: "Executive advisory", detail: "decisions · risk · execution" },
    ] },
    process: { kicker: "How we work", title: "From the first conversation to decisions put into action.", body: "We structure our work in short, clearly defined phases. You always know what we are analysing, who makes the decision and what comes next.", steps: [
      { title: "Diagnosis", body: "We speak with key people, review the data and define the problem precisely." },
      { title: "Options and decisions", body: "We compare realistic directions, their implications and the resources needed, without unnecessary theory." },
      { title: "Action plan", body: "We agree on priorities, task owners, deadlines and a schedule for reviewing results." },
    ] },
    feature: { kicker: "Our most common engagement", title: "A business priorities workshop for the next 90 days.", body: "For teams with plenty of initiatives but no shared order of priorities. The workshop ends with one agreed list of priorities and a concrete action plan.", points: ["Preparation with the owner or leadership", "Workshop with the core team", "A documented plan with clear responsibilities"] },
    quote: { text: "Strategy only matters when everyone knows what they’re doing.", by: "The DJC Projects principle" },
    faq: { kicker: "Frequently asked questions", title: "Before our first conversation.", items: [
      { question: "Do you work with smaller businesses?", answer: "Yes. We adapt the scope to the size of your team, the challenge and the pace at which decisions can be put into action." },
      { question: "How long does the first engagement take?", answer: "A diagnostic engagement usually takes a few weeks. Implementation depends on the scope of the changes." },
      { question: "Will we receive a written plan?", answer: "Yes. Findings, priorities, responsibilities and next steps are all documented." },
      { question: "How do we get started?", answer: "With an introductory conversation to understand your goal and context, and establish whether we are the right partner for your challenge." },
    ] },
    contact: { location: "Novi Sad · Strategy", title: "Let’s talk about your next move.", address: "Železnička 20, 21.000 Novi Sad", form: { name: "Full name", email: "Email address", message: "Message", submit: "Send inquiry" } },
    footer: "Business consulting",
  },
  de: {
    meta: { title: "DJC Projects | Integrated Building Systems", description: "DJC Projects — Integrated Building Systems. Technische Planung, Koordination und Bauprojektmanagement." },
    nav: { approach: "Unser Ansatz", services: "Leistungen", process: "Arbeitsweise", language: "Sprache wählen", navigation: "Hauptnavigation", open: "Menü öffnen", close: "Menü schließen", skip: "Zum Inhalt springen", top: "Nach oben" },
    action: "Gespräch vereinbaren",
    hero: {
      label: "DJC Projects Einstiegsszene", scroll: "Durch die Szene scrollen", scene: "Szene",
      summary: "Unternehmensberatung für Inhaber und Teams, die klare Prioritäten, Zuständigkeiten und einen konkreten Umsetzungsplan brauchen.",
      chapters: [
        { kicker: "Unternehmensberatung", title: ["Strategie wird", "zum Plan."] },
        { kicker: "Von Prioritäten zur Umsetzung", title: ["Klare Entscheidungen.", "Klare Termine."] },
        { kicker: "DJC Projects · Novi Sad", title: ["Vereinbaren Sie", "ein Erstgespräch."] },
      ],
    },
    factsLabel: "Auf einen Blick",
    facts: [{ title: "Ein klarer Plan", detail: "Prioritäten und nächste Schritte" }, { title: "Ein Team", detail: "Verantwortung gemeinsam tragen" }, { title: "Regelmäßiger Austausch", detail: "Fortschritte, die sich verfolgen lassen" }],
    statement: { kicker: "Wen wir unterstützen", title: ["Von der Herausforderung", "zur praktikablen Lösung."], body: "Wir helfen Inhabern und Teams, Prioritäten zu setzen, Zuständigkeiten zu klären und wichtige Entscheidungen in einen sofort umsetzbaren Plan zu überführen." },
    founder: { kicker: "Gründer von DJC Projects", title: "Kompetenz beginnt mit einem Gespräch.", body: "Dragan ist der Gründer von DJC Projects. Seine Erfahrung in der technischen Planung und der Leitung von Bauprojekten bringt er in jedes Projekt ein und macht komplexe Anforderungen zu klarer Beratung und praktikablen Lösungen.", signature: "Dragan · Gründer und Geschäftsführer", imageAlt: "Dragan, Gründer und Geschäftsführer von DJC Projects" },
    gallery: { kicker: "Einblicke in unsere Arbeit", title: "Gespräche, Entscheidungen und Pläne in der Praxis.", label: "Galerie mit Baustellenfotografien", captions: ["Planbesprechung auf der Baustelle", "Teamkoordination", "Rohbau", "Prüfung technischer Zeichnungen", "Kontrolle von Schalung und Bewehrung", "Betontragwerk von innen"] },
    services: { kicker: "Von Entscheidungen zu Ergebnissen", title: "Von Fragen zu Entscheidungen.", items: [
      { title: "Wachstumsstrategie", detail: "Positionierung · Markt · Angebot" },
      { title: "Betriebsmodell", detail: "Prozesse · Zuständigkeiten · Arbeitsrhythmus" },
      { title: "Digitale Transformation", detail: "Systeme · Daten · Automatisierung" },
      { title: "Managementberatung", detail: "Entscheidungen · Risiken · Umsetzung" },
    ] },
    process: { kicker: "So arbeiten wir", title: "Vom ersten Gespräch zu Entscheidungen, die umgesetzt werden.", body: "Wir gliedern die Zusammenarbeit in kurze, überschaubare Phasen. Sie wissen jederzeit, was wir analysieren, wer entscheidet und welcher Schritt als Nächstes folgt.", steps: [
      { title: "Bestandsaufnahme", body: "Wir sprechen mit den wichtigsten Beteiligten, prüfen die Daten und definieren das Problem präzise." },
      { title: "Optionen und Entscheidung", body: "Wir vergleichen realistische Handlungswege, ihre Folgen und die benötigten Ressourcen — ohne unnötige Theorie." },
      { title: "Umsetzungsplan", body: "Wir vereinbaren Prioritäten, Zuständigkeiten, Termine und einen festen Rhythmus zur Überprüfung der Ergebnisse." },
    ] },
    feature: { kicker: "Unser häufigster Auftrag", title: "Ein Prioritätenworkshop für die nächsten 90 Tage.", body: "Für Teams mit vielen Initiativen, aber ohne gemeinsame Reihenfolge. Am Ende des Workshops stehen eine abgestimmte Prioritätenliste und ein konkreter Arbeitsplan.", points: ["Vorbereitung mit Inhaber oder Geschäftsführung", "Workshop mit dem Kernteam", "Dokumentierter Plan mit klaren Zuständigkeiten"] },
    quote: { text: "Eine Strategie ist erst dann etwas wert, wenn jeder weiß, was er zu tun hat.", by: "Das DJC Projects-Prinzip" },
    faq: { kicker: "Häufige Fragen", title: "Vor unserem ersten Gespräch.", items: [
      { question: "Arbeiten Sie auch mit kleineren Unternehmen?", answer: "Ja. Wir passen den Umfang an die Teamgröße, die Herausforderung und das Tempo an, in dem Entscheidungen umgesetzt werden können." },
      { question: "Wie lange dauert der erste Auftrag?", answer: "Eine Bestandsaufnahme dauert in der Regel einige Wochen. Die anschließende Umsetzung hängt vom Umfang der Veränderungen ab." },
      { question: "Erhalten wir einen schriftlichen Plan?", answer: "Ja. Erkenntnisse, Prioritäten, Zuständigkeiten und nächste Schritte werden dokumentiert." },
      { question: "Wie starten wir?", answer: "Mit einem Erstgespräch, in dem wir Ihr Ziel und die Ausgangslage klären und gemeinsam prüfen, ob wir der passende Partner für Ihre Herausforderung sind." },
    ] },
    contact: { location: "Novi Sad · Strategie", title: "Sprechen wir über Ihren nächsten Schritt.", address: "Železnička 20, 21.000 Novi Sad", form: { name: "Vor- und Nachname", email: "E-Mail-Adresse", message: "Nachricht", submit: "Anfrage senden" } },
    footer: "Unternehmensberatung",
  },
};
