---
title: "La nuova Lidia sta arrivando."
slug: lp/anteprima-clienti
tipo: landing
robots: noindex, nofollow
uso: link nella DEM di auguri di dicembre a tutti i clienti attuali di Lidia (con UTM)
online: 2026-12-16
stato: 10/12/2026 rifatta nello stile a schermate di /lp/anteprima-studi-v2/ (stessi CSS e JS: anteprima-v2). Registro «tu». Copy dei testi approvati il 09/12, adattati al «tu». Niente Moduli verticali
---

## Copertina
Logo Lidia enorme in basso, sfumato. H1: La nuova Lidia sta arrivando. Bottone: Scopri le novità

## Anteprima (foto ufficio, hero-1920)
Pillola: Anteprima riservata
H2: La tua piattaforma, i tuoi agenti.
Ti presentiamo in anteprima le novità della nuova Lidia: interpreta le richieste e porta a termine anche le attività complesse, fino al risultato, adeguandosi a come lavora il tuo studio.
Bottone: Entra in waiting list → ultima schermata

## Ecco la nuova Lidia.
La piattaforma che conosci, gli agenti AI da scoprire.
Schermata novita-lidia, entra inclinata e si raddrizza.

## Tre novità, sempre il tuo metodo.
- Agentica — Una chat unica, le skill di Lidia e le tue skill.
- Ricerca legale — Sempre più completa e precisa.
- Connettore MCP — Lidia dentro le AI che già usi.
Da qui l'indice dei tre layer in alto a destra.

## Agentica
H2: Una chat unica, con le skill.
Barra che scrive + Skill attiva: Analisi · Ricerca · Diffida · modello dello studio
- Skill di Lidia — Lavori frequenti già impostati: li attivi nella chat e gli agenti di Lidia li svolgono.
- Le tue skill — Quelle del tuo studio, costruite sui tuoi modelli e sui tuoi playbook, da te o insieme ai nostri esperti.

## Ricerca legale
H2: Una ricerca legale sempre più completa e precisa.
Per quando ti serve un vero e proprio parere.

## Connettore MCP
H2: Gli agenti di Lidia, dentro le AI che già usi.
Da Claude, ChatGPT o Copilot richiami gli agenti di Lidia: cercano, analizzano e redigono per te, con le fonti di Lidia.
Loghi: Claude, ChatGPT, Copilot (segnaposto)

## Il passaggio alla nuova Lidia lo facciamo insieme. (foto portatile, contatto-1280)
1. Adesso — Iscriviti alla presentazione — Iscriviti alla presentazione della nuova Lidia ed entra in waiting list.
2. A gennaio — Partecipa all’anteprima — Ti mostriamo la nuova Lidia e tutte le novità.
3. Inizio febbraio — Si parte — Al passaggio lavori già con la nuova Lidia. In caso di necessità fissiamo altri incontri formativi di approfondimento.

## Entra in waiting list (ancora #prova, foto corridoio)
Sii tra i primi a utilizzare la nuova Lidia: ti invitiamo all’anteprima di gennaio, riservata ai clienti, il [data da definire].
Modulo `lidia/modulo` tipo prova, intento `anteprima-clienti`: Nome, Cognome, Studio, Email, consenso privacy.
Bottone: Entra in waiting list
Conferma: Grazie, sei in waiting list. Riceverai via email il link e l'invito in calendario per partecipare all'anteprima.
In fondo: note legali (testata e piede nascosti).

---

## Note per la build
- Struttura: gruppo `lidia-ap2` con un blocco HTML per le prime otto schermate e un gruppo `section` (#prova) con il modulo.
- Delera: webhook di sempre, form_origine «Anteprima clienti — Waiting list», intento `anteprima-clienti` → pipeline dedicata.
- Evento: lidia_lead, tipo prova, intento anteprima-clienti. Solo GA4.
- Da sistemare prima del 16/12: data dell'anteprima.
