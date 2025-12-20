import type { Animal } from '../types';

export const animals: Animal[] = [
  // Forest animals
  {
    name: { de: 'Fuchs', en: 'Fox' },
    emoji: '🦊',
    traits: [
      { de: 'schlau', en: 'clever' },
      { de: 'listig', en: 'cunning' },
      { de: 'elegant', en: 'elegant' }
    ]
  },
  {
    name: { de: 'Hase', en: 'Rabbit' },
    emoji: '🐰',
    traits: [
      { de: 'schnell', en: 'quick' },
      { de: 'vorsichtig', en: 'cautious' },
      { de: 'sanft', en: 'gentle' }
    ]
  },
  {
    name: { de: 'Bär', en: 'Bear' },
    emoji: '🐻',
    traits: [
      { de: 'stark', en: 'strong' },
      { de: 'gemütlich', en: 'cozy' },
      { de: 'beschützend', en: 'protective' }
    ]
  },
  {
    name: { de: 'Eule', en: 'Owl' },
    emoji: '🦉',
    traits: [
      { de: 'weise', en: 'wise' },
      { de: 'nachtaktiv', en: 'nocturnal' },
      { de: 'beobachtend', en: 'observant' }
    ]
  },
  {
    name: { de: 'Reh', en: 'Deer' },
    emoji: '🦌',
    traits: [
      { de: 'anmutig', en: 'graceful' },
      { de: 'scheu', en: 'shy' },
      { de: 'wachsam', en: 'alert' }
    ]
  },
  {
    name: { de: 'Wolf', en: 'Wolf' },
    emoji: '🐺',
    traits: [
      { de: 'loyal', en: 'loyal' },
      { de: 'ausdauernd', en: 'enduring' },
      { de: 'führend', en: 'leading' }
    ]
  },
  {
    name: { de: 'Dachs', en: 'Badger' },
    emoji: '🦡',
    traits: [
      { de: 'stur', en: 'stubborn' },
      { de: 'fleißig', en: 'diligent' },
      { de: 'mutig', en: 'brave' }
    ]
  },
  {
    name: { de: 'Eichhörnchen', en: 'Squirrel' },
    emoji: '🐿️',
    traits: [
      { de: 'flink', en: 'nimble' },
      { de: 'vorausplanend', en: 'forward-thinking' },
      { de: 'neugierig', en: 'curious' }
    ]
  },
  {
    name: { de: 'Igel', en: 'Hedgehog' },
    emoji: '🦔',
    traits: [
      { de: 'vorsichtig', en: 'careful' },
      { de: 'geduldig', en: 'patient' },
      { de: 'bescheiden', en: 'humble' }
    ]
  },
  {
    name: { de: 'Wildschwein', en: 'Boar' },
    emoji: '🐗',
    traits: [
      { de: 'wild', en: 'wild' },
      { de: 'direkt', en: 'direct' },
      { de: 'unerschrocken', en: 'fearless' }
    ]
  },

  // Birds
  {
    name: { de: 'Rabe', en: 'Raven' },
    emoji: '🐦‍⬛',
    traits: [
      { de: 'geheimnisvoll', en: 'mysterious' },
      { de: 'intelligent', en: 'intelligent' },
      { de: 'sammelnd', en: 'collecting' }
    ]
  },
  {
    name: { de: 'Schwan', en: 'Swan' },
    emoji: '🦢',
    traits: [
      { de: 'elegant', en: 'elegant' },
      { de: 'stolz', en: 'proud' },
      { de: 'treu', en: 'faithful' }
    ]
  },
  {
    name: { de: 'Adler', en: 'Eagle' },
    emoji: '🦅',
    traits: [
      { de: 'majestätisch', en: 'majestic' },
      { de: 'weitblickend', en: 'far-sighted' },
      { de: 'unabhängig', en: 'independent' }
    ]
  },
  {
    name: { de: 'Ente', en: 'Duck' },
    emoji: '🦆',
    traits: [
      { de: 'anpassungsfähig', en: 'adaptable' },
      { de: 'gesellig', en: 'sociable' },
      { de: 'entspannt', en: 'relaxed' }
    ]
  },

  // Water animals
  {
    name: { de: 'Otter', en: 'Otter' },
    emoji: '🦦',
    traits: [
      { de: 'verspielt', en: 'playful' },
      { de: 'geschickt', en: 'skillful' },
      { de: 'freundlich', en: 'friendly' }
    ]
  },
  {
    name: { de: 'Biber', en: 'Beaver' },
    emoji: '🦫',
    traits: [
      { de: 'fleißig', en: 'industrious' },
      { de: 'planend', en: 'planning' },
      { de: 'beharrlich', en: 'persistent' }
    ]
  },
  {
    name: { de: 'Frosch', en: 'Frog' },
    emoji: '🐸',
    traits: [
      { de: 'springend', en: 'leaping' },
      { de: 'geduldig', en: 'patient' },
      { de: 'musikalisch', en: 'musical' }
    ]
  },

  // Small animals
  {
    name: { de: 'Maus', en: 'Mouse' },
    emoji: '🐭',
    traits: [
      { de: 'klein aber mutig', en: 'small but brave' },
      { de: 'flink', en: 'quick' },
      { de: 'einfallsreich', en: 'resourceful' }
    ]
  },
  {
    name: { de: 'Hamster', en: 'Hamster' },
    emoji: '🐹',
    traits: [
      { de: 'sammelnd', en: 'hoarding' },
      { de: 'niedlich', en: 'cute' },
      { de: 'energisch', en: 'energetic' }
    ]
  },

  // Exotic
  {
    name: { de: 'Schildkröte', en: 'Turtle' },
    emoji: '🐢',
    traits: [
      { de: 'weise', en: 'wise' },
      { de: 'geduldig', en: 'patient' },
      { de: 'beständig', en: 'steady' }
    ]
  },
  {
    name: { de: 'Elefant', en: 'Elephant' },
    emoji: '🐘',
    traits: [
      { de: 'stark', en: 'strong' },
      { de: 'erinnernd', en: 'remembering' },
      { de: 'weise', en: 'wise' }
    ]
  },
  {
    name: { de: 'Löwe', en: 'Lion' },
    emoji: '🦁',
    traits: [
      { de: 'königlich', en: 'regal' },
      { de: 'mutig', en: 'courageous' },
      { de: 'stolz', en: 'proud' }
    ]
  },
  {
    name: { de: 'Katze', en: 'Cat' },
    emoji: '🐱',
    traits: [
      { de: 'unabhängig', en: 'independent' },
      { de: 'neugierig', en: 'curious' },
      { de: 'elegant', en: 'elegant' }
    ]
  },
  {
    name: { de: 'Hund', en: 'Dog' },
    emoji: '🐕',
    traits: [
      { de: 'treu', en: 'loyal' },
      { de: 'freundlich', en: 'friendly' },
      { de: 'mutig', en: 'brave' }
    ]
  }
];
