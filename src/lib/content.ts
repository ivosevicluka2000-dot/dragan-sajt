export const locales = ["sr", "en", "de"] as const;
export type Locale = (typeof locales)[number];
export const localeNames: Record<Locale, string> = { sr: "Srpski", en: "English", de: "Deutsch" };
export const localePath = (locale: Locale) => locale === "sr" ? "/" : `/${locale}`;
export function resolveLocale(segments?: string[]): Locale | null {
  if (!segments?.length) return "sr";
  if (segments.length === 1 && (segments[0] === "en" || segments[0] === "de")) return segments[0];
  return null;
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
  contact: { location: string; title: string; address: string };
  footer: string;
};

export const contact = { email: "hello@axiom.rs", phone: "+381 11 404 20 20", phoneHref: "+381114042020" };

export const content: Record<Locale, Content> = {
  sr: {
    meta: { title: "Axiom — Poslovno savetovanje", description: "Poslovno savetovanje za vlasnike i timove. Jasni prioriteti, odgovornosti i plan realizacije — od poslovnog problema do primenljivog rešenja." },
    nav: { approach: "Pristup", services: "Ponuda", process: "Kako radimo", language: "Izaberite jezik", navigation: "Glavna navigacija", open: "Otvori meni", close: "Zatvori meni", skip: "Pređi na sadržaj", top: "Na vrh" },
    action: "Zakaži razgovor",
    hero: {
      label: "Axiom uvodna scena", scroll: "Skroluj kroz scenu", scene: "Scena",
      summary: "Poslovno savetovanje za vlasnike i timove kojima su potrebni jasni prioriteti, odgovornosti i plan realizacije.",
      chapters: [
        { kicker: "Poslovno savetovanje", title: ["Strategija koja", "postaje plan."] },
        { kicker: "Od prioriteta do realizacije", title: ["Jasne odluke.", "Jasni rokovi."] },
        { kicker: "Axiom · Beograd", title: ["Zakažite uvodni", "razgovor."] },
      ],
    },
    factsLabel: "Ključne informacije",
    facts: [{ title: "Jasan plan", detail: "prioriteti i sledeći koraci" }, { title: "Jedan tim", detail: "bez prebacivanja odgovornosti" }, { title: "Redovan pregled", detail: "napredak koji može da se prati" }],
    statement: { kicker: "Kome pomažemo", title: ["Od poslovnog problema", "do primenljivog rešenja."], body: "Pomažemo vlasnicima i timovima da definišu prioritete, podele odgovornosti i pretvore važne odluke u plan koji može odmah da se sprovede." },
    founder: { kicker: "Osnivač DJC Projects", title: "Stručnost koja počinje razgovorom.", body: "Dragan je osnivač DJC Projects. Svoje iskustvo u tehničkom projektovanju i vođenju građevinskih projekata pretvara u jasan savet, pouzdanu koordinaciju i rešenja koja mogu da se sprovedu.", signature: "Dragan · Osnivač i direktor", imageAlt: "Dragan, osnivač i direktor DJC Projects" },
    gallery: { kicker: "Rad izbliza", title: "Razgovori, odluke i planovi u praksi.", label: "Konsultantska firma — galerija", captions: ["Uvodni razgovor", "Radionica sa timom", "Postavljanje prioriteta", "Pregled podataka", "Rad na planu", "Prostor za radionice"] },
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
    quote: { text: "Strategija vredi tek kada svako zna šta radi u ponedeljak ujutru.", by: "Axiom princip" },
    faq: { kicker: "Česta pitanja", title: "Pre prvog razgovora.", items: [
      { question: "Da li radite sa manjim firmama?", answer: "Da. Obim angažmana prilagođavamo veličini tima, problemu i tempu u kome odluke mogu da se sprovedu." },
      { question: "Koliko traje prvi angažman?", answer: "Dijagnostički angažman najčešće traje nekoliko nedelja, dok realizacija zavisi od obima promena." },
      { question: "Da li dobijamo pisani plan?", answer: "Da. Zaključci, prioriteti, odgovornosti i sledeći koraci ostaju dokumentovani." },
      { question: "Kako počinjemo?", answer: "Uvodnim razgovorom u kome proveravamo cilj, kontekst i da li smo pravi partner za problem koji rešavate." },
    ] },
    contact: { location: "Beograd · Strategija", title: "Razgovarajmo o sledećem potezu.", address: "Kralja Petra 18, Beograd" },
    footer: "Poslovno savetovanje",
  },
  en: {
    meta: { title: "Axiom — Business consulting", description: "Business consulting for owners and teams. Clear priorities, responsibilities and an action plan — from business challenges to practical solutions." },
    nav: { approach: "Approach", services: "Services", process: "How we work", language: "Choose language", navigation: "Main navigation", open: "Open menu", close: "Close menu", skip: "Skip to content", top: "Back to top" },
    action: "Book a conversation",
    hero: {
      label: "Axiom opening scene", scroll: "Scroll through the scene", scene: "Scene",
      summary: "Business consulting for owners and teams who need clear priorities, responsibilities and a plan to move forward.",
      chapters: [
        { kicker: "Business consulting", title: ["Strategy that", "becomes a plan."] },
        { kicker: "From priorities to action", title: ["Clear decisions.", "Clear deadlines."] },
        { kicker: "Axiom · Belgrade", title: ["Let’s start", "a conversation."] },
      ],
    },
    factsLabel: "At a glance",
    facts: [{ title: "A clear plan", detail: "priorities and next steps" }, { title: "One team", detail: "shared ownership, no passing the buck" }, { title: "Regular reviews", detail: "progress you can track" }],
    statement: { kicker: "Who we help", title: ["From business challenges", "to practical solutions."], body: "We help owners and teams define priorities, assign responsibilities and turn important decisions into a plan they can put into action right away." },
    founder: { kicker: "Founder of DJC Projects", title: "Expertise begins with a conversation.", body: "Dragan is the founder of DJC Projects. He brings his experience in technical design and construction project leadership to every engagement, turning complex requirements into clear advice and practical solutions.", signature: "Dragan · Founder and director", imageAlt: "Dragan, founder and director of DJC Projects" },
    gallery: { kicker: "Our work, up close", title: "Conversations, decisions and plans in practice.", label: "Consulting gallery", captions: ["Introductory conversation", "Team workshop", "Setting priorities", "Reviewing data", "Developing the plan", "Workshop space"] },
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
    quote: { text: "Strategy only matters when everyone knows what to do on Monday morning.", by: "The Axiom principle" },
    faq: { kicker: "Frequently asked questions", title: "Before our first conversation.", items: [
      { question: "Do you work with smaller businesses?", answer: "Yes. We adapt the scope to the size of your team, the challenge and the pace at which decisions can be put into action." },
      { question: "How long does the first engagement take?", answer: "A diagnostic engagement usually takes a few weeks. Implementation depends on the scope of the changes." },
      { question: "Will we receive a written plan?", answer: "Yes. Findings, priorities, responsibilities and next steps are all documented." },
      { question: "How do we get started?", answer: "With an introductory conversation to understand your goal and context, and establish whether we are the right partner for your challenge." },
    ] },
    contact: { location: "Belgrade · Strategy", title: "Let’s talk about your next move.", address: "Kralja Petra 18, Belgrade" },
    footer: "Business consulting",
  },
  de: {
    meta: { title: "Axiom — Unternehmensberatung", description: "Unternehmensberatung für Inhaber und Teams. Klare Prioritäten, Zuständigkeiten und ein konkreter Umsetzungsplan — von der Herausforderung zur praktikablen Lösung." },
    nav: { approach: "Unser Ansatz", services: "Leistungen", process: "Arbeitsweise", language: "Sprache wählen", navigation: "Hauptnavigation", open: "Menü öffnen", close: "Menü schließen", skip: "Zum Inhalt springen", top: "Nach oben" },
    action: "Gespräch vereinbaren",
    hero: {
      label: "Axiom Einstiegsszene", scroll: "Durch die Szene scrollen", scene: "Szene",
      summary: "Unternehmensberatung für Inhaber und Teams, die klare Prioritäten, Zuständigkeiten und einen konkreten Umsetzungsplan brauchen.",
      chapters: [
        { kicker: "Unternehmensberatung", title: ["Strategie wird", "zum Plan."] },
        { kicker: "Von Prioritäten zur Umsetzung", title: ["Klare Entscheidungen.", "Klare Termine."] },
        { kicker: "Axiom · Belgrad", title: ["Vereinbaren Sie", "ein Erstgespräch."] },
      ],
    },
    factsLabel: "Auf einen Blick",
    facts: [{ title: "Ein klarer Plan", detail: "Prioritäten und nächste Schritte" }, { title: "Ein Team", detail: "Verantwortung gemeinsam tragen" }, { title: "Regelmäßiger Austausch", detail: "Fortschritte, die sich verfolgen lassen" }],
    statement: { kicker: "Wen wir unterstützen", title: ["Von der Herausforderung", "zur praktikablen Lösung."], body: "Wir helfen Inhabern und Teams, Prioritäten zu setzen, Zuständigkeiten zu klären und wichtige Entscheidungen in einen sofort umsetzbaren Plan zu überführen." },
    founder: { kicker: "Gründer von DJC Projects", title: "Kompetenz beginnt mit einem Gespräch.", body: "Dragan ist der Gründer von DJC Projects. Seine Erfahrung in der technischen Planung und der Leitung von Bauprojekten bringt er in jedes Projekt ein und macht komplexe Anforderungen zu klarer Beratung und praktikablen Lösungen.", signature: "Dragan · Gründer und Geschäftsführer", imageAlt: "Dragan, Gründer und Geschäftsführer von DJC Projects" },
    gallery: { kicker: "Einblicke in unsere Arbeit", title: "Gespräche, Entscheidungen und Pläne in der Praxis.", label: "Einblicke in die Unternehmensberatung", captions: ["Erstgespräch", "Teamworkshop", "Prioritäten setzen", "Datenanalyse", "Planung im Team", "Raum für Workshops"] },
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
    quote: { text: "Eine Strategie ist erst dann etwas wert, wenn jeder weiß, was am Montagmorgen zu tun ist.", by: "Das Axiom-Prinzip" },
    faq: { kicker: "Häufige Fragen", title: "Vor unserem ersten Gespräch.", items: [
      { question: "Arbeiten Sie auch mit kleineren Unternehmen?", answer: "Ja. Wir passen den Umfang an die Teamgröße, die Herausforderung und das Tempo an, in dem Entscheidungen umgesetzt werden können." },
      { question: "Wie lange dauert der erste Auftrag?", answer: "Eine Bestandsaufnahme dauert in der Regel einige Wochen. Die anschließende Umsetzung hängt vom Umfang der Veränderungen ab." },
      { question: "Erhalten wir einen schriftlichen Plan?", answer: "Ja. Erkenntnisse, Prioritäten, Zuständigkeiten und nächste Schritte werden dokumentiert." },
      { question: "Wie starten wir?", answer: "Mit einem Erstgespräch, in dem wir Ihr Ziel und die Ausgangslage klären und gemeinsam prüfen, ob wir der passende Partner für Ihre Herausforderung sind." },
    ] },
    contact: { location: "Belgrad · Strategie", title: "Sprechen wir über Ihren nächsten Schritt.", address: "Kralja Petra 18, Belgrad" },
    footer: "Unternehmensberatung",
  },
};
