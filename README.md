# Boligvelgeren
Prototype for EIER laget i PRO203 Smidig prosjekt (Høyskolen Kristiania), gruppe 
Platina.
Kjøperen får SMS, ser på boligene i Lia Hageby, lagrer favoritter, rangerer topp 3 
og sender inn valget.
Alle boliger, priser og tall er eksempler.
Prototypen: https://yari1007.github.io/boligvelger/
## Filer
| Fil | Hva den gjør |
|---|---|
| index.html | Alle skjermene i prototypen |
| style.css | Utseendet |
| data.js | Boligene og bildene |
| script.js | Bytte skjerm, bygget, boligkortet, favoritter, sammenligning, 
rangering og kvittering |
| filter.js | Filter for sol, utsikt og etasje |
| eier.js | Oversikten for EIER (graf og tabell) |
| innsending.js | Sjekk før innsending og simulert BankID |
| lagring.js | Lagrer favoritter og rangering i nettleseren |
| bilder/ | Bildene på boligkortet, kilder og lisens står i bilder/kilder.md |
| dokumentasjon/ | Testplan, trusselvurdering og risikovurdering |
## Kodestil
- Vanlig HTML, CSS og JavaScript, ingen rammeverk
- Norske navn på funksjoner og variabler, for eksempel visBolig og favoritter
- Korte kommentarer på norsk der det trengs
- Knapper kobles til med addEventListener nederst i filene
- Tekst fra brukeren settes inn med textContent, ikke innerHTML
