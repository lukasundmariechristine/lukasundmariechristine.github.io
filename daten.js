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

  // Fotos vom Ort: [Datei, Beschreibung, Form]  (Form: breit, quer oder hoch)
  ortsfotos: [
    ["img/ort-1.webp", "Blick durch den Torbogen in den Saal", "breit"],
    ["img/ort-2.webp", "Gedeckte Tafel vor der Steinwand", "quer"],
    ["img/ort-3.webp", "Gedeckte Tische bei den Bogenfenstern", "quer"],
    ["img/ort-4.webp", "Tischschmuck in Salbeigrün", "hoch"],
    ["img/ort-5.webp", "Lange Tafel mit Eukalyptus", "hoch"],
    ["img/ort-6.webp", "Der Saal des Heurigen Habacht", "breit"]
  ],

  // bild: herz, ringe, glas, torte, tafel, musik, wuerfel, uhr
  ablauf: [
    { zeit: "13:30", was: "Ankommen",               bild: "herz",    text: "Bitte kommt zwischen 13:30 und 13:45 Uhr." },
    { zeit: "14:00", was: "Trauung",                bild: "ringe",   text: "Wir geben uns das Ja-Wort." },
    { zeit: "14:30", was: "Aperitif & Agape",       bild: "glas",    text: "" },
    { zeit: "15:00", was: "Hochzeitstorte & Kaffee", bild: "torte",  text: "" },
    { zeit: "18:00", was: "Tafel",                  bild: "tafel",   text: "Den Sitzplan findet ihr vor Ort." },
    { zeit: "20:00", was: "Hochzeitstanz",          bild: "musik",   text: "" },
    { zeit: "20:30", was: "Spiele",                 bild: "wuerfel", text: "" },
    { zeit: "02:00", was: "Sperrstunde",            bild: "uhr",     text: "" }
  ],

  // Am Tag der Trauung erreichbar
  kontakte: [
    { name: "Vanessa",     telefon: "0664 4201479" },
    { name: "Ann-Kathrin", telefon: "0664 1006082" },
    { name: "Noah",        telefon: "0676 3142566" },
    { name: "Jakob",       telefon: "0690 10116660" }
  ],

  // Fotos der Reihe nach: [Datei, Bildunterschrift]
  momente: [
    ["img/foto-01.webp", "Unser erstes gemeinsames Foto"],
    ["img/foto-02.webp", "Ausflug am Schneeberg"],
    ["img/foto-03.webp", "Mit dem Fahrrad unterwegs"],
    ["img/foto-04.webp", "Mit dem Fahrrad unterwegs"],
    ["img/foto-05.webp", "Urlaub im Waldviertel"],
    ["img/foto-06.webp", "Sponsion"],
    ["img/foto-07.webp", "Sommer zu zweit"],
    ["img/foto-08.webp", "Sponsion"],
    ["img/foto-09.webp", "Urlaub in Irland"],
    ["img/foto-10.webp", "Urlaub in Irland"],
    ["img/foto-11.webp", "Urlaub in Irland"],
    ["img/foto-12.webp", "Zunge raus!"],
    ["img/foto-13.webp", "Urlaub in Hinterstoder"],
    ["img/foto-14.webp", "Urlaub in Norwegen"],
    ["img/foto-15.webp", "Urlaub in Norwegen"],
    ["img/foto-16.webp", "Urlaub in Norwegen"],
    ["img/foto-17.webp", "Für unsere Einladung"],
    ["img/foto-18.webp", "Für unsere Einladung"],
    ["img/foto-19.webp", "Urlaub in Umag"],
    ["img/foto-20.webp", "Urlaub in Umag"]
  ]
};
