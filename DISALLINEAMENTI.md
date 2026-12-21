# Disallineamenti staging ↔ produzione

Per riallineare lo staging: `.\strumenti\pubblica.ps1 -Riallinea`. Porta su staging tutte le voci della prima tabella e la svuota.

## In produzione, non su staging
Le righe le scrive `pubblica.ps1`; per i rilasci col connettore le scrive Claude.
Tipo: `page`, `landing`, `webinar`, `tema`, `yoast`. File: blocchi in `pagine/`.

| Data | Tipo | Voce | File | Nota |
|---|---|---|---|---|
| 21/12/2026 | tema | `assets/images/fascicolo-penale/momento.webp` | - | solo produzione |
| 21/12/2026 | tema | `assets/images/fascicolo-penale/hero-mobile.webp` | - | solo produzione |
| 21/12/2026 | tema | `assets/js/fascicolo-penale.js` | - | solo produzione |
| 21/12/2026 | tema | `assets/images/fascicolo-penale/cta.webp` | - | solo produzione |
| 21/12/2026 | tema | `assets/images/fascicolo-penale/garanzie.webp` | - | solo produzione |
| 21/12/2026 | tema | `assets/images/fascicolo-penale/hero.webp` | - | solo produzione |
| 21/12/2026 | tema | `inc/enqueue.php` | - | solo produzione |
| 21/12/2026 | tema | `assets/css/sezioni/fascicolo-penale.css` | - | solo produzione |
| 21/12/2026 | landing | `fascicolo-penale` | `lp-fascicolo-penale.html` | solo produzione |
| 15/12/2026 | tema | `assets/images/loghi-ai/copilot.png` | - | solo produzione |
| 15/12/2026 | tema | `inc/delera.php` | - | solo produzione |
| 15/12/2026 | tema | `inc/forms.php` | - | solo produzione |
| 15/12/2026 | landing | `anteprima-studi` | `lp-anteprima-studi.html` | solo produzione |
| 10/12/2026 | tema | `assets/js/anteprima-v2.js` | - | solo produzione |
| 10/12/2026 | tema | `assets/css/sezioni/anteprima-v2.css` | - | solo produzione |
| 10/12/2026 | landing | `anteprima-clienti` | `lp-anteprima-clienti.html` | solo produzione |

## Solo su staging (lavori non pubblicati)

| Voce | Nota |
|---|---|
| Offerte: legal-ai-os, ai-managed-service, transfer-pricing | in lavorazione |

## Altre differenze (configurazione, plugin)

| Voce | Staging | Produzione |
|---|---|---|
| Iscrizione automatica Teams | costanti Teams presenti | spenta (`LIDIA_TEAMS_TENANT_ID` tolta il 26/11) |
| Versioni plugin | più indietro | più avanti (autoupdate SiteGround) |
| Jetpack (connettore WordPress.com) | assente | attivo dal 27/11: moduli IA, JSON API, Log attività, Brute Force Protection; MCP in scrittura solo Content Authoring |
