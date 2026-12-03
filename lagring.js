// Lagrer favoritter og rangering i nettleseren (localStorage),
// så valget er der neste gang man åpner boligvelgeren.
// Vi lagrer bare bolig-id-ene, ingen personopplysninger.

const lagringNokkel = "boligvelger-valg";

function lagreValg() {
    // Ingenting valgt (f.eks etter Start på nytt): slett det som er lagret
    if (favoritter.length === 0 && rangering.length === 0) {
        localStorage.removeItem(lagringNokkel);
        return;
    }

    const valg = {
        favoritter: favoritter,
        rangering: rangering
    };
    localStorage.setItem(lagringNokkel, JSON.stringify(valg));
}

function hentValg() {
    const tekst = localStorage.getItem(lagringNokkel);
    if (tekst === null) {
        return;
    }

    const valg = JSON.parse(tekst);
    favoritter = valg.favoritter;
    rangering = valg.rangering;
    oppdaterFavorittKnapp();
}

// Lagrer etter hvert trykk, da kommer alle endringer med
document.addEventListener("click", lagreValg);

hentValg();
