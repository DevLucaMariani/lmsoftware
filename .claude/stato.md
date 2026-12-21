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
- CLAUDE.md del progetto: NON creato. Il via e' arrivato da un'altra
  chat, e le istruzioni di progetto le decide Luca: bozza pronta da
  proporgli (regole qui sopra).

## Da guardare

- `rifiuti/index.html` scarica ancora `dati/calendario-2026.json`, anche
  se c'e' gia' quello del 2027: da decidere se e quando passare al 2027
  (pagina di RifiutiVerdellino).
- Push non fatto: il commit della verifica e del diario aspetta
  l'approvazione di MyControlCenter, se serve pubblicarlo (non cambia
  nulla per chi visita: Pages costruisce con Jekyll, che salta le
  cartelle col punto come `.claude/`; restano leggibili nel deposito
  pubblico, quindi qui niente segreti). Se un giorno si aggiunge
  `.nojekyll`, `.claude/` diventerebbe servita: da ricordare.
