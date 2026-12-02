# Connettore MCP (solo produzione)

Serve solo a far pubblicare a Claude le modifiche piccole in produzione. Lo staging resta senza.
Plugin: **MCP Adapter** (ufficiale WordPress) + **Agent Abilities for MCP** (le abilities). Richiede WordPress 6.9+.

## Installazione (una volta)
1. **Utente agente:** admin → Utenti → Aggiungi nuovo → `claude-agent`, ruolo Editore.
2. **Plugin:** Plugin → Aggiungi nuovo → «MCP Adapter» → Installa → Attiva. Stessa cosa per «Agent Abilities for MCP».
3. **Abilities:** nelle impostazioni di Agent Abilities sono tutte spente. Accendi solo:
   - Pagine: lettura e modifica (niente cancellazione)
   - Yoast: lettura e modifica dei dati SEO
4. **Claude:** Personalizza → Connettori → + Aggiungi → Aggiungi connettore personalizzato → incolla l’endpoint dalla scheda Connection del plugin → approva l’accesso nel browser, entrando come `claude-agent`.
5. **Jetpack:** Jetpack → disconnetti → Plugin → disattiva ed elimina. Su claude.ai scollega il connettore WordPress.com.

Se il collegamento fallisce, di solito è il firewall di SiteGround sull’endpoint `/wp-json/`: dimmelo e lo verifichiamo.

## Uso
- Claude legge la pagina, la aggiorna con il contenuto del file in `pagine/`, poi aggiorna `DISALLINEAMENTI.md` e `REGISTRO.md`.
- Ripristino: revisione precedente della pagina (admin → pagina → Revisioni).
- Per spegnere tutto: disattiva Agent Abilities for MCP.
