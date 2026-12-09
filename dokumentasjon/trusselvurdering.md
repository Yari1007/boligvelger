# Trusselvurdering av innsendingen

Vi har sett på hva som kan gå galt når kjøperen logger inn, sender inn valget og når valget lagres. Vi brukte STRIDE, som deler trusler inn i seks typer. Vurderingen gjelder den ekte løsningen hos EIER. I prototypen er BankID og innsendingen bare simulert.

## Dataflyt
Kjøper på mobil > boligvelgeren (nettsiden) > innlogging med BankID > innsending til EIER > lagring hos EIER > kvittering på SMS til kjøperen

![Dataflyt](dataflyt.png)


## Trusler (STRIDE)
Sannsynlighet og konsekvens: lav, middels eller høy.

| Del | STRIDE | Trussel | Sannsynlighet | Konsekvens | Tiltak | Oppgave i backloggen |
|---|---|---|---|---|---|---|
| Innlogging | Spoofing (utgi seg for å være en annen) | Noen sender inn valget i en annens navn, for eksempel med en lånt mobil | Middels | Høy | Innlogging med BankID rett før innsending | Simulert BankID før innsending |
| Innsending | Tampering (endre data) | Noen endrer rangeringen eller legger inn kode i et tekstfelt | Lav | Høy | Sjekke valget før det sendes, og sette inn tekst med textContent i stedet for innerHTML | Sjekk før innsending |
| Innsending | Repudiation (nekte for noe) | Kjøperen sier etterpå at de ikke sendte inn dette valget | Middels | Middels | Kvittering med tidspunkt og valget, både på skjermen og på SMS | Endre frem til fristen og neste steg |
| Lagring | Information disclosure (lekkasje) | Personopplysninger kommer på avveie, eller andre som bruker samme mobil ser valget | Lav | Høy | Lagre minst mulig (bare bolig-id i nettleseren), slette etter 3 måneder og forklare dette i personvernteksten | Personverntekst og samtykke, Lagre valget i nettleseren |
| Innsending | Denial of service (tjenesten stopper) | Siden er nede eller veldig treg rett før fristen kl 12 | Middels | Høy | Si tydelig at man kan sende inn tidlig og endre frem til fristen | SMS-påminnelse dagen før fristen (sprint 2) |
| Innlogging | Elevation of privilege (få mer tilgang) | En kjøper kommer inn på oversikten for EIER | Middels | Middels | Egen innlogging for megler i den ekte løsningen. I prototypen er oversikten bare et eksempel | Innlogging for EIER (sprint 2) |

## Oppsummering
De viktigste truslene for oss er at noen sender inn i en annens navn, og at siden ikke virker rett før fristen. Begge har høy konsekvens, fordi valget er bindende og fristen er fast. BankID før innsending og kvittering på SMS dekker de fleste truslene rundt selve innsendingen. To tiltak har ikke egne oppgaver ennå, påminnelse før fristen og innlogging for EIER, så de legges i product backloggen til sprint 2. Begge er laget i sprint 2.

## Sprint 2: innlogging for EIER, frist og fordeling

I sprint 2 kom det nye deler der megleren hos EIER logger inn, setter fristen, åpner salget og kjører fordelingen. Vi har sett på dem på samme måte.

### Dataflyt for EIER

Megler hos EIER > innlogging for EIER > oversikt (interesse, frist og salg) > fordeling etter plass i køen > SMS med resultatet til kjøperne

![Dataflyt for EIER](dataflyt-sprint2.png)

### Trusler (STRIDE)

| Del | STRIDE | Trussel | Sannsynlighet | Konsekvens | Tiltak | Oppgave i backloggen |
|---|---|---|---|---|---|---|
| Innlogging for EIER | Spoofing (utgi seg for å være en annen) | Noen gjetter eller stjeler passordet til en megler og kommer inn på oversikten | Middels | Høy | Innlogging med to faktorer i den ekte løsningen. I prototypen er innloggingen bare simulert | Innlogging for EIER |
| Frist og salg | Tampering (endre data) | Noen endrer fristen eller åpner salget uten å ha lov | Lav | Høy | Bare innloggede meglere kan endre frist og salg, og hver endring lagres med hvem og når | EIER åpner salget og setter fristen |
| Fordelingen | Repudiation (nekte for noe) | En kjøper mener at fordelingen ble gjort feil | Middels | Middels | Fordelingen følger en fast regel (plass i køen og høyeste ledige valg), og resultatet lagres så det kan sjekkes etterpå | Simulert fordeling etter plass i køen |
| Oversikten for EIER | Information disclosure (lekkasje) | Navn og telefonnummer til kjøperne vises til flere enn nødvendig | Middels | Høy | Oversikten viser bare kjøpernummer og plass i køen | Personvern på EIER-siden |
| Innlogging for EIER | Denial of service (tjenesten stopper) | Noen prøver mange passord og låser kontoen til megleren rett før fordelingen | Lav | Middels | Begrense antall forsøk og varsle EIER i stedet for å låse kontoen helt | Ny oppgave i product backloggen |
| Fristen i prototypen | Elevation of privilege (få mer tilgang) | En kjøper endrer fristen i nettleseren, siden prototypen lagrer den der | Høy | Lav i prototypen, høy i en ekte løsning | Fristen må ligge hos EIER på serveren og sjekkes der, ikke i nettleseren | Notert som begrensning i prototypen |

### Oppsummering sprint 2

Det viktigste nye er at megleren nå har mer makt i løsningen, så innloggingen for EIER må være sterk i en ekte løsning. Vi fant også at fristen i prototypen kan endres av alle i nettleseren. Det er greit i en prototype, men viser at alt som avgjør fordelingen må sjekkes hos EIER og ikke hos kjøperen.
