import type { PlotHook } from '../types';
import { conflicts, complications } from '../data';
import { generateId, randomItem } from '../utils/random';
import { generateCharacter, characterSummary } from './character';
import { generatePlace } from './place';

/**
 * Generiert einen vollständigen Plot Hook
 */
export function generatePlotHook(): PlotHook {
  const protagonist = generateCharacter();
  const location = generatePlace();
  const involvedNPC = generateCharacter();
  const conflict = randomItem(conflicts);
  const complication = randomItem(complications);

  const summary = buildSummary(protagonist, location, conflict, complication, involvedNPC);

  return {
    id: generateId(),
    protagonist,
    location,
    conflict,
    complication,
    involvedNPC,
    summary
  };
}

/**
 * Baut einen zusammenfassenden Abenteuer-Satz
 */
function buildSummary(
  protagonist: PlotHook['protagonist'],
  location: PlotHook['location'],
  conflict: string,
  complication: string,
  npc: PlotHook['involvedNPC']
): string {
  const heroAnimal = protagonist.isHybrid
    ? `${protagonist.animals[0].name}-${protagonist.animals[1].name}`
    : protagonist.animals[0].name;

  const heroTraits = protagonist.personalities.join(' und ');

  const npcAnimal = npc.isHybrid
    ? `${npc.animals[0].name}-${npc.animals[1].name}`
    : npc.animals[0].name;

  const lines = [
    `Ein ${heroTraits}er ${heroAnimal} (${protagonist.role}) bemerkt, dass`,
    `im ${location.biome.name} bei ${location.type}`,
    `${conflict.toLowerCase()}.`,
    `${complication}.`,
    `Dabei spielt ein ${npcAnimal} (${npc.role}) eine wichtige Rolle.`
  ];

  return lines.join(' ');
}

/**
 * Generiert nur eine kurze Hook-Zeile
 */
export function quickHook(): string {
  const conflict = randomItem(conflicts);
  const complication = randomItem(complications);

  return `${conflict} ${complication}`;
}
