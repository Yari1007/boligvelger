# Trusselvurdering av innsendingen

Vi har sett på hva som kan gå galt når kjøperen logger inn, sender inn valget og når valget lagres. Vi brukte STRIDE, som deler trusler inn i seks typer. Vurderingen gjelder den ekte løsningen hos EIER. I prototypen er BankID og innsendingen bare simulert.

## Dataflyt
Kjøper på mobil > boligvelgeren (nettsiden) > innlogging med BankID > innsending til EIER > lagring hos EIER > kvittering på SMS til kjøperen

![Dataflyt](dataflyt.png)

![Dataflyt for EIER i sprint 2](dataflyt-sprint2.png)

## Trusler (STRIDE)
Sannsynlighet og konsekvens: lav, middels eller høy.

| Del | STRIDE | Trussel | Sannsynlighet | Konsekvens | Tiltak | Oppgave i backloggen |
|---|---|---|---|---|---|---|
| Innlogging | Spoofing (utgi seg for å være en annen) | Noen sender inn valget i en annens navn, for eksempel med en lånt mobil | Middels | Høy | Innlogging med BankID rett før innsending | Simulert BankID før innsending |
| Innsending | Tampering (endre data) | Noen endrer rangeringen eller legger inn kode i et tekstfelt | Lav | Høy | Sjekke valget før det sendes, og sette inn tekst med textContent i stedet for innerHTML | Sjekk før innsending |
| Innsending | Repudiation (nekte for noe) | Kjøperen sier etterpå at de ikke sendte inn dette valget | Middels | Middels | Kvittering med tidspunkt og valget, både på skjermen og på SMS | Endre frem til fristen og neste steg |
| Lagring | Information disclosure (lekkasje) | Personopplysninger kommer på avveie, eller andre som bruker samme mobil ser valget | Lav | Høy | Lagre minst mulig (bare bolig-id i nettleseren), slette etter 3 måneder og forklare dette i personvernteksten | Personverntekst og samtykke, Lagre valget i nettleseren |
| Innsending | Denial of service (tjenesten stopper) | Siden er nede eller veldig treg rett før fristen kl 12 | Middels | Høy | Si tydelig at man kan sende inn tidlig og endre frem til fristen | Ny oppgave: påminnelse på SMS dagen før fristen |
| Innlogging | Elevation of privilege (få mer tilgang) | En kjøper kommer inn på oversikten for EIER | Middels | Middels | Egen innlogging for megler i den ekte løsningen. I prototypen er oversikten bare et eksempel | Ny oppgave: innlogging for EIER |

## Oppsummering
De viktigste truslene for oss er at noen sender inn i en annens navn, og at siden ikke virker rett før fristen. Begge har høy konsekvens, fordi valget er bindende og fristen er fast. BankID før innsending og kvittering på SMS dekker de fleste truslene rundt selve innsendingen. To tiltak har ikke egne oppgaver ennå, påminnelse før fristen og innlogging for EIER, så de legges i product backloggen til sprint 2.
