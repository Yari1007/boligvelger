// Oversikt for EIER: hvor mange som har rangert hver leilighet
// Eksempeldata. Tallene er laget for hånd ut fra boligene i data.js:
// boliger i høye etasjer og med utsikt mot fjorden har flest som nr 1.
// nr1 + nr2 + nr3 skal alltid bli det samme som "interesserte" i data.js.
const interesse = {
  "1A": { nr1: 2, nr2: 2, nr3: 1 },
  "1B": { nr1: 1, nr2: 1, nr3: 1 },
  "2A": { nr1: 2, nr2: 3, nr3: 1 },
  "2C": { nr1: 4, nr2: 3, nr3: 2 },
  "3B": { nr1: 3, nr2: 3, nr3: 2 },
  "3C": { nr1: 0, nr2: 1, nr3: 1 },
  "4A": { nr1: 7, nr2: 4, nr3: 3 },
  "4B": { nr1: 4, nr2: 5, nr3: 3 },
  "5A": { nr1: 9, nr2: 4, nr3: 2 }
};

// Sjekker at tallene stemmer med data.js. Skriver i konsollen hvis noe er feil.
for (let i = 0; i < boliger.length; i++) {
  const bolig = boliger[i];
  const tall = interesse[bolig.id];
  if (tall.nr1 + tall.nr2 + tall.nr3 !== bolig.interesserte) {
  console.log("Tallene for " + bolig.id + " stemmer ikke med data.js");
  }
}
