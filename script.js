// Det som brukeren har valgt underveis
let favoritter = [];
let rangering = [];
let avkrysset = [];
let valgtEtasje = null;
let aktivBolig = null;


// ---------- Hjelpefunksjoner ----------

function finnBolig(id) {
  for (let i = 0; i < boliger.length; i++) {
    if (boliger[i].id === id) {
      return boliger[i];
    }
  }
  return null;
}

// 3.25 blir "3,25 mill" og 3.80 blir "3,8 mill"
function formaterPris(millioner) {
  let tekst = millioner.toFixed(2).replace(".", ",");
  if (tekst.endsWith("0")) {
    tekst = tekst.slice(0, -1);
  }
  if (tekst.endsWith(",0")) {
    tekst = tekst.slice(0, -2);
  }
  return tekst + " mill";
}

function formaterKroner(belop) {
  return belop.toLocaleString("nb-NO") + " kr";
}

// Forskjellen mellom markedspris og pris, rundet til nærmeste tusen
function beregnBesparelse(bolig) {
  return Math.round((bolig.markedspris - bolig.pris) * 1000) * 1000;
}

// Kort forklaring av prisen, maks 2 setninger
function prisForklaring(bolig) {
  let grunner = [];
  if (bolig.etasje >= 4) {
    grunner.push("høy etasje");
  }
  if (bolig.sol === "Hele dagen") {
    grunner.push("sol hele dagen");
  } else if (bolig.sol === "Kveld") {
    grunner.push("kveldssol");
  }
  if (bolig.utsikt === "Fjorden" || bolig.utsikt === "Skogen") {
    grunner.push("utsikt mot " + bolig.utsikt.toLowerCase());
  }
  const slutt = " Etasje, sol og utsikt er det som gjør mest forskjell på prisene i bygget.";
  if (grunner.length === 0) {
    return "Denne boligen ligger lavere og har mindre sol og utsikt enn mange av de andre, og det gjør prisen lavere." + slutt;
  }
  let liste = grunner[0];
  if (grunner.length === 2) {
    liste = grunner[0] + " og " + grunner[1];
  } else if (grunner.length === 3) {
    liste = grunner[0] + ", " + grunner[1] + " og " + grunner[2];
  }
  return "Denne boligen har " + liste + ", og det gjør prisen høyere." + slutt;
}

// Fargen på prikken styres av hvor mange som står foran i køen
function finnSjanse(bolig) {
  if (bolig.foran === 0) {
    return { farge: "gronnPrikk", tekst: "god sjanse" };
  } else if (bolig.foran <= 3) {
    return { farge: "gulPrikk", tekst: "middels sjanse" };
  } else {
    return { farge: "rodPrikk", tekst: "liten sjanse" };
  }
}

function plassIKo(bolig) {
  return "Du er nr " + (bolig.foran + 1) + " av " + bolig.interesserte + " interesserte";
}

function lagPrikk(bolig) {
  return '<span class="prikk ' + finnSjanse(bolig).farge + '"></span>';
}

function toppTre() {
  let liste = [];
  for (let i = 0; i < rangering.length && i < 3; i++) {
    liste.push(finnBolig(rangering[i]));
  }
  return liste;
}


// ---------- Bytte skjerm ----------

function visSkjerm(id) {
  const skjermer = document.querySelectorAll(".skjerm");
  skjermer.forEach(function (skjerm) {
    if (skjerm.id === id) {
      skjerm.classList.add("vises");
    } else {
      skjerm.classList.remove("vises");
    }
  });

  // Toppmenyen skal ikke vises på SMS-skjermen
  if (id === "skjerm-sms") {
    document.getElementById("toppmeny").style.display = "none";
  } else {
    document.getElementById("toppmeny").style.display = "flex";
  }
  window.scrollTo(0, 0);
}

function oppdaterFavorittKnapp() {
  document.getElementById("favorittKnapp").textContent = "Favoritter (" + favoritter.length + ")";
}


// ---------- Bygget ----------

