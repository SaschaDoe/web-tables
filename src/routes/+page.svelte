<script lang="ts">
  import type { TabId, TableType, Character, Place, PlotHook, Tab } from '$lib/types';
  import { TabNav, DiceButton, CharacterCard, PlaceCard, PlotHookCard, TableView } from '$lib/components';
  import { tableInfos } from '$lib/data';
  import { generateCharacter, generatePlace, generatePlotHook } from '$lib/generators';

  // Tab configuration
  const tabs: Tab[] = [
    { id: 'tables', name: 'Tabellen', emoji: '📋' },
    { id: 'characters', name: 'Charaktere', emoji: '🦊' },
    { id: 'places', name: 'Orte', emoji: '🏞️' },
    { id: 'plotHooks', name: 'Plot Hooks', emoji: '📜' }
  ];

  // State
  let activeTab = $state<TabId>('tables');
  let selectedTable = $state<TableType>('animals');

  // Generated items
  let currentCharacter = $state<Character | null>(null);
  let characterHistory = $state<Character[]>([]);

  let currentPlace = $state<Place | null>(null);
  let placeHistory = $state<Place[]>([]);

  let currentPlotHook = $state<PlotHook | null>(null);
  let plotHookHistory = $state<PlotHook[]>([]);

  const MAX_HISTORY = 5;

  function handleTabChange(tabId: TabId) {
    activeTab = tabId;
  }

  function handleTableChange(event: Event) {
    selectedTable = (event.target as HTMLSelectElement).value as TableType;
  }

  function rollCharacter() {
    const newCharacter = generateCharacter();
    if (currentCharacter) {
      characterHistory = [currentCharacter, ...characterHistory].slice(0, MAX_HISTORY);
    }
    currentCharacter = newCharacter;
  }

  function rollPlace() {
    const newPlace = generatePlace();
    if (currentPlace) {
      placeHistory = [currentPlace, ...placeHistory].slice(0, MAX_HISTORY);
    }
    currentPlace = newPlace;
  }

  function rollPlotHook() {
    const newPlotHook = generatePlotHook();
    if (currentPlotHook) {
      plotHookHistory = [currentPlotHook, ...plotHookHistory].slice(0, MAX_HISTORY);
    }
    currentPlotHook = newPlotHook;
  }
</script>

