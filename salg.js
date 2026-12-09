// EIER åpner salget og setter fristen
// Lagres i nettleseren, så kjøpersidene i prototypen bruker samme frist.
// I den ekte løsningen lagres dette hos EIER.
const salgFristNokkel = "boligvelger-frist";
const salgApentNokkel = "boligvelger-salg";

function salgErApent() {
    return localStorage.getItem(salgApentNokkel) !== "stengt";
}

// Viser fristen og om salget er åpent
function visSalg() {
    let frist = localStorage.getItem(salgFristNokkel);
    if (frist === null || frist === "") {
        // Ikke satt ennå: viser 14 dager frem kl 12, samme som kjøpersiden bruker da
        const forslag = new Date();
        forslag.setDate(forslag.getDate() + 14);
        let maaned = forslag.getMonth() + 1;
        let dag = forslag.getDate();
        if (maaned < 10) {
            maaned = "0" + maaned;
        }
        if (dag < 10) {
            dag = "0" + dag;
        }
        frist = forslag.getFullYear() + "-" + maaned + "-" + dag + "T12:00";
    }
    document.getElementById("fristInput").value = frist;

    if (salgErApent()) {
        document.getElementById("salgStatus").textContent = "Salget er åpent. Kjøperne kan velge bolig.";
        document.getElementById("knappSalg").textContent = "Steng salget";
    } else {
        document.getElementById("salgStatus").textContent = "Salget er stengt. Kjøperne kommer ikke inn i boligvelgeren.";
        document.getElementById("knappSalg").textContent = "Åpne salget";
    }
}

function lagreFrist() {
    const verdi = document.getElementById("fristInput").value;
    const melding = document.getElementById("fristMelding");
    if (verdi === "") {
        melding.textContent = "Velg dato og klokkeslett for fristen.";
        return;
    }

    localStorage.setItem(salgFristNokkel, verdi);
    melding.textContent = "Fristen er lagret.";
}
function byttSalg() {
    if (salgErApent()) {
        localStorage.setItem(salgApentNokkel, "stengt");
    } 
    else {
        localStorage.setItem(salgApentNokkel, "apent");
    }
    visSalg();
}
document.getElementById("knappLagreFrist").addEventListener("click", lagreFrist);
document.getElementById("knappSalg").addEventListener("click", byttSalg);
