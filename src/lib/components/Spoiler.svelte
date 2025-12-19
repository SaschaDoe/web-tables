<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
    label?: string;
  }

  let { children, label = '🤫 Geheimnis aufdecken' }: Props = $props();

  let revealed = $state(false);

  function toggle() {
    revealed = !revealed;
  }
</script>

<div class="spoiler-container">
  {#if !revealed}
    <button class="spoiler-cover" onclick={toggle}>
      <span class="spoiler-label">{label}</span>
      <span class="spoiler-icon">👆</span>
    </button>
  {:else}
    <div class="spoiler-content" onclick={toggle} role="button" tabindex="0" onkeydown={(e) => e.key === 'Enter' && toggle()}>
      {@render children()}
      <span class="hide-hint">Klicken zum Verstecken</span>
    </div>
  {/if}
</div>

<style>
  .spoiler-container {
    margin: var(--spacing-sm) 0;
  }

  .spoiler-cover {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: var(--spacing-sm) var(--spacing-md);
    background: repeating-linear-gradient(
      45deg,
      rgba(156, 39, 176, 0.1),
      rgba(156, 39, 176, 0.1) 10px,
      rgba(156, 39, 176, 0.15) 10px,
      rgba(156, 39, 176, 0.15) 20px
    );
    border: 2px dashed var(--color-secret);
    border-radius: var(--radius-md);
    color: var(--color-secret);
    font-family: var(--font-body);
    font-size: 0.9rem;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .spoiler-cover:hover {
    background: rgba(156, 39, 176, 0.15);
    transform: scale(1.02);
  }

  .spoiler-icon {
    animation: point 1s ease-in-out infinite;
  }

  @keyframes point {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
  }

  .spoiler-content {
    padding: var(--spacing-md);
    background: rgba(156, 39, 176, 0.08);
    border: 2px solid var(--color-secret);
    border-radius: var(--radius-md);
    color: var(--color-text);
    cursor: pointer;
    position: relative;
    animation: fadeIn 0.3s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .hide-hint {
    display: block;
    margin-top: var(--spacing-sm);
    font-size: 0.75rem;
    color: var(--color-text-muted);
    text-align: right;
  }
</style>