function tegnBygg() {
  let html = "";

  etasjer.forEach(function (etasje) {
    // Ledige leiligheter i denne etasjen
    const ledige = synligeBoliger().filter(function (bolig) {
    return bolig.etasje === etasje;
    });

    // Ledige vinduer får navnet på leiligheten, f.eks 3B
    let vinduer = "";
    for (let i = 0; i < vinduerPerEtasje; i++) {
      if (i < ledige.length) {
        vinduer += '<span class="vindu ledig" data-id="' + ledige[i].id + '">' + ledige[i].id + "</span>";
      } else {
        vinduer += '<span class="vindu"></span>';
      }
    }

    let klasse = "etasje";
    if (etasje === valgtEtasje) {
      klasse += " valgt";
    }
    html += '<button type="button" class="' + klasse + '" data-etasje="' + etasje + '">' +
      "<span>" + etasje + ". etg</span>" +
      '<span class="vinduer">' + vinduer + "</span></button>";
  });
  document.getElementById("bygg").innerHTML = html;

  // Liste over ledige leiligheter i etasjen som er valgt
  let liste = "";
  if (valgtEtasje !== null) {
    liste = "<h2>Ledige i " + valgtEtasje + ". etasje</h2>";
    let antall = 0;
    synligeBoliger().forEach(function (bolig) {
      if (bolig.etasje !== valgtEtasje) {
        return;
      }
      antall++;
      let lagret = "";
      if (favoritter.includes(bolig.id)) {
        lagret = '<br><span class="graa">Lagret</span>';
      }
      liste += '<button type="button" class="leilighet" data-id="' + bolig.id + '">' +
        "<span><b>Leil. " + bolig.id + '</b><br><span class="graa">' + bolig.rom + " rom, " + bolig.kvm + " kvm</span></span>" +
        "<span>" + formaterPris(bolig.pris) + lagret + "</span></button>";
    });
    if (antall === 0) {
      liste += '<p class="graa">Ingen i denne etasjen passer filteret.</p>';
    }
  }
  document.getElementById("leilighetListe").innerHTML = liste;
}

function visBygg() {
  tegnBygg();
  visSkjerm("skjerm-bygg");
}


// ---------- Boligkortet ----------
let bildeNr = 0;

// Viser bildet med nummer bildeNr og hvem som har tatt det
function visBilde() {
  let bilde = bilder[bildeNr];
  let ekstra = "";
  // 1. og 2. etasje får et annet utsiktsbilde enn de høye etasjene
  if (bilde.fil === "bilder/utsikt.jpg" && aktivBolig !== null) {
    if (aktivBolig.etasje <= 2) {
      bilde = utsiktLav;
    }
    ekstra = " Eksempel på utsikt fra " + aktivBolig.etasje + ". etasje.";
  }
  const img = document.getElementById("boligBilde");
  img.src = bilde.fil;
  img.alt = bilde.alt;
  document.getElementById("bildeTekst").textContent =
   "Bilde " + (bildeNr + 1) + " av " + bilder.length + ". Foto: " + bilde.fotograf + ", " + bilde.side + ". Eksempelbilder." + ekstra;
}

function nesteBilde() {
  bildeNr++;
  if (bildeNr >= bilder.length) {
    bildeNr = 0;
  }
  visBilde();
}

function forrigeBilde() {
  bildeNr--;
  if (bildeNr < 0) {
    bildeNr = bilder.length - 1;
  }
  visBilde();
}

function visBolig(id) {
  aktivBolig = finnBolig(id);
  const bolig = aktivBolig;

  document.getElementById("boligTittel").textContent = "Leilighet " + bolig.id;

  // Plassen i køen øverst, så kjøperen ser den med en gang
  document.getElementById("boligKo").innerHTML = lagPrikk(bolig) + "<b>" + plassIKo(bolig) + "</b> i køen for denne boligen";

  // Enkel plantegning: stue til venstre, soverom og bad til høyre
  const soverom = bolig.rom - 1;
  let plan = '<div class="stue">Stue/kjøkken</div>';
  for (let i = 1; i <= soverom; i++) {
    if (soverom > 1) {
      plan += "<div>Sov " + i + "</div>";
    } else {
      plan += "<div>Sov</div>";
    }
  }
  plan += "<div>Bad</div>";
  if (bolig.balkong > 0) {
    plan += '<div class="balkong">Balkong</div>';
  }
  document.getElementById("plantegning").innerHTML = plan;

  let balkong = "Nei";
  if (bolig.balkong > 0) {
    balkong = bolig.balkong + " kvm";
  }

  document.getElementById("boligFakta").innerHTML = "<table>" +
    "<tr><td>Størrelse</td><td><b>" + bolig.rom + " rom, " + bolig.kvm + " kvm, " + bolig.etasje + ". etg</b></td></tr>" +
    "<tr><td>Markedspris</td><td>" + formaterPris(bolig.markedspris) + "</td></tr>" +
    "<tr><td>Din pris</td><td><b>" + formaterPris(bolig.pris) + "</b></td></tr>" +
    "<tr><td>Du sparer</td><td><b>ca. " + formaterKroner(beregnBesparelse(bolig)) + "</b></td></tr>" +
    "<tr><td>Sol</td><td>" + bolig.sol + "</td></tr>" +
    "<tr><td>Utsikt</td><td>" + bolig.utsikt + "</td></tr>" +
    "<tr><td>Balkong</td><td>" + balkong + "</td></tr>" +
    "<tr><td>Felleskostnader</td><td>" + formaterKroner(bolig.felleskost) + " per mnd</td></tr>" +
    "<tr><td>Innflytting</td><td>" + bolig.innflytting + "</td></tr>" +
    "</table>";
  
      // Starter alltid på første bilde
  bildeNr = 0;
  visBilde();
  
  oppdaterLagreKnapp();
  document.getElementById("prisForklaring").textContent = prisForklaring(bolig);
  visSkjerm("skjerm-bolig");
}

