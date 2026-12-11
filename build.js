// Costruisce dist/index.html (il gioco) e dist/soluzioni.html (per il docente)
// a partire da src/puzzles.js, src/stanze.js e src/template.html.
// Uso:  node build.js
const fs = require('fs');
const path = require('path');

const cfg = require('./src/puzzles.js');
const stanze = require('./src/stanze.js');

const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMERI = ['ZERO', 'UNO', 'DUE', 'TRE', 'QUATTRO', 'CINQUE', 'SEI', 'SETTE', 'OTTO', 'NOVE', 'DIECI', 'UNDICI', 'DODICI', 'TREDICI', 'QUATTORDICI', 'QUINDICI', 'SEDICI', 'DICIASSETTE', 'DICIOTTO', 'DICIANNOVE', 'VENTI', 'VENTUNO', 'VENTIDUE', 'VENTITRE', 'VENTIQUATTRO', 'VENTICINQUE'];
const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };

const shift = (s, k) => s.replace(/[A-Z]/g, c => A[(A.indexOf(c) + k + 260) % 26]);
const vig = (s, key, dir = 1) => { let i = 0; return s.replace(/[A-Z]/g, c => A[(A.indexOf(c) + dir * A.indexOf(key[i++ % key.length]) + 260) % 26]); };
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const fnv = s => { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
const hash = (g, r, ans) => fnv('zero|' + g + '|' + r + '|' + norm(ans));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const scitala = (msg, cols) => {
  let t = msg.replace(/ /g, '');
  const rows = Math.ceil(t.length / cols);
  t = t.padEnd(rows * cols, 'X');
  let out = '';
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) out += t[r * cols + c];
  return out;
};
const unscitala = (ct, cols) => {
  const rows = Math.ceil(ct.length / cols);
  let out = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out += ct[c * rows + r] || '';
  return out;
};

// ---------- controlli ----------
const errori = [];
const ok = (cond, msg) => { if (!cond) errori.push(msg); };
const STANZE_DOMANDA = ['stanza1', 'stanza2', 'stanza3', 'stanza5', 'stanza6', 'stanza7'];
if (stanze.length !== 7) errori.push(`src/stanze.js deve avere 7 stanze (ne ha ${stanze.length}). Se ne aggiungi una, aggiorna anche la funzione "genera" in build.js.`);
if (!Array.isArray(cfg.gruppi) || !cfg.gruppi.length) errori.push('In puzzles.js manca l\'elenco "gruppi".');
(cfg.gruppi || []).forEach((g, i) => {
  const n = i + 1;
  ok(Number.isInteger(g.chiaveStanza2) && g.chiaveStanza2 >= 1 && g.chiaveStanza2 <= 25, `Gruppo ${n}: chiaveStanza2 deve essere un numero da 1 a 25.`);
  for (const k of STANZE_DOMANDA) {
    const s = g[k];
    if (!s || typeof s.messaggio !== 'string' || !Array.isArray(s.risposte) || !s.risposte.length) { errori.push(`Gruppo ${n}: "${k}" deve avere un messaggio e un elenco di risposte.`); continue; }
    ok(/^[A-Z]+( [A-Z]+)*$/.test(s.messaggio), `Gruppo ${n}, ${k}: il messaggio deve contenere solo lettere maiuscole A-Z e spazi singoli (niente accenti, punteggiatura o cifre).`);
    s.risposte.forEach(r => ok(typeof r === 'string' && /^[A-Z0-9]+$/.test(r), `Gruppo ${n}, ${k}: la risposta "${r}" deve contenere solo lettere maiuscole A-Z o cifre, senza spazi.`));
  }
  ok(g.stanza4 && typeof g.stanza4.parola === 'string' && /^[A-Z]+$/.test(g.stanza4.parola), `Gruppo ${n}: stanza4.parola deve contenere solo lettere maiuscole A-Z senza spazi.`);
  if (g.stanza2 && g.stanza2.risposte) ok(/^[A-Z]+$/.test(g.stanza2.risposte[0] || ''), `Gruppo ${n}: la prima risposta della stanza 2 è la chiave di Vigenère e deve essere fatta solo di lettere.`);
  if (g.stanza3 && g.stanza3.risposte) {
    const n3 = NUMERI.indexOf(g.stanza3.risposte[0]);
    ok(n3 >= 1, `Gruppo ${n}: la prima risposta della stanza 3 deve essere un numero in lettere da UNO a VENTICINQUE (è la chiave della stanza 7).`);
    ok(n3 < 1 || g.stanza3.risposte.includes(String(n3)), `Gruppo ${n}: nella stanza 3 aggiungi anche la risposta in cifre "${n3}".`);
  }
  if (g.stanza5 && g.stanza5.risposte) {
    const n5 = NUMERI.indexOf(g.stanza5.risposte[0]);
    ok(n5 >= 2 && n5 <= 10, `Gruppo ${n}: la prima risposta della stanza 5 deve essere un numero in lettere da DUE a DIECI (sono le colonne della scitala).`);
    ok(!(n5 >= 2 && n5 <= 10) || g.stanza5.risposte.includes(String(n5)), `Gruppo ${n}: nella stanza 5 aggiungi anche la risposta in cifre "${n5}".`);
  }
});
if (errori.length) { console.error('ERRORI nella configurazione:\n- ' + errori.join('\n- ')); process.exit(1); }

