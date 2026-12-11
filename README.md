# Operazione ZERO

Escape room digitale di crittografia per una classe: un hacker ha bloccato il registro elettronico e i gruppi devono decifrare 7 messaggi per sbloccarlo. Quasi ogni messaggio nasconde una domanda sulle reti viste a lezione: la risposta apre la stanza successiva, e la risposta all'ultima domanda è la password del registro. Funziona nel browser, su PC e iPad, senza installare nulla.

## Cosa c'è nella cartella

| Percorso | A cosa serve |
| --- | --- |
| `dist/index.html` | **Il gioco.** Si apre con un doppio clic in qualsiasi browser. |
| `dist/soluzioni.html` | Le soluzioni di tutti i gruppi, il voto suggerito e le domande individuali. Da non dare agli studenti. Per stamparle: aprile nel browser → Ctrl+P (su Mac Cmd+P) → Salva come PDF. |
| `dist/soluzioni.pdf` | Le stesse soluzioni in PDF, valide per gli enigmi attuali. Dopo una modifica non sono più aggiornate: ristampa `soluzioni.html`. |
| `src/puzzles.js` | Per ogni gruppo: messaggi con le domande, risposte accettate, chiavi. Poi durata e PIN del docente: **qui si cambiano gli enigmi**. |
| `src/stanze.js` | Titoli, spiegazioni e consegne di ogni stanza. |
| `src/template.html` | Grafica e funzionamento della pagina. |
| `build.js` | Rigenera `dist/index.html` e `dist/soluzioni.html` dai file in `src/`. |
| `CLAUDE.md` | Istruzioni per Claude Code. |

## Aprire il progetto in Visual Studio Code

1. Estrai lo zip in una cartella, per esempio `Documenti/operazione-zero`.
2. Apri Visual Studio Code → **File → Apri cartella…** → scegli la cartella `operazione-zero`.
3. Apri il terminale di VS Code (**Terminale → Nuovo terminale**) e scrivi `claude` per avviare Claude Code.

## Fare modifiche con Claude Code

Chiedi le modifiche in italiano, per esempio:

- "Cambia la domanda della stanza 6 del gruppo 3"
- "Nella stanza 1 del gruppo 1 accetta anche la risposta RETE METROPOLITANA"
- "Aggiungi un quinto gruppo"
- "Porta il tempo a 60 minuti"
- "Rendi più chiara la spiegazione della stanza 4"
- "Cambia il PIN del docente in MARIO2027"

Claude Code sa (dal file `CLAUDE.md`) che dopo ogni modifica deve rigenerare il gioco con `node build.js` e controllare che tutto funzioni.

Per rigenerare serve **Node.js**, gratuito, da [nodejs.org](https://nodejs.org) (versione LTS). Se non è installato, Claude Code te lo dirà. Il gioco già pronto in `dist/` funziona comunque, anche senza Node.js.

## Usarlo in classe

- **Dal browser:** copia `dist/index.html` sui PC del laboratorio o su una chiavetta, e aprilo con doppio clic (Chrome, Edge, Firefox o Safari).
- **Online:** puoi pubblicarlo su qualsiasi hosting di pagine statiche (per esempio GitHub Pages o Netlify Drop). Basta caricare il file `dist/index.html`. Su GitHub Pages il file `index.html` nella cartella principale porta automaticamente al gioco in `dist/`. Le soluzioni non vengono caricate (vedi `.gitignore`).
- Ogni gruppo usa un solo dispositivo. I progressi restano salvati su quel dispositivo anche se si ricarica la pagina.
- Per ricominciare su un dispositivo: **Area docente** (in fondo alla pagina) → PIN → **Azzera questo dispositivo**.

PIN dell'area docente: si trova in `src/puzzles.js` (`pinDocente`).
