// Fabel-Rollenspiel-Generator - TypeScript Types

// ============================================
// Basis-Datentypen für Tabellen
// ============================================

export interface Animal {
  name: string;
  emoji: string;
  traits: string[];
}

export interface Biome {
  name: string;
  emoji: string;
  features: string[];
  atmosphere: string;
}

// ============================================
// Generierte Entitäten
// ============================================

export interface Character {
  id: string;
  animals: Animal[];  // 1 oder 2 Tiere
  isHybrid: boolean;
  personalities: string[];
  ability: string;
  secret: string;
  motivation: string;
  role: string;
}

export interface Place {
  id: string;
  biome: Biome;
  type: string;
  feature: string;
  atmosphere: string;
  secret: string;
}

export interface PlotHook {
  id: string;
  protagonist: Character;
  location: Place;
  conflict: string;
  complication: string;
  involvedNPC: Character;
  summary: string;
}

// ============================================
// Tabellen-Typen für die Übersicht
// ============================================

export type TableType =
  | 'animals'
  | 'personalities'
  | 'abilities'
  | 'secrets'
  | 'motivations'
  | 'roles'
  | 'biomes'
  | 'placeTypes'
  | 'placeSecrets'
  | 'atmospheres'
  | 'conflicts'
  | 'complications';

export interface TableInfo {
  id: TableType;
  name: string;
  description: string;
  emoji: string;
}

// ============================================
// UI-Zustand
// ============================================

export type TabId = 'tables' | 'characters' | 'places' | 'plotHooks';

export interface Tab {
  id: TabId;
  name: string;
  emoji: string;
}

// ============================================
// History für generierte Elemente
// ============================================

export interface GeneratorHistory<T> {
  items: T[];
  maxItems: number;
}
