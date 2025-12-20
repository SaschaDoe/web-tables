<script lang="ts">
  import type { Snippet } from 'svelte';
  import { language, t } from '$lib/i18n';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  let revealed = $state(false);

  function toggle() {
    revealed = !revealed;
  }
</script>

<div class="spoiler-container">
  {#if !revealed}
    <button class="spoiler-cover" onclick={toggle}>
      {t('buttons.revealSecret', $language)}
    </button>
  {:else}
    <div class="spoiler-content">
      {@render children()}
      <button class="spoiler-hide" onclick={toggle}>
        {t('buttons.hideSecret', $language)}
      </button>
    </div>
  {/if}
</div>

<style>
  .spoiler-container {
    margin: 0.5rem 0;
  }

  .spoiler-cover {
    width: 100%;
    padding: 0.75rem 1rem;
    background: linear-gradient(135deg, #2c1810 0%, #4a2c2a 100%);
    border: 2px dashed var(--color-accent);
    border-radius: 0.5rem;
    color: var(--color-accent);
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .spoiler-cover:hover {
    background: linear-gradient(135deg, #3d2418 0%, #5a3c3a 100%);
    transform: scale(1.02);
  }

  .spoiler-content {
    padding: 0.75rem;
    background: linear-gradient(135deg, rgba(218, 165, 32, 0.1) 0%, rgba(218, 165, 32, 0.05) 100%);
    border: 1px solid var(--color-accent);
    border-radius: 0.5rem;
    animation: reveal 0.3s ease;
  }

  .spoiler-hide {
    display: block;
    margin-top: 0.5rem;
    padding: 0.25rem 0.5rem;
    background: transparent;
    border: 1px solid var(--color-text-light);
    border-radius: 0.25rem;
    color: var(--color-text-light);
    font-size: 0.75rem;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.2s ease;
  }

  .spoiler-hide:hover {
    opacity: 1;
  }

  @keyframes reveal {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
