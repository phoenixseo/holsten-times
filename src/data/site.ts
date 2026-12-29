export interface Amt {
  name: string;
  email: string;
}

/** Adressen von den offiziellen Seiten (luebeck.de, ebl.de, jan-lindenau.de), Stand 29.12.2026. */
export const aemter: Amt[] = [
  { name: 'Immissionsschutz & Gewerbe (UNV)', email: 'unv@luebeck.de' },
  { name: 'Ordnungsamt Lübeck', email: 'ordnungsamt@luebeck.de' },
  { name: 'Gesundheitsamt Lübeck', email: 'gesundheitsamt@luebeck.de' },
  { name: 'Bürgermeister Jan Lindenau', email: 'buergermeister@luebeck.de' },
  { name: 'Anliegenmanagement der Bürgermeisterkanzlei', email: 'anliegenmanagement@luebeck.de' },
  { name: 'Entsorgungsbetriebe Lübeck', email: 'entsorgungsbetriebe@ebl.de' },
];

/** Standard-Empfänger für die Musterbriefe (wie auf der alten Kampagnenseite). */
export const defaultTo = 'unv@luebeck.de';
export const defaultCc = 'ordnungsamt@luebeck.de';

export interface Brief {
  id: string;
  title: string;
  hint: string;
  /** E-Mail-Betreff (leer bei reinem Textbaustein) */
  betreff: string;
  /** Volltext des Briefes – so wird er kopiert / in die E-Mail gesetzt */
  text: string;
  /** Nur Textbaustein: kein eigener Betreff/Mailto */
  baustein?: boolean;
}

export const briefe: Brief[] = [
  {
    id: 'kurz',
    title: 'Kurz & knapp',
    hint: 'Zwei Sätze zum Problem, eine klare Bitte – schnell geschrieben.',
    betreff: 'Geruchsbelästigung Hanoi Flame – Bitte um Überprüfung',
    text: `Sehr geehrte Damen und Herren,

als Anwohner der Holstenstraße fühle ich mich durch die massiven Küchenabgase des Restaurants „Hanoi Flame“ stark belästigt. Die Gerüche sind extrem intensiv (altes Fett) und dringen selbst bei geschlossenen Fenstern teilweise in die Wohnräume.

Ich bitte um eine Überprüfung der gewerberechtlichen Auflagen und der Lüftungsanlage.

Mit freundlichen Grüßen
[Name]`,
  },
  {
    id: 'technik',
    title: 'Formelle Beschwerde',
    hint: 'Für die Behörde: mit Fokus auf die Abluftanlage und die Filtertechnik.',
    betreff: 'Massive Geruchsbelästigung durch Restaurant „Hanoi Flame“, Holstenstraße 11',
    text: `Sehr geehrte Damen und Herren,

hiermit zeige ich eine erhebliche und unzumutbare Geruchsbelästigung an, die von der Abluftanlage des Restaurants „Hanoi Flame“ (Holstenstr. 11) ausgeht.

Trotz mehrfacher Bitten aus der Nachbarschaft in den letzten zwei Jahren leitet der Betrieb weiterhin ungefiltert wirkende Küchenabluft (starker Fettgeruch, verbranntes Öl) in die Wohnumgebung. Besonders zu den Hauptbetriebszeiten (abends und am Wochenende) ist ein Öffnen der Fenster aufgrund der Schwaden unmöglich.

Ich bitte Sie hiermit, die Anlage immissionsschutzrechtlich zu überprüfen. Es besteht der dringende Verdacht, dass die Filtertechnik nicht dem Stand der Technik (VDI 2052 / BImSchG) entspricht oder nicht ordnungsgemäß gewartet wird.

Bitte informieren Sie mich über das Ergebnis Ihrer Prüfung.

Mit freundlichen Grüßen
[Name]
[Adresse]`,
  },
  {
    id: 'gesundheit',
    title: 'Gesundheitliche Beschwerde',
    hint: 'Wenn der Rauch Hustenreiz oder Übelkeit auslöst.',
    betreff: 'Gesundheitsgefährdung durch Küchenabluft – Hanoi Flame, Holstenstraße',
    text: `Sehr geehrte Damen und Herren,

ich wende mich an Sie, da die Situation rund um das Restaurant „Hanoi Flame“ für mich als Anwohner nicht mehr tragbar ist.

Die Abluftanlage bläst regelmäßig sichtbare Fett- und Rauchschwaden in die Nachbarschaft. Dies führt nicht nur zu einer extremen Geruchsbelästigung, sondern löst bei mir [und meiner Familie] Hustenreiz und Übelkeit aus. Eine Nutzung meines Balkons/meiner Fenster ist faktisch ausgeschlossen.

Da private Gespräche keine Lösung brachten, fordere ich Sie zum behördlichen Einschreiten auf, um diese schädlichen Umwelteinwirkungen unverzüglich abzustellen.

Mit freundlichen Grüßen
[Name]
[Adresse]`,
  },
  {
    id: 'baustein',
    title: 'Textbaustein: Starke Geruchsbelästigung',
    hint: 'Ein Absatz, den du in eigene Schreiben einbauen kannst.',
    betreff: '',
    baustein: true,
    text: `Die im vergangenen Jahr installierte Rauchabzugsanlage verursacht nach wie vor intensive Gerüche, die sich insbesondere in den wärmeren Monaten stark auf unsere Wohnung und die Straße auswirken. Das Öffnen der Fenster ist nur noch spät in der Nacht möglich – teilweise gar nicht.`,
  },
];

/** GA4-Mess-ID fuer holsten-times.de (leer = kein Tracking, kein Banner). */
export const ga4Id = 'G-GPE161CDEQ';
