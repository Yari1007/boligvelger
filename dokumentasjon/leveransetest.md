# Leveransetest for Boligvelgeren

Leveransetesten sjekker at prototypen gjør det akseptkriteriene i backloggen sier, for sprint 1, 2 og 3. I sprint 3 kjøres hele testen på nytt på v3.1 av product owner. Den kjøres på den ferdige løsningen på [https://yari1007.github.io/boligvelger/](https://yari1007.github.io/boligvelger/), både på mobil og PC.

Slik fyller du inn: skriv OK eller Feil i kolonnen Mobil og PC. Er noe feil, skriv kort hva som skjedde under Kommentar og si fra til den som laget delen. Når feilen er rettet, tester du på nytt og skriver OK (rettet) og datoen.

Testet av:  Asli
Dato:  09/12/2026 - 10/12/2026
Nettleser og mobil: Google Chrome (PC) og iPhone (mobil)

## Sprint 1

| Nr | Funksjon | Krav | Slik tester du | Mobil | PC | Kommentar |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 | Plass i køen | Ordet ansiennitet er byttet ut på alle skjermer | Gå gjennom alle skjermene og se etter ordet | OK | OK | |
| 1.2 | Plass i køen | Infoskjermen forklarer hva plassen i køen betyr for sjansen | Åpne «Slik fungerer valget» og les den grå boksen | OK | OK | |
| 1.3 | Plass i køen | Prikkene (grønn, gul, rød) er forklart første gang de vises | Se under den grå boksen på «Slik fungerer valget» | OK | OK | |
| 1.4 | Binding | Det står at valget er bindende hvis du får boligen | Les steg 3 på «Slik fungerer valget» | OK | OK | |
| 1.5 | Binding | «Du betaler ikke noe nå» står på infoskjermen og ved Send inn | Se «Slik fungerer valget» og Oppsummering | OK | OK | |
| 1.6 | Endre frem til fristen | Rett over Send inn står det at man kan endre frem til fristen | Gå til Oppsummering | OK | OK | |
| 1.7 | Endre frem til fristen | Kvitteringen viser neste steg som en tidslinje | Send inn og se på kvitteringen | OK | OK | |
| 1.8 | Endre frem til fristen | Endre-knappen på kvitteringen tar deg til rangeringen | Trykk Endre rangering på kvitteringen | OK | OK | |
| 1.9 | Lagre valget | Favoritter og rangering er der etter at siden lastes på nytt | Lagre 2 boliger, last siden på nytt og se Favoritter | OK | OK | |
| 1.10 | Lagre valget | Start på nytt sletter det som er lagret | Trykk Start på nytt, last siden på nytt og se at Favoritter er 0 | OK | OK | |
| 1.11 | Vinduer | Hvert ledige vindu viser navnet på leiligheten | Åpne bygget og les vinduene | OK | OK | |
| 1.12 | Vinduer | Trykk på et vindu åpner boligkortet | Trykk på vinduet 3B | OK | OK | |
| 1.13 | Bilder | Boligkortet viser bilder, og man kan bla til neste | Åpne en bolig og trykk Neste og Forrige | OK | OK | |
| 1.14 | Bilder | Alle bilder har alt-tekst og fotograf | Se teksten under bildet | OK | OK | |
| 1.15 | Mer info | Kortet viser balkong, felleskostnader og innflytting | Åpne 2C og les tabellen | OK | OK | |
| 1.16 | Mer info | Plantegningen viser riktig antall soverom og balkong | Åpne 5A (4 rom, balkong) og 3C (2 rom, ingen balkong) | OK | OK | |
| 1.17 | Sammenlign 2 | Den beste verdien i hver rad er uthevet, like rader er grå | Lagre 3B og 1B, huk av begge og trykk Sammenlign 2 | OK | OK | |
| 1.18 | Sammenlign 2 | Tabellen virker på mobil uten å scrolle sidelengs | Se sammenligningen på mobil | OK | OK | |
| 1.19 | Filter | Valg for sol, utsikt og etasje, og valgt filter er markert | Velg Utsikt: Fjorden | OK | OK | |
| 1.20 | Filter | Bygget viser bare boliger som passer filtrene | Med Utsikt: Fjorden skal bare 4A og 5A være grønne | OK | OK | |
| 1.21 | Filter | Ingen treff gir en melding og en knapp for å nullstille | Velg i tillegg Sol: Morgen, og trykk Nullstill filter | OK | OK | |
| 1.22 | Oversikt for EIER | Tabell med antall interesserte og nr 1, 2 og 3, som kan sorteres | Logg inn som EIER og trykk Sorter på mest populær | OK | OK | |
| 1.23 | Oversikt for EIER | Søylegraf med en søyle per leilighet | Se grafen på oversikten for EIER | OK | OK | |
| 1.24 | Personvern | Send inn virker ikke før kjøperen har huket av | Gå til Oppsummering uten å huke av | OK | OK | |
| 1.25 | Simulert BankID | BankID-skjermen kommer før kvitteringen og sier at det er en simulering | Huk av og trykk Send inn | OK | OK | |
| 1.26 | Sjekk før innsending | Send inn virker ikke uten minst 1 bolig i rangeringen, og en melding forklarer hva som mangler | På PC: gå til Oppsummering, skriv rangering = [] i Console (F12) og trykk Send inn. På mobil: skriv Ikke testet | Ikke testet | OK | |
| 1.27 | Tilgjengelighet | Alle knapper er minst 44 px høye, og det synes hvor man er med tastaturet | Trykk Tab på PC og se den blå rammen | OK | OK | |



## Sprint 2

| Nr | Funksjon | Krav | Slik tester du | Mobil | PC | Kommentar |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 | Nedtelling | Startskjermen og rangeringen viser hvor mange dager som er igjen til fristen | Åpne «Slik fungerer valget» og rangeringen | OK | OK | |
| 2.2 | Nedtelling | Teksten bruker fristen fra EIER | Sett en ny frist som EIER og gå tilbake til kjøpersiden | OK | OK | |
| 2.3 | SMS-påminnelse | Kvitteringen og tidslinjen sier at man får SMS dagen før fristen | Send inn og se tidslinjen | OK | OK | |
| 2.4 | SMS-påminnelse | En simulert SMS kan vises, med riktig frist og lenke tilbake | Trykk Se SMS-en og Åpne boligvelgeren | OK | OK | |
| 2.5 | Hvorfor prisen | Kort tekst på boligkortet om etasje, sol og utsikt, maks 2 setninger | Åpne 5A og 3C og les teksten under tabellen | OK | OK | |
| 2.6 | Låse valget | Etter fristen er Endre og Send inn låst, og en melding forklarer det | Sett fristen til i går som EIER og gå til Oppsummering og kvitteringen | OK (rettet) | OK (rettet) | Manglet forklarende melding etter utløpt frist. Rettet 10.12.2026. |
| 2.7 | Låse valget | Valget som er sendt inn vises fortsatt | Se kvitteringen etter at fristen er ute | OK | OK | |
| 2.8 | Innlogging for EIER | For EIER åpner en innloggingsskjerm først | Trykk For EIER | OK | OK | |
| 2.9 | Innlogging for EIER | Feil brukernavn eller kode gir en melding | Skriv feil kode | OK | OK | |
| 2.10 | Innlogging for EIER | Logg ut tar deg tilbake, og du må logge inn på nytt | Trykk Logg ut og For EIER igjen | OK | OK | |
| 2.11 | Salget | EIER kan sette frist med dato og klokkeslett | Velg ny frist og trykk Lagre frist | OK | OK | |
| 2.12 | Salget | EIER kan stenge og åpne salget, og kjøperen får melding når salget er stengt | Trykk Steng salget, gå til SMS-skjermen og trykk Åpne boligvelgeren | OK | OK | |
| 2.13 | Fordeling | Kjøperne går i rekkefølge etter plass i køen og får høyeste ledige valg | Trykk Kjør fordeling (test) og se at plass 1 står først | OK | OK | |
| 2.14 | Fordeling | Tabellen viser bolig og valg, og de som ikke fikk noen bolig er merket | Se de grå radene med Ingen | OK | OK | |
| 2.15 | Fordeling | Antall som fikk førstevalget sitt står over tabellen | Les teksten over tabellen | OK | OK | |
| 2.16 | Slik blir boligene fordelt | Lenke fra «Slik fungerer valget» til et eksempel med 3 kjøpere | Trykk lenken under Start-knappen | OK | OK | |
| 2.17 | Utsikt | Lave etasjer viser et annet utsiktsbilde enn høye | Åpne 1A og 5A og bla til utsiktsbildet | OK | OK | |
| 2.18 | Personvern for EIER | EIER-siden viser kjøpernummer, ikke navn, og har en kort tekst om personvern | Se oversikten for EIER og fordelingen | OK | OK | |

## Sprint 3

| Nr | Funksjon | Krav | Slik tester du | Mobil | PC | Kommentar |
| --- | --- | --- | --- | --- | --- | --- |
| 3.1 | Rangering | Pilene viser Opp og Ned, og boligen flytter seg når man trykker | Lagre 3 boliger, gå til rangeringen og flytt nr 3 opp | OK | OK | |
| 3.2 | Rangering | Hjelpeteksten over listen forklarer hvordan man flytter en bolig | Les den grå teksten over listen | OK | OK | |
| 3.3 | Boligkort | Plassen i køen står rett under navnet på boligen, med prikken | Åpne 2C og se under overskriften | OK | OK | |
| 3.4 | Boligkort | Teksten sier at nummeret gjelder denne boligen, og nummeret er det samme som i rangeringen | Åpne 1B, les teksten og sammenlign med rangeringen | OK | OK | |

## Godkjenning fra product owner

Testet av product owner: Ahmad Yar Choudhary  
Dato: 15.12.2026 - 16.12.2026  
Godkjent: Ja. Hele testen ble kjørt på nytt på v3.1, på mobil og PC, og alle radene var OK.

## Oppsummering

Antall krav testet: 49 (45 fra sprint 1 og 2, 4 nye i sprint 3)  
Antall OK første gang: 48  
Antall feil som ble rettet: 1  
Feil som ikke er rettet: 0
