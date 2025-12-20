<script lang="ts">
  import type { TableType, Animal, Biome, Bilingual } from '$lib/types';
  import { language, t } from '$lib/i18n';
  import {
    animals,
    personalities,
    abilities,
    secrets,
    motivations,
    roles,
    biomes,
    placeTypes,
    placeSecrets,
    atmospheres,
    conflicts,
    complications,
    tableInfos
  } from '$lib/data';
  import { randomItem } from '$lib/utils/random';
  import DiceButton from './DiceButton.svelte';

  interface Props {
    selectedTable: TableType;
    onTableSelect: (table: TableType) => void;
  }

  let { selectedTable, onTableSelect }: Props = $props();

  let randomResult = $state<string | null>(null);

  // Get data for selected table
  function getTableData(tableType: TableType): (Animal | Biome | Bilingual)[] {
    const tables: Record<TableType, (Animal | Biome | Bilingual)[]> = {
      animals,
      personalities,
      abilities,
      secrets,
      motivations,
      roles,
      biomes,
      placeTypes,
      placeSecrets,
      atmospheres,
      conflicts,
      complications
    };
    return tables[tableType];
  }

  // Format item for display
  function formatItem(item: Animal | Biome | Bilingual): string {
    if ('emoji' in item && 'name' in item && typeof item.name === 'object') {
      // Animal or Biome
      if ('traits' in item) {
        // Animal
        return `${item.emoji} ${item.name[$language]} (${item.traits.map(t => t[$language]).join(', ')})`;
      } else {
        // Biome
        return `${item.emoji} ${item.name[$language]}`;
      }
    }
    // Bilingual string
    return (item as Bilingual)[$language];
  }

  // Roll random from current table
  function rollRandom() {
    const data = getTableData(selectedTable);
    const item = randomItem(data);
    randomResult = formatItem(item);
  }

  // Group tables by category
  const characterTables = $derived(tableInfos.filter(t => t.category === 'character'));
  const placeTables = $derived(tableInfos.filter(t => t.category === 'place'));
  const plotTables = $derived(tableInfos.filter(t => t.category === 'plot'));

  // Current table info
  const currentTableInfo = $derived(tableInfos.find(t => t.id === selectedTable)!);
  const currentTableData = $derived(getTableData(selectedTable));
</script>

<div class="table-view">
  <!-- Table Selector -->
  <div class="table-selector">
    <h3 class="selector-title">{t('sections.selectTable', $language)}</h3>

    <div class="table-category">
      <h4 class="category-title">🦊 {t('sections.characterTables', $language)}</h4>
      <div class="table-buttons">
        {#each characterTables as table}
          <button
            class="table-button"
            class:active={selectedTable === table.id}
            onclick={() => { onTableSelect(table.id); randomResult = null; }}
          >
            <span class="table-emoji">{table.emoji}</span>
            <span class="table-name">{t(table.nameKey, $language)}</span>
          </button>
        {/each}
      </div>
    </div>

    <div class="table-category">
      <h4 class="category-title">🏞️ {t('sections.placeTables', $language)}</h4>
      <div class="table-buttons">
        {#each placeTables as table}
          <button
            class="table-button"
            class:active={selectedTable === table.id}
            onclick={() => { onTableSelect(table.id); randomResult = null; }}
          >
            <span class="table-emoji">{table.emoji}</span>
            <span class="table-name">{t(table.nameKey, $language)}</span>
          </button>
        {/each}
      </div>
    </div>

    <div class="table-category">
      <h4 class="category-title">📜 {t('sections.plotTables', $language)}</h4>
      <div class="table-buttons">
        {#each plotTables as table}
          <button
            class="table-button"
            class:active={selectedTable === table.id}
            onclick={() => { onTableSelect(table.id); randomResult = null; }}
          >
            <span class="table-emoji">{table.emoji}</span>
            <span class="table-name">{t(table.nameKey, $language)}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>

  <!-- Table Content -->
  <div class="table-content">
    <header class="content-header">
      <div class="header-info">
        <span class="header-emoji">{currentTableInfo.emoji}</span>
        <div>
          <h3 class="header-title">{t(currentTableInfo.nameKey, $language)}</h3>
          <p class="header-description">{t(currentTableInfo.descriptionKey, $language)}</p>
        </div>
      </div>
      <DiceButton onclick={rollRandom} />
    </header>

    {#if randomResult}
      <div class="random-result">
        <h4 class="result-title">{t('sections.randomResult', $language)}</h4>
        <p class="result-text">{randomResult}</p>
      </div>
    {/if}

    <div class="table-list">
      <h4 class="list-title">{t('sections.tableContent', $language)} ({currentTableData.length})</h4>
      <ul class="items-list">
        {#each currentTableData as item}
          <li class="list-item">{formatItem(item)}</li>
        {/each}
      </ul>
    </div>
  </div>
</div>

<style>
  .table-view {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 1.5rem;
  }

  @media (max-width: 800px) {
    .table-view {
      grid-template-columns: 1fr;
    }
  }

  .table-selector {
    background: var(--color-card);
    border: 2px solid var(--color-card-border);
    border-radius: 1rem;
    padding: 1rem;
  }

  .selector-title {
    margin: 0 0 1rem;
    font-size: 1rem;
    color: var(--color-text);
    font-family: var(--font-display);
  }

  .table-category {
    margin-bottom: 1rem;
  }

  .category-title {
    margin: 0 0 0.5rem;
    font-size: 0.8rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .table-buttons {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .table-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    background: transparent;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    text-align: left;
    transition: all 0.15s ease;
  }

  .table-button:hover {
    background: var(--color-bg);
  }

  .table-button.active {
    background: var(--color-primary);
    color: white;
  }

  .table-emoji {
    font-size: 1.25rem;
  }

  .table-name {
    font-size: 0.9rem;
  }

  .table-content {
    background: var(--color-card);
    border: 2px solid var(--color-card-border);
    border-radius: 1rem;
    padding: 1.5rem;
  }

  .content-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-bg-dark);
  }

  .header-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .header-emoji {
    font-size: 2.5rem;
  }

  .header-title {
    margin: 0;
    font-size: 1.25rem;
    color: var(--color-text);
    font-family: var(--font-display);
  }

  .header-description {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    color: var(--color-text-light);
  }

  .random-result {
    margin-bottom: 1.5rem;
    padding: 1rem;
    background: linear-gradient(135deg, rgba(218, 165, 32, 0.15) 0%, rgba(218, 165, 32, 0.05) 100%);
    border: 2px solid var(--color-accent);
    border-radius: 0.5rem;
    animation: pop-in 0.3s ease;
  }

  @keyframes pop-in {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .result-title {
    margin: 0 0 0.5rem;
    font-size: 0.8rem;
    color: var(--color-accent);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .result-text {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--color-text);
  }

  .list-title {
    margin: 0 0 0.75rem;
    font-size: 0.85rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .items-list {
    max-height: 400px;
    overflow-y: auto;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .list-item {
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--color-bg-dark);
    font-size: 0.95rem;
  }

  .list-item:last-child {
    border-bottom: none;
  }

  .list-item:hover {
    background: var(--color-bg);
  }
</style>
