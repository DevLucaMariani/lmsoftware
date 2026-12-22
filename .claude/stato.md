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

## Da guardare

- `rifiuti/index.html` scarica ancora `dati/calendario-2026.json`, anche
  se c'e' gia' quello del 2027: da decidere se e quando passare al 2027
  (pagina di RifiutiVerdellino).
- Il deposito resta pubblico: niente segreti in nessun file.
