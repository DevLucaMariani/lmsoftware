# Sito LMSoftware

Sito della ditta LMSOFTWARE DI MARIANI LUCA, statico (HTML e CSS, niente
JavaScript), su GitHub Pages: https://lmsoftware.movewithcoach.it/.
Deposito pubblico DevLucaMariani/lmsoftware, ramo main. Serve anche a
Play Console (account Organizzazione) e ospita le pagine di
RifiutiVerdellino in `rifiuti/`. Chat: "LMSoftware - Generale".

## Regole

- **Commit solo con l'email noreply di GitHub**, mai quella personale
  (gia' impostata in git config locale: controllarla prima di committare).
- **Ogni push mette online.** Prima lo approva "MyControlCenter -
  Generale" con il messaggio di quattro righe (commit, cosa cambia per chi
  visita, esito di verifica e segreti, rischi e come si torna indietro).
- **Il dominio si cambia solo con un commit sul file CNAME**, mai dalle
  impostazioni o dall'API di Pages: GitHub committerebbe con l'email
  personale.
- **Verifica prima del commit**, in un comando a parte:
  `node .claude/verifica.cjs` (o dal lucchetto comune). Controlla link e
  ancore interne, peso di immagini e pagina iniziale, risorse esterne,
  script, moduli, cookie, CNAME e sitemap.
- **Privacy fedele al sito.** Niente cookie, analitiche, moduli, script o
  risorse esterne senza aggiornare prima `privacy.html` (e
  `rifiuti/privacy.html` per quelle pagine).
- **Testata e piede** sono ripetuti in index, privacy e 404: si cambiano
  insieme.
- **Grafica nuova la produce Codex** (lezioni comuni); immagini webp in
  `img/`, solo dati di esempio.
- **Niente `.nojekyll`**: Jekyll salta `.claude/`; con `.nojekyll` diventerebbe
  servita. Il deposito e' pubblico comunque: nessun segreto in nessun file.
- Testo visibile con le accentate (UTF-8); README e CLAUDE.md in ASCII.

## Diario

`.claude/stato.md`: cosa si e' fatto, decisioni, punti aperti.
