<script lang="ts">
  import type { PlotHook } from '$lib/types';

  interface Props {
    plotHook: PlotHook;
  }

  let { plotHook }: Props = $props();

  const protagonistName = $derived(
    plotHook.protagonist.isHybrid
      ? `${plotHook.protagonist.animals[0].name}-${plotHook.protagonist.animals[1].name}`
      : plotHook.protagonist.animals[0].name
  );

  const protagonistEmoji = $derived(
    plotHook.protagonist.animals.map(a => a.emoji).join('')
  );

  const npcName = $derived(
    plotHook.involvedNPC.isHybrid
      ? `${plotHook.involvedNPC.animals[0].name}-${plotHook.involvedNPC.animals[1].name}`
      : plotHook.involvedNPC.animals[0].name
  );

  const npcEmoji = $derived(
    plotHook.involvedNPC.animals.map(a => a.emoji).join('')
  );
</script>

<article class="card plot-hook-card">
  <header class="card-header">
    <span class="plot-emoji emoji-large">📜</span>
    <h3 class="card-title">Abenteuer-Aufhänger</h3>
  </header>

  <div class="card-body">
    <div class="summary-box">
      <p class="summary-text">{plotHook.summary}</p>
    </div>

    <div class="separator"></div>

    <div class="details-grid">
      <div class="detail-item protagonist">
        <span class="detail-icon">{protagonistEmoji}</span>
        <div class="detail-content">
          <span class="label">Held</span>
          <strong>{protagonistName}</strong>
          <span class="detail-meta">
            {plotHook.protagonist.personalities.join(', ')} • {plotHook.protagonist.role}
          </span>
        </div>
      </div>

      <div class="detail-item location">
        <span class="detail-icon">{plotHook.location.biome.emoji}</span>
        <div class="detail-content">
          <span class="label">Ort</span>
          <strong>{plotHook.location.biome.name}</strong>
          <span class="detail-meta">{plotHook.location.type}</span>
        </div>
      </div>

      <div class="detail-item conflict">
        <span class="detail-icon">⚔️</span>
        <div class="detail-content">
          <span class="label">Problem</span>
          <span class="detail-text">{plotHook.conflict}</span>
        </div>
      </div>

      <div class="detail-item complication">
        <span class="detail-icon">😰</span>
        <div class="detail-content">
          <span class="label">Komplikation</span>
          <span class="detail-text">{plotHook.complication}</span>
        </div>
      </div>

      <div class="detail-item npc">
        <span class="detail-icon">{npcEmoji}</span>
        <div class="detail-content">
          <span class="label">Wichtiger NPC</span>
          <strong>{npcName}</strong>
          <span class="detail-meta">
            {plotHook.involvedNPC.personalities.join(', ')} • {plotHook.involvedNPC.role}
          </span>
        </div>
      </div>
    </div>
  </div>
</article>

<style>
  .plot-hook-card {
    --card-accent: var(--color-accent);
  }

  .plot-hook-card::before {
    background: linear-gradient(90deg, var(--color-accent), var(--color-primary), var(--color-secondary));
  }

  .summary-box {
    padding: var(--spacing-md);
    background: linear-gradient(135deg, rgba(218, 165, 32, 0.1), rgba(139, 69, 19, 0.05));
    border-left: 4px solid var(--color-accent);
    border-radius: var(--radius-sm);
  }

  .summary-text {
    font-size: 1.05rem;
    line-height: 1.6;
    color: var(--color-text);
    font-style: italic;
  }

  .details-grid {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .detail-item {
    display: flex;
    gap: var(--spacing-md);
    align-items: flex-start;
    padding: var(--spacing-sm);
    background: var(--color-bg);
    border-radius: var(--radius-sm);
  }

  .detail-icon {
    font-size: 1.5rem;
    line-height: 1;
    flex-shrink: 0;
  }

  .detail-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .detail-content .label {
    font-size: 0.7rem;
  }

  .detail-content strong {
    color: var(--color-primary);
    font-size: 0.95rem;
  }

  .detail-meta {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  .detail-text {
    font-size: 0.9rem;
    color: var(--color-text-light);
  }

  .protagonist {
    border-left: 3px solid var(--color-primary);
  }

  .location {
    border-left: 3px solid var(--color-secondary);
  }

  .conflict {
    border-left: 3px solid var(--color-danger);
  }

  .complication {
    border-left: 3px solid var(--color-accent);
  }

  .npc {
    border-left: 3px solid var(--color-magic);
  }
</style>
