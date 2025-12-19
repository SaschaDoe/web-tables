import type { Character, Animal } from '../types';
import { animals, personalities, abilities, secrets, motivations, roles } from '../data';
import { generateId, randomItem, randomItems, chance } from '../utils/random';

const HYBRID_CHANCE = 0.1; // 10% Chance für Hybrid

/**
 * Generiert einen zufälligen Fabel-Charakter
 */
export function generateCharacter(): Character {
  const isHybrid = chance(HYBRID_CHANCE);

  let selectedAnimals: Animal[];
  if (isHybrid) {
    // Zwei verschiedene Tiere für Hybrid
    const first = randomItem(animals);
    let second = randomItem(animals);
    // Sicherstellen, dass es zwei verschiedene sind
    while (second.name === first.name) {
      second = randomItem(animals);
    }
    selectedAnimals = [first, second];
  } else {
    selectedAnimals = [randomItem(animals)];
  }

  return {
    id: generateId(),
    animals: selectedAnimals,
    isHybrid,
    personalities: randomItems(personalities, 2),
    ability: randomItem(abilities),
    secret: randomItem(secrets),
    motivation: randomItem(motivations),
    role: randomItem(roles)
  };
}

/**
 * Erstellt eine lesbare Beschreibung des Charakters
 */
export function describeCharacter(character: Character): string {
  const animalPart = character.isHybrid
    ? `${character.animals[0].name}-${character.animals[1].name} (Hybrid)`
    : character.animals[0].name;

  const emoji = character.isHybrid
    ? `${character.animals[0].emoji}${character.animals[1].emoji}`
    : character.animals[0].emoji;

  return `${emoji} ${animalPart}`;
}

/**
 * Erstellt einen kurzen Beschreibungssatz
 */
export function characterSummary(character: Character): string {
  const animal = character.isHybrid
    ? `${character.animals[0].name}-${character.animals[1].name}`
    : character.animals[0].name;

  const traits = character.personalities.join(' und ');

  return `Ein ${traits}er ${animal}, der als ${character.role} arbeitet.`;
}
