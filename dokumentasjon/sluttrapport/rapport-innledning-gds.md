## 1. Innledning

### 1.1 Oppdraget

EIER AS er et eiendomsselskap som er i ferd med å bli et teknologiselskap. Sammen med teknologipartneren Frostbyte Group utvikler de en digital plattform for salg av nye boligprosjekter, og en viktig del av den er boligvelgeren (EIER AS, 2026). Utfordringen i casen var: «Hvordan kan vi gjøre det mulig for boligkjøpere å finne, sammenligne og velge riktig bolig i et nytt prosjekt, og føle seg trygge nok til å ta neste steg?» (EIER AS, 2026).

Casen beskriver et konkret problem. Kjøpere av nye boliger får ofte bare en prisliste i PDF og noen plantegninger, og i et prosjekt med mange enheter er det vanskelig å se hvordan sol, utsikt, etasje og plassering skiller boligene (EIER AS, 2026). I ekspertintervjuet med Frostbyte kom det frem tre ting som gjør valget hos EIER ekstra krevende. Kjøperen velger en bolig som ikke er bygget ennå, boligene fordeles etter plass i køen, og valget er bindende (Gruppe Platina, 2026a). Disse tre tingene har styrt løsningen fra første dag.

### 1.2 Visjon og mål

I designsprinten satte vi et langsiktig mål som har vært visjonen vår gjennom hele prosjektet: «Om 2 år velger kjøpere bolig hos EIER like trygt som etter en fysisk visning» (Gruppe Platina, 2026a). Vi valgte trygghet fordi det gikk igjen i nesten alt fra ekspertintervjuet, både bindingen og det at man kjøper noe man ikke kan gå og se på.

Målet for prosjektet var en fungerende prototype der kjøperen forstår plassen sin i køen, kan rangere favoritter uten hjelp og føler seg trygg når valget sendes inn. Det er de tre sprintspørsmålene fra designsprinten, og vi har målt løsningen mot dem i hver brukertest. I tillegg skulle EIER få en side der megleren kan se interessen og styre salget, siden casen legger vekt på at boligvelgeren også skal gi utbyggeren innsikt.

### 1.3 Målgruppe

Den viktigste målgruppen er kjøpere som står i kø hos EIER og får tilbud om å velge bolig. I designsprinten definerte vi dem som unge førstegangskjøpere (Gruppe Platina, 2026a). De har ikke erfaring med boligkjøp og kjenner ikke ord som ansiennitet. Derfor har vi lagt vekt på enkle ord og på å forklare bindingen tidlig. Den andre målgruppen er megleren hos EIER, som skal følge med på salget og fordele boligene.

### 1.4 Gruppa og rapporten

Gruppe Platina består av åtte studenter, seks fra cybersikkerhet og to fra data science. Ahmad var product owner og Fateme Scrum Master gjennom hele prosjektet. Prosjektet besto av en designsprint og tre sprinter på en uke, fra 23. november til 18. desember.

Prosjektet er levert i to rapporter. Prosjektresultatet beskriver løsningen, leveransetesten og vår egen vurdering. Denne rapporten beskriver hvordan vi jobbet. Kapittel 2 tar for seg designsprinten og de tre sprintene, kapittel 3 hvordan vi brukte Scrum, og kapittel 4 veien videre.

## 2. Iterasjonene

### 2.1 Google Design Sprint

Designsprinten gikk fra mandag 23. til torsdag 26. november. En designsprint er en prosess for å svare på viktige spørsmål gjennom design, prototyping og testing med brukere, og den opprinnelige varianten går over fem dager (GV, u.å.). I emnet var den lagt opp som en remote sprint (Høyskolen Kristiania, 2026), så vi jobbet i et felles Miro-brett og gjorde alle stegene på fire dager. Ahmad var høvding, altså den som tar de endelige valgene etter at gruppa har stemt. Hele sprinten er beskrevet i vedlegg 1.

#### Dag 1: forstå problemet

Vi startet med ekspertintervjuet og skrev «Hvordan kan vi»-lapper mens vi så det. Lappene ble sortert i fire kategorier, og den siste, Ansiennitet og tildeling, la vi til selv fordi så mange lapper handlet om køen (figur 1). Deretter satte vi det langsiktige målet og tre sprintspørsmål som kunne testes med brukere. På kartet over kjøperens vei la vi fokuset på å bli kjent med boligene og rangere favoritter. Dagen sluttet med lyndemoer og en konseptskisse fra hver av oss.

#### Dag 2: velge løsning

Vi stemte på skissene med prikker og i en lynkritikk. «Velg, ranger, send» fikk flest stemmer og ble valgt som hovedkonsept (figur 2). Fra «Velg, se, ranger» tok vi med muligheten til å sammenligne to boliger, fordi både casen og ekspertintervjuet la vekt på det. Til slutt laget vi et storyboard på åtte ruter, fra SMS-en fra EIER til kvitteringen. Storyboardet ble oppskriften på prototypen.

#### Dag 3 og 4: prototype og test

Prototype v1 ble en klikkbar nettside på GitHub Pages med de samme åtte skjermene som storyboardet. Torsdag testet vi den med åtte personer. Alle klarte å rangere tre favoritter, men bare to av seks forsto ordet ansiennitet, og alle åtte reagerte på at valget er bindende. Tre ville vite om de kunne endre valget, selv om det allerede sto i prototypen (Gruppe Platina, 2026a).

#### Det viktigste vi oppnådde

Det viktigste vi fikk ut av designsprinten, var en klar retning og en måte å måle den på. Sprintspørsmålene ga oss tre mål vi kunne teste mot i hver sprint, og funnene fra brukertesten ble de første oppgavene i backloggen. Vi lærte også at det ikke holder at informasjonen finnes i løsningen. Den må stå der kjøperen trenger den, med ord kjøperen bruker selv. Det har vært det viktigste prinsippet for alle endringene vi har gjort siden.

Det vi ville gjort annerledes, er å ta tiden i brukertesten og lage et felles testmanus. Uten tid kunne vi ikke svare med tall på om kjøperen forsto køen på under ett minutt. Det rettet vi i brukertesten av v2, der vi tok tiden på hver oppgave.

Figur 1 og 2: bilder fra Miro-brettet i Dok 1 (HKV-lappene med kategorier, og lynkritikken med valgt konsept).
