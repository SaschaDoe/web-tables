# Fabel-Rollenspiel-Generator - Implementierungsplan

## Übersicht
Ein webbasierter Generator für Kindergeschichten und Fabeln mit Zufallstabellen für Charaktere, Orte und Plot Hooks.

---

## Architektur

### Tab-Struktur
1. **Tab "Tabellen"** - Einzelne Zufallstabellen zum Erkunden
2. **Tab "Charaktere"** - Generiert vollständige Fabel-Charaktere
3. **Tab "Orte"** - Generiert mysteriöse Orte zum Entdecken
4. **Tab "Plot Hooks"** - Kombiniert alles zu Abenteuer-Aufhängern

---

## Datenmodell

### Einzelne Tabellen (in `$lib/data/`)

```typescript
// Tiere (für Charaktere)
animals: [
  { name: "Fuchs", traits: ["schlau", "listig"] },
  { name: "Hase", traits: ["schnell", "ängstlich"] },
  { name: "Bär", traits: ["stark", "gemütlich"] },
  { name: "Eule", traits: ["weise", "nachtaktiv"] },
  // ... 20+ Tiere
]

// Charaktereigenschaften
personalities: ["mutig", "schüchtern", "neugierig", "grummelig", "freundlich", ...]

// Besondere Fähigkeiten
abilities: ["kann mit dem Wind sprechen", "sieht in der Dunkelheit", ...]

// Geheimnisse
secrets: ["war einst ein Mensch", "hütet einen verborgenen Schatz", ...]

// Motivationen
motivations: ["sucht verlorene Familie", "will der Beste werden", ...]

// Berufe/Rollen
roles: ["Heiler", "Wanderer", "Wächter", "Geschichtenerzähler", ...]

// Biome
biomes: [
  { name: "Zauberwald", features: ["uralte Bäume", "leuchtende Pilze"] },
  { name: "Nebelberge", features: ["versteckte Höhlen", "Echos"] },
  // ... 10+ Biome
]

// Ort-Typen
placeTypes: ["verlassene Mühle", "versteckter Teich", "hohler Baum", ...]

// Ort-Geheimnisse
placeSecrets: ["hier schläft ein alter Geist", "eine Karte ist versteckt", ...]

// Ort-Atmosphären
atmospheres: ["friedlich", "unheimlich", "magisch", "vergessen", ...]

// Konfliktarten
conflicts: ["etwas wurde gestohlen", "jemand ist verschwunden", ...]

// Komplikationen
complications: ["aber es gibt einen Rivalen", "die Zeit läuft ab", ...]
```

---

## Komponenten-Struktur

```
src/
├── lib/
│   ├── data/
│   │   ├── animals.ts
│   │   ├── personalities.ts
│   │   ├── abilities.ts
│   │   ├── secrets.ts
│   │   ├── motivations.ts
│   │   ├── roles.ts
│   │   ├── biomes.ts
│   │   ├── placeTypes.ts
│   │   ├── placeSecrets.ts
│   │   ├── atmospheres.ts
│   │   ├── conflicts.ts
│   │   └── complications.ts
│   │
│   ├── utils/
│   │   └── random.ts          # Zufallsfunktionen
│   │
│   ├── generators/
│   │   ├── character.ts       # Charakter-Generator-Logik
│   │   ├── place.ts           # Ort-Generator-Logik
│   │   └── plotHook.ts        # Plot-Hook-Generator-Logik
│   │
│   └── components/
│       ├── TabNav.svelte      # Tab-Navigation
│       ├── TableView.svelte   # Einzelne Tabelle anzeigen
│       ├── CharacterCard.svelte
│       ├── PlaceCard.svelte
│       ├── PlotHookCard.svelte
│       ├── DiceButton.svelte  # Würfel-Button zum Generieren
│       └── TableSelector.svelte
│
└── routes/
    └── +page.svelte           # Hauptseite mit Tabs
```

---

## Generator-Logik

### Charakter-Generator
```typescript
function generateCharacter(): Character {
  const isHybrid = Math.random() < 0.1; // 10% Chance

  return {
    animal: isHybrid
      ? { primary: randomAnimal(), secondary: randomAnimal() }
      : { primary: randomAnimal() },
    personality: random(personalities, 2),  // 2 Eigenschaften
    ability: random(abilities),
    secret: random(secrets),
    motivation: random(motivations),
    role: random(roles)
  };
}
```

### Ort-Generator
```typescript
function generatePlace(): Place {
  const biome = random(biomes);
  return {
    biome,
    type: random(placeTypes),
    feature: random(biome.features),
    atmosphere: random(atmospheres),
    secret: random(placeSecrets)
  };
}
```

