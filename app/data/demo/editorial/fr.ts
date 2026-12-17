import type { Editorial } from './types'

export default {
  safetyWarning: 'Regardez la vidéo à l’arrêt uniquement.',
  partner: {
    label: 'Espace partenaire',
    name: 'Société de location',
    info: 'Assistance et services pour votre location.',
    cta: 'Voir',
    pageBody: 'Ici, votre société de location peut présenter ses contacts, l’assistance routière, des services complémentaires et des offres pour la personne qui conduit ce véhicule.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Portes et coffre', title: 'Portes et coffre' },
    'seat-mirrors-steering': { listTitle: 'Siège, rétroviseurs et volant', title: 'Siège, rétroviseurs et volant' },
    'system-language': { listTitle: 'Régler la langue du système', title: 'Changer la langue' },
    'smartphone': { listTitle: 'Connecter le téléphone', title: 'Connexion du smartphone' },
    'navigation': { listTitle: 'Utiliser le GPS', title: 'Navigation' },
    'driver-assistance': { listTitle: 'Aide à la conduite', title: 'Systèmes d’aide à la conduite' },
    'climate': { listTitle: 'Climatisation', title: 'Climatisation' },
    'fuel-door': { listTitle: 'Ouvrir la trappe à carburant', title: 'Ouvrir la trappe à carburant' },
  },
  sheets: {
    tolls: {
      listTitle: 'Péages autoroutiers en Italie',
      title: 'Péages autoroutiers',
      summary: 'Guide rapide pour passer les péages en Italie sans erreur.',
      blocks: [
        { title: 'Comment ça marche', body: 'En général, vous prenez un ticket à l’entrée, vous le conservez et vous payez à la sortie. Sur certains tronçons, vous payez un tarif fixe au péage, sans ticket.' },
        { title: 'Choisissez la bonne voie', body: '- **Jaune : Télépéage** — uniquement avec un badge actif.\n- **Bleu : Cartes**\n- **Blanc : Espèces**\nVérifiez toujours les panneaux : certaines voies peuvent être mixtes.' },
        { title: 'Un problème au péage ?', body: 'Si vous vous trompez de voie ou si le paiement échoue, ne faites pas marche arrière et ne sortez pas de la voiture. Appuyez sur le bouton d’assistance et suivez les indications.' },
        { title: 'Bon à savoir', body: 'Sur certains tronçons, le péage peut être en **Free Flow**, sans barrière traditionnelle. Vérifiez toujours les indications sur place et les services inclus dans la location.' },
      ],
      note: { label: 'À retenir', strong: 'Important : ne faites jamais marche arrière au péage.', text: 'En cas de doute ou de problème, demandez de l’aide sur place.' },
    },
    parking: {
      listTitle: 'Stationnement en Italie',
      title: 'Stationnement en Italie',
      summary: 'Guide rapide pour savoir où vous garer et comment payer.',
      blocks: [
        { title: 'Comprendre les marquages', body: '- **Bleus :** généralement payants.\n- **Blancs :** généralement gratuits, sauf indication contraire.\n- **Jaunes :** places réservées.' },
        { title: 'Comment payer ?', body: 'Vous pouvez payer à l’horodateur ou via les applications indiquées sur place.\nSi on vous le demande, saisissez la plaque et vérifiez si le ticket doit être affiché.' },
        { title: 'Vérifiez horaires et règles', body: 'Lisez toujours les panneaux : tarifs, jours, horaires et durée maximale peuvent changer d’une zone à l’autre.' },
        { title: 'Où ne pas stationner', body: 'Ne stationnez pas dans les zones réservées, devant les sorties de garage, sur les trottoirs ou là où le stationnement ou l’arrêt est interdit.' },
      ],
      note: { label: 'À retenir', strong: 'Important : vérifiez toujours la signalisation avant de quitter la voiture.', text: 'En cas de doute, suivez toujours les indications sur place.' },
    },
    refuelling: {
      listTitle: 'Faire le plein en Italie',
      title: 'Faire le plein en Italie',
      summary: 'Guide rapide pour faire le plein sans erreur.',
      blocks: [
        { title: 'Choisissez le bon carburant', body: 'Vérifiez toujours l’indication sur la trappe à carburant ou dans le contrat de location. Utilisez uniquement le bon carburant : Benzina (essence) ou Diesel.' },
        { title: 'Libre-service ou servi', body: '**Self-service :** vous faites le plein vous-même.\n**Servito :** un employé s’en occupe. Le prix peut être différent.' },
        { title: 'Comment payer', body: 'Vous pouvez payer par carte ou en espèces, selon les options disponibles.\nEn libre-service, suivez toujours les instructions de la borne.' },
        { title: 'Avant de repartir', body: 'Vérifiez que le bouchon est bien fermé et conservez le reçu, surtout si la location l’exige.' },
      ],
      note: { label: 'À retenir', strong: 'Erreur de carburant ?', text: 'Ne démarrez pas le moteur. Contactez immédiatement la société de location.' },
    },
    ztl: {
      listTitle: 'Zones ZTL en Italie',
      title: 'Zones ZTL en Italie',
      summary: 'Guide rapide pour éviter les accès non autorisés.',
      blocks: [
        { title: 'Qu’est-ce qu’une ZTL ?', body: 'La ZTL (zona a traffico limitato) est une zone à trafic limité, souvent dans les centres historiques. L’accès est réservé aux véhicules autorisés aux horaires indiqués.' },
        { title: 'Comment la reconnaître ?', body: 'Vérifiez toujours le panneau à l’entrée : il indique ZTL, les jours et les horaires d’activation.\nLes accès sont souvent contrôlés par caméras.' },
        { title: 'Si vous devez aller au centre', body: 'Sans autorisation, n’entrez pas. Garez-vous hors de la ZTL et continuez à pied ou en transports. Si votre hôtel est dans la zone, renseignez-vous d’abord sur l’accès.' },
        { title: 'Si vous entrez sans permis', body: 'La plaque est enregistrée automatiquement et vous pourriez recevoir une amende. En cas de doute, n’entrez pas.' },
      ],
      note: { label: 'À retenir', strong: 'Important : n’entrez pas dans une ZTL si vous n’êtes pas sûr d’y être autorisé.', text: 'Les règles changent d’une ville à l’autre. Suivez toujours les panneaux.' },
    },
  },
} satisfies Editorial
