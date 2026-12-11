// =====================================================================
// TESTI DELLE STANZE
// L'ordine qui è l'ordine di gioco. Ogni stanza ha un "tipo" che decide
// quale strumento interattivo compare (vedi CLAUDE.md per l'elenco).
// learn può contenere HTML semplice (<p>, <b>); gli altri campi sono testo.
// Dopo ogni modifica eseguire:  node build.js
// =====================================================================

module.exports = [
  {
    tipo: 'cesare', chiaveIniziale: 3,
    nome: 'Il cifrario di Cesare',
    learn: '<p>Più di 2000 anni fa Giulio Cesare proteggeva i suoi messaggi così: spostava ogni lettera di <b>3 posti in avanti</b> nell\'alfabeto. A diventa D, B diventa E, C diventa F.</p><p>Il numero di posti è la <b>chiave</b>. Per decifrare si fa il contrario: si torna indietro di 3.</p><p class="ex">Esempio: FLDR → CIAO</p>',
    task: 'ZERO ha lasciato questo messaggio, cifrato con chiave 3. Decifratelo lettera per lettera: alla fine c\'è una domanda. Scrivete qui sotto la risposta.',
    hint: 'Nel regolo cercate la lettera cifrata nella riga blu (toccatela per evidenziarla) e leggete la lettera sopra. Esempio: la O cifrata diventa L.',
    after: 'Cifrare vuol dire trasformare un messaggio in modo che lo capisca solo chi conosce la chiave.',
  },
  {
    tipo: 'forzabruta',
    nome: 'Attacco a forza bruta',
    learn: '<p>Questa volta ZERO non ha detto la chiave. Ma nel cifrario di Cesare le chiavi possibili sono solo <b>25</b>: basta provarle tutte.</p><p>Si chiama <b>attacco a forza bruta</b>. È quello che fanno i computer quando provano milioni di password al secondo.</p>',
    task: 'Muovete il cursore finché il messaggio diventa italiano. Decifrate la domanda e scrivete la risposta: sarà la chiave della stanza 4.',
    hint: 'Il messaggio decifrato comincia con la parola OTTIMO. Fermatevi quando la vedete comparire.',
    after: 'Un cifrario con poche chiavi si rompe in pochi secondi. Per questo le password sicure devono avere miliardi di combinazioni possibili.',
  },
  {
    tipo: 'binario',
    nome: 'Il codice binario',
    learn: '<p>I computer conoscono solo due simboli: <b>0 e 1</b>. Ogni gruppo di 5 cifre è un numero, e ogni numero è una lettera: A=1, B=2, … Z=26.</p><p>Le cinque colonne valgono <b>16, 8, 4, 2, 1</b>. Sommate i valori delle colonne dove c\'è un 1.</p><p class="ex">Esempio: 00011 = 2 + 1 = 3 = C</p>',
    task: 'Convertite ogni gruppo in una lettera e leggete il messaggio: vi chiede un numero. Scrivete la risposta, in lettere o in cifre, e ricordatela: sarà la chiave dell\'ultima stanza.',
    hint: 'Scrivete sopra le cinque cifre i valori 16 8 4 2 1 e sommate solo quelli sopra gli 1. Esempio: 01010 = 8 + 2 = 10 = J.',
    after: 'Testi, foto, musica e video: dentro un computer e in viaggio su Internet è tutto fatto di 0 e 1.',
  },
  {
    tipo: 'vigenere',
    nome: 'Il cifrario di Vigenère',
    learn: '<p>Nel 1500 si inventò un trucco più forte: ogni lettera viene spostata di un numero <b>diverso</b>, deciso da una parola chiave.</p><p>Ogni lettera della chiave vale un numero: A=0, B=1, C=2 … Z=25. In pratica ogni lettera è un piccolo cifrario di Cesare, con la sua chiave.</p><p class="ex">Esempio: P con chiave C (vale 2) → N</p>',
    task: 'La chiave è la risposta che avete trovato nella stanza 2. Per ogni lettera impostate sul regolo il valore della lettera della chiave, decifrate e scrivete la parola qui sotto.',
    hint: 'Scrivete su un foglio la chiave sotto il messaggio, una lettera sotto ogni lettera, ripetendola se serve. Poi, una lettera alla volta: cercate nella tabella quanto vale la lettera della chiave, impostate quel numero sul regolo, cercate la lettera cifrata nella riga blu e leggete quella sopra.',
    after: 'Con Vigenère la stessa lettera può diventare lettere diverse, e per tre secoli fu considerato indecifrabile. Ancora oggi tutto dipende dalla chiave: chi la conosce legge, chi non la conosce no.',
  },
  {
    tipo: 'morse',
    nome: 'Il codice Morse',
    learn: '<p>Nel 1844 il telegrafo inviò il primo messaggio a distanza su un filo elettrico: fu la prima rete di telecomunicazione. Il codice Morse usa solo due segnali, <b>punto</b> (breve) e <b>linea</b> (lunga), proprio come i bit usano 0 e 1.</p><p>Ogni lettera ha la sua sequenza di punti e linee.</p><p class="ex">Esempio: ··· −−− ··· → SOS</p>',
    task: 'Traducete ogni sequenza in una lettera e leggete il messaggio: vi chiede un numero. Scrivete la risposta, in lettere o in cifre: sarà il numero di colonne della stanza 6.',
    hint: 'Cercate ogni sequenza nella tabella, contando con attenzione punti e linee. Per esempio −·−· è la C, mentre −·− è la K.',
    after: 'Il Morse non nasconde il messaggio: lo codifica, cioè lo trasforma in segnali che si possono trasmettere. Codificare e cifrare sono due cose diverse.',
  },
  {
    tipo: 'scitala',
    nome: 'La scitala spartana',
    learn: '<p>Gli Spartani avvolgevano una striscia di pelle attorno a un bastone, la <b>scitala</b>, e ci scrivevano sopra in orizzontale. Srotolata, la striscia mostrava lettere mescolate.</p><p>Qui le lettere non cambiano: cambiano solo <b>posto</b>. Si chiama <b>trasposizione</b>. Per leggere serve un bastone con il numero giusto di facce, cioè il numero giusto di colonne.</p>',
    task: 'Il numero di colonne è la risposta della stanza 5. Impostatelo, leggete la griglia riga per riga, decifrate la domanda e scrivete la risposta.',
    hint: 'Impostate le colonne sulla risposta della stanza 5 (per esempio DUE → 2), poi leggete da sinistra a destra, una riga dopo l\'altra. Le X alla fine servono solo a riempire la griglia.',
    after: 'Sostituzione (cambiare le lettere) e trasposizione (spostarle) sono i due mattoni di quasi tutti i cifrari, anche di quelli che proteggono oggi il Wi-Fi e le app.',
  },
  {
    tipo: 'cesare', chiaveIniziale: 0, finale: true,
    nome: 'La password di ZERO',
    learn: '<p>Ultimo messaggio. È cifrato con il cifrario di Cesare, e la chiave è il <b>numero</b> che avete trovato nella stanza 3.</p><p>Impostate la chiave sul regolo e decifrate il messaggio. Dentro c\'è l\'ultima domanda di ZERO: <b>la risposta è la password del registro</b>.</p>',
    task: 'Decifrate l\'ultima domanda e scrivete la risposta: è la password che sblocca il registro.',
    hint: 'Se nella stanza 3 aveste trovato SEI, la chiave sarebbe 6. Quando il messaggio diventa italiano, leggete la domanda in fondo: la sua risposta è la password.',
    after: '',
  },
];
