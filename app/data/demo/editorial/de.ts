import type { Editorial } from './types'

export default {
  safetyWarning: 'Video nur im Stand ansehen.',
  partner: {
    label: 'Partnerbereich',
    name: 'Autovermietung',
    info: 'Hilfe und Services zu Ihrer Miete.',
    cta: 'Ansehen',
    pageBody: 'Hier kann Ihre Autovermietung Kontaktdaten, Pannenhilfe, Zusatzleistungen und Angebote für alle zeigen, die dieses Fahrzeug fahren.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Türen und Kofferraum', title: 'Türen und Kofferraum' },
    'seat-mirrors-steering': { listTitle: 'Sitz, Spiegel und Lenkrad', title: 'Sitz, Spiegel und Lenkrad' },
    'system-language': { listTitle: 'Systemsprache einstellen', title: 'Sprache ändern' },
    'smartphone': { listTitle: 'Telefon verbinden', title: 'Smartphone-Verbindung' },
    'navigation': { listTitle: 'Navigation nutzen', title: 'Navigation' },
    'driver-assistance': { listTitle: 'Fahrassistenz', title: 'Fahrassistenzsysteme' },
    'climate': { listTitle: 'Klimaanlage', title: 'Klimaanlage' },
    'fuel-door': { listTitle: 'Tankklappe öffnen', title: 'Tankklappe öffnen' },
  },
  sheets: {
    tolls: {
      listTitle: 'Autobahnmaut in Italien',
      title: 'Autobahnmaut',
      summary: 'Kurzanleitung, um Mautstellen in Italien ohne Fehler zu passieren.',
      blocks: [
        { title: 'So funktioniert es', body: 'In der Regel ziehen Sie bei der Einfahrt ein Ticket, bewahren es auf und zahlen bei der Ausfahrt. Auf manchen Strecken zahlen Sie an der Mautstelle einen Festpreis, ohne Ticket.' },
        { title: 'Die richtige Spur wählen', body: '- **Gelb: Telepass** — nur mit aktivem Gerät.\n- **Blau: Karten**\n- **Weiß: Bargeld**\nAchten Sie immer auf die Schilder: Manche Spuren sind gemischt.' },
        { title: 'Probleme an der Mautstelle?', body: 'Wenn Sie die falsche Spur gewählt haben oder die Zahlung scheitert: nicht zurücksetzen und nicht aussteigen. Drücken Sie die Hilfetaste und folgen Sie den Anweisungen.' },
        { title: 'Gut zu wissen', body: 'Auf manchen Strecken gilt **Free Flow**, also Maut ohne klassische Mautstelle. Prüfen Sie immer die Hinweise vor Ort und die in Ihrer Miete enthaltenen Leistungen.' },
      ],
      note: { label: 'Denken Sie daran', strong: 'Wichtig: An der Mautstelle nie rückwärtsfahren.', text: 'Bei Fragen oder Problemen bitten Sie vor Ort um Hilfe.' },
    },
    parking: {
      listTitle: 'Parken in Italien',
      title: 'Parken in Italien',
      summary: 'Kurzanleitung, wo Sie parken dürfen und wie Sie zahlen.',
      blocks: [
        { title: 'Die Markierungen verstehen', body: '- **Blau:** in der Regel gebührenpflichtig.\n- **Weiß:** in der Regel kostenlos, sofern nichts anderes angegeben ist.\n- **Gelb:** reservierte Plätze.' },
        { title: 'Wie zahle ich?', body: 'Sie können am Parkautomaten oder mit den vor Ort genannten Apps zahlen.\nGeben Sie bei Bedarf das Kennzeichen ein und prüfen Sie, ob das Ticket sichtbar liegen muss.' },
        { title: 'Zeiten und Regeln prüfen', body: 'Lesen Sie immer die Schilder: Tarife, Tage, Zeiten und Höchstparkdauer können von Zone zu Zone abweichen.' },
        { title: 'Wo Sie nicht parken dürfen', body: 'Parken Sie nicht auf reservierten Flächen, vor Einfahrten, auf Gehwegen oder dort, wo ein Park- oder Halteverbot gilt.' },
      ],
      note: { label: 'Denken Sie daran', strong: 'Wichtig: Prüfen Sie immer die Beschilderung, bevor Sie das Auto verlassen.', text: 'Im Zweifel folgen Sie immer den Hinweisen vor Ort.' },
    },
    refuelling: {
      listTitle: 'Tanken in Italien',
      title: 'Tanken in Italien',
      summary: 'Kurzanleitung, um ohne Fehler zu tanken.',
      blocks: [
        { title: 'Den richtigen Kraftstoff wählen', body: 'Prüfen Sie immer die Angabe an der Tankklappe oder im Mietvertrag. Tanken Sie nur den richtigen Kraftstoff: Benzina (Benzin) oder Diesel.' },
        { title: 'Selbstbedienung oder Service', body: '**Self-service:** Sie tanken selbst.\n**Servito:** Personal tankt für Sie. Der Preis kann abweichen.' },
        { title: 'So zahlen Sie', body: 'Sie können je nach Angebot mit Karte oder bar zahlen.\nBei Selbstbedienung folgen Sie immer den Anweisungen am Terminal.' },
        { title: 'Bevor Sie weiterfahren', body: 'Prüfen Sie, ob der Tankdeckel fest geschlossen ist, und bewahren Sie den Beleg auf, besonders wenn die Vermietung ihn verlangt.' },
      ],
      note: { label: 'Denken Sie daran', strong: 'Falsch getankt?', text: 'Starten Sie den Motor nicht. Kontaktieren Sie sofort die Autovermietung.' },
    },
    ztl: {
      listTitle: 'ZTL-Zonen in Italien',
      title: 'ZTL-Zonen in Italien',
      summary: 'Kurzanleitung, um unerlaubte Einfahrten zu vermeiden.',
      blocks: [
        { title: 'Was ist eine ZTL?', body: 'Eine ZTL (zona a traffico limitato) ist eine verkehrsbeschränkte Zone, oft in Altstädten. Die Einfahrt ist zu den angegebenen Zeiten nur berechtigten Fahrzeugen erlaubt.' },
        { title: 'Woran erkenne ich sie?', body: 'Prüfen Sie immer das Schild an der Einfahrt: Es zeigt ZTL sowie die Tage und Zeiten, in denen sie gilt.\nDie Zufahrten werden oft von Kameras überwacht.' },
        { title: 'Wenn Sie ins Zentrum müssen', body: 'Ohne Berechtigung nicht einfahren. Parken Sie außerhalb der ZTL und gehen Sie zu Fuß oder nutzen Sie öffentliche Verkehrsmittel. Liegt Ihr Hotel in der Zone, klären Sie die Zufahrt vorab.' },
        { title: 'Wenn Sie ohne Erlaubnis einfahren', body: 'Das Kennzeichen wird automatisch erfasst und Sie können ein Bußgeld erhalten. Fahren Sie im Zweifel nicht ein.' },
      ],
      note: { label: 'Denken Sie daran', strong: 'Wichtig: Fahren Sie nicht in eine ZTL, wenn Sie nicht sicher sind, dass Sie berechtigt sind.', text: 'Die Regeln sind von Stadt zu Stadt verschieden. Folgen Sie immer den Schildern.' },
    },
  },
} satisfies Editorial
