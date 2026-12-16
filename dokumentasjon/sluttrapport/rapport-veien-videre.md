## 4. Veien videre

Prototypen demonstrerer hvordan kjøperen kan velge en bolig og hvordan EIER kan ha oversikt over salget, men den er fortsatt ikke en fullstendig løsning. Nedenfor er det som gjenstår i produktbackloggen etter sprint 3 (vedlegg 5), samt hva trusselvurderingen viser må være på plass før løsningen kan brukes med faktiske kjøpere. Rekkefølgen er den vi ville ha fulgt, og er basert på hva testpersonene savnet.

### Neste sprinter i prototypen

#### Kjøperen ser resultatet av fordelingen

I dag er det bare EIER som kan se hvordan boligene ble fordelt. En testperson var usikker på når svaret ville komme (vedlegg 4 i prosjektresultatet). Etter fristen bør kjøperen kunne åpne boligvelgeren for å se hvilken bolig hen ble tildelt, eller om hen ikke fikk noen. Fordelingen er allerede på plass, så arbeidet gjelder hovedsakelig kjøpersiden.

#### Rangere flere enn tre boliger, eller se sjansen

I eksempelet fikk kun seks av ni leiligheter en kjøper som hadde dem som førstevalg (K29, K20, K30, K01, K24 og K28 fikk førstevalget sitt). Dette tyder på at mange ønsker seg de samme boligene, og at kjøpere langt bak i køen ofte har brukt opp alle valgene sine på boliger andre allerede har fått. Vi ser to mulige løsninger: Kjøperen kan rangere flere boliger eller få se hvor mange som allerede har en bolig som førstevalg. Den siste løsningen er vanskeligere å forklare, men gjør det mulig for kjøperen å ta et mer informert valg. Dette bør testes med brukere før vi tar en beslutning.

#### Kort tekst om EIER og hvem man kan kontakte

En testperson ønsket å få vite mer om selskapet før innsending, siden hen var bekymret for å bli svindlet. I brukertesten av v2 var tryggheten ved innsending i snitt 3,9 av 5, og dette er den enkleste måten å øke den på.

### Før løsningen kan brukes på ekte

#### Ekte innlogging med BankID

Innloggingen og BankID er simulert i prototypen. En reell løsning må knytte kjøperen til køen hos EIER og benytte BankID før innsending, slik trusselvurderingen anbefaler.

#### Server og lagring hos EIER

I dag lagres valg, tidsfrist og salg i nettleseren. Trusselvurderingen viste at en kjøper dermed selv kan endre fristen. Alt som bestemmer fordelingen, må lagres og kontrolleres på serveren hos EIER. Det omfatter også sletting av opplysninger tre måneder etter fordelingen, tofaktorinnlogging for meglere og en begrensning på antall innloggingsforsøk.

### Videre testing

Våre brukertester besto av åtte personer per runde, og bare noen få av dem står egentlig i kø for å kjøpe bolig. Neste test bør gjennomføres med reelle kjøpere hos EIER, på mobil og med identisk testmanus for alle, slik at resultatene kan sammenlignes. Vi ville også prøvd løsningen med skjermleser, siden knappene i rangeringen nå opplyser hvilken leilighet som flyttes.

### Hvis vi skulle fortsatt prosjektet

Dersom vi hadde fortsatt, ville vi beholdt ukelange sprinter og inkludert en brukertest i hver sprint. Det var brukertestene som førte til de mest merkbare forbedringene. Vi ville også inkludert EIER i gjennomgangene, slik at kunden, og ikke vi, prioriterer backloggen.
