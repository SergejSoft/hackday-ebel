import type { ClinicContent } from './types';

// Seed content for Dr. Ebel Fachklinik Moorbad Bad Doberan.
// Sourced from public clinic website (ebel-kliniken.com/klinik-moorbad-bad-doberan)
// and the public Play Store listing for the Ebelkliniken app.
// Used as the static fallback when Storyblok is unavailable.

export const moorbadContent: ClinicContent = {
  clinicId: 'moorbad',
  clinicName: 'Dr. Ebel Fachklinik Moorbad Bad Doberan',
  clinicShortName: 'Moorbad Bad Doberan',
  tagline: 'Finden Sie zurueck in Ihre Kraft - direkt an der Ostseekueste',
  heroImage:
    'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=900&q=70',
  servicePhone: '038203 930',
  serviceHours: '08:00 - 18:00 Uhr',
  website: 'https://ebel-kliniken.com/klinik-moorbad-bad-doberan/',
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=com.casparhealth.android.patient.ebel&hl=de',

  arrival: {
    address: 'Schwaaner Chaussee 2, 18209 Bad Doberan',
    mapQuery: 'Dr. Ebel Fachklinik Moorbad Bad Doberan',
    intro:
      'Unsere Klinik liegt eingebettet im Heilwald, nur wenige Minuten von der Ostseekueste entfernt. So finden Sie bequem zu uns.',
    directions: [
      {
        mode: 'Mit dem Auto',
        icon: 'car',
        text: 'Ueber die A20 (Abfahrt Bad Doberan) oder die B105. Parkplaetze stehen direkt an der Klinik zur Verfuegung.',
      },
      {
        mode: 'Mit der Bahn',
        icon: 'train',
        text: 'Bahnhof Bad Doberan, von dort weiter mit dem Bus oder der historischen Baederbahn Molli.',
      },
      {
        mode: 'Abholung',
        icon: 'bus',
        text: 'Ein Abholservice vom Bahnhof kann nach Absprache mit dem Patientenservice organisiert werden.',
      },
    ],
    parking: {
      intro:
        'Direkt an der Klinik stehen Ihnen Parkplaetze zur Verfuegung. Eine Voranmeldung ist nicht erforderlich.',
      pricePerDay: '5,00 EUR / Tag',
      priceWeek: '25,00 EUR / Woche',
      note: 'Behindertenparkplaetze sind ausgewiesen und kostenfrei.',
      bookingComingSoon: true,
    },
    beforeRehab: [
      {
        title: 'Reha-Antrag',
        text: 'Stellen Sie sicher, dass Ihr Kostentraeger (Renten- oder Krankenversicherung) die Reha bewilligt hat.',
      },
      {
        title: 'Anreisetag',
        text: 'Die Aufnahme erfolgt in der Regel zwischen 10:00 und 14:00 Uhr. Bitte melden Sie sich zuerst an der Rezeption.',
      },
      {
        title: 'Medikamente',
        text: 'Bringen Sie Ihre aktuellen Medikamente sowie einen aktuellen Medikamentenplan mit.',
      },
    ],
    packingList: [
      'Versichertenkarte & Bewilligungsbescheid',
      'Personalausweis',
      'Aktueller Medikamentenplan und Medikamente fuer 1-2 Tage',
      'Bequeme Sport- und Freizeitkleidung',
      'Feste Sportschuhe und Hausschuhe',
      'Badekleidung fuer die Wassertherapie',
      'Arztberichte / Befunde (falls vorhanden)',
    ],
  },

  wiki: [
    {
      id: 'reception',
      icon: 'info',
      question: 'Wo melde ich mich bei der Ankunft?',
      answer:
        'Ihre erste Anlaufstelle ist die Rezeption im Haupteingang. Dort erhalten Sie Ihre Zimmerkarte und den persoenlichen Therapieplan.',
      tags: ['Ankunft', 'Aufnahme'],
    },
    {
      id: 'doctor',
      icon: 'stethoscope',
      question: 'Wen sehe ich zuerst medizinisch?',
      answer:
        'Am Aufnahmetag oder am Folgetag findet das aerztliche Aufnahmegespraech statt. Hier wird Ihr individueller Behandlungsplan festgelegt.',
      tags: ['Aerzte', 'Behandlung'],
    },
    {
      id: 'therapy-plan',
      icon: 'calendar',
      question: 'Was passiert mit meinem Therapieplan?',
      answer:
        'Ihren taeglichen Therapieplan finden Sie in der Caspar App. Dort sehen Sie Uhrzeiten, Raeume und koennen Feedback geben.',
      tags: ['Therapie', 'App'],
    },
    {
      id: 'moor',
      icon: 'leaf',
      question: 'Was ist die Moorbehandlung?',
      answer:
        'Das im klinikeigenen Torfstich gewonnene Moor wird fuer waermende Packungen und Baeder genutzt - eines der aeltesten Heilmittel bei orthopaedischen und rheumatischen Beschwerden.',
      tags: ['Moor', 'Therapie'],
    },
    {
      id: 'meals',
      icon: 'utensils',
      question: 'Wo und wann gibt es Essen?',
      answer:
        'Die Mahlzeiten werden im Speisesaal serviert: Fruehstueck, Mittag- und Abendessen. Den aktuellen Speiseplan finden Sie im Bereich Speiseplan.',
      tags: ['Verpflegung'],
    },
    {
      id: 'leisure',
      icon: 'sparkles',
      question: 'Was kann ich in der Freizeit tun?',
      answer:
        'Von gefuehrten Spaziergaengen im Heilwald ueber Abendprogramme bis zu Spielen wie Lotto und Quiz - das Freizeitteam haelt ein abwechslungsreiches Programm bereit.',
      tags: ['Freizeit'],
    },
  ],

  mealPlan: [
    {
      day: 'Heute',
      breakfast: [
        { name: 'Fruehstuecksbuffet mit Vollkornauswahl', tags: ['Buffet'] },
        { name: 'Joghurt mit frischem Obst', tags: ['vegetarisch'] },
        { name: 'Ruehrei & Kraeuterquark', tags: ['vegetarisch'] },
      ],
      lunch: [
        { name: 'Gebratenes Ostsee-Seelachsfilet, Dillsauce', tags: ['Fisch'] },
        { name: 'Gemueselasagne', tags: ['vegetarisch'] },
        { name: 'Klare Gemuesebruehe mit Backerbsen', tags: ['leicht'] },
      ],
      dinner: [
        { name: 'Herzhaftes Abendbrot-Buffet', tags: ['Buffet'] },
        { name: 'Kuerbis-Ingwer-Suppe', tags: ['vegan'] },
        { name: 'Bunte Salatauswahl', tags: ['vegetarisch', 'leicht'] },
      ],
    },
    {
      day: 'Morgen',
      breakfast: [
        { name: 'Fruehstuecksbuffet', tags: ['Buffet'] },
        { name: 'Porridge mit Beeren', tags: ['vegan'] },
      ],
      lunch: [
        { name: 'Haehnchenbrust mit Ratatouille', tags: ['leicht'] },
        { name: 'Gefuellte Paprika mit Reis', tags: ['vegetarisch'] },
      ],
      dinner: [
        { name: 'Abendbrot-Buffet', tags: ['Buffet'] },
        { name: 'Tomaten-Mozzarella', tags: ['vegetarisch'] },
      ],
    },
  ],

  activities: [
    {
      id: 'walk',
      title: 'Gefuehrter Spaziergang im Heilwald',
      category: 'Bewegung',
      icon: 'leaf',
      time: 'Taeglich 10:00',
      location: 'Treffpunkt Haupteingang',
      description:
        'Eine ruhige Runde durch den Kurpark und Heilwald - ideal zum Ankommen und Durchatmen.',
    },
    {
      id: 'aqua',
      title: 'Aqua-Gymnastik',
      category: 'Bewegung',
      icon: 'waves',
      time: 'Mo, Mi, Fr 14:00',
      location: 'Schwimmbad',
      description: 'Gelenkschonendes Training im warmen Wasser.',
    },
    {
      id: 'quiz',
      title: 'Abendquiz',
      category: 'Unterhaltung',
      icon: 'sparkles',
      time: 'Di 19:00',
      location: 'Aufenthaltsraum',
      description: 'Raten, lachen, mitfiebern - in geselliger Runde.',
    },
    {
      id: 'lotto',
      title: 'Lotto-Abend',
      category: 'Unterhaltung',
      icon: 'sparkles',
      time: 'Do 19:00',
      location: 'Aufenthaltsraum',
      description: 'Der Klassiker am Abend mit kleinen Preisen.',
    },
    {
      id: 'dance',
      title: 'Tanzabend',
      category: 'Unterhaltung',
      icon: 'music',
      time: 'Sa 19:30',
      location: 'Festsaal',
      description: 'Livemusik und Tanz zum Wochenausklang.',
    },
    {
      id: 'relax',
      title: 'Entspannung & Atemuebungen',
      category: 'Entspannung',
      icon: 'lotus',
      time: 'So 16:00',
      location: 'Ruheraum',
      description: 'Progressive Muskelentspannung und gefuehrte Atmung.',
    },
  ],

  survey: [
    {
      id: 'mobility',
      type: 'scale',
      question: 'Wie wuerden Sie aktuell Ihre Beweglichkeit einschaetzen?',
      helper: '1 = stark eingeschraenkt, 10 = voll beweglich',
    },
    {
      id: 'pain',
      type: 'scale',
      question: 'Wie stark sind Ihre Schmerzen in den letzten 7 Tagen?',
      helper: '0 = keine Schmerzen, 10 = staerkste Schmerzen',
    },
    {
      id: 'goal',
      type: 'multi',
      question: 'Was ist Ihr wichtigstes Ziel fuer die Reha?',
      options: [
        'Schmerzen reduzieren',
        'Beweglichkeit verbessern',
        'Kraft aufbauen',
        'Zurueck in den Beruf',
        'Entspannung & Erholung',
      ],
    },
    {
      id: 'mobility-aid',
      type: 'single',
      question: 'Nutzen Sie aktuell ein Hilfsmittel?',
      options: ['Nein', 'Gehstock', 'Rollator', 'Rollstuhl', 'Sonstiges'],
    },
    {
      id: 'diet',
      type: 'single',
      question: 'Haben Sie besondere Ernaehrungswuensche?',
      options: ['Keine', 'Vegetarisch', 'Vegan', 'Glutenfrei', 'Allergien (s. Notiz)'],
    },
    {
      id: 'notes',
      type: 'text',
      question: 'Gibt es etwas, das wir vor Ihrer Anreise wissen sollten?',
      helper: 'Optional - z. B. Allergien, Mobilitaet, Wuensche',
    },
  ],
};
