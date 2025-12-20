import type { PlotHook } from '../types';
import type { Language } from '../i18n';
import { conflicts, complications } from '../data';
import { generateId, randomItem } from '../utils/random';
import { generateCharacter, getCharacterName, getCharacterEmoji } from './character';
import { generatePlace } from './place';

/**
 * Generate a complete plot hook
 */
export function generatePlotHook(): PlotHook {
  const protagonist = generateCharacter();
  const location = generatePlace();
  const involvedNPC = generateCharacter();
  const conflict = randomItem(conflicts);
  const complication = randomItem(complications);

  return {
    id: generateId(),
    protagonist,
    location,
    involvedNPC,
    conflict,
    complication
  };
}

/**
 * Build a narrative summary of the plot hook
 */
export function buildPlotSummary(plotHook: PlotHook, lang: Language): string {
  const protName = getCharacterName(plotHook.protagonist, lang);
  const protEmoji = getCharacterEmoji(plotHook.protagonist);
  const protRole = plotHook.protagonist.role[lang];

  const locEmoji = plotHook.location.biome.emoji;
  const locType = plotHook.location.type[lang];
  const locBiome = plotHook.location.biome.name[lang];

  const npcName = getCharacterName(plotHook.involvedNPC, lang);
  const npcEmoji = getCharacterEmoji(plotHook.involvedNPC);

  const conflict = plotHook.conflict[lang];
  const complication = plotHook.complication[lang];

  if (lang === 'de') {
    return `${protEmoji} ${protName}, ein ${protRole}, befindet sich bei ${locEmoji} ${locType} im ${locBiome}. ${conflict}. ${npcEmoji} ${npcName} ist ebenfalls involviert. ${complication}.`;
  }

  return `${protEmoji} ${protName}, a ${protRole}, is at ${locEmoji} ${locType} in the ${locBiome}. ${conflict}. ${npcEmoji} ${npcName} is also involved. ${complication}.`;
}

/**
 * Generate a quick one-liner hook
 */
export function quickHook(lang: Language): string {
  const conflict = randomItem(conflicts);
  const complication = randomItem(complications);

  return `${conflict[lang]} ${complication[lang]}`;
}
