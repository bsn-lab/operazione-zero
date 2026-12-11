# CLAUDE.md

Progetto: **Operazione ZERO**, escape room di crittografia in una sola pagina HTML, per una classe di liceo (5ª, scienze applicate). Chi ti chiede le modifiche è un docente **non esperto di programmazione**: rispondi sempre in italiano, in modo semplice, senza gergo tecnico, e alla fine spiega in una o due frasi cosa è cambiato per gli studenti.

## Come è fatto

- `src/puzzles.js`: configurazione. Durata (`durataMinuti`), PIN (`pinDocente`), una riga per gruppo con parole e chiavi, testi dei messaggi, regola della password.
- `src/stanze.js`: testi delle 7 stanze in ordine di gioco (`nome`, `learn`, `task`, `hint`, `after`) e il `tipo` di ciascuna.
- `src/template.html`: grafica (CSS) e logica (JS) della pagina. Il segnaposto `/*__DATA__*/null` viene sostituito da `build.js`. `__TITOLO__` diventa il titolo.
- `build.js`: controlla la configurazione, genera i messaggi cifrati, calcola gli hash delle risposte e scrive `dist/index.html` e `dist/soluzioni.html`.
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
| 2 | `forzabruta` | `stanza2`, `chiaveStanza2` | la parola è la chiave della stanza 4 |
| 3 | `binario` (A=1…Z=26, 5 bit) | `stanza3` = numero in lettere | il numero è la chiave della stanza 7 |
| 4 | `vigenere` | `stanza4`, chiave `stanza2` | parola usata nella password |
| 5 | `morse` | `stanza5` = numero in lettere da DUE a DIECI | il numero è il numero di colonne della stanza 6 |
| 6 | `scitala` (trasposizione) | `stanza6`, messaggio `messaggi.stanza6` | parola usata nella password |
| 7 | `cesare` finale | `messaggi.stanza7`, chiave = numero della stanza 3 | password = `password(g)` |

- La generazione stanza per stanza è nella funzione `genera` di `build.js`; la logica di gioco per ogni tipo è nell'oggetto `TIPI` di `src/template.html`. Per aggiungere o togliere una stanza servono modifiche coerenti in `src/stanze.js`, `build.js` (funzione `genera` e controllo sul numero di stanze), e se serve un nuovo `tipo`, in `TIPI`.
- Se cambi il testo di `messaggi.stanza7`, aggiorna anche `password` in `puzzles.js` perché le istruzioni e la password coincidano.
- Parole e messaggi: solo A-Z maiuscole, niente accenti (la "E" sta per "è").

## Regole

- Le risposte non devono mai comparire in chiaro in `dist/index.html`: il gioco conserva solo hash (FNV-1a) e le soluzioni per l'area docente cifrate con il PIN. Non aggiungere risposte leggibili nel codice della pagina.
- Il gioco deve restare **un solo file HTML** che funziona aprendolo con doppio clic (anche da `file://`), su PC e iPad, senza server e senza librerie esterne (solo i Google Fonts, con font di riserva).
- Lo stato di ogni gruppo è salvato in `localStorage` con chiave `operazione-zero-v2`. Se cambi la struttura dello stato in modo incompatibile, cambia la chiave (es. `-v3`) così i dispositivi ripartono puliti.
- Testi rivolti agli studenti: frasi brevi, tono da gioco, "voi" (si rivolge al gruppo).
- `dist/soluzioni.pdf` non viene rigenerato da `build.js`: dopo una modifica agli enigmi, ricorda al docente di ristamparlo da `dist/soluzioni.html` (Ctrl+P → Salva come PDF), oppure rigeneralo tu se hai a disposizione un browser headless.

## Verifica dopo una modifica

1. `node build.js` deve terminare con "Fatto". Questo controllo verifica già che ogni messaggio cifrato si decifri nel messaggio giusto.
2. Se è disponibile Playwright (o un browser automatizzabile), apri `dist/index.html`, gioca tutte le stanze per ogni gruppo con le risposte di `dist/soluzioni.html` e controlla che compaia il codice di uscita `G<n>-S7-…` senza errori in console.
3. Altrimenti chiedi al docente di aprire `dist/index.html` e provare almeno la stanza modificata. Per ripartire usa Area docente → PIN → Azzera questo dispositivo.
