/* =====================================================================
   HIER STEHEN ALLE ANGABEN ZUR HOCHZEIT.
   Nur diese Datei müsst ihr bearbeiten.

   So geht es:
   1. Ändert nur den Text zwischen den Anführungszeichen "…".
   2. Ein ? am Anfang heißt: Das ist noch ein Beispiel und nicht fix.
      Auf der Seite ist es gepunktet unterstrichen. Stimmt die
      Angabe, löscht das ? und die Punkte verschwinden.
   3. Leere Anführungszeichen "" blenden die Angabe aus.
   4. Die Beistriche am Zeilenende bitte stehen lassen.
   ===================================================================== */

window.HOCHZEIT = {

  person1: "Lukas",
  person2: "Marie-Christine",

  // Datum als Tag.Monat.Jahr
  datum: "?4.9.2027",

  begruessung: "Wir sagen Ja, und wir möchten, dass ihr dabei seid: vom ersten Sonnenstrahl bis zum letzten Lied. Hier steht alles, was ihr für unseren Tag braucht. Ganz unten wartet unsere wichtigste Frage: Kommt ihr?",

  // Fotos: Bilder neben diese Datei hochladen und hier den Dateinamen eintragen,
  // zum Beispiel  { datei: "foto1.jpg", text: "Unser erster Urlaub" }
  fotos: [
    { datei: "?foto1.jpg", text: "" },
    { datei: "?foto2.jpg", text: "" },
    { datei: "?foto3.jpg", text: "" },
    { datei: "?foto4.jpg", text: "" }
  ],

  // Ablauf: Zeilen dürfen gelöscht oder kopiert werden.
  // Bei genau einer Zeile steht  trauung: true  – darauf zählt der Countdown.
  ablauf: [
    { zeit: "?13:00", was: "Treffpunkt",      info: "Ankommen und Platz nehmen" },
    { zeit: "?14:00", was: "Trauung",         info: "Jetzt wird Ja gesagt", trauung: true },
    { zeit: "?15:00", was: "Anstoßen",        info: "Gratulieren, plaudern, Gruppenfoto" },
    { zeit: "?18:00", was: "Abendessen",      info: "Alle an einen Tisch" },
    { zeit: "?20:30", was: "Eröffnungstanz",  info: "Danach gehört die Tanzfläche euch" },
    { zeit: "?02:00", was: "Letztes Lied",    info: "Und dann gut nach Hause" }
  ],

  ort: {
    name: "?Name der Location",
    adresse: "?Musterstraße 1, 1234 Musterort",
    text: "?Ein, zwei Sätze zum Ort: Wo ist der Eingang, wo findet die Trauung statt?"
  },

  dresscode: {
    motto:  "?Sommerlich festlich",
    herren: "?Anzug oder Hemd mit Sakko. Krawatte ist kein Muss.",
    damen:  "?Kleid, Rock oder Hosenanzug. Weiß trägt nur die Braut.",
    kinder: "?Was schön ist und Grasflecken aushält."
  },

  handys: "?Bitte lasst die Handys während der Trauung in der Tasche. Danach freuen wir uns über jedes Foto von euch.",

  essen: "?Am Abend essen wir gemeinsam. Sagt uns in der Zusage, ob ihr Fleisch, vegetarisch oder vegan möchtet und worauf wir achten sollen. Zu Mitternacht gibt es noch einmal eine Stärkung.",

  party: "?Sobald es dunkel wird, gehen die Lichter an und die Musik wird lauter. Bequeme Schuhe sind ausdrücklich erlaubt.",

  infos: [
    { titel: "Anreise und Parken", text: "?Wie kommt man am besten hin, und wo kann man parken?" },
    { titel: "Übernachten",        text: "?Welche Hotels oder Pensionen in der Nähe empfehlt ihr?" },
    { titel: "Heimweg",            text: "?Gibt es ein Taxi oder einen Shuttle, und welche Nummer ruft man an?" },
    { titel: "Kinder",             text: "?Sind Kinder eingeladen? Gibt es eine Spielecke oder Betreuung?" },
    { titel: "Geschenke",          text: "?Was wünscht ihr euch?" }
  ],

  // foto: Dateiname eines hochgeladenen Bildes oder leer lassen
  trauzeugen: [
    { name: "?Vorname", rolle: "?Trauzeugin von Marie-Christine", telefon: "?+43 660 0000000", foto: "" },
    { name: "?Vorname", rolle: "?Trauzeuge von Lukas",           telefon: "?+43 660 0000000", foto: "" }
  ],

  zusage: {
    bis: "?30.6.2027",
    // An diese Nummer schicken die Gäste ihre Zusage per WhatsApp
    whatsapp: "?+43 660 0000000"
  }

};
