/* ============================================================
   HIER PFLEGST DU DEINE SEITE
   ============================================================ */

// 1) Deine Kontaktdaten (bitte anpassen)
const SITE = {
  youtube: "https://www.youtube.com/@PeterLenzky",   // Link zu deinem YouTube-Kanal
  email:   "deine@email.de"                          // deine E-Mail-Adresse
};

// 2) Deine Apps. Eine neue App = ein neuer Eintrag.
//    category: frei wählbar, z. B. "3D-Druck", "Holz", "Navi", "Haushalt".
//              Für jede Kategorie erscheint automatisch ein Filter-Button.
//    url:      Ordner der App, z. B. "zuschnittoptimierer/" (dort liegt eine index.html)
const APPS = [
  {
    title: "Zuschnittoptimierer",
    text: "Platten mit möglichst wenig Verschnitt aufteilen. Mit gespeichertem Plattenlager.",
    category: "Holz",
    url: "zuschnittoptimierer/"
  },
  {
    title: "SKÅDIS-Behälter",
    text: "Runde und eckige Behälter für IKEA-Lochplatten konfigurieren und für den 3D-Druck exportieren.",
    category: "3D-Druck",
    url: "skadis-konfigurator/"
  },
  {
    title: "Bild zu 3MF",
    text: "Ein Bild in ein mehrfarbiges Druckmodell umwandeln. Farbreihenfolge und Schichtdicke frei wählbar.",
    category: "3D-Druck",
    url: "bild-zu-3mf/"
  },
  {
    title: "Stadtkarten",
    text: "Karte einer Stadt in getrennten SVG-Ebenen exportieren: Gewässer, Land, Wald, Straßen.",
    category: "3D-Druck",
    url: "stadtkarten/"
  },
  {
    title: "Notruf üben",
    text: "Kinder üben, den Notruf zu wählen. Es wird kein echter Anruf ausgelöst.",
    category: "Haushalt",
    url: "notruf-uebung/"
  }
  // Beispiel für eine neue App (Komma beim Eintrag davor nicht vergessen):
  // ,{ title: "Meine Route", text: "Kurzbeschreibung.", category: "Navi", url: "meine-route/" }
];