### Plot-Hook-Generator
```typescript
function generatePlotHook(): PlotHook {
  return {
    protagonist: generateCharacter(),
    location: generatePlace(),
    conflict: random(conflicts),
    complication: random(complications),
    involvedNPC: generateCharacter()  // Nebencharakter
  };
}
```

---

## UI/UX Design

### Visuelles Konzept
- **Farbschema**: Warme Erdtöne (Braun, Grün, Gold) - märchenhaft
- **Schriftart**: Leicht verspielt aber lesbar
- **Karten-Design**: Pergament-ähnlicher Look
- **Animationen**: Sanfte Übergänge, Würfel-Animation

### Tab "Tabellen"
- Dropdown zur Auswahl der Tabelle
- Liste aller Einträge der gewählten Tabelle
- "Zufällig würfeln" Button für einzelne Einträge
- Möglichkeit, eigene Einträge hinzuzufügen (localStorage)

### Tab "Charaktere"
- Großer "Neuen Charakter würfeln" Button
- Charakter-Karte mit:
  - Tier(e) mit Emoji/Icon
  - Eigenschaften als Tags
  - Fähigkeit hervorgehoben
  - Geheimnis (aufklappbar/versteckt)
  - Motivation
  - Rolle/Beruf
- "Erneut würfeln" Buttons für einzelne Aspekte
- Verlauf der letzten 5 Charaktere

### Tab "Orte"
- "Neuen Ort entdecken" Button
- Ort-Karte mit:
  - Biom-Name und -Bild/Emoji
  - Ort-Typ
  - Besondere Merkmale
  - Atmosphäre
  - Verstecktes Geheimnis (aufklappbar)
- Verlauf der letzten 5 Orte

### Tab "Plot Hooks"
- "Abenteuer generieren" Button
- Ausführliche Plot-Hook-Karte:
  - Protagonist mit Kurzbeschreibung
  - Ort mit Beschreibung
  - Konflikt/Problem
  - Komplikation
  - Beteiligter NPC
  - Zusammenfassender "Aufhänger-Satz"
- Export als Text

---

## Implementierungsreihenfolge

1. **Basis-Setup**
   - CSS-Grundlagen (Variablen, Reset)
   - Tab-Navigation Komponente

2. **Daten erstellen**
   - Alle Tabellen-Daten befüllen
   - TypeScript-Typen definieren

3. **Utility-Funktionen**
   - Zufalls-Helfer
   - Generator-Funktionen

4. **Tab "Tabellen"**
   - TableSelector Komponente
   - TableView Komponente

5. **Tab "Charaktere"**
   - CharacterCard Komponente
   - Character-Generator Integration

6. **Tab "Orte"**
   - PlaceCard Komponente
   - Place-Generator Integration

7. **Tab "Plot Hooks"**
   - PlotHookCard Komponente
   - PlotHook-Generator Integration
   - Zusammenfassungs-Satz Generator

8. **Polish**
   - Animationen
   - Responsive Design
   - LocalStorage für Verlauf

---

## Beispiel-Output

### Generierter Charakter
```
🦊🦉 Fuchseule (Hybrid)
━━━━━━━━━━━━━━━━━━━━━━
Eigenschaften: schlau, neugierig
Rolle: Wandernder Kräutersammler
Fähigkeit: Kann die Sprache der Bäume verstehen

🔮 Motivation: Sucht nach dem verlorenen Lied ihrer Großmutter
🤫 Geheimnis: War einst die Beraterin einer Königin
```

### Generierter Ort
```
🌲 Zauberwald - Der Flüsterteich
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Atmosphäre: geheimnisvoll, einladend
Besonderheit: Leuchtende Seerosen

🔍 Geheimnis: Wer dreimal ins Wasser flüstert,
   hört die Antwort eines alten Frosches
```

### Generierter Plot Hook
```
📜 ABENTEUER-AUFHÄNGER
━━━━━━━━━━━━━━━━━━━━━━

Ein mutiger Dachs-Schmied bemerkt, dass im Nebelwald
bei der verlassenen Mühle ein wertvolles Erbstück
verschwunden ist. Die Sache wird kompliziert, weil
ein listiger Rabe-Händler ebenfalls danach sucht...

👤 Held: Dachs, mutig & stur, Schmied
📍 Ort: Nebelwald - Verlassene Mühle (unheimlich)
⚔️ Problem: Wertvolles Erbstück gestohlen
😰 Komplikation: Ein Rivale sucht dasselbe
🎭 NPC: Rabe, listig & gierig, Händler
```
