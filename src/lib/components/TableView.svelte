<script lang="ts">
  import type { TableType, Animal, Biome } from '$lib/types';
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
    tableType: TableType;
  }

  let { tableType }: Props = $props();

  let highlightedIndex = $state<number | null>(null);

  // Get table data based on type
  const tableData = $derived(getTableData(tableType));
  const tableInfo = $derived(tableInfos.find(t => t.id === tableType)!);

  function getTableData(type: TableType): (string | Animal | Biome)[] {
    switch (type) {
      case 'animals': return animals;
      case 'personalities': return personalities;
      case 'abilities': return abilities;
      case 'secrets': return secrets;
      case 'motivations': return motivations;
      case 'roles': return roles;
      case 'biomes': return biomes;
      case 'placeTypes': return placeTypes;
      case 'placeSecrets': return placeSecrets;
      case 'atmospheres': return atmospheres;
      case 'conflicts': return conflicts;
      case 'complications': return complications;
      default: return [];
    }
  }

  function isAnimal(item: unknown): item is Animal {
    return typeof item === 'object' && item !== null && 'emoji' in item && 'traits' in item;
  }

  function isBiome(item: unknown): item is Biome {
    return typeof item === 'object' && item !== null && 'features' in item && 'atmosphere' in item;
  }

  function rollRandom() {
    const randomIndex = Math.floor(Math.random() * tableData.length);
    highlightedIndex = randomIndex;

    // Scroll to the highlighted item
    setTimeout(() => {
      const element = document.querySelector(`[data-index="${randomIndex}"]`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }
</script>

<div class="table-view">
  <header class="table-header">
    <div class="table-info">
      <span class="table-emoji">{tableInfo.emoji}</span>
      <div>
        <h2 class="table-title">{tableInfo.name}</h2>
        <p class="table-description">{tableInfo.description}</p>
      </div>
    </div>
    <DiceButton onclick={rollRandom} label="Zufällig" size="small" variant="accent" />
  </header>

  <div class="table-content">
    <div class="table-count">{tableData.length} Einträge</div>

    <ul class="table-list">
      {#each tableData as item, index}
        <li
          class="table-item"
          class:highlighted={highlightedIndex === index}
          data-index={index}
        >
          {#if isAnimal(item)}
            <span class="item-emoji">{item.emoji}</span>
            <div class="item-content">
              <strong>{item.name}</strong>
              <span class="item-meta">{item.traits.join(', ')}</span>
            </div>
          {:else if isBiome(item)}
            <span class="item-emoji">{item.emoji}</span>
            <div class="item-content">
              <strong>{item.name}</strong>
              <span class="item-meta">{item.atmosphere}</span>
            </div>
          {:else}
            <span class="item-number">{index + 1}</span>
            <span class="item-text">{item}</span>
          {/if}
        </li>
      {/each}
    </ul>
  </div>
</div>

<style>
  .table-view {
    background: var(--color-card);
    border: 2px solid var(--color-card-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .table-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-md);
    padding: var(--spacing-md) var(--spacing-lg);
    background: var(--color-bg-dark);
    border-bottom: 2px solid var(--color-card-border);
    flex-wrap: wrap;
  }

  .table-info {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
  }

  .table-emoji {
    font-size: 2rem;
  }

  .table-title {
    font-size: 1.25rem;
    margin: 0;
  }

  .table-description {
    font-size: 0.85rem;
    color: var(--color-text-muted);
    margin: 0;
  }

  .table-content {
    padding: var(--spacing-md);
  }

  .table-count {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    margin-bottom: var(--spacing-sm);
    text-align: right;
  }

  .table-list {
    list-style: none;
    max-height: 400px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .table-item {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    background: var(--color-bg);
    border-radius: var(--radius-sm);
    transition: all var(--transition-fast);
  }

  .table-item:hover {
    background: var(--color-bg-dark);
  }

  .table-item.highlighted {
    background: linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(139, 69, 19, 0.1));
    border: 2px solid var(--color-accent);
    transform: scale(1.02);
    box-shadow: var(--shadow-md);
  }

  .item-emoji {
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  .item-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    background: var(--color-primary);
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .item-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .item-content strong {
    font-size: 0.95rem;
    color: var(--color-primary);
  }

  .item-meta {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  .item-text {
    font-size: 0.9rem;
  }
</style>
