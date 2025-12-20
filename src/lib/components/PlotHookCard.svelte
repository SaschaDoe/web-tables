<script lang="ts">
  import type { PlotHook } from '$lib/types';
  import { language, t } from '$lib/i18n';
  import { getCharacterName, getCharacterEmoji, buildPlotSummary } from '$lib/generators';

  interface Props {
    plotHook: PlotHook;
  }

  let { plotHook }: Props = $props();

  const protagonistName = $derived(getCharacterName(plotHook.protagonist, $language));
  const protagonistEmoji = $derived(getCharacterEmoji(plotHook.protagonist));
  const npcName = $derived(getCharacterName(plotHook.involvedNPC, $language));
  const npcEmoji = $derived(getCharacterEmoji(plotHook.involvedNPC));
  const summary = $derived(buildPlotSummary(plotHook, $language));
</script>

<article class="card plot-hook-card">
  <header class="card-header">
    <span class="hook-icon">📜</span>
    <h3 class="card-title">Plot Hook</h3>
  </header>

  <div class="card-body">
    <!-- Summary -->
    <div class="summary-section">
      <h4 class="section-title">{t('labels.summary', $language)}</h4>
      <p class="summary-text">{summary}</p>
    </div>

    <!-- Details Grid -->
    <div class="details-grid">
      <!-- Protagonist -->
      <div class="detail-box protagonist">
        <h4 class="detail-title">{t('labels.protagonist', $language)}</h4>
        <div class="character-preview">
          <span class="emoji">{protagonistEmoji}</span>
          <div>
            <strong>{protagonistName}</strong>
            <span class="role">{plotHook.protagonist.role[$language]}</span>
          </div>
        </div>
        <div class="traits">
          {#each plotHook.protagonist.personalities as trait}
            <span class="trait">{trait[$language]}</span>
          {/each}
        </div>
      </div>

      <!-- Location -->
      <div class="detail-box location">
        <h4 class="detail-title">{t('labels.location', $language)}</h4>
        <div class="location-preview">
          <span class="emoji">{plotHook.location.biome.emoji}</span>
          <div>
            <strong>{plotHook.location.biome.name[$language]}</strong>
            <span class="type">{plotHook.location.type[$language]}</span>
          </div>
        </div>
        <p class="atmosphere">{plotHook.location.atmosphere[$language]}</p>
      </div>

      <!-- Involved NPC -->
      <div class="detail-box npc">
        <h4 class="detail-title">{t('labels.involvedNPC', $language)}</h4>
        <div class="character-preview">
          <span class="emoji">{npcEmoji}</span>
          <div>
            <strong>{npcName}</strong>
            <span class="role">{plotHook.involvedNPC.role[$language]}</span>
          </div>
        </div>
        <div class="traits">
          {#each plotHook.involvedNPC.personalities as trait}
            <span class="trait">{trait[$language]}</span>
          {/each}
        </div>
      </div>
    </div>

    <!-- Conflict & Complication -->
    <div class="conflict-section">
      <div class="conflict-box">
        <h4 class="section-title">⚔️ {t('labels.conflict', $language)}</h4>
        <p>{plotHook.conflict[$language]}</p>
      </div>
      <div class="complication-box">
        <h4 class="section-title">🌀 {t('labels.complication', $language)}</h4>
        <p>{plotHook.complication[$language]}</p>
      </div>
    </div>
  </div>
</article>

<style>
  .plot-hook-card {
    background: var(--color-card);
    border: 2px solid var(--color-accent);
    border-radius: 1rem;
    padding: 1.5rem;
    box-shadow: 0 4px 16px rgba(218, 165, 32, 0.15);
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-bg-dark);
  }

  .hook-icon {
    font-size: 2rem;
  }

  .card-title {
    margin: 0;
    font-size: 1.5rem;
    color: var(--color-accent);
    font-family: var(--font-display);
  }

  .card-body {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .summary-section {
    padding: 1rem;
    background: linear-gradient(135deg, rgba(218, 165, 32, 0.1) 0%, rgba(218, 165, 32, 0.05) 100%);
    border-radius: 0.5rem;
    border-left: 4px solid var(--color-accent);
  }

  .section-title {
    margin: 0 0 0.5rem;
    font-size: 0.85rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .summary-text {
    margin: 0;
    line-height: 1.6;
    font-size: 1.05rem;
  }

  .details-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
  }

  .detail-box {
    padding: 1rem;
    background: var(--color-bg);
    border-radius: 0.5rem;
  }

  .detail-box.protagonist {
    border-left: 3px solid var(--color-primary);
  }

  .detail-box.location {
    border-left: 3px solid var(--color-secondary);
  }

  .detail-box.npc {
    border-left: 3px solid var(--color-accent);
  }

  .detail-title {
    margin: 0 0 0.75rem;
    font-size: 0.8rem;
    color: var(--color-text-light);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .character-preview,
  .location-preview {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }

  .emoji {
    font-size: 2rem;
  }

  .role,
  .type {
    display: block;
    font-size: 0.85rem;
    color: var(--color-text-light);
  }

  .traits {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin-top: 0.5rem;
  }

  .trait {
    padding: 0.15rem 0.5rem;
    background: var(--color-card);
    border-radius: 1rem;
    font-size: 0.75rem;
    color: var(--color-text-light);
  }

  .atmosphere {
    margin: 0.5rem 0 0;
    font-size: 0.9rem;
    font-style: italic;
    color: var(--color-text-light);
  }

  .conflict-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  @media (max-width: 600px) {
    .conflict-section {
      grid-template-columns: 1fr;
    }
  }

  .conflict-box,
  .complication-box {
    padding: 1rem;
    background: var(--color-bg);
    border-radius: 0.5rem;
  }

  .conflict-box p,
  .complication-box p {
    margin: 0;
    line-height: 1.5;
  }
</style>
