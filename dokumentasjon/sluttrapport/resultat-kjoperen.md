## 1.1 Løsningen for kjøperen

Boligvelgeren er utviklet for kjøpere som står i kø hos EIER og har fått tilbud om å velge bolig i et nytt boligprosjekt. I prototypen består prosjektet Lia Hageby av ni leiligheter. Ifølge casen får kjøpere ofte prislister i PDF-format og statiske plantegninger, noe som gjør det vanskelig å sammenligne boligene (EIER AS, 2026). Målet vårt er å gjøre det enklere for kjøperen å finne, sammenligne og rangere boliger på mobilen, samt føle seg trygg på valget før innsending.

Løsningen er tilpasset mobil, fordi kjøperen får tilgang via en SMS. Alle boliger, priser og kjøpere i prototypen er fiktive.

### Kjøperens vei gjennom løsningen

#### SMS og "Slik fungerer valget"

Kjøperen mottar en SMS fra EIER med en lenke til Boligvelgeren og informasjon om fristen (figur 1). Den første skjermen forklarer boligvalget i tre steg. Kjøperen får informasjon om hvordan plassen i køen påvirker sjansen for å få boligen, at valget er bindende hvis man får boligen og at det ikke kreves betaling nå. En nedtelling viser hvor mange dager som er igjen til fristen. Kjøperen kan også se et eksempel med tre kjøpere som viser hvordan boligene blir fordelt etter plass i køen.

#### Bygget og filter
Bygget vises som en fasade der de ledige leilighetene er merket med navn, for eksempel 3B (figur 2). Kjøperen kan filtrere boligene etter utsikt, sol og etasje. Boligene som passer med de valgte filtrene, markeres med grønt. Dersom ingen boliger passer, kommer det en melding med mulighet for å nullstille filtrene.

#### Boligkortet

Når kjøperen trykker på en leilighet i bygget, åpnes boligkortet (figur 3). Øverst vises plassen i køen for akkurat denne boligen, med en grønn, gul eller rød prikk som viser sjansen for å få den. Kortet samler  pris, markedspris, hvor mye man sparer, sol, utsikt, balkong, felleskostnader og innflytting. Kjøperen får også se bilder med fotografens navn, en enkel plantegning og et utsiktsbilde tilpasset etasjen. En kort tekst forklarer hvorfor prisene varierer mellom leilighetene.

#### Favoritter og sammenligning

Kjøperen kan lagre boliger som favoritter og velge to av dem for å sammenligne dem side om side. Den beste verdien i hver rad fremheves, mens rader med like verdier vises i grått.

#### Rangering 

Kjøperen kan rangere favorittene ved hjelp av knappene «▲ Opp» og «▼ Ned» (figur 4). De tre øverste boligene i rangeringen sendes inn. Favorittene og rangeringen lagres i nettleseren, slik at valgene beholdes selv om siden lastes på nytt. 

#### Oppsummering, BankID og kvittering

Oppsummeringen viser boligene i valgt rekkefølge og hva kjøperen binder seg til (figur 5). Over «Send inn» knappen står det at valget kan endres frem til fristen. For å sende inn må kjøperen godta personvernteksten og ha minst en bolig i rangeringen. Deretter gjennomføres en simulert BankID-verifisering. Kvitteringen bekrefter at valget er mottatt og hva som skjer videre (figur 6). Kjøperen får en SMS dagen før fristen og kan endre rangeringen helt frem til den. Når fristen er ute, deaktiveres knappene "Endre" og "Send inn", og en melding forklarer hva som skjer videre. 

### Visuelt 
Alle skjermene bruker samme stil, med lys grå bakgrunn, hvite kort og grønne knapper for hovedvalgene. Vi har brukt de samme ordene hele veien, for eksempel «Plass i køen» og «Favoritter». Knappene er minst 44 piksler høye, og en blå ramme viser hvor man er når man bruker tastaturet. Fargeprikkene for sjansen forklares første gang de vises, og de står alltid sammen med plassen i køen, for eksempel «nr 2 av 9 interesserte». Da må ikke kjøperen skille farger for å forstå sjansen.


### Hvordan løsningen endret seg
Kjøpersiden er bygget i tre runder, og hver endring kom fra testing. Under designsprinten forsto 2 av 6 testpersoner begrepet «ansiennitet», og alle åtte reagerte på at boligvalget var bindende (Gruppe Platina, 2026a). Begrepet ble endret til «Plass i køen» i v2, og informasjonen om binding «du betaler ikke noe nå» ble flyttet til første skjerm. I brukertesten av v2 klarte alle sju testpersonene som ble tatt med i resultatene, å forklare plassen i køen uten hjelp (vedlegg 4). Før- og etterbilder av skjermene fra v1, v2 og v3 ligger i vedlegg 7.

Den samme testen viste to ting vi rettet i sprint 3. Flere brukte tid på å finne ut hvordan man rangerer, så knappene fikk tekst i tillegg til pilene. En testperson var usikker på om køplassen gjaldt bare den ene boligen eller alle, og en annen fant den sent fordi den sto nederst. Derfor står plassen i køen nå øverst på boligkortet, med teksten «i køen for denne boligen». Begge endringene er testet i leveransetesten (kapittel 2).

Figur 1 til 6: skjermbilder av v3 (v3-sms.png, v3-info.png, v3-bygget.png, v3-boligkort.png, v3-rangering.png, v3-oppsummering.png, v3-kvittering.png).
