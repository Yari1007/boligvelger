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

// Gir bare boligene som passer alle filtrene
function synligeBoliger() {
  const sol = document.getElementById("filterSol").value;
  const utsikt = document.getElementById("filterUtsikt").value;
  const etasje = document.getElementById("filterEtasje").value;

  return boliger.filter(function (bolig) {
    if (sol !== "" && bolig.sol !== sol) {
      return false;
    }
    if (utsikt !== "" && bolig.utsikt !== utsikt) {
      return false;
    }
    if (etasje !== "" && bolig.etasje !== Number(etasje)) {
      return false;
    }
    return true;
  });
}

// Kjøres hver gang et filter endres
function brukFilter() {
  markerFilter();

  // Velger man etasje, vises leilighetene i den etasjen med en gang
  const etasje = document.getElementById("filterEtasje").value;
  if (etasje !== "") {
    valgtEtasje = Number(etasje);
  }
  tegnBygg();

  // Melding hvis ingen boliger passer
  const melding = document.getElementById("ingenTreff");
  if (synligeBoliger().length === 0) {
    melding.style.display = "block";
  } else {
    melding.style.display = "none";
  }
}

function nullstillFilter() {
  document.getElementById("filterSol").value = "";
  document.getElementById("filterUtsikt").value = "";
  document.getElementById("filterEtasje").value = "";
  brukFilter();
}

document.getElementById("filter").addEventListener("change", brukFilter);
document.getElementById("knappNullstill").addEventListener("click", nullstillFilter);
