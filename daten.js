/* =====================================================================
   ALLE ANGABEN ZUR HOCHZEIT VON LUKAS & MARIE-CHRISTINE
   Text zwischen den Anführungszeichen "" ändern, speichern, fertig.
   Die Beistriche am Zeilenende bitte stehen lassen.
   ===================================================================== */
window.HOCHZEIT = {

  datum: "13.2.2027",
  trauung: "14:00",     // darauf zählt der Countdown

  ort: "Heuriger Habacht",
  gemeinde: "Guntramsdorf",
  adresse: "Hauptstraße 38, 2353 Guntramsdorf",
  breite: 48.05, laenge: 16.32,     // für die Wettervorhersage

  // Fotos vom Ort: [Datei, Beschreibung, Form]  (Form: breit, quer oder hoch)
  ortsfotos: [
    ["img/ort-1.webp", "Blick durch den Torbogen in den Saal", "breit"],
    ["img/ort-2.webp", "Gedeckte Tafel vor der Steinwand", "quer"],
    ["img/ort-3.webp", "Gedeckte Tische bei den Bogenfenstern", "quer"],
    ["img/ort-4.webp", "Tischschmuck in Salbeigrün", "hoch"],
    ["img/ort-5.webp", "Lange Tafel mit Eukalyptus", "hoch"],
    ["img/ort-6.webp", "Der Saal des Heurigen Habacht", "breit"]
  ],

  // bild: herz, ringe, glas, torte, tafel, musik, tanz, wuerfel, uhr
  // vor: kleines Wort vor der Uhrzeit, zum Beispiel "ab" oder "ab ca.", darf fehlen
  ablauf: [
    { zeit: "13:30", vor: "ab",     was: "Ankunft",       bild: "herz",  text: "" },
    { zeit: "14:00",                was: "Trauung",       bild: "ringe", text: "Wir geben uns das Ja-Wort." },
    { zeit: "14:30", vor: "ab ca.", was: "Agape",         bild: "glas",  text: "" },
    { zeit: "15:00", vor: "ab ca.", was: "Torte",         bild: "torte", text: "" },
    { zeit: "18:00",                was: "Tafel",         bild: "tafel", text: "Den Sitzplan findet ihr vor Ort." },
    { zeit: "20:45",                was: "Hochzeitstanz", bild: "musik", text: "Danach Party und Spiele." },
    { zeit: "00:00",                was: "Quadrille",     bild: "tanz",  text: "" },
    { zeit: "02:00",                was: "Sperrstunde",   bild: "uhr",   text: "" }
  ],

  // Am Tag der Trauung erreichbar  (text: ein Satz über die Person, darf leer bleiben)
  kontakte: [
    { name: "Vanessa",     rolle: "Trauzeugin", telefon: "0664 4201479",  text: "" },
    { name: "Noah",        rolle: "Trauzeuge",  telefon: "0676 3142566",  text: "" },
    { name: "Ann-Kathrin", rolle: "Schwester",  telefon: "0664 1006082",  text: "" },
    { name: "Jakob",       rolle: "Bruder",     telefon: "0690 10116660", text: "" }
  ],

  // Fotos der Reihe nach: [Datei, Bildunterschrift, Form]  (Form: quer oder hoch)
  momente: [
    ["img/foto-01.webp", "Unser erstes gemeinsames Foto", "quer"],
    ["img/foto-02.webp", "Ausflug am Schneeberg", "quer"],
    ["img/foto-03.webp", "Mit dem Fahrrad unterwegs", "hoch"],
    ["img/foto-04.webp", "Mit dem Fahrrad unterwegs", "quer"],
    ["img/foto-05.webp", "Urlaub im Waldviertel", "hoch"],
    ["img/foto-06.webp", "Sponsion", "hoch"],
    ["img/foto-07.webp", "Sommer zu zweit", "hoch"],
    ["img/foto-08.webp", "Sponsion", "hoch"],
    ["img/foto-09.webp", "Urlaub in Irland", "quer"],
    ["img/foto-10.webp", "Urlaub in Irland", "quer"],
    ["img/foto-11.webp", "Urlaub in Irland", "quer"],
    ["img/foto-12.webp", "Zunge raus!", "quer"],
    ["img/foto-13.webp", "Urlaub in Hinterstoder", "quer"],
    ["img/foto-14.webp", "Urlaub in Norwegen", "hoch"],
    ["img/foto-15.webp", "Urlaub in Norwegen", "quer"],
    ["img/foto-16.webp", "Urlaub in Norwegen", "hoch"],
    ["img/foto-19.webp", "Urlaub in Umag", "quer"],
    ["img/foto-20.webp", "Urlaub in Umag", "quer"]
  ]
};
