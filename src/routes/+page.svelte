<script lang="ts">
  import type { TabId, TableType, Character, Place, PlotHook, Tab } from '$lib/types';
  import { language, t } from '$lib/i18n';
  import {
    LanguageToggle,
    TabNav,
    DiceButton,
    CharacterCard,
    PlaceCard,
    PlotHookCard,
    TableView
  } from '$lib/components';
  import { generateCharacter, generatePlace, generatePlotHook, characterSummary, placeSummary } from '$lib/generators';

  // Tab configuration
  const tabs: Tab[] = [
    { id: 'tables', nameKey: 'tabs.tables', emoji: '📋' },
    { id: 'characters', nameKey: 'tabs.characters', emoji: '🦊' },
    { id: 'places', nameKey: 'tabs.places', emoji: '🏞️' },
    { id: 'plotHooks', nameKey: 'tabs.plotHooks', emoji: '📜' }
  ];

  // State
  let activeTab = $state<TabId>('tables');
  let selectedTable = $state<TableType>('animals');

  // Generated items
  let currentCharacter = $state<Character | null>(null);
  let currentPlace = $state<Place | null>(null);
  let currentPlotHook = $state<PlotHook | null>(null);

  // History
  let characterHistory = $state<Character[]>([]);
  let placeHistory = $state<Place[]>([]);
  let plotHookHistory = $state<PlotHook[]>([]);

  const MAX_HISTORY = 5;

  // Handlers
  function handleTabChange(tabId: TabId) {
    activeTab = tabId;
  }

  function handleTableSelect(table: TableType) {
    selectedTable = table;
  }

  function handleGenerateCharacter() {
    const char = generateCharacter();
    if (currentCharacter) {
      characterHistory = [currentCharacter, ...characterHistory].slice(0, MAX_HISTORY);
    }
    currentCharacter = char;
  }

  function handleGeneratePlace() {
    const place = generatePlace();
    if (currentPlace) {
      placeHistory = [currentPlace, ...placeHistory].slice(0, MAX_HISTORY);
    }
    currentPlace = place;
  }

  function handleGeneratePlotHook() {
    const hook = generatePlotHook();
    if (currentPlotHook) {
      plotHookHistory = [currentPlotHook, ...plotHookHistory].slice(0, MAX_HISTORY);
    }
    currentPlotHook = hook;
  }

  function selectFromHistory<T extends { id: string }>(
    item: T,
    history: T[],
    setCurrent: (item: T) => void,
    setHistory: (history: T[]) => void
  ) {
    setHistory(history.filter(h => h.id !== item.id));
    setCurrent(item);
  }
</script>

