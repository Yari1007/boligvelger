## 2. Resultat av leveransetesten

Hensikten med en leveransetest, også kjent som en akseptansetest, er å kontrollere at løsningen oppfyller de fastsatte kravene før levering (Brevik, 2026, lysark 2 og 3). Ved utarbeidelsen av testen tok vi utgangspunkt i akseptkriteriene fra produktbackloggen. Testen ble satt opp i en tabell som inneholdt de ulike kravene, fremgangsmåten for testingen og resultatene på mobil og PC. Den fullstendige leveransetesten er lagt ved i vedlegg 2.

### Gjennomføring av leveransetesten

Leveransetesten ble gjennomført i to omganger. I sprint 2 testet Asli 45 krav fra sprint 1 og 2 på mobil og PC. Av disse fungerte 44 ved første gjennomføring. Feilen som ble oppdaget, var knyttet til låsing av boligvalget etter utløpt frist. Det manglet en melding som forklarte kjøperen hvorfor boligvalget ikke lenger kunne endres eller sendes inn. Feilen ble meldt videre til ansvarlig gruppemedlem, rettet samme dag og testet på nytt (Gruppe Platina, 2026c).

På bakgrunn av forbedringene fra brukertestene la Amal til fire nye testpunkter i sprint 3. Disse omhandlet tydeligere knapper i rangeringen og en mer synlig plassering av køinformasjonen på boligkortet.

Ifølge Brevik (2026, lysark 3) bør leveransetesten gjennomføres av Product Owner dersom det er mulig. Alternativt kan et gruppemedlem simulere denne rollen, så lenge det kommer frem i dokumentasjonen. I vårt prosjekt var Product Owner en del av gruppen og gjennomførte den avsluttende leveransetesten.

Vi valgte å teste alle kravene på nytt i prototype v3.1, også de som allerede var godkjent i tidligere sprinter. Bakgrunnen for dette var at endringene i boligkortet og rangeringen kunne ha påvirket andre deler av løsningen, blant annet favoritter, oppsummering og innsending. Ved å gjennomføre hele testen på nytt kunne vi kontrollere at forbedringene ikke hadde ført til nye feil.

### Resultat

| | Antall testkrav | OK første gang | Rettet | Ikke rettet |
|---|---|---|---|---|
| Sprint 1 og 2 | 45 | 44 | 1 | 0 |
| Sprint 3 | 4 | 4 | 0 | 0 |
| Totalt | 49 | 48 | 1 | 0 |

Etter den avsluttende leveransetesten i sprint 3 var alle 49 testkrav godkjent. Testingen ble gjennomført på både mobil og PC, med unntak av testpunkt 1.26, som krevde bruk av utviklerkonsollen på PC. Product Owner gjennomførte testen 15.–16. desember 2026 og godkjente resultatet. Godkjenningen er dokumentert nederst i leveransetesten.

### Vurdering

Resultatene viser at løsningen oppfyller akseptkriteriene vi har satt gjennom prosjektet. Feilen som ble oppdaget i sprint 2, viser hvorfor det er viktig å teste ulike situasjoner og ikke bare hvordan løsningen fungerer ved vanlig bruk. Mangelen på en forklarende melding ble først oppdaget da vi testet hva som skjer etter at fristen for boligvalget har gått ut.

Brevik (2026, lysark 5) anbefaler at selve leveransetesten tar omtrent 15 minutter og maksimalt 30 minutter. Vår avsluttende test tok nærmere to timer fordi vi ønsket å gjennomgå alle 49 testkravene på mobil og PC der det var relevant. Selv om vi overskred den anbefalte tidsrammen, mente vi at en grundig gjennomgang var viktig før sluttleveransen. Dersom vi skulle gjennomført et lignende prosjekt igjen, kunne vi avgrenset leveransetesten til kjernefunksjonaliteten og testet de øvrige funksjonene på forhånd.

Det er også viktig å ta hensyn til at leveransetesten ble utarbeidet og gjennomført internt i gruppen. Selv om løsningen oppfyller alle akseptkriteriene, er ikke dette nødvendigvis et bevis på at den dekker alle boligkjøpernes behov. Leveransetesten undersøker om funksjonene fungerer som forventet, mens brukertestene gir oss innsikt i hvordan løsningen oppleves av målgruppen (se kapittel 3).
