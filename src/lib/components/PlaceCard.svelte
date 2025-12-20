<script lang="ts">
  import type { Place } from '$lib/types';
  import { language, t } from '$lib/i18n';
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
      <h3 class="card-title">{place.biome.name[$language]}</h3>
      <span class="card-subtitle">{place.type[$language]}</span>
    </div>
  </header>

  <div class="card-body">
    <div class="card-section">
      <h4 class="section-title">{t('labels.feature', $language)}</h4>
      <p class="feature-text">🌟 {place.feature[$language]}</p>
    </div>

    <div class="card-section">
      <h4 class="section-title">{t('labels.atmosphere', $language)}</h4>
      <p class="atmosphere-text">🌈 {place.atmosphere[$language]}</p>
    </div>

    <div class="card-section">
      <h4 class="section-title">{t('labels.secret', $language)}</h4>
      <Spoiler>
        <p class="secret-text">{place.secret[$language]}</p>
      </Spoiler>
    </div>
  </div>
</article>

<style>
  .place-card {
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
    color: var(--color-secondary);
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

  .feature-text,
  .atmosphere-text,
  .secret-text {
    margin: 0;
    line-height: 1.5;
  }
</style>
