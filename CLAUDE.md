# CLAUDE.md

Progetto: **Operazione ZERO**, escape room di crittografia in una sola pagina HTML, per una classe di liceo (5ª, scienze applicate). Chi ti chiede le modifiche è un docente **non esperto di programmazione**: rispondi sempre in italiano, in modo semplice, senza gergo tecnico, e alla fine spiega in una o due frasi cosa è cambiato per gli studenti.

## Come è fatto

- `src/puzzles.js`: configurazione. Durata (`durataMinuti`), PIN (`pinDocente`) e una scheda per gruppo in `gruppi`: `chiaveStanza2` e, per le stanze 1, 2, 3, 5, 6, 7, un oggetto `{ messaggio, risposte }`. Il messaggio è scritto per intero per ogni gruppo (niente segnaposto) e contiene una **domanda sulle reti**; `risposte` è l'elenco delle risposte accettate: la prima è quella ufficiale e si usa come chiave dove serve. La stanza 4 ha solo `{ parola }`.
- `src/stanze.js`: testi delle 7 stanze in ordine di gioco (`nome`, `learn`, `task`, `after`) e il `tipo` di ciascuna. Il campo `hint` resta nel file ma non è usato: il gioco non ha più il pulsante di aiuto.
- `src/template.html`: grafica (CSS) e logica (JS) della pagina. Il segnaposto `/*__DATA__*/null` viene sostituito da `build.js`. `__TITOLO__` diventa il titolo.
- `build.js`: controlla la configurazione, genera i messaggi cifrati, calcola gli hash delle risposte e scrive `dist/index.html` e `dist/soluzioni.html`.
- `index.html` (cartella principale): solo un rimando a `dist/index.html`, serve perché GitHub Pages apra il gioco e non il README. Non va rigenerato.
- `dist/`: file generati. **Non modificarli a mano**: ogni modifica va fatta in `src/` e poi si esegue la build.

## Comandi

```
node build.js
```

Va eseguito dopo **ogni** modifica. Se la configurazione ha un errore, la build si ferma con un messaggio in italiano: correggi e riesegui. Nessuna dipendenza npm.

## Catena degli enigmi (non romperla)

| Stanza | Tipo | Da `puzzles.js` | Collegamento |
| --- | --- | --- | --- |
| 1 | `cesare` | `stanza1`, chiave fissa 3 | |
| 2 | `forzabruta` | `stanza2`, chiave `chiaveStanza2` | la prima risposta è la chiave di Vigenère della stanza 4 (solo lettere) |
| 3 | `binario` (A=1…Z=26, 5 bit) | `stanza3`; prima risposta = numero in lettere da UNO a VENTICINQUE, più la versione in cifre | il numero è la chiave di Cesare della stanza 7 |
| 4 | `vigenere` | `stanza4.parola`, chiave = prima risposta della stanza 2 | |
| 5 | `morse` | `stanza5`; prima risposta = numero in lettere da DUE a DIECI, più la versione in cifre | il numero è il numero di colonne della stanza 6 |
| 6 | `scitala` (trasposizione) | `stanza6`, colonne = numero della stanza 5 | |
| 7 | `cesare` finale | `stanza7`, chiave = numero della stanza 3 | le risposte della stanza 7 sono la **password** |

- La generazione stanza per stanza è nella funzione `genera` di `build.js`; la logica di gioco per ogni tipo è nell'oggetto `TIPI` di `src/template.html`. Per aggiungere o togliere una stanza servono modifiche coerenti in `src/stanze.js`, `build.js` (funzione `genera` e controllo sul numero di stanze), e se serve un nuovo `tipo`, in `TIPI`.
- Se cambi una domanda, aggiorna nello stesso punto le sue `risposte`. Se cambi la prima risposta delle stanze 2, 3 o 5 cambia anche la chiave della stanza collegata: la build ricalcola tutto da sola.
- Messaggi: solo A-Z maiuscole e spazi, niente punteggiatura né accenti (la "E" sta per "è"), numeri in lettere. Risposte: solo A-Z o cifre, senza spazi (il gioco toglie spazi e accenti da ciò che scrivono gli studenti, quindi "controllo di parità" vale come `CONTROLLODIPARITA`).
- Le soluzioni (file `dist/soluzioni.html` e area docente) mostrano per ogni stanza il messaggio in chiaro con la domanda e tutte le risposte accettate.

## Regole

- Le risposte non devono mai comparire in chiaro in `dist/index.html`: il gioco conserva solo hash (FNV-1a) e le soluzioni per l'area docente cifrate con il PIN. Non aggiungere risposte leggibili nel codice della pagina.
- Il gioco deve restare **un solo file HTML** che funziona aprendolo con doppio clic (anche da `file://`), su PC e iPad, senza server e senza librerie esterne (solo i Google Fonts, con font di riserva).
- Lo stato di ogni gruppo è salvato in `localStorage` con chiave `operazione-zero-v4`. Se cambi la struttura dello stato o gli enigmi in modo incompatibile, cambia la chiave (es. `-v5`) così i dispositivi ripartono puliti.
- Testi rivolti agli studenti: frasi brevi, tono da gioco, "voi" (si rivolge al gruppo).
- `dist/soluzioni.pdf` non viene rigenerato da `build.js`: dopo una modifica agli enigmi, ricorda al docente di ristamparlo da `dist/soluzioni.html` (Ctrl+P → Salva come PDF), oppure rigeneralo tu se hai a disposizione un browser headless.

## Verifica dopo una modifica

1. `node build.js` deve terminare con "Fatto". Questo controllo verifica già che ogni messaggio cifrato si decifri nel messaggio giusto.
2. Se è disponibile Playwright (o un browser automatizzabile), apri `dist/index.html`, gioca tutte le stanze per ogni gruppo con le risposte di `dist/soluzioni.html` e controlla che compaia il codice di uscita `G<n>-S7-…` senza errori in console.
3. Altrimenti chiedi al docente di aprire `dist/index.html` e provare almeno la stanza modificata. Per ripartire usa Area docente → PIN → Azzera questo dispositivo.
