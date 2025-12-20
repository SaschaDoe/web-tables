import type { Biome } from '../types';

export const biomes: Biome[] = [
  {
    name: { de: 'Zauberwald', en: 'Enchanted Forest' },
    emoji: '🌲',
    features: [
      { de: 'uralte Bäume mit Gesichtern', en: 'ancient trees with faces' },
      { de: 'leuchtende Pilze am Wegesrand', en: 'glowing mushrooms along the path' },
      { de: 'flüsternde Blätter', en: 'whispering leaves' },
      { de: 'verborgene Lichtungen', en: 'hidden clearings' },
      { de: 'Moos, das im Dunkeln glüht', en: 'moss that glows in the dark' },
      { de: 'Bäche mit singendem Wasser', en: 'streams with singing water' }
    ],
    atmosphere: { de: 'geheimnisvoll und einladend', en: 'mysterious and welcoming' }
  },
  {
    name: { de: 'Nebelberge', en: 'Misty Mountains' },
    emoji: '⛰️',
    features: [
      { de: 'Höhlen voller Kristalle', en: 'caves full of crystals' },
      { de: 'Pfade, die im Nebel verschwinden', en: 'paths that vanish in the mist' },
      { de: 'Steinkreise auf Gipfeln', en: 'stone circles on peaks' },
      { de: 'Wasserfälle aus den Wolken', en: 'waterfalls from the clouds' },
      { de: 'Echokammern im Fels', en: 'echo chambers in the rock' }
    ],
    atmosphere: { de: 'majestätisch und geheimnisvoll', en: 'majestic and mysterious' }
  },
  {
    name: { de: 'Mondwiesen', en: 'Moonlit Meadows' },
    emoji: '🌙',
    features: [
      { de: 'Blumen, die nur nachts blühen', en: 'flowers that bloom only at night' },
      { de: 'silbernes Gras', en: 'silver grass' },
      { de: 'Glühwürmchenwolken', en: 'clouds of fireflies' },
      { de: 'Tautropfen wie Diamanten', en: 'dewdrops like diamonds' },
      { de: 'Kreise aus Pilzen', en: 'fairy rings of mushrooms' }
    ],
    atmosphere: { de: 'friedlich und träumerisch', en: 'peaceful and dreamy' }
  },
  {
    name: { de: 'Flüstersumpf', en: 'Whisper Swamp' },
    emoji: '🌿',
    features: [
      { de: 'knorrige Bäume mit hängenden Moosen', en: 'gnarled trees with hanging moss' },
      { de: 'Irrlichter in der Ferne', en: 'will-o\'-wisps in the distance' },
      { de: 'verborgene trockene Inseln', en: 'hidden dry islands' },
      { de: 'Nebel, der Geschichten erzählt', en: 'mist that tells stories' },
      { de: 'Frösche, die Melodien quaken', en: 'frogs that croak melodies' }
    ],
    atmosphere: { de: 'unheimlich aber faszinierend', en: 'eerie but fascinating' }
  },
  {
    name: { de: 'Sonnental', en: 'Sun Valley' },
    emoji: '☀️',
    features: [
      { de: 'Obstbäume voller goldener Früchte', en: 'fruit trees full of golden fruit' },
      { de: 'Schmetterlinge in allen Farben', en: 'butterflies of all colors' },
      { de: 'ein Bach, der niemals friert', en: 'a stream that never freezes' },
      { de: 'Bienenstöcke mit Honig', en: 'beehives dripping with honey' },
      { de: 'sanfte Hügel mit Wildblumen', en: 'gentle hills with wildflowers' }
    ],
    atmosphere: { de: 'warm und einladend', en: 'warm and inviting' }
  },
  {
    name: { de: 'Kristallhöhlen', en: 'Crystal Caves' },
    emoji: '💎',
    features: [
      { de: 'leuchtende Kristalle an den Wänden', en: 'glowing crystals on the walls' },
      { de: 'unterirdische Seen', en: 'underground lakes' },
      { de: 'Echos, die nie verstummen', en: 'echoes that never fade' },
      { de: 'Stalaktiten wie Orgelpfeifen', en: 'stalactites like organ pipes' },
      { de: 'warme Quellen im Dunkeln', en: 'hot springs in the dark' }
    ],
    atmosphere: { de: 'geheimnisvoll und zeitlos', en: 'mysterious and timeless' }
  },
  {
    name: { de: 'Windküste', en: 'Wind Coast' },
    emoji: '🌊',
    features: [
      { de: 'Klippen mit singenden Löchern', en: 'cliffs with singing holes' },
      { de: 'versteckte Buchten', en: 'hidden coves' },
      { de: 'Muscheln, die Geschichten erzählen', en: 'shells that tell stories' },
      { de: 'Leuchttürme auf einsamen Felsen', en: 'lighthouses on lonely rocks' },
      { de: 'Wellen, die Muster malen', en: 'waves that paint patterns' }
    ],
    atmosphere: { de: 'wild und befreiend', en: 'wild and liberating' }
  },
  {
    name: { de: 'Herbstwald', en: 'Autumn Woods' },
    emoji: '🍂',
    features: [
      { de: 'Blätter in hundert Rottönen', en: 'leaves in a hundred shades of red' },
      { de: 'Nüsse und Beeren überall', en: 'nuts and berries everywhere' },
      { de: 'der Geruch von Erde und Pilzen', en: 'the scent of earth and mushrooms' },
      { de: 'hohle Baumstämme als Verstecke', en: 'hollow tree trunks as hideouts' },
      { de: 'Nebelschwaden am Morgen', en: 'wisps of fog in the morning' }
    ],
    atmosphere: { de: 'nostalgisch und gemütlich', en: 'nostalgic and cozy' }
  },
  {
    name: { de: 'Sternensee', en: 'Star Lake' },
    emoji: '⭐',
    features: [
      { de: 'Wasser, das die Sterne spiegelt', en: 'water that mirrors the stars' },
      { de: 'eine kleine Insel in der Mitte', en: 'a small island in the middle' },
      { de: 'Seerosen, die nachts leuchten', en: 'water lilies that glow at night' },
      { de: 'Fische mit schimmernden Schuppen', en: 'fish with shimmering scales' },
      { de: 'ein Boot ohne Besitzer', en: 'a boat without an owner' }
    ],
    atmosphere: { de: 'magisch und ruhig', en: 'magical and calm' }
  },
  {
    name: { de: 'Blumenfeld', en: 'Flower Field' },
    emoji: '🌸',
    features: [
      { de: 'endlose Reihen bunter Blumen', en: 'endless rows of colorful flowers' },
      { de: 'Bienen, die Botschaften tragen', en: 'bees that carry messages' },
      { de: 'ein alter Brunnen im Zentrum', en: 'an old well in the center' },
      { de: 'der süße Duft von Blüten', en: 'the sweet scent of blossoms' },
      { de: 'ein Pfad aus weißen Steinen', en: 'a path of white stones' }
    ],
    atmosphere: { de: 'fröhlich und bunt', en: 'cheerful and colorful' }
  }
];
