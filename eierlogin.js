// Innlogging for megler før oversikten for EIER vises
// Simulering: ingen ekte brukere eller passord, og ingenting lagres.
// I den ekte løsningen må dette være innlogging hos EIER.

let eierInnlogget = false;

function visEierInnlogging() {
    if (eierInnlogget) {
        visEier();
        return;
    }
    document.getElementById("eierBruker").value = "";
    document.getElementById("eierKode").value = "";
    document.getElementById("eierLoginMelding").textContent = "";
    visSkjerm("skjerm-eierlogin");
    document.getElementById("toppmeny").style.display = "none";
}

function loggInnEier() {
    const bruker = document.getElementById("eierBruker").value.trim();
    const kode = document.getElementById("eierKode").value;
    const melding = document.getElementById("eierLoginMelding");

    if (bruker === "" || kode === "") {
        melding.textContent = "Skriv inn brukernavn og kode.";
        return;
    }
    // Bare demobrukeren virker i prototypen
    if (bruker !== "megler" || kode !== "1234") {
        melding.textContent = "Feil brukernavn eller kode.";
        return;
    }
    eierInnlogget = true;
    visEier();
    // Tilbake fra oversikten skal ikke gå til innloggingen
    skjermFoerEier = "skjerm-sms";
}

function loggUtEier() {
    eierInnlogget = false;
    visSkjerm("skjerm-sms");
}

document.getElementById("knappLoggInnEier").addEventListener("click", loggInnEier);
document.getElementById("knappLoggUtEier").addEventListener("click", loggUtEier);
document.getElementById("knappAvbrytEier").addEventListener("click", function () {
    visSkjerm("skjerm-sms");
});
