<script lang="ts">
  import type { Character } from '$lib/types';
  import Spoiler from './Spoiler.svelte';

  interface Props {
    character: Character;
  }

  let { character }: Props = $props();

  const animalDisplay = $derived(
    character.isHybrid
      ? `${character.animals[0].emoji}${character.animals[1].emoji} ${character.animals[0].name}-${character.animals[1].name}`
      : `${character.animals[0].emoji} ${character.animals[0].name}`
  );

  const hybridLabel = $derived(character.isHybrid ? ' (Hybrid)' : '');
</script>

<article class="card character-card">
  <header class="card-header">
    <span class="character-emoji emoji-large">
      {#each character.animals as animal}
        {animal.emoji}
      {/each}
    </span>
    <div>
      <h3 class="card-title">
        {#if character.isHybrid}
          {character.animals[0].name}-{character.animals[1].name}
        {:else}
          {character.animals[0].name}
        {/if}
      </h3>
      {#if character.isHybrid}
        <span class="hybrid-badge">Hybrid</span>
      {/if}
    </div>
  </header>

  <div class="card-body">
    <div class="labeled-section">
      <span class="label">Eigenschaften</span>
      <div class="tags">
        {#each character.personalities as trait}
          <span class="tag tag-primary">{trait}</span>
        {/each}
      </div>
    </div>

    <div class="labeled-section">
      <span class="label">Rolle</span>
      <p class="role-text">🎭 {character.role}</p>
    </div>

    <div class="labeled-section">
      <span class="label">Besondere Fähigkeit</span>
      <p class="ability-text">✨ {character.ability}</p>
    </div>

    <div class="labeled-section">
      <span class="label">Motivation</span>
      <p class="motivation-text">🎯 {character.motivation}</p>
    </div>

    <Spoiler label="🤫 Geheimnis aufdecken">
      <p class="secret-text">{character.secret}</p>
    </Spoiler>
  </div>
</article>

<style>
  .character-card {
    --card-accent: var(--color-primary);
  }

  .character-card::before {
    background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  }

  .character-emoji {
    line-height: 1;
  }

  .hybrid-badge {
    display: inline-block;
    padding: 2px 8px;
    background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
    color: white;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    border-radius: var(--radius-sm);
    letter-spacing: 0.05em;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xs);
  }

  .role-text,
  .ability-text,
  .motivation-text {
    font-size: 0.95rem;
    line-height: 1.5;
  }

  .ability-text {
    color: var(--color-magic);
    font-style: italic;
  }

  .secret-text {
    color: var(--color-secret);
    font-weight: 500;
  }
</style>