// ---------- generazione ----------
function genera(g, gi) {
  const k2 = g.stanza2.risposte[0];                    // chiave di Vigenère della stanza 4
  const n3 = NUMERI.indexOf(g.stanza3.risposte[0]);     // chiave di Cesare della stanza 7
  const n5 = NUMERI.indexOf(g.stanza5.risposte[0]);     // colonne della scitala della stanza 6
  const m1 = g.stanza1.messaggio, m2 = g.stanza2.messaggio, m3 = g.stanza3.messaggio;
  const m5 = g.stanza5.messaggio, m6 = g.stanza6.messaggio, m7 = g.stanza7.messaggio;
  const w4 = g.stanza4.parola;
  const parole = (m, f) => m.split(' ').map(w => [...w].map(f));
  const rooms = [
    { dati: { c: shift(m1, 3) }, risposte: g.stanza1.risposte, chiave: '3', chiaro: m1 },
    { dati: { c: shift(m2, g.chiaveStanza2) }, risposte: g.stanza2.risposte, chiave: String(g.chiaveStanza2), chiaro: m2 },
    { dati: { bits: parole(m3, c => (A.indexOf(c) + 1).toString(2).padStart(5, '0')) }, risposte: g.stanza3.risposte, chiave: 'A=1 … Z=26', chiaro: m3 },
    { dati: { c: vig(w4, k2) }, risposte: [w4], chiave: k2, chiaro: w4 },
    { dati: { morse: parole(m5, c => MORSE[c]) }, risposte: g.stanza5.risposte, chiave: 'tabella Morse', chiaro: m5 },
    { dati: { c: scitala(m6, n5) }, risposte: g.stanza6.risposte, chiave: `${n5} colonne`, chiaro: m6 },
    { dati: { c: shift(m7, n3) }, risposte: g.stanza7.risposte, chiave: String(n3), chiaro: m7 },
  ];
  // verifiche di andata e ritorno: ogni messaggio cifrato deve tornare al testo giusto
  ok(shift(rooms[0].dati.c, -3) === m1, `Gruppo ${gi}: stanza 1 non si decifra.`);
  ok(shift(rooms[1].dati.c, -g.chiaveStanza2) === m2, `Gruppo ${gi}: stanza 2 non si decifra.`);
  ok(rooms[2].dati.bits.map(w => w.map(b => A[parseInt(b, 2) - 1]).join('')).join(' ') === m3, `Gruppo ${gi}: stanza 3 non si decifra.`);
  ok(vig(rooms[3].dati.c, k2, -1) === w4, `Gruppo ${gi}: stanza 4 non si decifra.`);
  const MORSE_INV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
  ok(rooms[4].dati.morse.map(w => w.map(s => MORSE_INV[s]).join('')).join(' ') === m5, `Gruppo ${gi}: stanza 5 non si decifra.`);
  ok(unscitala(rooms[5].dati.c, n5).replace(/X+$/, '') === m6.replace(/ /g, '').replace(/X+$/, ''), `Gruppo ${gi}: stanza 6 non si decifra.`);
  ok(shift(rooms[6].dati.c, -n3) === m7, `Gruppo ${gi}: stanza 7 non si decifra.`);
  // tutte le risposte di una stanza devono avere hash diversi tra loro
  rooms.forEach((r, ri) => ok(new Set(r.risposte.map(norm)).size === r.risposte.length, `Gruppo ${gi}, stanza ${ri + 1}: ci sono risposte ripetute.`));
  return rooms;
}
const tutti = cfg.gruppi.map((g, i) => genera(g, i + 1));
if (errori.length) { console.error('ERRORI:\n- ' + errori.join('\n- ')); process.exit(1); }
const password = gi => cfg.gruppi[gi].stanza7.risposte;

// Soluzioni cifrate con il PIN, per l'area docente nel gioco
const PIN = cfg.pinDocente.toUpperCase();
// per ogni gruppo e stanza: testo in chiaro (con la domanda) e tutte le risposte accettate
const solDocente = tutti.map(rs => rs.map(r => ({ d: r.chiaro, r: r.risposte })));
const solBytes = Buffer.from(JSON.stringify(solDocente), 'utf8').map((b, i) => b ^ PIN.charCodeAt(i % PIN.length));

