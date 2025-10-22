# todo-nbt

Hvordan kjøre prosjektet:
1) Hoster repoet online på: https://todo-qyvocg5v0-oatres-projects.vercel.app/login

2) Klone prosjektet fra dette GitHub repoet
Med en ny versjon av Node.js skal du kunne kjøre npm install for å laste ned dependencies etter du har klonet repoet
  Prosjektet er bygd med Vue 3 + vite
  Vue Router for routing
  Pinia for state management
  Typescript
  Har brukt Tailwind css for styling, da det er det jeg er mest kjent med akkurat nå, jeg hadde noen problemer med å få min daværende versjon av tailwind til å fungere, så måtte følge denne fremgangsmåten: https://tailwindcss.com/docs/installation/using-vite

Har også brukt Axios for kommunikasjon mellom front- og backend

Hvordan jeg har løst oppgaven:
Først og fremst så var det en bratt læringskurve for meg med å arbeide med APIet, men veldig gøy å få ting til å skje, og dokumentasjonen i APIet har vært viktig.

Jeg begynte arbeidet med å sette opp auth.ts og en basic frontend, slik at jeg kunne koble til og bli autentisert, og få tokenen min fra dev tools og authorize i Swagger (usikker på om dette var nødvendig eller om tokenen lå et sted jeg ikke fant den)
Etterpå begynte jeg med tasks.ts som håndterer alle task operasjoner
Satte også opp router tidlig, men prosjektet 3 sider: /, /login og /app

For å si litt om dataflowen til tasks (slik jeg tolker det) i mitt program:
Når tasken lages i frontenden, så caller handleCreate() på tasks.createTask()
Det blir sendt en HTTP request (som håndteres av Axion) med min token, APIet lager tasken og sender den tilbake, det legges i et array og frontenden min viser det

Og i grunn fungerer hver operasjon på den måten, enten det er å lage, redigere eller slette en task.
Det var først da jeg klarte å lage og redigere tasks fra Swagger direkte at det klikket i hodet mitt hvordan ting hang sammen, selvom dette bare er en liten greie i det store bildet da!

Jeg møtte på noen utfordringer med updatedAt, da det var diverse ting jeg ikke skjønte. Jeg forsto ikke hvorfor tidspunktet var 2 timer før min lokale tid, men det var fordi tiden alltid var UTC(?)
Etter litt fram og tilbake skjønte jeg at det ikke var tidspunktet NÅ som hadde noe å si, men bare at updatedAt skulle hente den siste kjente tiden.

Den siste funksjonaliteten jeg la inn var å få denne optimistic locking til å funke, slik jeg forstår det det skal den plukke opp konflikter i edits(?)
Jeg testet litt fram og tilbake med to instanser åpne i browseren, der jeg møtte på 409 error, men kom ikke noe videre for å f.eks prompte brukeren om de ønsker å hente den nyeste informasjonen av tasken.

Det siste jeg gjorde rent teknisk var å bryte opp TaskView.vue komponenten min, til da fire mindre komponenter. Det gjør det åpenbart mye enklere å feilsøke osv om man skulle arbeidet mer med det.

Forslag til forbedringer
Det første jeg vil trekke fram er å få styr på feilmeldingene med redigeringskonflikt, f.eks 409 kunne heller vært noe slikt som "Kunne ikke oppdatere, prøv igjen senere" om programmet ikke har funksjonaliteten for å hente nyeste task info direkte.
Som sagt brøt jeg opp TaskView.vue en god del, og disse mindre komponentene kunne i teorien vært brytt ned til enda mindre komponenter
Jeg ville også brutt ned LoginView.vue på samme måte.

Jeg tenkte på å fikse litt filtrering, men endte heller opp med bare en kjapp oversikt over totalt antall oppgaver, og deres status. Mtp filtrering kunne man filtrert på status med knapper, f.eks bare se oppgaver man ikke har begynt på eller er ferdige med.
Kunne også implemenert dato filtrering eller en kombinasjon av dem. Dersom dette skulle vært typ en app et tverrfaglig team eller lignende bruker felles, kunne man også hatt forskjellige task typer, for eksempel en teknisk oppgave, ikke-teknisk, praktiske oppgaver på kontoret eller lignende. Men det vil jo da også sikkert kreve noen endringer i backenden så forskjellige brukere får tilgang til samme database.

Håper dette innfridde readme innholdet