<div class="app">
  <header class="app-header">
    <h1>🦊 Fabel-Generator</h1>
    <p class="subtitle">Zufällige Charaktere, Orte und Abenteuer für Kindergeschichten</p>
  </header>

  <main class="container">
    <TabNav {tabs} {activeTab} onTabChange={handleTabChange} />

    {#if activeTab === 'tables'}
      <section class="tab-content">
        <div class="table-selector">
          <label for="table-select">Tabelle auswählen:</label>
          <select id="table-select" value={selectedTable} onchange={handleTableChange}>
            {#each tableInfos as table}
              <option value={table.id}>{table.emoji} {table.name}</option>
            {/each}
          </select>
        </div>

        <TableView tableType={selectedTable} />
      </section>

    {:else if activeTab === 'characters'}
      <section class="tab-content">
        <div class="generator-controls">
          <DiceButton
            onclick={rollCharacter}
            label="Neuen Charakter würfeln"
            variant="primary"
            size="large"
          />
        </div>

        {#if currentCharacter}
          <div class="current-item">
            <CharacterCard character={currentCharacter} />
          </div>
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">🎲</span>
            <p>Würfle deinen ersten Charakter!</p>
          </div>
        {/if}

        {#if characterHistory.length > 0}
          <div class="history-section">
            <h3>📜 Vorherige Charaktere</h3>
            <div class="history-grid">
              {#each characterHistory as char}
                <div class="history-item">
                  <span class="history-emoji">
                    {#each char.animals as animal}{animal.emoji}{/each}
                  </span>
                  <span class="history-name">
                    {char.isHybrid ? `${char.animals[0].name}-${char.animals[1].name}` : char.animals[0].name}
                  </span>
                  <span class="history-role">{char.role}</span>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </section>

    {:else if activeTab === 'places'}
      <section class="tab-content">
        <div class="generator-controls">
          <DiceButton
            onclick={rollPlace}
            label="Neuen Ort entdecken"
            variant="secondary"
            size="large"
          />
        </div>

        {#if currentPlace}
          <div class="current-item">
            <PlaceCard place={currentPlace} />
          </div>
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">🗺️</span>
            <p>Entdecke deinen ersten Ort!</p>
          </div>
        {/if}

        {#if placeHistory.length > 0}
          <div class="history-section">
            <h3>🗺️ Vorherige Orte</h3>
            <div class="history-grid">
              {#each placeHistory as place}
                <div class="history-item">
                  <span class="history-emoji">{place.biome.emoji}</span>
                  <span class="history-name">{place.biome.name}</span>
                  <span class="history-role">{place.type}</span>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </section>

    {:else if activeTab === 'plotHooks'}
      <section class="tab-content">
        <div class="generator-controls">
          <DiceButton
            onclick={rollPlotHook}
            label="Abenteuer generieren"
            variant="accent"
            size="large"
          />
        </div>

        {#if currentPlotHook}
          <div class="current-item">
            <PlotHookCard plotHook={currentPlotHook} />
          </div>
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">✨</span>
            <p>Generiere dein erstes Abenteuer!</p>
          </div>
        {/if}

        {#if plotHookHistory.length > 0}
          <div class="history-section">
            <h3>📚 Vorherige Abenteuer</h3>
            <div class="history-list">
              {#each plotHookHistory as hook}
                <div class="history-item-large">
                  <div class="hook-preview-header">
                    <span>{hook.protagonist.animals.map(a => a.emoji).join('')}</span>
                    <span>→</span>
                    <span>{hook.location.biome.emoji}</span>
                  </div>
                  <p class="hook-preview-text">{hook.conflict}</p>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </section>
    {/if}
  </main>

  <footer class="app-footer">
    <p>Für Fabel-Rollenspiele & Geschichten • Gewürfelt mit ❤️</p>
  </footer>
</div>

<style>
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .app-header {
    text-align: center;
    padding: var(--spacing-xl) var(--spacing-lg);
    background: linear-gradient(180deg, var(--color-bg-dark) 0%, var(--color-bg) 100%);
  }

  .app-header h1 {
    font-size: 2.5rem;
    margin-bottom: var(--spacing-sm);
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    color: var(--color-text-muted);
    font-size: 1.1rem;
  }

  main {
    flex: 1;
  }

  .tab-content {
    animation: fadeIn 0.3s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Table Selector */
  .table-selector {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
    flex-wrap: wrap;
  }

  .table-selector label {
    font-weight: 500;
    color: var(--color-text-light);
  }

  .table-selector select {
    flex: 1;
    min-width: 200px;
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 1rem;
    font-family: var(--font-body);
    border: 2px solid var(--color-card-border);
    border-radius: var(--radius-md);
    background: var(--color-card);
    color: var(--color-text);
    cursor: pointer;
  }

  .table-selector select:focus {
    outline: none;
    border-color: var(--color-primary);
  }

  /* Generator Controls */
  .generator-controls {
    display: flex;
    justify-content: center;
    margin-bottom: var(--spacing-xl);
  }

  /* Current Item */
  .current-item {
    max-width: 600px;
    margin: 0 auto var(--spacing-xl);
  }

  /* Empty State */
  .empty-state {
    text-align: center;
    padding: var(--spacing-2xl);
    background: var(--color-card);
    border: 2px dashed var(--color-card-border);
    border-radius: var(--radius-lg);
    color: var(--color-text-muted);
  }

  .empty-emoji {
    font-size: 4rem;
    display: block;
    margin-bottom: var(--spacing-md);
  }

  .empty-state p {
    font-size: 1.1rem;
  }

  /* History Section */
  .history-section {
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    border-top: 2px dashed var(--color-card-border);
  }

  .history-section h3 {
    font-size: 1rem;
    color: var(--color-text-muted);
    margin-bottom: var(--spacing-md);
  }

  .history-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-sm);
  }

  .history-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: var(--spacing-sm);
    background: var(--color-bg-dark);
    border-radius: var(--radius-md);
    text-align: center;
    opacity: 0.8;
    transition: opacity var(--transition-fast);
  }

  .history-item:hover {
    opacity: 1;
  }

  .history-emoji {
    font-size: 1.5rem;
  }

  .history-name {
    font-weight: 600;
    font-size: 0.85rem;
    color: var(--color-primary);
  }

  .history-role {
    font-size: 0.75rem;
    color: var(--color-text-muted);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
  }

  .history-item-large {
    padding: var(--spacing-md);
    background: var(--color-bg-dark);
    border-radius: var(--radius-md);
    opacity: 0.8;
  }

  .history-item-large:hover {
    opacity: 1;
  }

  .hook-preview-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    font-size: 1.2rem;
    margin-bottom: var(--spacing-xs);
  }

  .hook-preview-text {
    font-size: 0.85rem;
    color: var(--color-text-light);
    margin: 0;
  }

  /* Footer */
  .app-footer {
    text-align: center;
    padding: var(--spacing-lg);
    color: var(--color-text-muted);
    font-size: 0.9rem;
    border-top: 1px solid var(--color-card-border);
    margin-top: var(--spacing-xl);
  }

  @media (max-width: 640px) {
    .app-header h1 {
      font-size: 1.75rem;
    }

    .subtitle {
      font-size: 0.95rem;
    }

    .generator-controls :global(.btn-large) {
      width: 100%;
    }
  }
</style>
