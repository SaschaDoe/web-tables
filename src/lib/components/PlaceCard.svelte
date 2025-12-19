<script lang="ts">
  import type { Place } from '$lib/types';
  import Spoiler from './Spoiler.svelte';

  interface Props {
    place: Place;
  }

  let { place }: Props = $props();
</script>

<article class="card place-card">
  <header class="card-header">
    <span class="place-emoji emoji-large">{place.biome.emoji}</span>
    <div>
      <h3 class="card-title">{place.biome.name}</h3>
      <span class="place-type">{place.type}</span>
    </div>
  </header>

  <div class="card-body">
    <div class="labeled-section">
      <span class="label">Atmosphäre</span>
      <p class="atmosphere-text">🌙 {place.atmosphere}</p>
    </div>

    <div class="labeled-section">
      <span class="label">Besonderheit</span>
      <p class="feature-text">✨ {place.feature}</p>
    </div>

    <div class="biome-info">
      <span class="label">Typisch für {place.biome.name}</span>
      <p class="biome-atmosphere">{place.biome.atmosphere}</p>
    </div>

    <Spoiler label="🔮 Verborgenes Geheimnis entdecken">
      <p class="secret-text">{place.secret}</p>
    </Spoiler>
  </div>
</article>

<style>
  .place-card {
    --card-accent: var(--color-secondary);
  }

  .place-card::before {
    background: linear-gradient(90deg, var(--color-secondary), var(--color-accent));
  }

  .place-type {
    font-size: 0.9rem;
    color: var(--color-text-muted);
    font-style: italic;
  }

  .atmosphere-text {
    font-size: 0.95rem;
    color: var(--color-text-light);
  }

  .feature-text {
    font-size: 0.95rem;
    color: var(--color-magic);
    font-style: italic;
  }

  .biome-info {
    padding: var(--spacing-sm);
    background: var(--color-bg);
    border-radius: var(--radius-sm);
  }

  .biome-atmosphere {
    font-size: 0.85rem;
    color: var(--color-text-muted);
    margin-top: var(--spacing-xs);
  }

  .secret-text {
    color: var(--color-secret);
    font-weight: 500;
  }
</style>
