// Zufallsfunktionen für den Generator

/**
 * Generiert eine eindeutige ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

/**
 * Wählt ein zufälliges Element aus einem Array
 */
export function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Wählt mehrere zufällige, eindeutige Elemente aus einem Array
 */
export function randomItems<T>(array: T[], count: number): T[] {
  if (count >= array.length) {
    return [...array];
  }

  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Gibt true zurück mit der angegebenen Wahrscheinlichkeit (0-1)
 */
export function chance(probability: number): boolean {
  return Math.random() < probability;
}

/**
 * Würfelt eine Zahl zwischen min und max (inklusive)
 */
export function rollBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Mischt ein Array (Fisher-Yates)
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Wählt aus einem gewichteten Array
 */
export function weightedRandom<T>(items: T[], weights: number[]): T {
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;

  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i];
    }
  }

  return items[items.length - 1];
}
