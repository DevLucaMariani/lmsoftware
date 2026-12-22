#!/usr/bin/env node
// Verifica del sito LMSoftware. Node puro, zero dipendenze.
// Uso: node .claude/verifica.cjs   (esce 0 se tutto passa, 1 altrimenti)
// Controlla: link e risorse interne esistenti (anche le ancore #id),
// peso delle immagini e della pagina iniziale, privacy (nessuna risorsa
// caricata da altri siti, niente script, moduli, iframe, cookie), CNAME,
// sitemap.
'use strict';
const fs = require('fs');
const path = require('path');

const RADICE = path.resolve(__dirname, '..');
const DOMINIO = 'lmsoftware.movewithcoach.it';
const MAX_IMMAGINE = 150 * 1024;     // ogni immagine del sito
const MAX_INIZIALE = 600 * 1024;     // pagina iniziale con tutto cio' che carica
const ESCLUSE = new Set(['.git', '.claude', 'node_modules']);

const errori = [];
const ko = (m) => errori.push(m);
const rel = (p) => path.relative(RADICE, p).split(path.sep).join('/');

function elenca(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ESCLUSE.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...elenca(p)); else out.push(p);
  }
  return out;
}

const file = elenca(RADICE);
const html = file.filter((f) => f.endsWith('.html'));
const css = file.filter((f) => f.endsWith('.css'));
const testo = new Map();
const leggi = (f) => { if (!testo.has(f)) testo.set(f, fs.readFileSync(f, 'utf8')); return testo.get(f); };

const esterno = (u) => /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(u);
const nonFile = (u) => /^(mailto:|tel:|data:)/i.test(u);

// Risolve un riferimento locale in un file; null se fuori dal sito.
function risolvi(da, u) {
  const senza = decodeURI(u.split('#')[0].split('?')[0]);
  if (senza === '') return da;
  let p = senza.startsWith('/') ? path.join(RADICE, senza) : path.resolve(path.dirname(da), senza);
  if (!p.startsWith(RADICE)) return null;
  if (senza.endsWith('/') || (fs.existsSync(p) && fs.statSync(p).isDirectory())) p = path.join(p, 'index.html');
  return p;
}

