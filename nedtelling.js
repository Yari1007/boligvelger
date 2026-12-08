// Fristen og hvor lang tid det er igjen
// EIER setter fristen på sin side, da ligger den i nettleseren.
// Er den ikke satt, er fristen 14 dager frem i tid kl 12, så prototypen alltid kan testes.
const maaneder = ["januar", "februar", "mars", "april", "mai", "juni", "juli",
"august", "september", "oktober", "november", "desember"];
function hentFrist() {
const lagret = localStorage.getItem("boligvelger-frist");
if (lagret === null || lagret === "") {
const frist = new Date();
frist.setDate(frist.getDate() + 14);
frist.setHours(12, 0, 0, 0);
return frist;
}
return new Date(lagret);
}
// Gir f.eks "18. desember kl. 12"
function fristSomTekst() {
const frist = hentFrist();
let tekst = frist.getDate() + ". " + maaneder[frist.getMonth()] + " kl. " +
frist.getHours();
if (frist.getMinutes() !== 0) {
tekst += ":" + String(frist.getMinutes()).padStart(2, "0");
}
return tekst;
}
// Antall dager igjen, regnet i datoer (i dag til fristdagen)
function dagerIgjen() {
const frist = hentFrist();
const fristDag = new Date(frist.getFullYear(), frist.getMonth(),
frist.getDate());
const naa = new Date();
const iDag = new Date(naa.getFullYear(), naa.getMonth(), naa.getDate());
return Math.round((fristDag - iDag) / (1000 * 60 * 60 * 24));
}
function visFrist() {
// Fristen settes inn alle steder den står
document.querySelectorAll(".fristTekst").forEach(function (felt) {
felt.textContent = fristSomTekst();
});
let tekst = "";
const dager = dagerIgjen();
if (hentFrist() < new Date()) {
tekst = "Fristen er ute.";
} else if (dager === 0) {
tekst = "Fristen er i dag kl. " + hentFrist().getHours() + ".";
} else if (dager === 1) {
tekst = "1 dag igjen til fristen (" + fristSomTekst() + ").";
} else {
tekst = dager + " dager igjen til fristen (" + fristSomTekst() + ").";
}
document.querySelectorAll(".nedtelling").forEach(function (felt) {
felt.textContent = tekst;
});
}
// Oppdateres når siden åpnes og etter hvert trykk
document.addEventListener("click", visFrist);
visFrist();
