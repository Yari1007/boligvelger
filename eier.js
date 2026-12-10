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

// ---------- Skjermen for EIER ----------
let skjermFoerEier = "skjerm-sms";
// Søylegraf laget med div-er, en søyle per leilighet
function tegnGraf() {
  // Den høyeste søylen blir 130 px høy, de andre i forhold til den
  let mest = 0;
  for (let i = 0; i < boliger.length; i++) {
    if (boliger[i].interesserte > mest) {
      mest = boliger[i].interesserte;
    }
  }
  
  let html = "";
  for (let i = 0; i < boliger.length; i++) {
    const bolig = boliger[i];
    const hoyde = Math.round(bolig.interesserte / mest * 130);
    html += '<div class="soyle">' +
      "<span>" + bolig.interesserte + "</span>" +
      '<div class="fyll" style="height: ' + hoyde + 'px;"></div>' +
      '<span class="navn">' + bolig.id + "</span></div>";
  }
  document.getElementById("eierGraf").innerHTML = html;
}

let sorterPopulaer = false;
// Tabell med antall interesserte og hvor mange som har boligen som nr 1, 2 og 3
function tegnTabell() {
  // Kopi av listen, så rekkefølgen i data.js ikke endres
  let liste = boliger.slice();
  if (sorterPopulaer) {
    liste.sort(function (a, b) {
      return b.interesserte - a.interesserte;
    });
  }
  
  let html = "<tr><th>Leil.</th><th>Interesserte</th><th>Nr 1</th><th>Nr 2</th><th>Nr 3</th></tr>";
  for (let i = 0; i < liste.length; i++) {
    const bolig = liste[i];
    const tall = interesse[bolig.id];
    html += "<tr><td><b>" + bolig.id + "</b></td><td>" + bolig.interesserte + "</td><td>" +
      tall.nr1 + "</td><td>" + tall.nr2 + "</td><td>" + tall.nr3 + "</td></tr>";
  }
  document.getElementById("eierTabell").innerHTML = html;
  
  if (sorterPopulaer) {
    document.getElementById("knappSorter").textContent = "Sorter på leilighet";
  } else {
    document.getElementById("knappSorter").textContent = "Sorter på mest populær";
  }
}

function visEier() {
  // Husker hvor man var, så Tilbake går dit
  skjermFoerEier = document.querySelector(".skjerm.vises").id;
  tegnGraf();
  tegnTabell();
  visSalg();
  visSkjerm("skjerm-eier");
  // Kjøperens meny skal ikke vises her
  document.getElementById("toppmeny").style.display = "none";
}

// For EIER går til innloggingen først (eierlogin.js)
document.getElementById("knappEier").addEventListener("click", function () {
    visEierInnlogging();
});
document.getElementById("knappTilbakeEier").addEventListener("click", function () {
  visSkjerm(skjermFoerEier);
});

document.getElementById("knappSorter").addEventListener("click", function () {
  sorterPopulaer = !sorterPopulaer;
  tegnTabell();
});

// ---------- Fordeling (test) ----------
// Bruker fordelBoliger() fra fordeling.js og viser resultatet i en tabell
function visFordeling() {
  const oppsummering = document.getElementById("fordelingOppsummering");
  if (typeof fordelBoliger !== "function") {
    oppsummering.textContent = "Fordelingen er ikke lagt inn ennå.";
    return;
  }

  const resultat = fordelBoliger();
  let antallNr1 = 0;
  let utenBolig = 0;
  let html = "<tr><th>Kjøper</th><th>Plass i køen</th><th>Bolig</th><th>Valg</th></tr>";
  
  for (let i = 0; i < resultat.length; i++) {
    const rad = resultat[i];
    if (rad.valg === 1) {
      antallNr1++;
    }
    
    if (rad.bolig === null) {
      utenBolig++;
      html += '<tr class="ingenBolig"><td>' + rad.kjoper + "</td><td>" + rad.plass + "</td><td>Ingen</td><td>-</td></tr>";
    } else {
      html += "<tr><td>" + rad.kjoper + "</td><td>" + rad.plass + "</td><td><b>" + rad.bolig + "</b></td><td>nr " + rad.valg + "</td></tr>";
    }
  }
  document.getElementById("fordelingTabell").innerHTML = html;
  oppsummering.textContent = antallNr1 + " av " + resultat.length + " kjøpere fikk førstevalget sitt. " + utenBolig + " fikk ingen av sine 3.";
}

document.getElementById("knappFordel").addEventListener("click", visFordeling);