const ids = (f) => new Set([...leggi(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

// Ogni tag con i suoi attributi.
function tag(src) {
  return [...src.matchAll(/<([a-z0-9]+)(\s[^>]*)?>/gi)].map((m) => {
    const attr = {};
    for (const a of (m[2] || '').matchAll(/([a-z:-]+)\s*=\s*"([^"]*)"/gi)) attr[a[1].toLowerCase()] = a[2];
    return { nome: m[1].toLowerCase(), attr };
  });
}

const CARICA_LINK = /\b(stylesheet|icon|apple-touch-icon|preload|prefetch|modulepreload|manifest|preconnect|dns-prefetch)\b/i;
const caricati = new Map(); // pagina -> file locali che carica

// 1-3. HTML: riferimenti interni, ancore, privacy
for (const f of html) {
  const src = leggi(f);
  const carica = new Set();
  for (const t of tag(src)) {
    if (['script', 'iframe', 'form', 'embed', 'object'].includes(t.nome)) ko(`${rel(f)}: <${t.nome}> non ammesso (privacy.html dice: niente script, moduli, contenuti di altri siti)`);
    const rif = [];
    for (const k of ['href', 'src', 'poster', 'action']) if (t.attr[k]) rif.push([k, t.attr[k]]);
    if (t.attr.srcset) for (const s of t.attr.srcset.split(',')) rif.push(['srcset', s.trim().split(/\s+/)[0]]);
    const eCaricamento = (k) => k !== 'href' || (t.nome === 'link' && CARICA_LINK.test(t.attr.rel || ''));
    for (const [k, u] of rif) {
      if (!u || nonFile(u)) continue;
      if (esterno(u)) {
        if (eCaricamento(k)) ko(`${rel(f)}: risorsa caricata da fuori: ${u}`);
        continue;
      }
      const p = risolvi(f, u);
      if (!p) { ko(`${rel(f)}: riferimento fuori dal sito: ${u}`); continue; }
      if (!fs.existsSync(p)) { ko(`${rel(f)}: manca ${u}`); continue; }
      if (eCaricamento(k)) carica.add(p);
      const frammento = u.includes('#') ? u.split('#')[1] : '';
      if (frammento && p.endsWith('.html') && !ids(p).has(frammento)) ko(`${rel(f)}: ancora #${frammento} assente in ${rel(p)}`);
    }
  }
  if (/document\.cookie|localStorage|sessionStorage/.test(src)) ko(`${rel(f)}: uso di cookie o memoria del browser`);
  caricati.set(f, carica);
}

// CSS: url() e @import solo locali ed esistenti
const cssCarica = new Map();
for (const f of css) {
  const src = leggi(f);
  const carica = new Set();
  for (const m of src.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)|@import\s+['"]([^'"]+)['"]/g)) {
    const u = (m[1] || m[2]).trim();
    if (nonFile(u)) continue;
    if (esterno(u)) { ko(`${rel(f)}: risorsa caricata da fuori: ${u}`); continue; }
    const p = risolvi(f, u);
    if (!p || !fs.existsSync(p)) ko(`${rel(f)}: manca ${u}`); else carica.add(p);
  }
  cssCarica.set(f, carica);
}

// 4. Peso delle immagini e della pagina iniziale
for (const f of file.filter((x) => /\.(webp|png|jpe?g|gif|avif|svg)$/i.test(x))) {
  const b = fs.statSync(f).size;
  if (b > MAX_IMMAGINE) ko(`${rel(f)}: ${Math.round(b / 1024)} KB, oltre ${MAX_IMMAGINE / 1024} KB`);
}
const iniziale = path.join(RADICE, 'index.html');
if (fs.existsSync(iniziale)) {
  const tutti = new Set([iniziale, ...caricati.get(iniziale)]);
  for (const c of [...tutti]) if (cssCarica.has(c)) for (const x of cssCarica.get(c)) tutti.add(x);
  const tot = [...tutti].reduce((s, x) => s + fs.statSync(x).size, 0);
  if (tot > MAX_INIZIALE) ko(`index.html con le sue risorse pesa ${Math.round(tot / 1024)} KB, oltre ${MAX_INIZIALE / 1024} KB`);
  else console.log(`pagina iniziale: ${Math.round(tot / 1024)} KB su ${MAX_INIZIALE / 1024}`);
} else ko('manca index.html');

// 5. CNAME e sitemap
const cname = path.join(RADICE, 'CNAME');
if (!fs.existsSync(cname) || fs.readFileSync(cname, 'utf8').trim() !== DOMINIO) ko(`CNAME deve contenere solo ${DOMINIO}`);
const sitemap = path.join(RADICE, 'sitemap.xml');
if (fs.existsSync(sitemap)) {
  for (const m of fs.readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].trim();
    const pref = `https://${DOMINIO}/`;
    if (!u.startsWith(pref)) { ko(`sitemap: indirizzo fuori dal dominio: ${u}`); continue; }
    const p = risolvi(iniziale, '/' + u.slice(pref.length));
    if (!p || !fs.existsSync(p)) ko(`sitemap: pagina inesistente: ${u}`);
  }
}

// 6. File che Pages non deve servire: ogni .md (README, CLAUDE...) va
// escluso in _config.yml; .nojekyll farebbe servire anche .claude/.
if (fs.existsSync(path.join(RADICE, '.nojekyll'))) ko('.nojekyll presente: Pages servirebbe anche .claude/ e i file esclusi');
const config = path.join(RADICE, '_config.yml');
const esclusi = new Set();
if (fs.existsSync(config)) {
  let dentro = false;
  for (const riga of fs.readFileSync(config, 'utf8').split(/\r?\n/)) {
    if (/^exclude\s*:/.test(riga)) { dentro = true; continue; }
    if (dentro && /^\s+-\s+/.test(riga)) esclusi.add(riga.replace(/^\s+-\s+/, '').replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '').trim());
    else if (dentro && /^\S/.test(riga)) dentro = false;
  }
}
for (const f of file.filter((x) => /\.(md|markdown)$/i.test(x))) {
  const r = rel(f);
  if (![...esclusi].some((e) => r === e || r.startsWith(e.replace(/\/$/, '') + '/'))) ko(`${r}: sarebbe servito dal sito, va aggiunto a exclude in _config.yml`);
}

console.log(`${html.length} pagine, ${css.length} fogli di stile controllati`);
if (errori.length) {
  console.log(`\nVERIFICA KO (${errori.length}):`);
  for (const e of errori) console.log(' - ' + e);
  process.exit(1);
}
console.log('VERIFICA OK');
