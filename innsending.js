// Innsending: sjekk før man sender inn, og simulert BankID

function sendInn() {
    const melding = document.getElementById("sjekkMelding");
// Etter fristen kan man ikke sende inn
if (fristErUte()) {
    melding.textContent = "Fristen er ute, så valget kan ikke sendes inn.";
    return;
}
    // Må ha minst 1 bolig i rangeringen
    if (rangering.length === 0) {
        melding.textContent = "Du har ingen boliger i rangeringen. Lagre minst 1 bolig og ranger den før du sender inn.";
        return;
    }

    melding.textContent = "";
    visBankId();
}

// To tilfeldige ord, sånn som BankID viser. Bare for å vise flyten.
const ord1 = ["Grønn", "Rask", "Glad", "Stille", "Blå"];
const ord2 = ["katt", "elv", "fjell", "båt", "skog"];

function tilfeldig(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
}

function visBankId() {
    document.getElementById("bankidReferanse").textContent = tilfeldig(ord1) + " " + tilfeldig(ord2);
    const knapp = document.getElementById("knappBankId");
    knapp.disabled = false;
    knapp.textContent = "Jeg har bekreftet i appen";
    visSkjerm("skjerm-bankid");
}

// Later som innloggingen tar litt tid, så går vi videre til kvitteringen
function loggInn() {
    const knapp = document.getElementById("knappBankId");
    knapp.disabled = true;
    knapp.textContent = "Logger inn ...";
    setTimeout(visKvittering, 1500);
}

document.getElementById("knappSendInn").addEventListener("click", sendInn);
document.getElementById("knappBankId").addEventListener("click", loggInn);
document.getElementById("knappAvbrytBankId").addEventListener("click", visOppsummering);