const DATA = {
  titolo: cfg.titolo,
  minuti: cfg.durataMinuti,
  pin: fnv('pin|' + PIN),
  sol: Buffer.from(solBytes).toString('base64'),
  stanze: stanze.map(({ tipo, nome, learn, task, after, chiaveIniziale, finale }) => ({ tipo, nome, learn, task, after, chiaveIniziale: chiaveIniziale || 0, finale: !!finale })),
  gruppi: tutti.map((rs, gi) => ({ rooms: rs.map(r => r.dati), h: rs.map((r, ri) => r.risposte.map(a => hash(gi + 1, ri + 1, a))) })),
};

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
const tpl = fs.readFileSync(path.join(__dirname, 'src', 'template.html'), 'utf8');
if (!tpl.includes('/*__DATA__*/null')) { console.error('Nel template manca il segnaposto /*__DATA__*/null'); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), tpl.replace('/*__DATA__*/null', JSON.stringify(DATA)).replace(/__TITOLO__/g, esc(cfg.titolo)));

// ---------- soluzioni stampabili ----------
const N = stanze.length;
const morseShow = s => s.replace(/\./g, '·').replace(/-/g, '−');
const cifrato = (r, ri) => r.dati.c || (r.dati.bits && r.dati.bits.map(w => w.join(' ')).join(' / ')) || (r.dati.morse && r.dati.morse.map(w => w.map(morseShow).join('  ')).join('  /  ')) || '';
const sezioni = tutti.map((rs, gi) => `
<section>
  <h2>Gruppo ${gi + 1} · password <span class="m">${esc(password(gi).join(' oppure '))}</span></h2>
  <table>
    <thead><tr><th>Stanza</th><th>Messaggio cifrato</th><th>Chiave</th><th>Messaggio in chiaro (con la domanda)</th><th>Risposte accettate</th></tr></thead>
    <tbody>${rs.map((r, ri) => `<tr><td>${ri + 1}. ${esc(stanze[ri].nome)}</td><td class="m">${esc(cifrato(r, ri))}</td><td class="m">${esc(r.chiave)}</td><td class="m">${esc(r.chiaro)}</td><td class="m b">${esc(r.risposte.join(' oppure '))}</td></tr>`).join('')}</tbody>
  </table>
</section>`).join('');

const soluzioni = `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.titolo)} · soluzioni</title>
<style>
@page{size:A4 landscape;margin:12mm}
body{font:13px/1.45 Inter,Helvetica,Arial,sans-serif;color:#121417;margin:24px}
h1{font-size:26px;margin:0 0 4px}
h2{font-size:17px;margin:22px 0 8px}
p{margin:6px 0;max-width:900px}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid #c9ced6;padding:5px 7px;text-align:left;vertical-align:top}
th{background:#f1f3f6}
.m{font-family:"JetBrains Mono",Menlo,Consolas,monospace;overflow-wrap:anywhere}
.b{font-weight:700}
td.m:nth-child(3),td.m:nth-child(5){overflow-wrap:normal}
section{break-inside:avoid}
.box{border:2px solid #121417;border-radius:8px;padding:10px 14px;margin-top:22px;break-inside:avoid}
</style></head><body>
<h1>${esc(cfg.titolo)} · soluzioni per il docente</h1>
<p>Durata del gioco: ${cfg.durataMinuti} minuti · ${N} stanze · ${cfg.gruppi.length} gruppi · PIN dell'area docente: <b class="m">${esc(cfg.pinDocente)}</b>. Le risposte si possono scrivere anche in minuscolo, con spazi o accenti: il gioco li ignora. Nelle stanze 1, 2, 3, 5, 6 e 7 il messaggio contiene una domanda sulle reti, e si passa scrivendo la risposta; la risposta dell'ultima domanda è la password.</p>
${sezioni}
<div class="box">
  <h2 style="margin-top:4px">Codice di uscita</h2>
  <p>Alla fine ogni gruppo vede un codice come <b class="m">G2-S${N}-T58</b>: G = gruppo, S = stanze superate, T = minuti impiegati. Se il tempo scade prima, il codice parziale si legge nell'area docente del dispositivo.</p>
  <h2>Voto suggerito (su 10)</h2>
  <p><b>Parte di gruppo, fino a 6 punti:</b> 0,75 per ogni stanza superata (massimo 5,25), più 0,75 se finiscono entro il tempo.</p>
  <p><b>Parte individuale, fino a 4 punti:</b> negli ultimi 15 minuti, tre domande su carta.</p>
  <p>1) Perché il cifrario di Cesare non è sicuro? (1,5 punti) · Risposta attesa: ha solo 25 chiavi, quindi si possono provare tutte (forza bruta).</p>
  <p>2) Che lettera è il codice binario 01101? (1 punto) · Risposta: 8 + 4 + 1 = 13 = M.</p>
  <p>3) Che differenza c'è tra il cifrario di Cesare e la scitala? (1,5 punti) · Risposta attesa: Cesare sostituisce le lettere, la scitala le sposta senza cambiarle (trasposizione).</p>
</div>
</body></html>`;
fs.writeFileSync(path.join(__dirname, 'dist', 'soluzioni.html'), soluzioni);

console.log(`Fatto: dist/index.html e dist/soluzioni.html (${cfg.gruppi.length} gruppi, ${N} stanze).`);
