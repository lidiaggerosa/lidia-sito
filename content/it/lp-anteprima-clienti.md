---
title: "La nuova Lidia sta arrivando."
slug: lp/anteprima-clienti
tipo: landing
robots: noindex, nofollow
uso: link nella DEM di auguri di dicembre a tutti i clienti attuali di Lidia (con UTM)
online: 2026-12-16
stato: copy approvato da Gianluca il 09/12/2026. Stessa struttura, foto e stile di /lp/anteprima-studi/; registro «tu»; chiusura con la waiting list
---

# La nuova Lidia sta arrivando.

Etichetta: Anteprima · 2027
Ti presentiamo in anteprima le novità che arriveranno con la nuova Lidia: una piattaforma completamente agentica, che interpreta le richieste e porta a termine anche le attività complesse, fino al risultato, adeguandosi a come lavora il tuo studio.
CTA: Entra in waiting list → #prova (anche in testata, campo lidia_lp_cta)

## Ecco la nuova Lidia. (titolo provvisorio, da approvare)

Sottotitolo: La piattaforma che conosci, gli agenti AI da scoprire. (Gianluca, 09/12)
Schermata della home della nuova Lidia (da Gianluca, 09/12: novita-lidia-960/1917.webp), centrata, in cornice bianca con bagliore blu dietro. Entra inclinata in prospettiva e si raddrizza mentre si scorre (spenta con «riduci movimento»).
Sotto: Scorri per scoprire le novità → #novita (testo di Gianluca).

## Le novità di Lidia

Per puntare sempre di più sulla qualità, con la semplicità di sempre.
- Una chat unica per tutte le richieste — Lidia interpreta la richiesta e verifica le fonti in ogni risposta. (Barra con le richieste di esempio: Analizza questo contratto di locazione · Trova la giurisprudenza recente sul licenziamento per giusta causa · Redigi una diffida ad adempiere)
- Una ricerca legale sempre più completa e precisa — Per quando ti serve un vero e proprio parere.
- Skill di Lidia — I lavori più frequenti, già impostati: analizzare, confrontare, redigere, cercare. Li chiedi e Lidia li svolge, passo dopo passo.
- Le tue skill — Decidi come Lidia ragiona e agisce, in base a come lavora il tuo studio: i tuoi modelli e i playbook normativi, creati da te o insieme ai nostri esperti.
- Il connettore con le AI generaliste — Richiama le capacità e le fonti di Lidia direttamente dentro Claude, ChatGPT o Copilot.

(09/12: Moduli verticali esclusi per ora — tolte le sezioni Materie, Cinque strumenti, Quattro Moduli e la frase sui Moduli nella hero.)

## Il passaggio alla nuova Lidia lo facciamo insieme. (sfondo: corridoio vetrato)

1. Adesso — Iscriviti alla presentazione — Iscriviti alla presentazione della nuova Lidia ed entra in waiting list.
2. A gennaio — Partecipa all'anteprima — Ti mostriamo la nuova Lidia e tutte le novità.
3. Inizio febbraio — Si parte — Al passaggio lavori già con la nuova Lidia. In caso di necessità fissiamo altri incontri formativi di approfondimento.

## Entra in waiting list (ancora #prova)

Sii tra i primi a utilizzare la nuova Lidia: ti invitiamo all'anteprima di gennaio, riservata ai clienti, il [data da definire].
Modulo `lidia/modulo` tipo prova, intento `anteprima-clienti`: Nome, Cognome, Studio, Email, consenso privacy (tutti obbligatori).
Bottone: Entra in waiting list
Conferma: Grazie, sei in waiting list. Riceverai via email il link e l'invito in calendario per partecipare all'anteprima.

---

## Note per la build

- Delera: webhook di sempre, form_origine «Anteprima clienti — Waiting list», intento `anteprima-clienti` → pipeline dedicata. Link e invito in calendario li manda il workflow Delera.
- Evento: lidia_lead, tipo prova, intento anteprima-clienti. Solo GA4: va escluso da Meta, LinkedIn e Google Ads (vedi tracking/datalayer-spec.md).
- UTM dal link della DEM: le legge il modulo e le passa a Delera (campagna).
- Da sistemare prima del 16/12: data dell'anteprima.
