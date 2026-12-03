// Innsending: sjekk før man sender inn

function sendInn() {
    const melding = document.getElementById("sjekkMelding");

    // Må ha minst 1 bolig i rangeringen
    if (rangering.length === 0) {
        melding.textContent = "Du har ingen boliger i rangeringen. Lagre minst 1 bolig og ranger den før du sender inn.";
        return;
    }

    melding.textContent = "";
    visKvittering();
}

document.getElementById("knappSendInn").addEventListener("click", sendInn);
