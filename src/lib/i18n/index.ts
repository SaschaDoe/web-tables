// Internationalization system
import { writable, derived, get } from 'svelte/store';

export type Language = 'de' | 'en';

// Create the language store
function createLanguageStore() {
  const { subscribe, set, update } = writable<Language>('de');

  return {
    subscribe,
    set,
    toggle: () => update(lang => lang === 'de' ? 'en' : 'de'),
    get: () => get({ subscribe })
  };
}

export const language = createLanguageStore();

// Translation type
export type Translations = {
  [key: string]: string | Translations;
};

// UI Translations
export const uiTranslations = {
  de: {
    // App
    title: 'Fabel-Generator',
    subtitle: 'Kindergeschichten & Fabeln',
    description: 'Generiere zufällige Charaktere, Orte und Abenteuer für Fabel-Rollenspiele und Kindergeschichten',

    // Tabs
    tabs: {
      tables: 'Tabellen',
      characters: 'Charaktere',
      places: 'Orte',
      plotHooks: 'Plot Hooks'
    },

    // Buttons
    buttons: {
      roll: 'Würfeln',
      generate: 'Generieren',
      newCharacter: 'Neuer Charakter',
      newPlace: 'Neuer Ort',
      newPlotHook: 'Neuer Plot Hook',
      revealSecret: '🤫 Geheimnis aufdecken',
      hideSecret: '🤫 Geheimnis verbergen'
    },

    // Labels
    labels: {
      animal: 'Tier',
      hybrid: 'Hybrid',
      personality: 'Persönlichkeit',
      ability: 'Besondere Fähigkeit',
      secret: 'Geheimnis',
      motivation: 'Motivation',
      role: 'Rolle',
      biome: 'Biom',
      placeType: 'Art',
      feature: 'Besonderheit',
      atmosphere: 'Atmosphäre',
      protagonist: 'Protagonist',
      location: 'Schauplatz',
      involvedNPC: 'Verwickelte Figur',
      conflict: 'Konflikt',
      complication: 'Komplikation',
      summary: 'Zusammenfassung',
      history: 'Verlauf',
      noHistory: 'Noch keine Einträge generiert'
    },

    // Table names
    tableNames: {
      animals: 'Tiere',
      personalities: 'Eigenschaften',
      abilities: 'Fähigkeiten',
      secrets: 'Geheimnisse',
      motivations: 'Motivationen',
      roles: 'Rollen/Berufe',
      biomes: 'Biome',
      placeTypes: 'Ort-Typen',
      placeSecrets: 'Ort-Geheimnisse',
      atmospheres: 'Atmosphären',
      conflicts: 'Konflikte',
      complications: 'Komplikationen'
    },

    // Table descriptions
    tableDescriptions: {
      animals: 'Tiere mit typischen Eigenschaften',
      personalities: 'Charaktereigenschaften',
      abilities: 'Besondere Fähigkeiten',
      secrets: 'Verborgene Wahrheiten',
      motivations: 'Antriebe und Ziele',
      roles: 'Berufe und Rollen',
      biomes: 'Landschaften und Umgebungen',
      placeTypes: 'Arten von Orten',
      placeSecrets: 'Geheimnisse von Orten',
      atmospheres: 'Stimmungen',
      conflicts: 'Probleme und Herausforderungen',
      complications: 'Wendungen und Hindernisse'
    },

    // Sections
    sections: {
      selectTable: 'Tabelle auswählen',
      tableContent: 'Tabelleninhalt',
      randomResult: 'Zufälliges Ergebnis',
      characterTables: 'Charakter-Tabellen',
      placeTables: 'Ort-Tabellen',
      plotTables: 'Plot-Tabellen'
    }
  },
  en: {
    // App
    title: 'Fable Generator',
    subtitle: 'Children\'s Stories & Fables',
    description: 'Generate random characters, places and adventures for fable RPGs and children\'s stories',

    // Tabs
    tabs: {
      tables: 'Tables',
      characters: 'Characters',
      places: 'Places',
      plotHooks: 'Plot Hooks'
    },

    // Buttons
    buttons: {
      roll: 'Roll',
      generate: 'Generate',
      newCharacter: 'New Character',
      newPlace: 'New Place',
      newPlotHook: 'New Plot Hook',
      revealSecret: '🤫 Reveal Secret',
      hideSecret: '🤫 Hide Secret'
    },

    // Labels
    labels: {
      animal: 'Animal',
      hybrid: 'Hybrid',
      personality: 'Personality',
      ability: 'Special Ability',
      secret: 'Secret',
      motivation: 'Motivation',
      role: 'Role',
      biome: 'Biome',
      placeType: 'Type',
      feature: 'Feature',
      atmosphere: 'Atmosphere',
      protagonist: 'Protagonist',
      location: 'Location',
      involvedNPC: 'Involved Character',
      conflict: 'Conflict',
      complication: 'Complication',
      summary: 'Summary',
      history: 'History',
      noHistory: 'No entries generated yet'
    },

    // Table names
    tableNames: {
      animals: 'Animals',
      personalities: 'Personalities',
      abilities: 'Abilities',
      secrets: 'Secrets',
      motivations: 'Motivations',
      roles: 'Roles/Professions',
      biomes: 'Biomes',
      placeTypes: 'Place Types',
      placeSecrets: 'Place Secrets',
      atmospheres: 'Atmospheres',
      conflicts: 'Conflicts',
      complications: 'Complications'
    },

    // Table descriptions
    tableDescriptions: {
      animals: 'Animals with typical traits',
      personalities: 'Character traits',
      abilities: 'Special abilities',
      secrets: 'Hidden truths',
      motivations: 'Drives and goals',
      roles: 'Professions and roles',
      biomes: 'Landscapes and environments',
      placeTypes: 'Types of places',
      placeSecrets: 'Secrets of places',
      atmospheres: 'Moods',
      conflicts: 'Problems and challenges',
      complications: 'Twists and obstacles'
    },

    // Sections
    sections: {
      selectTable: 'Select Table',
      tableContent: 'Table Content',
      randomResult: 'Random Result',
      characterTables: 'Character Tables',
      placeTables: 'Place Tables',
      plotTables: 'Plot Tables'
    }
  }
} as const;

// Helper function to get translation
export function t(key: string, lang: Language): string {
  const keys = key.split('.');
  let result: any = uiTranslations[lang];

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return key; // Return key if translation not found
    }
  }

  return typeof result === 'string' ? result : key;
}

// Create a derived store for easy access to current translations
export const currentTranslations = derived(language, ($language) => uiTranslations[$language]);
