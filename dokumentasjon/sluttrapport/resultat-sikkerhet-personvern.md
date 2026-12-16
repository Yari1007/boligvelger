## 1.3 Sikkerhet og personvern

Når kjøperen sender inn boligvalget sitt, blir valget bindende og brukes til å avgjøre hvem som får hvilken bolig. Det kan få store konsekvenser hvis noen sender inn et valg på vegne av en annen, endrer et valg som allerede er sendt inn eller flytter fristen. En ferdig løsning vil også behandle navn, telefonnummer og plass i køen, og vi valgte å jobbe med sikkerhet og personvern fra starten av. Dette var et eget mål i sprint 1, og i sprint 2 oppdaterte vi trusselvurderingen (Gruppe Platina, 2026b, 2026c).

### Trusselvurdering med STRIDE

I sprint 1 tegnet vi et dataflytdiagram for å vise hvordan boligvalget går fra kjøperens mobil via BankID til innsending, lagring hos EIER og kvittering på SMS. Deretter brukte vi STRIDE til å vurdere mulige trusler i hvert steg. STRIDE deler trusler inn i seks kategorier. I sprint 2 utvidet vi vurderingen til å dekke hvordan megleren logger inn, setter fristen og starter boligfordelingen. Hele trusselvurderingen og begge dataflytdiagrammene ligger i vedlegg 5.

Trusselvurderingen tar utgangspunkt i en løsning som EIER kan ta i bruk. Prototypen simulerer BankID, meglerinnlogging og innsending for å vise hvordan prosessen kan fungere. Tabellen viser truslene vi prioriterte, tiltakene vi foreslo og hva prototypen viser.

| Trussel (STRIDE) | Foreslått tiltak | I prototypen |
| --- | --- | --- |
| Noen sender inn et boligvalg i en annens navn, for eksempel fra en lånt mobil (spoofing). | Bekreft kjøperens identitet med BankID rett før innsending. | En simulert BankID-skjerm vises før kvitteringen. |
| Kjøperen bestrider at hen sendte inn valget (repudiation). | Gi kjøperen en kvittering med boligvalget og tidspunktet for innsending, også på SMS. | Kjøperen får se en kvittering og en tidslinje. |
| Siden er treg eller utilgjengelig rett før fristen (denial of service). | Gjør det tydelig at kjøperen kan sende inn tidlig og endre valget frem til fristen. | Nedtelling og SMS dagen før fristen. |
| Noen får tak i meglerens passord og logger inn som megleren (spoofing). | Bruk tofaktorautentisering i den ferdige løsningen. | Innloggingen for EIER er simulert. |
| Navn og telefonnummer blir synlige for flere enn nødvendig (information disclosure). | Begrens kjøperopplysningene i megleroversikten til kjøpernummer og køplass. | Megleroversikten viser kjøpernummer og plass i køen. |
| En kjøper får mulighet til å endre fristen, som bare megleren skal kunne sette (elevation of privilege). | La EIERs server lagre fristen og kontrollere den ved hver innsending. | Fristen lagres i nettleseren. Se avsnittet om begrensninger. |

Vi prioriterte risikoen for at noen sender inn et boligvalg i en annens navn, og at siden blir utilgjengelig like før fristen. Et valg som sendes inn i feil navn kan påvirke boligfordelingen. Nedetid kan føre til at en kjøper går glipp av fristen. Etter sprint 1 la vi derfor inn to nye oppgaver i produktbackloggen. Påminnelsen før fristen og den simulerte innloggingen for EIER ble lagt inn i prototypen i sprint 2.

### Personvern

Vi tok utgangspunkt i dataminimering, som betyr å begrense hvilke opplysninger som samles inn og lagres. Når kjøperen velger boliger i prototypen, lagres ID-ene til de valgte boligene lokalt i nettleseren. Før innsending får kjøperen se en kort personverntekst og må krysse av for at den er lest. Teksten forklarer hvilke opplysninger EIER vil lagre i en ferdig løsning (navn, telefonnummer og boligvalg) og hva EIER skal bruke dem til. Den forklarer også at megleren ser et kjøpernummer i oversikten, og at opplysningene skal slettes tre måneder etter boligfordelingen.

Når prototypen viser tekst som brukeren har skrevet inn, bruker vi `textContent` slik at nettleseren behandler innholdet som vanlig tekst.

### Begrensninger

I sprint 2 oppdaget vi at prototypen lagrer fristen og salgsstatusen i nettleseren. Det gjør at prototypen mangler en pålitelig kontroll av om et valg sendes inn før fristen. I en ferdig løsning må EIERs server kontrollere fristen ved hver innsending og håndheve reglene som avgjør boligfordelingen.

Meglerinnloggingen viser hvilke steg megleren går gjennom. Skjermen opplyser at innloggingen er simulert. En ferdig løsning må bekrefte meglerens identitet og sjekke at megleren har tilgang til å sette fristen og kjøre boligfordelingen.
