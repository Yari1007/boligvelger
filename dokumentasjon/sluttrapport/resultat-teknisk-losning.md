## 1.4 Teknisk løsning og utviklingsmiljø

### Hvor finner man løsningen?

Boligvelgeren er publisert på GitHub Pages. Kjøperen kan åpne prototypen på mobil eller PC uten å logge inn.

- Prototype: https://yari1007.github.io/boligvelger/
- Kildekode: https://github.com/Yari1007/boligvelger (også lagt ved som vedlegg 1)

EIER-delen har en simulert innlogging med brukernavnet `megler` og koden `1234`.

### Valg av teknologi

Vi bygde prototypen med HTML, CSS og JavaScript. Gruppa består av seks studenter fra cybersikkerhet og to fra data science, med ulik erfaring med frontend-rammeverk. Ved å bruke vanlig JavaScript kunne alle åtte lese koden og bidra med sin del. Prototypen kan også åpnes direkte i en nettleser uten pakker eller byggesteg. GitHub Pages ga oss én fast lenke som vi kunne bruke i brukertestene, leveransetestene og sprintgjennomgangene.

Alt kjører i nettleseren. Prototypen har derfor ingen server som kan lagre innsendinger sentralt eller kontrollere fristen uavhengig av nettleseren. Innlogging, BankID og innsending er simulert (se kapittel 1.3).

### Oppbygging

Alle de 14 skjermene ligger i `index.html`. Funksjonen `visSkjerm` viser én skjerm om gangen. På mobil gir dette en opplevelse som ligner en app. Vi delte JavaScript-koden i flere filer, slik at flere i gruppa kunne jobbe samtidig på ulike deler av løsningen.

| Fil | Hva den gjør |
| --- | --- |
| `index.html` | Inneholder skjermene i prototypen |
| `style.css` | Styrer utseendet på tvers av skjermene |
| `data.js` | Inneholder data om de ni boligene, blant annet pris, sol, utsikt og bilder |
| `script.js` | Styrer bygget, boligkortet, favoritter, sammenligning, rangering og kvittering |
| `filter.js` | Filtrerer boliger etter sol, utsikt og etasje |
| `lagring.js` | Lagrer favoritter og rangering i nettleseren |
| `innsending.js` | Sjekker valget før innsending og simulerer BankID |
| `nedtelling.js`, `paaminnelse.js`, `laas.js` | Håndterer fristen, SMS-påminnelsen og låsing etter fristen |
| `eier.js`, `eierlogin.js`, `salg.js` | Håndterer EIER-siden, innloggingen og salget |
| `kjopere.js`, `fordeling.js` | Inneholder 32 eksempelkjøpere og simulerer boligfordelingen |

Favoritter, rangering, frist og salgsstatus lagres i `localStorage`, slik at opplysningene huskes mellom besøk i samme nettleser. For boligvalget lagres bare bolig-ID-ene. Det lagres ingen personopplysninger om kjøperen. Knappen **Start på nytt** sletter det som er lagret i prototypen.

### Slik kjører og endrer man løsningen

1. Last ned kildekoden fra GitHub via **Code → Download ZIP**, eller klon repoet med Git.
2. Åpne `index.html` i en nettleser. Hvis du lastet ned en ZIP-fil, pakker du den ut først. Vi testet løsningen i Google Chrome på PC og på iPhone.
3. Åpne utviklerverktøyet med **F12** på PC for å prøve mobilvisningen og se etter feil i konsollen.
4. Rediger filene i en teksteditor, for eksempel Visual Studio Code. Last inn siden på nytt for å se endringene lokalt.

Når en endring legges inn i `main`-grenen, publiserer GitHub Pages den nye versjonen.

### Arbeidsflyt og kodestil

Alle åtte gruppemedlemmene la inn sin egen del fra hver sin GitHub-konto. Repoet har rundt 150 commits. Vi testet siden etter hver commit, og product owner gikk gjennom endringene og rettet små feil der delene møttes.

Vi brukte norske navn som `visBolig` og `favoritter` og skrev korte kommentarer på norsk. Tekst som brukeren skriver inn, vises med `textContent`. `README.md` forklarer hva filene gjør, hvordan man åpner prototypen lokalt, og hvordan gruppa jobbet i GitHub.
