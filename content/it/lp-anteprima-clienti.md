---
title: "La nuova Lidia sta arrivando."
slug: lp/anteprima-clienti
tipo: landing
robots: noindex, nofollow
uso: link nella DEM di auguri di dicembre a tutti i clienti attuali di Lidia (con UTM)
online: 2026-12-16
stato: 14/12/2026 tono aspirazionale («voglio essere tra i primi»), copy approvato in chat. Stile a schermate di /lp/anteprima-studi-v2/ (CSS e JS anteprima-v2). Registro «tu». Niente Moduli verticali, niente schermata della piattaforma
---

## Copertina
Logo Lidia enorme in basso, sfumato. H1: La nuova Lidia sta arrivando. Bottone: Scopri cosa arriva

## Apertura (foto ufficio, hero-1920)
Pillola: Anteprima riservata ai clienti
H2: La nuova Lidia. Prima di tutti. («Prima di tutti.» in blu)
Agenti che portano a termine il lavoro, skill costruite sul tuo studio, Lidia dentro le AI che già usi. Stiamo aprendo l’anteprima ai nostri clienti, e il primo posto è per te.
Bottone: Voglio essere tra i primi → ultima schermata

## Tre novità, sempre il tuo metodo.
- Agentica — Chiedi, e Lidia porta a termine il lavoro.
- Ricerca legale — Fino al parere.
- Connettore MCP — Lidia, ovunque lavori.
Da qui l'indice dei tre layer in alto a destra.

## Agentica
H2: Chiedi. Lidia lo porta a termine.
Barra che scrive + Skill attiva: Analisi · Ricerca · Diffida · modello dello studio
- Skill di Lidia — I lavori di tutti i giorni, già pronti: li attivi e gli agenti li svolgono per te.
- Le tue skill — Lidia lavora come il tuo studio, con i tuoi modelli e i tuoi playbook.

## Ricerca legale
H2: La ricerca legale, fino al parere.
Più completa, più precisa: per quando ti serve un vero e proprio parere.

## Connettore MCP
H2: Lidia, ovunque lavori.
Da Claude, ChatGPT o Copilot richiami gli agenti di Lidia, con le sue fonti.
Loghi: Claude, ChatGPT, Copilot (segnaposto)

## Sarai tra i primi. (foto portatile, contatto-1280)
1. Adesso — Entra in waiting list — Ti teniamo un posto all’anteprima.
2. A gennaio — Vedila per primo — All’anteprima riservata ai clienti ti mostriamo tutte le novità.
3. Inizio febbraio — Si parte — Lavori già con la nuova Lidia e, se serve, ti affianchiamo con altri incontri formativi.

## Voglio essere tra i primi. (ancora #prova, foto corridoio)
Entra in waiting list: ti invitiamo all’anteprima di gennaio, riservata ai clienti. La data te la comunichiamo a inizio gennaio.
Modulo `lidia/modulo` tipo prova, intento `anteprima-clienti`: Nome, Cognome, Studio, Email, consenso privacy.
Bottone: Entra in waiting list
Conferma: Grazie, sei in waiting list. Riceverai via email il link e l'invito in calendario per partecipare all'anteprima.
In fondo: note legali (testata e piede nascosti).

---

## Note per la build
- Struttura: gruppo `lidia-ap2` con un blocco HTML per le prime sette schermate e un gruppo `section` (#prova) con il modulo.
- Delera: webhook di sempre, form_origine «Anteprima clienti — Waiting list», intento `anteprima-clienti` → pipeline dedicata.
- Evento: lidia_lead, tipo prova, intento anteprima-clienti. Solo GA4.
