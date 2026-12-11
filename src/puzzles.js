// =====================================================================
// CONFIGURAZIONE DEGLI ENIGMI
// Qui si cambiano messaggi, risposte, chiavi, durata e PIN del docente.
// Dopo ogni modifica eseguire:  node build.js
//
// Regole per i messaggi: solo lettere maiuscole A-Z e spazi, niente
// punteggiatura né accenti ("E" vale "è"), i numeri scritti in lettere.
// Regole per le risposte: solo lettere maiuscole A-Z (o cifre per i numeri),
// senza spazi. Le risposte si scrivono in un elenco tra parentesi quadre:
// la PRIMA è quella "ufficiale" (si usa come chiave dove serve), le altre
// sono alternative accettate (per esempio la cifra al posto del numero in lettere).
// =====================================================================

module.exports = {
  titolo: 'Operazione ZERO',
  durataMinuti: 70,
  pinDocente: 'PROF5C',

  // Una scheda per gruppo, nell'ordine Gruppo 1, Gruppo 2, ...
  // Per ogni stanza:
  //  messaggio   il testo in chiaro, che il gioco cifra da solo
  //  risposte    ciò che gli studenti devono scrivere per passare
  //
  // CATENA DELLE CHIAVI (la build controlla che sia rispettata):
  //  stanza 1  Cesare con chiave fissa 3
  //  stanza 2  Cesare con chiave chiaveStanza2 (da trovare a forza bruta);
  //            la sua prima risposta è la chiave di Vigenère della stanza 4
  //  stanza 3  binario A=1 ... Z=26; la prima risposta è un numero in lettere
  //            da UNO a VENTICINQUE ed è la chiave di Cesare della stanza 7
  //  stanza 4  Vigenère: si cifra la parola "parola" con la chiave della stanza 2
  //  stanza 5  Morse; la prima risposta è un numero in lettere da DUE a DIECI
  //            ed è il numero di colonne della scitala della stanza 6
  //  stanza 6  scitala (trasposizione) con le colonne della stanza 5
  //  stanza 7  Cesare con la chiave della stanza 3; la risposta è la PASSWORD
  gruppi: [
    // ---------------- GRUPPO 1 ----------------
    {
      chiaveStanza2: 7,
      stanza1: {
        messaggio: 'ATTENZIONE AGENTI IL REGISTRO DI CLASSE E STATO BLOCCATO DA ZERO PER ENTRARE NELLA SECONDA STANZA RISPONDETE A QUESTA DOMANDA COME SI CHIAMA LA RETE CHE SI ESTENDE SU UNA INTERA CITTA',
        risposte: ['MAN'],
      },
      stanza2: {
        messaggio: 'OTTIMO LAVORO AGENTI AVETE TROVATO LA CHIAVE GIUSTA LA RISPOSTA A QUESTA DOMANDA SARA LA CHIAVE DELLA STANZA QUATTRO COME SI CHIAMA LO STANDARD SENZA FILI PER DISPOSITIVI A POCHI METRI COME CUFFIE E TASTIERE',
        risposte: ['BLUETOOTH'],
      },
      stanza3: {
        messaggio: 'LA CHIAVE DELLA STANZA FINALE E IL NUMERO DI PORTA DEL PROTOCOLLO FTP',
        risposte: ['VENTUNO', '21'],
      },
      stanza4: { parola: 'CRITTOGRAFIA' },
      stanza5: {
        messaggio: 'IL NUMERO DELLE COLONNE E QUANTE COPPIE DI FILI HA UN CAVO TWISTED PAIR',
        risposte: ['QUATTRO', '4'],
      },
      stanza6: {
        messaggio: 'OTTIMO AGENTI ZERO HA NASCOSTO IN QUESTA STRISCIA DI PELLE UNA DOMANDA QUALE PROTOCOLLO TRADUCE I NOMI DEI SITI WEB IN INDIRIZZI IP',
        risposte: ['DNS'],
      },
      stanza7: {
        messaggio: 'COMPLIMENTI AGENTI SIETE ARRIVATI ALLA FINE LA PASSWORD DEL REGISTRO E LA RISPOSTA A QUESTA ULTIMA DOMANDA COME SI CHIAMAVA LA RETE MILITARE AMERICANA DA CUI E NATA INTERNET',
        risposte: ['ARPANET'],
      },
    },

    // ---------------- GRUPPO 2 ----------------
    {
      chiaveStanza2: 12,
      stanza1: {
        messaggio: 'ATTENZIONE AGENTI IL REGISTRO DI CLASSE E STATO BLOCCATO DA ZERO PER ENTRARE NELLA SECONDA STANZA RISPONDETE A QUESTA DOMANDA QUALE DISPOSITIVO STA AL CENTRO DI UNA RETE A STELLA E SMISTA I PACCHETTI',
        risposte: ['SWITCH'],
      },
      stanza2: {
        messaggio: 'OTTIMO LAVORO AGENTI AVETE TROVATO LA CHIAVE GIUSTA LA RISPOSTA A QUESTA DOMANDA SARA LA CHIAVE DELLA STANZA QUATTRO QUALE CODICE DI LINEA USA LA ETHERNET A DIECI MEGABIT PER NON PERDERE IL SINCRONISMO',
        risposte: ['MANCHESTER'],
      },
      stanza3: {
        messaggio: 'LA CHIAVE DELLA STANZA FINALE E IL NUMERO DI STRATI DEFINITI DAL TCP IP',
        risposte: ['TRE', '3'],
      },
      stanza4: { parola: 'RISERVATEZZA' },
      stanza5: {
        messaggio: 'IL NUMERO DELLE COLONNE E QUANTI APPARECCHI CONTIENE UN MODEM ROUTER',
        risposte: ['QUATTRO', '4'],
      },
      stanza6: {
        messaggio: 'OTTIMO AGENTI ZERO HA NASCOSTO IN QUESTA STRISCIA DI PELLE UNA DOMANDA QUALE PROTOCOLLO ASSEGNA AUTOMATICAMENTE UN INDIRIZZO IP A UN HOST',
        risposte: ['DHCP'],
      },
      stanza7: {
        messaggio: 'COMPLIMENTI AGENTI SIETE ARRIVATI ALLA FINE LA PASSWORD DEL REGISTRO E LA RISPOSTA A QUESTA ULTIMA DOMANDA QUALE PROTOCOLLO DI TRASPORTO GARANTISCE UNA COMUNICAZIONE AFFIDABILE',
        risposte: ['TCP'],
      },
    },

    // ---------------- GRUPPO 3 ----------------
    {
      chiaveStanza2: 19,
      stanza1: {
        messaggio: 'ATTENZIONE AGENTI IL REGISTRO DI CLASSE E STATO BLOCCATO DA ZERO PER ENTRARE NELLA SECONDA STANZA RISPONDETE A QUESTA DOMANDA COME SI CHIAMA IL GETTONE CHE GIRA NELLE RETI AD ANELLO',
        risposte: ['TOKEN'],
      },
      stanza2: {
        messaggio: 'OTTIMO LAVORO AGENTI AVETE TROVATO LA CHIAVE GIUSTA LA RISPOSTA A QUESTA DOMANDA SARA LA CHIAVE DELLA STANZA QUATTRO COME SI CHIAMA IL SEGNALE DI DISTURBO INVIATO DOPO UNA COLLISIONE NEL METODO CSMA CD',
        risposte: ['JAMMING'],
      },
      stanza3: {
        messaggio: 'LA CHIAVE DELLA STANZA FINALE E IL NUMERO DI BYTE DI UN INDIRIZZO IP DA TRENTADUE BIT',
        risposte: ['QUATTRO', '4'],
      },
      stanza4: { parola: 'AUTENTICAZIONE' },
      stanza5: {
        messaggio: 'IL NUMERO DELLE COLONNE E QUANTI PIN HA UN CONNETTORE RJ QUARANTACINQUE',
        risposte: ['OTTO', '8'],
      },
      stanza6: {
        messaggio: 'OTTIMO AGENTI ZERO HA NASCOSTO IN QUESTA STRISCIA DI PELLE UNA DOMANDA QUALE PROTOCOLLO TRADUCE UN INDIRIZZO IP NELL INDIRIZZO MAC DELLA SCHEDA DI RETE',
        risposte: ['ARP'],
      },
      stanza7: {
        messaggio: 'COMPLIMENTI AGENTI SIETE ARRIVATI ALLA FINE LA PASSWORD DEL REGISTRO E LA RISPOSTA A QUESTA ULTIMA DOMANDA QUALE PROTOCOLLO DI TRASPORTO USANO LE VIDEOCHIAMATE PERCHE E PIU VELOCE',
        risposte: ['UDP'],
      },
    },

    // ---------------- GRUPPO 4 ----------------
    {
      chiaveStanza2: 4,
      stanza1: {
        messaggio: 'ATTENZIONE AGENTI IL REGISTRO DI CLASSE E STATO BLOCCATO DA ZERO PER ENTRARE NELLA SECONDA STANZA RISPONDETE A QUESTA DOMANDA QUALE LIVELLO DEL MODELLO OSI SI OCCUPA DI CRIPTARE I MESSAGGI',
        risposte: ['PRESENTAZIONE'],
      },
      stanza2: {
        messaggio: 'OTTIMO LAVORO AGENTI AVETE TROVATO LA CHIAVE GIUSTA LA RISPOSTA A QUESTA DOMANDA SARA LA CHIAVE DELLA STANZA QUATTRO QUALE METODO SEMPLICE PER RILEVARE ERRORI AGGIUNGE UN BIT IN FONDO AL MESSAGGIO',
        risposte: ['PARITA', 'CONTROLLODIPARITA'],
      },
      stanza3: {
        messaggio: 'LA CHIAVE DELLA STANZA FINALE E IL NUMERO DI CAMPI DI UN INDIRIZZO IP VERSIONE SEI',
        risposte: ['OTTO', '8'],
      },
      stanza4: { parola: 'INFORMAZIONE' },
      stanza5: {
        messaggio: 'IL NUMERO DELLE COLONNE E QUANTI LIVELLI HA IL MODELLO OSI',
        risposte: ['SETTE', '7'],
      },
      stanza6: {
        messaggio: 'OTTIMO AGENTI ZERO HA NASCOSTO IN QUESTA STRISCIA DI PELLE UNA DOMANDA QUALE PROTOCOLLO SI USA PER INVIARE I MESSAGGI DI POSTA ELETTRONICA',
        risposte: ['SMTP'],
      },
      stanza7: {
        messaggio: 'COMPLIMENTI AGENTI SIETE ARRIVATI ALLA FINE LA PASSWORD DEL REGISTRO E LA RISPOSTA A QUESTA ULTIMA DOMANDA QUANTI BIT COMPONGONO UN INDIRIZZO IP VERSIONE QUATTRO',
        risposte: ['TRENTADUE', '32'],
      },
    },
  ],
};
