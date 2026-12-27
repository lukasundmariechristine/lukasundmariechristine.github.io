/* =====================================================================
   ALLE ANGABEN ZUR HOCHZEIT VON LUKAS & MARIE-CHRISTINE

   So geht es:
   1. Text zwischen die Anführungszeichen "" schreiben.
   2. Was leer bleibt, steht auf der Seite als „folgt“.
   3. Die Beistriche am Zeilenende stehen lassen.
   ===================================================================== */
window.HOCHZEIT = {

  // Wann (Datum als Tag.Monat.Jahr, z. B. "26.6.2027", Uhrzeiten z. B. "13:00")
  datum: "",
  treffpunkt: "",
  trauung: "",
  ende: "",

  // Wo
  ort: "",          // Name der Location
  gemeinde: "",     // z. B. "Musterort"
  adresse: "",      // z. B. "Musterstraße 1, 1234 Musterort"
  ortText: "",      // ein Satz zum Ort
  breite: "",       // Koordinaten für die Wettervorhersage, z. B. "48.1434"
  laenge: "",       // z. B. "16.9763"

  // Zusagen und Liedwünsche
  whatsapp: "",     // Nummer, an die die Zusagen gehen, z. B. "+43 660 1234567"
  zusageBis: "",    // z. B. "1. März 2027"
  tabelle: "",      // Adresse der eigenen Google-Tabelle, falls gewünscht

  // Texte
  abendessen: "",
  getraenke: "",
  mitternacht: "",
  parken: "",
  hotels: "",
  heimfahrt: "",
  geschenke: "",

  // Fotos: Bilder in den Ordner img laden und hier den Namen eintragen, z. B. "img/wir.jpg"
  titelfoto: "",
  rubbelfoto: "",
  momente: [],      // z. B. ["img/1.jpg", "img/2.jpg"]
  ortsfotos: [],

  // Trauzeugen (Zeilen dürfen kopiert werden)
  trauzeugen: [
    { rolle: "Trauzeugin der Braut",       name: "", titel: "", text: "", telefon: "", foto: "" },
    { rolle: "Trauzeuge des Bräutigams",   name: "", titel: "", text: "", telefon: "", foto: "" }
  ]
};
