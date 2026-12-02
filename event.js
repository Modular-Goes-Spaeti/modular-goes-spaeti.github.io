/* =====================================================================
   EVENT-DATEN – nur dieser Block wird für jede neue Runde geändert.
   date: "JJJJ-MM-TT" oder null (= Gästeliste noch nicht offen).
   Ab dem Tag nach dem Event schließt die Gästeliste automatisch.
   ===================================================================== */
const EVENT = {
  nr: 17,
  date: "2026-12-11",         // oder null, solange das Datum offen ist
  start: "18:00",
  end: "22:00",
  venue: "El Soto",
  address: "Urbanstr. 133, 10967 Berlin",
  lineup: ["Carla Stella", "Vamp Acid", "Varia Aves", "Matze Sampler"],
  flyer: "7935f111-image.jpg", // Datei im Projekt, oder null
  list: "GL #17",             // Name der Brevo-Liste; der Crew-Zähler zählt nur diese Kennung
  full: false                 // true = Gästeliste voll, Anmeldung zu (nur Newsletter möglich)
};
