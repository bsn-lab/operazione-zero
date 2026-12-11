// =====================================================================
// CONFIGURAZIONE DEGLI ENIGMI
// Qui si cambiano parole, chiavi, durata e PIN del docente.
// Dopo ogni modifica eseguire:  node build.js
// Regole: solo lettere maiuscole A-Z, niente accenti, niente spazi nelle parole.
// =====================================================================

module.exports = {
  titolo: 'Operazione ZERO',
  durataMinuti: 70,
  pinDocente: 'PROF5C',

  // Una riga per gruppo. Per aggiungere un gruppo basta aggiungere una riga.
  //  stanza1        parola nascosta nel messaggio della stanza 1 (Cesare, chiave 3)
  //  chiaveStanza2  chiave di Cesare (1-25) del messaggio della stanza 2
  //  stanza2        parola della stanza 2: è anche la chiave di Vigenère della stanza 4
  //  stanza3        numero scritto in lettere, codificato in binario; è la chiave della stanza 7
  //  stanza4        parola cifrata con Vigenère (chiave = stanza2)
  //  stanza5        numero scritto in lettere, in codice Morse; è il numero di colonne della stanza 6
  //  stanza6        parola nascosta nella scitala
  gruppi: [
    { stanza1: 'TASTIERA', chiaveStanza2: 7,  stanza2: 'LUNA', stanza3: 'SETTE',  stanza4: 'CODICE',  stanza5: 'TRE',     stanza6: 'WIFI' },
    { stanza1: 'MONITOR',  chiaveStanza2: 12, stanza2: 'SOLE', stanza3: 'NOVE',   stanza4: 'SEGRETO', stanza5: 'QUATTRO', stanza6: 'CLOUD' },
    { stanza1: 'SERVER',   chiaveStanza2: 19, stanza2: 'MARE', stanza3: 'DODICI', stanza4: 'ACCESSO', stanza5: 'CINQUE',  stanza6: 'EMAIL' },
    { stanza1: 'ROUTER',   chiaveStanza2: 4,  stanza2: 'NEVE', stanza3: 'CINQUE', stanza4: 'DOMINIO', stanza5: 'SEI',     stanza6: 'LINK' },
  ],

  // Testi dei messaggi. {parola} viene sostituito con la parola del gruppo.
  messaggi: {
    stanza1: 'LA PRIMA PAROLA E {parola}',
    stanza2: 'OTTIMO LA CHIAVE E {parola}',
    stanza6: 'OTTIMO LA SESTA PAROLA E {parola}',
    stanza7: 'LA PASSWORD E PAROLA QUATTRO PIU PAROLA SEI',
  },

  // Come si compone la password finale (deve corrispondere al messaggio della stanza 7).
  password: g => g.stanza4 + g.stanza6,
};
