import type { Place } from '../types';
import { biomes, placeTypes, placeSecrets, atmospheres } from '../data';
import { generateId, randomItem } from '../utils/random';

/**
 * Generiert einen zufälligen Ort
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
 * Erstellt einen Namen für den Ort
 */
export function placeName(place: Place): string {
  return `${place.biome.emoji} ${place.biome.name} - ${place.type}`;
}

/**
 * Erstellt eine kurze Beschreibung
 */
export function placeSummary(place: Place): string {
  return `${place.type} im ${place.biome.name}. Die Atmosphäre ist ${place.atmosphere}. Besonderheit: ${place.feature}.`;
}
