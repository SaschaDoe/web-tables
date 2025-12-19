<script lang="ts">
  import type { Tab, TabId } from '$lib/types';

  interface Props {
    tabs: Tab[];
    activeTab: TabId;
    onTabChange: (tabId: TabId) => void;
  }

  let { tabs, activeTab, onTabChange }: Props = $props();
</script>

<nav class="tab-nav">
  {#each tabs as tab}
    <button
      class="tab-button"
      class:active={activeTab === tab.id}
      onclick={() => onTabChange(tab.id)}
    >
      <span class="tab-emoji">{tab.emoji}</span>
      <span class="tab-name">{tab.name}</span>
    </button>
  {/each}
</nav>

<style>
  .tab-nav {
    display: flex;
    gap: var(--spacing-xs);
    background: var(--color-bg-dark);
    padding: var(--spacing-xs);
    border-radius: var(--radius-lg);
    margin-bottom: var(--spacing-xl);
    flex-wrap: wrap;
  }

  .tab-button {
    flex: 1;
    min-width: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    background: transparent;
    border: 2px solid transparent;
    border-radius: var(--radius-md);
    font-family: var(--font-body);
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--color-text-light);
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .tab-button:hover {
    background: var(--color-card);
    color: var(--color-primary);
  }

  .tab-button.active {
    background: var(--color-card);
    border-color: var(--color-primary);
    color: var(--color-primary);
    box-shadow: var(--shadow-sm);
  }

  .tab-emoji {
    font-size: 1.2em;
  }

  .tab-name {
    white-space: nowrap;
  }

  @media (max-width: 500px) {
    .tab-button {
      min-width: 0;
      flex: 1 1 45%;
    }

    .tab-name {
      display: none;
    }

    .tab-emoji {
      font-size: 1.5em;
    }
  }
</style>
