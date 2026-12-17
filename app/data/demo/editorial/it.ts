import type { Editorial } from './types'

export default {
  safetyWarning: 'Guarda il video solo a veicolo fermo.',
  partner: {
    label: 'Spazio partner',
    name: 'Compagnia di noleggio',
    info: 'Assistenza e servizi per il noleggio.',
    cta: 'Vedi',
    pageBody: 'Qui la tua compagnia di noleggio può mostrare contatti, assistenza stradale, servizi aggiuntivi e offerte dedicate a chi sta guidando questo veicolo.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Portiere e bagagliaio', title: 'Portiere e bagagliaio' },
    'seat-mirrors-steering': { listTitle: 'Sedile, specchietti e volante', title: 'Sedile, specchietti e volante' },
    'system-language': { listTitle: 'Impostare la lingua del sistema', title: 'Cambiare la lingua' },
    'smartphone': { listTitle: 'Collegare il telefono', title: 'Connessione smartphone' },
    'navigation': { listTitle: 'Usare il navigatore', title: 'Navigatore' },
    'driver-assistance': { listTitle: 'Assistenza alla guida', title: 'Assistenti alla guida' },
    'climate': { listTitle: 'Climatizzatore', title: 'Climatizzatore' },
    'fuel-door': { listTitle: 'Apertura sportello carburante', title: 'Apertura sportello carburante' },
  },
  sheets: {
    tolls: {
      listTitle: 'Pedaggi autostradali in Italia',
      title: 'Pedaggi autostradali',
      summary: 'Guida rapida per usare i caselli in Italia senza errori.',
      blocks: [
        { title: 'Come funziona', body: 'Di solito ritiri un biglietto all’ingresso, lo conservi e paghi all’uscita. Su alcune tratte paghi una tariffa fissa al casello, senza biglietto.' },
        { title: 'Scegli la corsia giusta', body: '- **Giallo: Telepedaggio** — solo con dispositivo attivo.\n- **Blu: Carte**\n- **Bianco: Contanti**\nControlla sempre i cartelli: alcune corsie possono essere miste.' },
        { title: 'Problemi al casello?', body: 'Se sbagli corsia o il pagamento non va a buon fine, non fare retromarcia e non scendere dall’auto. Premi il pulsante di assistenza e segui le indicazioni.' },
        { title: 'Da sapere', body: 'Su alcune tratte il pedaggio può essere **Free Flow**, senza casello tradizionale. Verifica sempre le indicazioni sul posto e i servizi inclusi nel noleggio.' },
      ],
      note: { label: 'Ricorda', strong: 'Importante: non fare retromarcia al casello.', text: 'Se hai dubbi o problemi, chiedi assistenza sul posto.' },
    },
    parking: {
      listTitle: 'Parcheggi in Italia',
      title: 'Parcheggi in Italia',
      summary: 'Guida rapida per capire dove parcheggiare e come pagare.',
      blocks: [
        { title: 'Capire le strisce', body: '- **Blu:** generalmente a pagamento.\n- **Bianche:** generalmente gratuite, salvo diverse indicazioni.\n- **Gialle:** posti riservati.' },
        { title: 'Come pagare?', body: 'Puoi pagare al parcometro oppure tramite le app indicate sul posto.\nSe richiesto, inserisci la targa e verifica se devi esporre il ticket.' },
        { title: 'Controlla orari e regole', body: 'Leggi sempre i cartelli: tariffe, giorni, orari e durata massima possono cambiare da una zona all’altra.' },
        { title: 'Dove non parcheggiare', body: 'Non parcheggiare in aree riservate, davanti ai passi carrabili, sui marciapiedi o dove è presente un divieto di sosta o fermata.' },
      ],
      note: { label: 'Ricorda', strong: 'Importante: controlla sempre la segnaletica prima di lasciare l’auto.', text: 'In caso di dubbi, segui sempre le indicazioni sul posto.' },
    },
    refuelling: {
      listTitle: 'Rifornimento in Italia',
      title: 'Rifornimento in Italia',
      summary: 'Guida rapida per fare carburante senza errori.',
      blocks: [
        { title: 'Scegli il carburante corretto', body: 'Controlla sempre l’indicazione sullo sportellino del serbatoio o nel contratto di noleggio. Usa solo il carburante corretto: Benzina oppure Diesel.' },
        { title: 'Self-service o servito', body: '**Self-service:** fai rifornimento da solo.\n**Servito:** un addetto si occupa del rifornimento. Il prezzo può essere diverso.' },
        { title: 'Come pagare', body: 'Puoi pagare con carta o contanti, secondo le opzioni disponibili.\nAl self-service segui sempre le istruzioni del terminale.' },
        { title: 'Prima di ripartire', body: 'Controlla di aver chiuso bene il tappo e conserva la ricevuta, soprattutto se prevista dal noleggio.' },
      ],
      note: { label: 'Ricorda', strong: 'Carburante sbagliato?', text: 'Non avviare il motore. Contatta subito la compagnia di noleggio.' },
    },
    ztl: {
      listTitle: 'ZTL in Italia',
      title: 'ZTL in Italia',
      summary: 'Guida rapida per evitare accessi non autorizzati.',
      blocks: [
        { title: 'Che cos’è una ZTL?', body: 'La ZTL è una zona a traffico limitato, spesso nei centri storici. L’accesso è consentito solo ai veicoli autorizzati negli orari indicati.' },
        { title: 'Come riconoscerla?', body: 'Controlla sempre il cartello all’ingresso: indica ZTL, giorni e orari di attivazione.\nI varchi sono spesso controllati da telecamere.' },
        { title: 'Se devi raggiungere il centro', body: 'Se non sei autorizzato, non entrare. Parcheggia fuori dalla ZTL e prosegui a piedi o con i mezzi. Se hai un hotel nella zona, chiedi prima informazioni sull’accesso.' },
        { title: 'Se entri senza permesso', body: 'La targa viene registrata automaticamente e potresti ricevere una multa. In caso di dubbio, evita l’ingresso.' },
      ],
      note: { label: 'Ricorda', strong: 'Importante: non entrare nella ZTL se non sei sicuro di essere autorizzato.', text: 'Le regole cambiano da città a città. Segui sempre i cartelli.' },
    },
  },
} satisfies Editorial
