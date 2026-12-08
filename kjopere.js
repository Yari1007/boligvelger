// Eksempel på kjøpere med plass i køen og topp 3 (valg[0] er nr 1)
// Bare kjøpernummer, ingen navn. Laget for hånd ut fra tallene på EIER-siden:
// hver bolig har like mange kjøpere her som "interesserte" i data.js.
const kjopere = [
  { nr: "K01", plass: 9, valg: ["1B", "3C"] },
  { nr: "K02", plass: 27, valg: ["5A", "2A", "4A"] },
  { nr: "K03", plass: 26, valg: ["4A", "4B", "5A"] },
  { nr: "K04", plass: 24, valg: ["4B", "2C", "4A"] },
  { nr: "K05", plass: 30, valg: ["5A", "1A", "2C"] },
  { nr: "K06", plass: 6, valg: ["4A", "5A"] },
  { nr: "K07", plass: 19, valg: ["5A", "4B"] },
  { nr: "K08", plass: 7, valg: ["5A", "4A"] },
  { nr: "K09", plass: 11, valg: ["4A", "5A", "4B"] },
  { nr: "K10", plass: 2, valg: ["4A", "3B", "2C"] },
  { nr: "K11", plass: 4, valg: ["3B", "4A"] },
  { nr: "K12", plass: 23, valg: ["3B", "2C"] },
  { nr: "K13", plass: 29, valg: ["2A", "5A", "4B"] },
  { nr: "K14", plass: 16, valg: ["4A", "3B", "5A"] },
  { nr: "K15", plass: 10, valg: ["5A", "4B", "3B"] },
  { nr: "K16", plass: 12, valg: ["5A", "2C"] },
  { nr: "K17", plass: 20, valg: ["5A", "4B", "1A"] },
  { nr: "K18", plass: 25, valg: ["3B", "4A", "2A"] },
  { nr: "K19", plass: 22, valg: ["5A", "3B", "4A"] },
  { nr: "K20", plass: 3, valg: ["4B"] },
  { nr: "K21", plass: 32, valg: ["2C"] },
  { nr: "K22", plass: 15, valg: ["4B", "1A"] },
  { nr: "K23", plass: 8, valg: ["5A"] },
  { nr: "K24", plass: 13, valg: ["1A", "2A", "4B"] },
  { nr: "K25", plass: 14, valg: ["4A", "4B"] },
  { nr: "K26", plass: 17, valg: ["4B"] },
  { nr: "K27", plass: 21, valg: ["1A", "2A", "3C"] },
  { nr: "K28", plass: 18, valg: ["2A", "1B", "3B"] },
  { nr: "K29", plass: 1, valg: ["4A"] },
  { nr: "K30", plass: 5, valg: ["2C", "4A", "1B"] },
  { nr: "K31", plass: 31, valg: ["2C"] },
  { nr: "K32", plass: 28, valg: ["2C", "5A"] }
];

// Sjekker at antallet stemmer med data.js. Skriver i konsollen hvis noe er feil.
boliger.forEach(function (bolig) {
  let antall = 0;
  kjopere.forEach(function (kjoper) {
    if (kjoper.valg.includes(bolig.id)) {
      antall++;
    }
  });
  if (antall !== bolig.interesserte) {
    console.log("Kjøperne for " + bolig.id + " stemmer ikke med data.js");
  }
});