function oppdaterLagreKnapp() {
  const knapp = document.getElementById("knappLagre");
  if (favoritter.includes(aktivBolig.id)) {
    knapp.textContent = "Lagret ♥";
  } else {
    knapp.textContent = "Lagre ♡";
  }
}

function lagreEllerFjern() {
  const id = aktivBolig.id;
  if (favoritter.includes(id)) {
    favoritter = favoritter.filter(function (favoritt) {
      return favoritt !== id;
    });
  } else {
    favoritter.push(id);
  }
  oppdaterFavorittKnapp();
  oppdaterLagreKnapp();
}


// ---------- Favoritter og sammenligning ----------

function visFavoritter() {
  // Fjern avkrysninger for boliger som ikke er favoritter lenger
  avkrysset = avkrysset.filter(function (id) {
    return favoritter.includes(id);
  });

  let html = "";
  if (favoritter.length === 0) {
    html = '<div class="boks gratt">Du har ikke lagret noen boliger ennå.</div>';
  }
  favoritter.forEach(function (id) {
    const bolig = finnBolig(id);
    let huket = "";
    if (avkrysset.includes(id)) {
      huket = " checked";
    }
    html += '<label class="boks favoritt"><input type="checkbox" data-id="' + id + '"' + huket + ">" +
      "<span><b>Leil. " + id + "</b>, " + bolig.rom + " rom, " + bolig.kvm + " kvm, " + formaterPris(bolig.pris) +
      '<br><span class="graa">' + lagPrikk(bolig) + plassIKo(bolig) + "</span></span></label>";
  });
  document.getElementById("favorittListe").innerHTML = html;

  // Sammenlign krever akkurat 2, rangering krever minst 1
  document.getElementById("knappSammenlign").disabled = avkrysset.length !== 2;
  document.getElementById("knappRanger").disabled = favoritter.length === 0;
  visSkjerm("skjerm-favoritter");
}

function huketAvEllerPaa(hendelse) {
  const id = hendelse.target.dataset.id;
  if (!id) {
    return;
  }
  if (hendelse.target.checked) {
    avkrysset.push(id);
  } else {
    avkrysset = avkrysset.filter(function (x) {
      return x !== id;
    });
  }
  // Bare 2 kan være huket av, den eldste fjernes
  if (avkrysset.length > 2) {
    avkrysset.shift();
  }
  visFavoritter();
}

