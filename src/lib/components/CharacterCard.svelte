<script lang="ts">
  import type { Character } from '$lib/types';
  import { language, t } from '$lib/i18n';
  import { getCharacterName, getCharacterEmoji } from '$lib/generators';
  import Spoiler from './Spoiler.svelte';

  interface Props {
    character: Character;
  }

  let { character }: Props = $props();

  const name = $derived(getCharacterName(character, $language));
  const emoji = $derived(getCharacterEmoji(character));
  const hybridLabel = $derived(character.isHybrid ? ` (${t('labels.hybrid', $language)})` : '');
</script>

<article class="card character-card">
  <header class="card-header">
    <span class="animal-emoji emoji-large">{emoji}</span>
    <div>
      <h3 class="card-title">{name}{hybridLabel}</h3>
      <span class="card-subtitle">{character.role[$language]}</span>
    </div>
  </header>

  <div class="card-body">
    <div class="card-section">
      <h4 class="section-title">{t('labels.personality', $language)}</h4>
      <div class="trait-list">
        {#each character.personalities as trait}
          <span class="trait">{trait[$language]}</span>
        {/each}
      </div>
    </div>

    <div class="card-section">
      <h4 class="section-title">{t('labels.ability', $language)}</h4>
      <p class="ability-text">✨ {character.ability[$language]}</p>
    </div>

    <div class="card-section">
      <h4 class="section-title">{t('labels.motivation', $language)}</h4>
      <p class="motivation-text">🎯 {character.motivation[$language]}</p>
    </div>

    <div class="card-section">
      <h4 class="section-title">{t('labels.secret', $language)}</h4>
      <Spoiler>
        <p class="secret-text">{character.secret[$language]}</p>
      </Spoiler>
    </div>
  </div>
</article>

<style>
  .character-card {
    background: var(--color-card);
    border: 2px solid var(--color-card-border);
    border-radius: 1rem;
    padding: 1.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-bg-dark);
  }

  .emoji-large {
    font-size: 3rem;
  }

  .card-title {
    margin: 0;
    font-size: 1.5rem;
    color: var(--color-primary);
    font-family: var(--font-display);
  }

  .card-subtitle {
    color: var(--color-text-light);
    font-size: 0.9rem;
  }

  .card-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .card-section {
    padding: 0.75rem;
    background: var(--color-bg);
    border-radius: 0.5rem;
  }

  .section-title {
    margin: 0 0 0.5rem;
    font-size: 0.85rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .trait-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .trait {
    padding: 0.25rem 0.75rem;
    background: var(--color-secondary);
    color: white;
    border-radius: 1rem;
    font-size: 0.85rem;
  }

  .ability-text,
  .motivation-text,
  .secret-text {
    margin: 0;
    line-height: 1.5;
  }
</style>
