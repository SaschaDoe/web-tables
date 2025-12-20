<script lang="ts">
  import type { Tab, TabId } from '$lib/types';
  import { language, t } from '$lib/i18n';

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
      <span class="tab-name">{t(tab.nameKey, $language)}</span>
    </button>
  {/each}
</nav>

<style>
  .tab-nav {
    display: flex;
    gap: 0.5rem;
    padding: 0.5rem;
    background: var(--color-bg-dark);
    border-radius: 1rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .tab-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    background: transparent;
    border: 2px solid transparent;
    border-radius: 0.75rem;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    color: var(--color-text-light);
    transition: all 0.2s ease;
  }

  .tab-button:hover {
    background: var(--color-card);
    color: var(--color-text);
  }

  .tab-button.active {
    background: var(--color-card);
    border-color: var(--color-primary);
    color: var(--color-primary);
    box-shadow: 0 2px 8px rgba(139, 69, 19, 0.15);
  }

  .tab-emoji {
    font-size: 1.25rem;
  }

  .tab-name {
    font-family: var(--font-display);
  }

  @media (max-width: 600px) {
    .tab-button {
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
    }

    .tab-name {
      display: none;
    }

    .tab-emoji {
      font-size: 1.5rem;
    }
  }
</style>
