// Filter for sol, utsikt og etasje (fra ekspertintervjuet)

// Finner alle ulike verdier i et felt, f.eks alle typer sol
function ulikeVerdier(felt) {
  let verdier = [];
  boliger.forEach(function (bolig) {
    if (!verdier.includes(bolig[felt])) {
      verdier.push(bolig[felt]);
    }
  });
  return verdier;
}

// Legger valgene inn i en nedtrekksliste
function fyllValg(listeId, verdier, ekstraTekst) {
  const liste = document.getElementById(listeId);
  verdier.forEach(function (verdi) {
    const valg = document.createElement("option");
    valg.value = verdi;
    valg.textContent = verdi + ekstraTekst;
    liste.appendChild(valg);
  });
}

fyllValg("filterSol", ulikeVerdier("sol"), "");
fyllValg("filterUtsikt", ulikeVerdier("utsikt"), "");
fyllValg("filterEtasje", [1, 2, 3, 4, 5], ". etg");

// Filter som er valgt blir markert med grønt
function markerFilter() {
  const lister = document.querySelectorAll(".filter select");
  lister.forEach(function (liste) {
    if (liste.value !== "") {
      liste.classList.add("aktiv");
    } else {
      liste.classList.remove("aktiv");
    }
  });
}

document.getElementById("filter").addEventListener("change", markerFilter);