function visSammenligning() {
  const a = finnBolig(avkrysset[0]);
  const b = finnBolig(avkrysset[1]);

  // Hver rad: navn, tekst for a, tekst for b, tall for a, tall for b, hva som er best
  // "lav" = lavest er best, "hoy" = høyest er best, "" = ingen er best
  const rader = [
    ["Etasje", a.etasje + ". etg", b.etasje + ". etg", a.etasje, b.etasje, ""],
    ["Rom", a.rom, b.rom, a.rom, b.rom, "hoy"],
    ["Størrelse", a.kvm + " kvm", b.kvm + " kvm", a.kvm, b.kvm, "hoy"],
    ["Din pris", formaterPris(a.pris), formaterPris(b.pris), a.pris, b.pris, "lav"],
    ["Markedspris", formaterPris(a.markedspris), formaterPris(b.markedspris), a.markedspris, b.markedspris, ""],
    ["Du sparer", "ca. " + formaterKroner(beregnBesparelse(a)), "ca. " + formaterKroner(beregnBesparelse(b)), beregnBesparelse(a), beregnBesparelse(b), "hoy"],
    ["Pris per kvm", prisPerKvm(a), prisPerKvm(b), a.pris / a.kvm, b.pris / b.kvm, "lav"],
    ["Sol", a.sol, b.sol, a.sol, b.sol, ""],
    ["Utsikt", a.utsikt, b.utsikt, a.utsikt, b.utsikt, ""],
    ["Kø", "nr " + (a.foran + 1) + " av " + a.interesserte, "nr " + (b.foran + 1) + " av " + b.interesserte, a.foran, b.foran, "lav"]
  ];

  let html = "<tr><th></th><th>Leil. " + a.id + "</th><th>Leil. " + b.id + "</th></tr>";

  rader.forEach(function (rad) {
    let klasseA = "";
    let klasseB = "";
    let klasseRad = "";

    if (rad[3] === rad[4]) {
      // Like verdier blir grå
      klasseRad = ' class="lik"';
    } else if (rad[5] === "lav") {
      if (rad[3] < rad[4]) {
        klasseA = ' class="best"';
      } else {
        klasseB = ' class="best"';
      }
    } else if (rad[5] === "hoy") {
      if (rad[3] > rad[4]) {
        klasseA = ' class="best"';
      } else {
        klasseB = ' class="best"';
      }
    }

    html += "<tr" + klasseRad + '><td class="graa">' + rad[0] +
      "</td><td" + klasseA + ">" + rad[1] +
      "</td><td" + klasseB + ">" + rad[2] + "</td></tr>";
  });

  document.getElementById("sammenlignTabell").innerHTML = html;
  visSkjerm("skjerm-sammenlign");
}

function prisPerKvm(bolig) {
  const kroner = Math.round(bolig.pris * 1000000 / bolig.kvm);
  return formaterKroner(kroner);
}


// ---------- Rangering ----------

function visRangering() {
  // Rangeringen skal ha de samme boligene som favorittene
  rangering = rangering.filter(function (id) {
    return favoritter.includes(id);
  });
  favoritter.forEach(function (id) {
    if (!rangering.includes(id)) {
      rangering.push(id);
    }
  });

  let html = "";
  for (let i = 0; i < rangering.length; i++) {
    const bolig = finnBolig(rangering[i]);

    if (i === 3) {
      html += '<div class="skillelinje graa">Disse blir ikke sendt inn</div>';
    }

    let klasse = "boks rangering";
    if (i < 3) {
      klasse += " topp3";
    }
    let oppAv = "";
    let nedAv = "";
    if (i === 0) {
      oppAv = " disabled";
    }
    if (i === rangering.length - 1) {
      nedAv = " disabled";
    }

    html += '<div class="' + klasse + '">' +
      '<span class="plassnummer">' + (i + 1) + "</span>" +
      '<span class="info"><b>Leil. ' + bolig.id + "</b>, " + formaterPris(bolig.pris) +
      '<br><span class="graa">' + lagPrikk(bolig) + plassIKo(bolig) + "</span></span>" +
      '<span class="piler">' +
      '<button type="button" data-retning="opp" data-plass="' + i + '" aria-label="Flytt leilighet ' + bolig.id + ' opp"' + oppAv + ">▲ Opp</button>" +
      '<button type="button" data-retning="ned" data-plass="' + i + '" aria-label="Flytt leilighet ' + bolig.id + ' ned"' + nedAv + ">▼ Ned</button>" +
      "</span></div>";
  }
  document.getElementById("rangeringListe").innerHTML = html;
  visSkjerm("skjerm-rangering");
}

function flyttBolig(hendelse) {
  const knapp = hendelse.target.closest("button");
  if (!knapp || knapp.disabled) {
    return;
  }
  const fra = Number(knapp.dataset.plass);
  let til = fra + 1;
  if (knapp.dataset.retning === "opp") {
    til = fra - 1;
  }

  // Bytt plass på de to boligene
  const midlertidig = rangering[fra];
  rangering[fra] = rangering[til];
  rangering[til] = midlertidig;
  visRangering();
}


// ---------- Oppsummering og kvittering ----------

