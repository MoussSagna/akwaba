import type { CookiesSections } from './sections'

/** Texte du festival, repris mot pour mot. Ne pas le réécrire sans son accord. */
export const cookiesIt: CookiesSections = {
  introduction: {
    title: 'Introduzione',
    blocks: [
      'Il presente documento descrive la Cookie Policy del sito web www.akwabafestival.it, gestito dall’associazione DESTINATION WEST AFRICA APS, con sede in Viale Caduti Guerra di Liberazione n. 312, 00128 Roma (di seguito «Titolare»).',
      'In conformità al Regolamento (UE) 2016/679 (GDPR), al D.Lgs. 196/2003 (Codice Privacy) e alle Linee Guida del Garante per la protezione dei dati personali in materia di cookie, il presente documento informa l’utente sull’utilizzo dei cookie e delle tecnologie di tracciamento sul sito.',
    ],
  },
  definition: {
    title: 'Cosa sono i Cookie',
    blocks: [
      'I cookie sono piccoli file di testo che i siti web visitati dall’utente inviano al suo terminale (computer, tablet, smartphone), dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla visita successiva.',
      'I cookie permettono al sito di riconoscere il browser dell’utente e di ricordare determinate informazioni. Possono essere classificati in:',
      {
        rows: [
          [
            'Cookie di sessione',
            'si cancellano automaticamente alla chiusura del browser;',
          ],
          [
            'Cookie persistenti',
            'rimangono memorizzati nel dispositivo per un periodo determinato o fino alla loro cancellazione manuale;',
          ],
          ['Cookie di prima parte', 'impostati dal sito visitato;'],
          [
            'Cookie di terze parti',
            'impostati da domini diversi dal sito visitato.',
          ],
        ],
      },
    ],
  },
  types: {
    title: 'Tipologie di Cookie Utilizzati',
    blocks: [
      { heading: '3.1 Cookie Tecnici e Strettamente Necessari' },
      'Questi cookie sono essenziali per il corretto funzionamento del sito e non richiedono il consenso dell’utente, ai sensi dell’art. 122 del D.Lgs. 196/2003.',
      {
        rows: [
          [
            'Cookie di sessione WordPress',
            'gestione dell’autenticazione e delle preferenze di navigazione;',
          ],
          [
            'Cookie WooCommerce',
            'gestione del carrello acquisti e del processo di checkout;',
          ],
          [
            'Cookie di sicurezza (Really Simple Security)',
            'protezione da accessi non autorizzati e attacchi informatici;',
          ],
          [
            'Cookie Complianz',
            'memorizzazione delle preferenze relative al consenso cookie;',
          ],
          [
            'Cookie Aruba HiSpeed Cache',
            'ottimizzazione delle performance e della velocità di caricamento del sito.',
          ],
        ],
      },
      { heading: '3.2 Cookie Analitici' },
      'Con il consenso dell’utente, utilizziamo strumenti di analisi per comprendere come gli utenti interagiscono con il sito:',
      {
        rows: [
          [
            'Google Analytics (tramite Site Kit by Google)',
            'raccoglie dati aggregati e anonimi sulle visite, le pagine visualizzate, la provenienza del traffico. I dati sono trattati in forma aggregata e anonimizzata. Durata: fino a 2 anni.',
          ],
        ],
      },
      { heading: '3.3 Cookie di Marketing e di Profilazione' },
      'Previo consenso esplicito dell’utente, potremmo utilizzare cookie per finalità di marketing. Allo stato attuale il sito non utilizza cookie di profilazione propri. Eventuali cookie di terze parti a scopo pubblicitario saranno indicati nel banner cookie.',
      { heading: '3.4 Cookie di Terze Parti' },
      'Il sito integra servizi di terze parti che possono impostare propri cookie:',
      {
        rows: [
          [
            'Stripe',
            'elaborazione sicura dei pagamenti. Cookie necessari al completamento delle transazioni;',
          ],
          ['Google Maps', 'visualizzazione di mappe interattive;'],
          ['Google Fonts', 'caricamento di font tipografici;'],
          ['Slider Revolution', 'contenuti multimediali interattivi;'],
          ['WP Mail SMTP', 'gestione delle comunicazioni email transazionali.'],
        ],
      },
      'Il Titolare non ha controllo diretto sui cookie impostati da tali servizi. Si invita a consultare le rispettive privacy policy dei fornitori.',
    ],
  },
  consent: {
    title: 'Gestione del Consenso',
    blocks: [
      'Al primo accesso al sito, verrà mostrato un banner cookie (gestito dal plugin Complianz) che consente all’utente di:',
      {
        list: [
          'Accettare tutti i cookie;',
          'Rifiutare i cookie non necessari;',
          'Personalizzare le proprie preferenze per categoria.',
        ],
      },
      'Il consenso prestato può essere revocato in qualsiasi momento tramite il link «Impostazioni cookie» presente nel footer del sito o tramite le impostazioni del proprio browser.',
    ],
  },
  browser: {
    title: 'Come Disabilitare i Cookie tramite Browser',
    blocks: [
      'L’utente può impostare il proprio browser per rifiutare tutti i cookie o per ricevere una notifica quando ne viene inviato uno. Si segnala che la disabilitazione dei cookie tecnici potrebbe compromettere il funzionamento del sito.',
      'Istruzioni per i principali browser:',
      {
        rows: [
          [
            'Google Chrome',
            'Menu > Impostazioni > Privacy e sicurezza > Cookie e altri dati dei siti;',
          ],
          [
            'Mozilla Firefox',
            'Menu > Impostazioni > Privacy e sicurezza > Cookie e dati dei siti;',
          ],
          ['Safari', 'Preferenze > Privacy > Gestisci dati dei siti web;'],
          [
            'Microsoft Edge',
            'Menu > Impostazioni > Cookie e autorizzazioni del sito.',
          ],
        ],
      },
    ],
  },
  retention: {
    title: 'Conservazione dei Dati',
    blocks: [
      'I dati raccolti tramite cookie sono conservati per il tempo strettamente necessario alle finalità per cui sono stati raccolti, nel rispetto delle disposizioni normative applicabili. I cookie tecnici di sessione vengono eliminati alla chiusura del browser; i cookie persistenti hanno durata variabile indicata nell’informativa del banner cookie.',
    ],
  },
  rights: {
    title: 'Diritti dell’Utente',
    blocks: [
      'In relazione al trattamento dei dati personali effettuato tramite cookie, l’utente ha diritto di:',
      {
        list: [
          'Accedere ai propri dati personali (art. 15 GDPR);',
          'Rettificare dati inesatti (art. 16 GDPR);',
          'Ottenere la cancellazione dei dati (art. 17 GDPR);',
          'Limitare il trattamento (art. 18 GDPR);',
          'Opporsi al trattamento (art. 21 GDPR);',
          'Proporre reclamo all’Autorità Garante per la protezione dei dati personali (www.garanteprivacy.it).',
        ],
      },
      'Per esercitare i propri diritti, l’utente può contattare il Titolare scrivendo a: info@akwabafestival.it oppure all’indirizzo postale indicato in intestazione.',
    ],
  },
  updates: {
    title: 'Aggiornamenti',
    blocks: [
      'Il Titolare si riserva il diritto di modificare la presente Cookie Policy in qualsiasi momento, dandone adeguata pubblicità sul sito. La versione aggiornata sarà sempre disponibile alla pagina dedicata del sito web.',
    ],
  },
}
