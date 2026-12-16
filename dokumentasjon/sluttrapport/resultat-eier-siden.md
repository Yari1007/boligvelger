## 1.2 EIER-siden

Casen sier at en god boligvelger også skal gi utbyggeren innsikt i hva kjøperne ser etter (EIER AS, 2026). Derfor har prototypen en egen side for megleren hos EIER. På denne siden kan megleren se hvor stor interessen er for hver leilighet, styre salget og teste hvordan boligene fordeles etter plass i køen. EIER-siden ble laget i sprint 1 og utvidet i sprint 2.

### Innlogging

Knappen For EIER åpner først en innloggingsskjerm (figur 7). I prototypen er brukernavnet megler og koden 1234, og skjermen viser tydelig at innloggingen er simulert. Feil brukernavn eller kode gir en melding, og Logg ut sender megleren tilbake, slik at hen må logge inn på nytt. Før sprint 2 kunne hvem som helst åpne EIER-siden. Dette ble tatt opp i reviewen i sprint 1 og lagt inn i backloggen (Gruppe Platina, 2026b).

### Interesse per leilighet

Øverst på siden er det en søylegraf med én søyle per leilighet, og en tabell som viser hvor mange som har rangert hver leilighet som nummer 1, 2 og 3 (figur 8). Tabellen kan sorteres etter mest populær. I eksempeldataene er det leilighetene høyt oppe med utsikt mot fjorden, 4A og 5A, som flest har som førstevalg. Dette er den typen innsikt casen beskriver. Megleren kan se hvilke boliger det blir kamp om, og hvilke nesten ingen vil ha, før fristen er ute.

### Salget

Megleren setter fristen med dato og klokkeslett og kan stenge og åpne salget. Fristen lagres ett sted og hentes derfra av alle skjermene på kjøpersiden, blant annet nedtellingen, SMS-påminnelsen og låsen etter fristen. Dermed vises det samme tidspunktet overalt. Hvis salget er stengt, får kjøperen beskjed om det når boligvelgeren åpnes.

### Fordelingen

Knappen Kjør fordeling (test) fordeler boligene på 32 eksempelkjøpere (figur 9). Regelen er den samme som i den ekte løsningen. Kjøperne går i rekkefølge etter plass i køen, og hver kjøper får det høyeste av valgene sine som fortsatt er ledig. Kjøperne har to eller tre valg hver. Tabellen viser kjøpernummer, plass i køen, boligen kjøperen fikk og hvilket valg det var. De som ikke fikk bolig, vises i grå rader med «Ingen», og over tabellen står det hvor mange som fikk førstevalget sitt.

I eksempelet fikk 6 av 32 førstevalget sitt, og 23 fikk ingen av valgene sine (Gruppe Platina, 2026c). En del av forklaringen er enkel. Prosjektet har ni ledige leiligheter, så minst 23 av 32 kjøpere må stå uten bolig uansett hvordan de rangerer. Det mer interessante tallet er at bare seks av de ni leilighetene gikk til noens førstevalg. Mange hadde de samme boligene øverst, og kjøpere langt bak i køen brukte alle valgene sine på boliger som andre allerede hadde fått. Dette tar vi med oss i veien videre.

### Personvern

EIER-siden viser bare kjøpernummer og plass i køen, ikke navn eller telefonnummer. En kort tekst på siden forklarer dette. Valget ble tatt i trusselvurderingen, der vi så at navn og telefonnummer ellers ville blitt vist til flere enn nødvendig (se kapittel 1.3).