function visOppsummering() {
  let html = "";
  toppTre().forEach(function (bolig, i) {
    html += '<div class="boks"><b>' + (i + 1) + ". Leil. " + bolig.id + "</b>, " + bolig.rom + " rom, " + bolig.kvm + " kvm<br>" +
      formaterPris(bolig.pris) + ", du sparer ca. " + formaterKroner(beregnBesparelse(bolig)) +
      '<br><span class="graa">' + lagPrikk(bolig) + plassIKo(bolig) + "</span></div>";
  });
  document.getElementById("oppsummeringListe").innerHTML = html;
  visSkjerm("skjerm-oppsummering");
}

function visKvittering() {
  const naa = new Date();
  const dato = naa.toLocaleDateString("nb-NO");
  const klokkeslett = naa.toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit" });
  document.getElementById("kvitteringTid").textContent =
    "Sendt inn " + dato + " kl. " + klokkeslett + ". Kvittering er også sendt på SMS.";

  let html = "<p><b>Din rangering</b></p>";
  toppTre().forEach(function (bolig, i) {
    html += "<p>" + (i + 1) + ". Leil. " + bolig.id + " (" + formaterPris(bolig.pris) + ")</p>";
  });
  document.getElementById("kvitteringListe").innerHTML = html;
  visSkjerm("skjerm-kvittering");
}

function startPaaNytt() {
  favoritter = [];
  rangering = [];
  avkrysset = [];
  valgtEtasje = null;
  aktivBolig = null;
    document.getElementById("samtykke").checked = false;
  document.getElementById("knappSendInn").disabled = true;
  oppdaterFavorittKnapp();
  visSkjerm("skjerm-sms");
}


// ---------- Knapper ----------

document.getElementById("knappApne").addEventListener("click", function () {
  //Er salget stengt av EIER, kommer kjøperen ikke inn
  if (localStorage.getItem("boligvelger-salg") == "stengt") {
    document.getElementById("salgStengt").style.display="block";
    return;
  }
  document.getElementById("salgStengt").style.display = "none";
  visSkjerm("skjerm-info");
});

document.getElementById("knappStart").addEventListener("click", visBygg);

document.getElementById("bygg").addEventListener("click", function (hendelse) {
  // Trykk på et ledig vindu åpner boligkortet med en gang
  const vindu = hendelse.target.closest("[data-id]");
  if (vindu) {
    visBolig(vindu.dataset.id);
    return;
  }
  const knapp = hendelse.target.closest("[data-etasje]");
  if (knapp) {
    valgtEtasje = Number(knapp.dataset.etasje);
    tegnBygg();
  }
});

document.getElementById("leilighetListe").addEventListener("click", function (hendelse) {
  const knapp = hendelse.target.closest("[data-id]");
  if (knapp) {
    visBolig(knapp.dataset.id);
  }
});

document.getElementById("knappTilbakeBygg").addEventListener("click", visBygg);
document.getElementById("knappLagre").addEventListener("click", lagreEllerFjern);
document.getElementById("knappNesteBilde").addEventListener("click", nesteBilde);
document.getElementById("knappForrigeBilde").addEventListener("click", forrigeBilde);
document.getElementById("knappSeFavoritter").addEventListener("click", visFavoritter);
document.getElementById("favorittKnapp").addEventListener("click", visFavoritter);
document.getElementById("favorittListe").addEventListener("change", huketAvEllerPaa);
document.getElementById("knappSammenlign").addEventListener("click", visSammenligning);
document.getElementById("knappTilbakeFavoritter").addEventListener("click", visFavoritter);
document.getElementById("knappFlereBoliger").addEventListener("click", visBygg);
document.getElementById("knappRanger").addEventListener("click", visRangering);
document.getElementById("rangeringListe").addEventListener("click", flyttBolig);
document.getElementById("knappNeste").addEventListener("click", visOppsummering);
document.getElementById("knappEndre").addEventListener("click", visRangering);
document.getElementById("knappEndreRangering").addEventListener("click", visRangering);
document.getElementById("knappStartPaaNytt").addEventListener("click", startPaaNytt);
// Sende inn vriker først når kjøperen har huket av for personvern 
document.getElementById("samtykke").addEventListener("change", function () {
  const huketAv = document.getElementById("samtykke").checked;
  document.getElementById("knappSendInn").disabled = !huketAv;
});
visSkjerm("skjerm-sms");
