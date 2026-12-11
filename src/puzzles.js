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
    { stanza1: 'PROCESSORE',  chiaveStanza2: 7,  stanza2: 'PIANETA',  stanza3: 'DICIASSETTE',  stanza4: 'CRITTOGRAFIA',   stanza5: 'CINQUE',  stanza6: 'FIREWALL' },
    { stanza1: 'MICROFONO',   chiaveStanza2: 12, stanza2: 'CASTELLO', stanza3: 'QUATTORDICI',  stanza4: 'RISERVATEZZA',   stanza5: 'QUATTRO', stanza6: 'BLUETOOTH' },
    { stanza1: 'STAMPANTE',   chiaveStanza2: 19, stanza2: 'FORESTA',  stanza3: 'DICIANNOVE',   stanza4: 'AUTENTICAZIONE', stanza5: 'SETTE',   stanza6: 'DATABASE' },
    { stanza1: 'CALCOLATORE', chiaveStanza2: 4,  stanza2: 'GIARDINO', stanza3: 'VENTIQUATTRO', stanza4: 'INFORMAZIONE',   stanza5: 'OTTO',    stanza6: 'BROWSER' },
  ],

  // Testi dei messaggi. {parola} viene sostituito con la parola del gruppo.
  // Nelle stanze 1, 2, 3, 5 e 6 la risposta è l'ultima parola del messaggio.
  messaggi: {
    stanza1: 'ATTENZIONE AGENTI IL REGISTRO DI CLASSE E STATO BLOCCATO DA ZERO LA PRIMA PAROLA DA RICORDARE E {parola}',
    stanza2: 'OTTIMO LAVORO AGENTI AVETE TROVATO LA CHIAVE GIUSTA CONSERVATE CON CURA LA PAROLA SEGRETA CHE E {parola}',
    stanza3: 'LA CHIAVE DELLA STANZA FINALE E {parola}',
    stanza5: 'IL NUMERO DELLE COLONNE E {parola}',
    stanza6: 'OTTIMO AGENTI ZERO HA NASCOSTO LA SESTA PAROLA IN QUESTA STRISCIA DI PELLE ED E {parola}',
    stanza7: 'COMPLIMENTI AGENTI SIETE ARRIVATI ALLA FINE LA PASSWORD E LA PAROLA DELLA STANZA QUATTRO SEGUITA DALLA PAROLA DELLA STANZA SEI',
  },

  // Come si compone la password finale (deve corrispondere al messaggio della stanza 7).
  password: g => g.stanza4 + g.stanza6,
};
