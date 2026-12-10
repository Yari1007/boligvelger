# Boligvelgeren

Prototype for EIER laget i PRO203 Smidig prosjekt (Høyskolen Kristiania), gruppe Platina.

Kjøperen får SMS, ser på boligene i Lia Hageby, lagrer favoritter, rangerer topp 3 og sender inn valget. Megleren hos EIER logger inn, ser interessen per leilighet, setter fristen og kjører en test av fordelingen.

Alle boliger, priser, kjøpere og tall er eksempler.

Prototypen: https://yari1007.github.io/boligvelger/

## Kjøre prototypen

- På nett: åpne lenken over, helst på mobil.
- Lokalt: last ned koden (Code > Download ZIP), pakk ut og åpne index.html i en nettleser. Det trengs ingen installasjon, server eller pakker.
- Innlogging for EIER (simulert): brukernavn megler, kode 1234.
- Frist, salg og valg lagres i nettleseren (localStorage). Start på nytt sletter valget. Fristen kan endres på EIER-siden.

## Filer

| Fil | Hva den gjør |
| --- | --- |
| index.html | Alle skjermene i prototypen |
| style.css | Utseendet |
| data.js | Boligene og bildene |
| script.js | Bytte skjerm, bygget, boligkortet, favoritter, sammenligning, rangering og kvittering |
| filter.js | Filter for sol, utsikt og etasje |
| lagring.js | Lagrer favoritter og rangering i nettleseren |
| innsending.js | Sjekk før innsending og simulert BankID |
| nedtelling.js | Fristen og hvor mange dager som er igjen |
| paaminnelse.js | SMS-påminnelse dagen før fristen |
| laas.js | Låser valget når fristen er ute |
| eier.js | Oversikten for EIER (graf, tabell og fordeling) |
| eierlogin.js | Innlogging for EIER (simulert) |
| salg.js | EIER setter fristen og åpner eller stenger salget |
| kjopere.js | Eksempel på kjøpere med plass i køen og topp 3 |
| fordeling.js | Simulert fordeling etter plass i køen |
| bilder/ | Bildene på boligkortet, kilder og lisens står i bilder/kilder.md |
| dokumentasjon/ | Testplan, leveransetest, brukertest, trusselvurdering og risikovurdering |

## Slik har vi jobbet i GitHub

- Alle i gruppa har lagt inn sin egen del fra sin egen konto, med en commit når delen var ferdig.
- Hver person har egne js-filer der det går, så vi slipper å endre de samme linjene samtidig.
- Endringer gjøres i filen som ligger i GitHub, og vi åpner siden og tester etter hver commit.
- I sprint 1 måtte noen commits rettes etter innliming. I sprint 2 har hvert steg en sjekk etterpå, og alt testes i leveransetesten.
- Product owner går gjennom commits og retter små feil der delene møtes.

## Kodestil

- Vanlig HTML, CSS og JavaScript, ingen rammeverk
- Norske navn på funksjoner og variabler, for eksempel visBolig og favoritter
- Korte kommentarer på norsk der det trengs
- Knapper kobles til med addEventListener nederst i filene
- Tekst fra brukeren settes inn med textContent, ikke innerHTML