<div class="app">
  <header class="app-header">
    <div class="header-content">
      <div class="title-section">
        <h1 class="app-title">{t('title', $language)}</h1>
        <p class="app-subtitle">{t('subtitle', $language)}</p>
      </div>
      <LanguageToggle />
    </div>
    <TabNav {tabs} {activeTab} onTabChange={handleTabChange} />
  </header>

  <main class="app-main">
    {#if activeTab === 'tables'}
      <TableView {selectedTable} onTableSelect={handleTableSelect} />
    {:else if activeTab === 'characters'}
      <div class="generator-view">
        <div class="generator-controls">
          <DiceButton
            onclick={handleGenerateCharacter}
            labelKey="buttons.newCharacter"
            variant="primary"
            size="large"
          />
        </div>

        {#if currentCharacter}
          <CharacterCard character={currentCharacter} />
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">🦊</span>
            <p>{$language === 'de' ? 'Würfle einen Charakter!' : 'Roll a character!'}</p>
          </div>
        {/if}

        {#if characterHistory.length > 0}
          <div class="history-section">
            <h3 class="history-title">{t('labels.history', $language)}</h3>
            <div class="history-list">
              {#each characterHistory as char}
                <button
                  class="history-item"
                  onclick={() => selectFromHistory(
                    char,
                    characterHistory,
                    c => currentCharacter = c,
                    h => characterHistory = h
                  )}
                >
                  {characterSummary(char, $language)}
                </button>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    {:else if activeTab === 'places'}
      <div class="generator-view">
        <div class="generator-controls">
          <DiceButton
            onclick={handleGeneratePlace}
            labelKey="buttons.newPlace"
            variant="secondary"
            size="large"
          />
        </div>

        {#if currentPlace}
          <PlaceCard place={currentPlace} />
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">🏞️</span>
            <p>{$language === 'de' ? 'Würfle einen Ort!' : 'Roll a place!'}</p>
          </div>
        {/if}

        {#if placeHistory.length > 0}
          <div class="history-section">
            <h3 class="history-title">{t('labels.history', $language)}</h3>
            <div class="history-list">
              {#each placeHistory as place}
                <button
                  class="history-item"
                  onclick={() => selectFromHistory(
                    place,
                    placeHistory,
                    p => currentPlace = p,
                    h => placeHistory = h
                  )}
                >
                  {placeSummary(place, $language)}
                </button>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    {:else if activeTab === 'plotHooks'}
      <div class="generator-view">
        <div class="generator-controls">
          <DiceButton
            onclick={handleGeneratePlotHook}
            labelKey="buttons.newPlotHook"
            variant="accent"
            size="large"
          />
        </div>

        {#if currentPlotHook}
          <PlotHookCard plotHook={currentPlotHook} />
        {:else}
          <div class="empty-state">
            <span class="empty-emoji">📜</span>
            <p>{$language === 'de' ? 'Würfle einen Plot Hook!' : 'Roll a plot hook!'}</p>
          </div>
        {/if}

        {#if plotHookHistory.length > 0}
          <div class="history-section">
            <h3 class="history-title">{t('labels.history', $language)}</h3>
            <div class="history-list">
              {#each plotHookHistory as hook}
                <button
                  class="history-item"
                  onclick={() => selectFromHistory(
                    hook,
                    plotHookHistory,
                    h => currentPlotHook = h,
                    hist => plotHookHistory = hist
                  )}
                >
                  📜 Plot Hook #{plotHookHistory.indexOf(hook) + 1}
                </button>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    {/if}
  </main>

  <footer class="app-footer">
    <p>🎲 {$language === 'de' ? 'Fabel-Rollenspiel-Generator' : 'Fable RPG Generator'} • {$language === 'de' ? 'Für Kindergeschichten & Fabeln' : 'For Children\'s Stories & Fables'}</p>
  </footer>
</div>

<style>
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .app-header {
    background: var(--color-card);
    border-bottom: 2px solid var(--color-card-border);
    padding: 1rem 1.5rem;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
  }

  .title-section {
    display: flex;
    flex-direction: column;
  }

  .app-title {
    margin: 0;
    font-size: 1.75rem;
    color: var(--color-primary);
    font-family: var(--font-display);
  }

  .app-subtitle {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    color: var(--color-text-light);
  }

  .app-main {
    flex: 1;
    padding: 1.5rem;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
    box-sizing: border-box;
  }

  .generator-view {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .generator-controls {
    display: flex;
    justify-content: center;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    background: var(--color-card);
    border: 2px dashed var(--color-card-border);
    border-radius: 1rem;
    text-align: center;
  }

  .empty-emoji {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }

  .empty-state p {
    margin: 0;
    font-size: 1.25rem;
    color: var(--color-text-light);
  }

  .history-section {
    margin-top: 1rem;
    padding: 1rem;
    background: var(--color-bg-dark);
    border-radius: 0.75rem;
  }

  .history-title {
    margin: 0 0 0.75rem;
    font-size: 0.85rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .history-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .history-item {
    padding: 0.5rem 1rem;
    background: var(--color-card);
    border: 1px solid var(--color-card-border);
    border-radius: 2rem;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .history-item:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }

  .app-footer {
    padding: 1rem;
    text-align: center;
    background: var(--color-bg-dark);
    border-top: 1px solid var(--color-card-border);
  }

  .app-footer p {
    margin: 0;
    font-size: 0.85rem;
    color: var(--color-text-light);
  }

  @media (max-width: 600px) {
    .header-content {
      flex-direction: column;
      gap: 1rem;
      align-items: flex-start;
    }

    .app-title {
      font-size: 1.5rem;
    }
  }
</style>
