import type { Editorial } from './types'

export default {
  safetyWarning: 'Watch the video only when the car is stopped.',
  partner: {
    label: 'Partner space',
    name: 'Car rental company',
    info: 'Support and services for your rental.',
    cta: 'View',
    pageBody: 'This is where your car rental company can show contact details, roadside assistance, extra services and offers for whoever is driving this vehicle.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Doors and boot', title: 'Doors and boot' },
    'seat-mirrors-steering': { listTitle: 'Seat, mirrors and steering wheel', title: 'Seat, mirrors and steering wheel' },
    'system-language': { listTitle: 'Set the system language', title: 'Changing the language' },
    'smartphone': { listTitle: 'Connect your phone', title: 'Smartphone connection' },
    'navigation': { listTitle: 'Use the sat nav', title: 'Navigation' },
    'driver-assistance': { listTitle: 'Driver assistance', title: 'Driver assistance systems' },
    'climate': { listTitle: 'Climate control', title: 'Climate control' },
    'fuel-door': { listTitle: 'Opening the fuel flap', title: 'Opening the fuel flap' },
  },
  sheets: {
    tolls: {
      listTitle: 'Motorway tolls in Italy',
      title: 'Motorway tolls',
      summary: 'A quick guide to using Italian toll booths without mistakes.',
      blocks: [
        { title: 'How it works', body: 'You usually take a ticket when you enter, keep it and pay when you exit. On some stretches you pay a flat fee at the booth, with no ticket.' },
        { title: 'Choose the right lane', body: '- **Yellow: Telepass** — only with an active device.\n- **Blue: Cards**\n- **White: Cash**\nAlways check the signs: some lanes may be mixed.' },
        { title: 'Problems at the booth?', body: 'If you pick the wrong lane or the payment fails, do not reverse and do not get out of the car. Press the assistance button and follow the instructions.' },
        { title: 'Good to know', body: 'On some stretches the toll may be **Free Flow**, with no traditional booth. Always check the local signs and the services included in your rental.' },
      ],
      note: { label: 'Remember', strong: 'Important: never reverse at a toll booth.', text: 'If you have doubts or problems, ask for assistance on site.' },
    },
    parking: {
      listTitle: 'Parking in Italy',
      title: 'Parking in Italy',
      summary: 'A quick guide to where you can park and how to pay.',
      blocks: [
        { title: 'Reading the lines', body: '- **Blue:** usually paid parking.\n- **White:** usually free, unless signed otherwise.\n- **Yellow:** reserved spaces.' },
        { title: 'How do I pay?', body: 'You can pay at the parking meter or through the apps shown on site.\nIf asked, enter your number plate and check whether you need to display the ticket.' },
        { title: 'Check times and rules', body: 'Always read the signs: rates, days, hours and maximum stay can change from one area to the next.' },
        { title: 'Where not to park', body: 'Do not park in reserved areas, in front of driveways, on pavements or wherever there is a no parking or no stopping sign.' },
      ],
      note: { label: 'Remember', strong: 'Important: always check the signs before leaving the car.', text: 'If in doubt, always follow the instructions on site.' },
    },
    refuelling: {
      listTitle: 'Refuelling in Italy',
      title: 'Refuelling in Italy',
      summary: 'A quick guide to filling up without mistakes.',
      blocks: [
        { title: 'Choose the right fuel', body: 'Always check the label on the fuel flap or your rental agreement. Use only the correct fuel: Benzina (petrol) or Diesel.' },
        { title: 'Self-service or full service', body: '**Self-service:** you fill up yourself.\n**Servito:** an attendant fills up for you. The price may be different.' },
        { title: 'How to pay', body: 'You can pay by card or cash, depending on the options available.\nAt self-service pumps, always follow the instructions on the terminal.' },
        { title: 'Before you drive off', body: 'Check that the fuel cap is properly closed and keep the receipt, especially if your rental requires it.' },
      ],
      note: { label: 'Remember', strong: 'Wrong fuel?', text: 'Do not start the engine. Contact the rental company immediately.' },
    },
    ztl: {
      listTitle: 'ZTL zones in Italy',
      title: 'ZTL zones in Italy',
      summary: 'A quick guide to avoiding unauthorised access.',
      blocks: [
        { title: 'What is a ZTL?', body: 'A ZTL (zona a traffico limitato) is a limited traffic zone, often in historic town centres. Only authorised vehicles may enter during the times shown.' },
        { title: 'How do I recognise one?', body: 'Always check the sign at the entrance: it shows ZTL, plus the days and hours it is active.\nEntry points are often monitored by cameras.' },
        { title: 'If you need to reach the centre', body: 'If you are not authorised, do not enter. Park outside the ZTL and continue on foot or by public transport. If your hotel is inside the zone, ask about access first.' },
        { title: 'If you enter without a permit', body: 'Your number plate is recorded automatically and you could be fined. If in doubt, do not enter.' },
      ],
      note: { label: 'Remember', strong: 'Important: do not enter a ZTL unless you are sure you are authorised.', text: 'Rules change from city to city. Always follow the signs.' },
    },
  },
} satisfies Editorial
