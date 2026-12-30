# Diario del sito LMSoftware

Chat: "LMSoftware - Generale" (da 21/12/2026; prima il sito lo curava
MyControlCenter). Sito statico su GitHub Pages, lmsoftware.movewithcoach.it,
deposito pubblico DevLucaMariani/lmsoftware, ramo main.

## Regole che valgono qui

- Commit solo con l'email noreply di GitHub (gia' in git config locale).
- Ogni push mette online: prima l'approvazione di "MyControlCenter -
  Generale" con il messaggio di quattro righe.
- Il dominio si cambia solo con un commit sul file CNAME, mai dall'API di
  Pages (che committa con l'email personale).
- Grafica nuova: la produce Codex (lezioni comuni).
- Verifica: `node .claude/verifica.cjs` (dal lucchetto comune), verde
  prima di ogni commit.

## 21/12/2026

- Ricognizione: albero pulito, ultimo commit d09ff58 (calendario 2027).
- Creata `.claude/verifica.cjs`: link e risorse interne con ancore,
  immagini sotto 150 KB, pagina iniziale sotto 600 KB (oggi 272 KB),
  nessuna risorsa caricata da fuori e niente script/moduli/iframe/cookie
  (cio' che promette privacy.html), CNAME, sitemap. Verde; provata anche
  con errori finti (li trova tutti).
- CLAUDE.md del progetto creato su via di Luca.

## 22/12/2026

- Push di dbd192c e bafa6e9 non approvato da MyControlCenter: i file .md
  in radice sono serviti dal sito (README.md rispondeva 200, CLAUDE.md
  sarebbe andato online). Avevo scritto "per chi visita non cambia
  nulla": era sbagliato, Jekyll salta solo le cartelle col punto, non i
  .md senza intestazione.
- Correzione: `_config.yml` con `exclude` di README.md, CLAUDE.md e
  `.claude`; la verifica da' KO per ogni .md non escluso e per un
  `.nojekyll` (provata nei due sensi).
- Push approvato da MyControlCenter e fatto (d09ff58..15548ac), Pages
  costruito. Controllo in produzione: README.md, CLAUDE.md, _config.yml
  e .claude/ 404; pagina iniziale, privacy, rifiuti/, rifiuti/privacy e
  immagini 200.

## 30/12/2026

- Chiesto da Luca (tramite MyControlCenter): il sito dice che SposaTee e
  Rifiuti Verdellino sono sugli store. Pagine pubbliche aperte il 30/12,
  Italia, tutte e quattro online e gratuite; autore "LUCA MARIANI" su App
  Store, "LMSoftware di Mariani Luca" su Google Play:
  - https://apps.apple.com/it/app/sposatee/id6836374628
  - https://play.google.com/store/apps/details?id=com.sposatee.app
  - https://apps.apple.com/it/app/rifiuti-verdellino/id6849222214
  - https://play.google.com/store/apps/details?id=it.lmsoftware.rifiutiverdellino
- Tolti "E' in fase di prova" (index) e "In preparazione" (rifiuti/).
  Pulsanti di testo con gli stili che c'erano: i badge ufficiali vanno
  scaricati da fuori. "App non ufficiale" resta dov'era.
- Niente dati strutturati ne' versione inglese; descrizioni e sitemap
  erano gia' giuste. Visto a 390 e 1280, chiaro e scuro; collegamenti
  aperti uno per uno.
- AGENTS.md (per Codex, non tracciato, non creato da questa chat)
  aggiunto a exclude in _config.yml: la verifica dava KO. Dentro cita
  `.Codex/verifica.cjs`, che non esiste: la verifica sta in `.claude/`.

## Da guardare

- `rifiuti/index.html` scarica ancora `dati/calendario-2026.json`, anche
  se c'e' gia' quello del 2027: da decidere se e quando passare al 2027
  (pagina di RifiutiVerdellino).
- Il deposito resta pubblico: niente segreti in nessun file.
