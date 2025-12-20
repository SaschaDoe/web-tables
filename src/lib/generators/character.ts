import type { Character, Animal, Bilingual } from '../types';
import type { Language } from '../i18n';
import { animals, personalities, abilities, secrets, motivations, roles } from '../data';
import { generateId, randomItem, randomItems, chance } from '../utils/random';

const HYBRID_CHANCE = 0.1; // 10% chance for hybrid

/**
 * Generate a random fable character
 */
export function generateCharacter(): Character {
  const isHybrid = chance(HYBRID_CHANCE);

  let selectedAnimals: Animal[];
  if (isHybrid) {
    // Two different animals for hybrid
    const first = randomItem(animals);
    let second = randomItem(animals);
    // Ensure they're different
    while (second.name.de === first.name.de) {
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
 * Get character name in the given language
 */
export function getCharacterName(character: Character, lang: Language): string {
  if (character.isHybrid) {
    return `${character.animals[0].name[lang]}-${character.animals[1].name[lang]}`;
  }
  return character.animals[0].name[lang];
}

/**
 * Get character emoji(s)
 */
export function getCharacterEmoji(character: Character): string {
  return character.animals.map(a => a.emoji).join('');
}

/**
 * Get a short description of the character
 */
export function describeCharacter(character: Character, lang: Language): string {
  const name = getCharacterName(character, lang);
  const role = character.role[lang];
  const trait = character.personalities[0][lang];

  if (lang === 'de') {
    return `${name}, ein${trait.endsWith('e') ? 'e' : ''} ${trait}${trait.endsWith('e') ? 'r' : 'er'} ${role}`;
  }
  return `${name}, a ${trait} ${role}`;
}

/**
 * Generate a brief summary
 */
export function characterSummary(character: Character, lang: Language): string {
  const emoji = getCharacterEmoji(character);
  const name = getCharacterName(character, lang);
  const role = character.role[lang];

  return `${emoji} ${name} (${role})`;
}
