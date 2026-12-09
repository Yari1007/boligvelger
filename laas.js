// Låser valget når fristen er ute
// Fristen settes av EIER og ligger i nettleseren. Er den ikke satt, er fristen ikke ute.

const laasFristNokkel = "boligvelger-frist";

function fristErUte() {
    const frist = localStorage.getItem(laasFristNokkel);
    if (frist === null || frist === "") {
        return false;
    }
    return new Date() > new Date(frist);
}

function laasValget() {
    const ute = fristErUte();

    // Knappene for å endre og sende inn virker ikke etter fristen
    if (ute) {
        document.getElementById("knappEndre").disabled = true;
        document.getElementById("knappSendInn").disabled = true;
        document.getElementById("knappEndreRangering").disabled = true;
        document.getElementById("knappRanger").disabled = true;
    } else {
        document.getElementById("knappEndre").disabled = false;
        document.getElementById("knappEndreRangering").disabled = false;
    }

    // Meldingen om at fristen er ute
    const meldinger = document.querySelectorAll(".fristUte");
    meldinger.forEach(function (melding) {
        if (ute) {
            melding.style.display = "block";
        } else {
            melding.style.display = "none";
        }
    });
}

// Sjekkes når siden åpnes og etter hvert trykk
document.addEventListener("click", laasValget);
document.addEventListener("change", laasValget);
laasValget();
