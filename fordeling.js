// Simulert fordeling etter plass i køen
// Den som står først i køen får sitt høyeste valg som fortsatt er ledig,
// så er det nestemann sin tur. Hver bolig kan bare gå til en kjøper.

function fordelBoliger() {
  // Sorterer på plass i køen uten å endre listen i kjopere.js
  const ko = kjopere.slice().sort(function (a, b) {
    return a.plass - b.plass;
  });

  let tatt = [];
  let resultat = [];
  ko.forEach(function (kjoper) {
    let fikk = null;
    let valgNr = 0;
    for (let i = 0; i < kjoper.valg.length; i++) {
      if (!tatt.includes(kjoper.valg[i])) {
        fikk = kjoper.valg[i];
        valgNr = i + 1;
        break;
      }
    }
    if (fikk !== null) {
      tatt.push(fikk);
    }
    // valg 0 betyr at kjøperen ikke fikk noen av sine 3
    resultat.push({ kjoper: kjoper.nr, plass: kjoper.plass, bolig: fikk, valg: valgNr });
  });
  return resultat;
}

// Skjermen med eksempel på fordelingen
document.getElementById("knappSeFordeling").addEventListener("click", function () {
  visSkjerm("skjerm-fordeling");
});
document.getElementById("knappTilbakeInfo").addEventListener("click", function () {
  visSkjerm("skjerm-info");
});
document.getElementById("knappForstaatt").addEventListener("click", function () {
  visSkjerm("skjerm-info");
});
