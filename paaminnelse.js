// Påminnelse på SMS dagen før fristen
// I prototypen viser vi bare hvordan SMS-en ser ut. Fristen hentes fra nedtelling.js.
function visPaaminnelse() {
const tekst = "Hei! Husk at fristen for å velge bolig i Lia Hageby er i morgen, " + fristSomTekst() +
". Har du sendt inn, kan du fortsatt endre rangeringen frem til fristen. Åpne boligvelgeren:";
document.getElementById("paaminnelseTekst").textContent = tekst;
visSkjerm("skjerm-paaminnelse");
}
document.getElementById("knappSePaaminnelse").addEventListener("click", visPaaminnelse);
document.getElementById("knappTilbakeKvittering").addEventListener("click", function () {
visSkjerm("skjerm-kvittering");
});
document.getElementById("knappApneFraSms").addEventListener("click", function () {
  visSkjerm("skjerm-info");
});
