import type { Place } from '../types';
import type { Language } from '../i18n';
import { biomes, placeTypes, placeSecrets, atmospheres } from '../data';
import { generateId, randomItem } from '../utils/random';

/**
 * Generate a random place
 */
export function generatePlace(): Place {
  const biome = randomItem(biomes);

  return {
    id: generateId(),
    biome,
    type: randomItem(placeTypes),
    feature: randomItem(biome.features),
    atmosphere: randomItem(atmospheres),
    secret: randomItem(placeSecrets)
  };
}

/**
 * Get place name in the given language
 */
export function getPlaceName(place: Place, lang: Language): string {
  return `${place.type[lang]} ${lang === 'de' ? 'im' : 'in the'} ${place.biome.name[lang]}`;
}

/**
 * Get a short summary of the place
 */
export function placeSummary(place: Place, lang: Language): string {
  return `${place.biome.emoji} ${place.type[lang]}`;
}
