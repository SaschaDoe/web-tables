<script lang="ts">
  import { language } from '$lib/i18n';

  function toggle() {
    language.toggle();
  }
</script>

<button class="language-toggle" onclick={toggle} title="Switch language / Sprache wechseln">
  <span class="flag" class:active={$language === 'de'}>🇩🇪</span>
  <span class="separator">/</span>
  <span class="flag" class:active={$language === 'en'}>🇬🇧</span>
</button>

<style>
  .language-toggle {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem 0.75rem;
    background: var(--color-card);
    border: 2px solid var(--color-card-border);
    border-radius: 2rem;
    cursor: pointer;
    font-size: 1.25rem;
    transition: all 0.2s ease;
  }

  .language-toggle:hover {
    border-color: var(--color-primary);
    transform: scale(1.05);
  }

  .flag {
    opacity: 0.4;
    transition: opacity 0.2s ease;
  }

  .flag.active {
    opacity: 1;
  }

  .separator {
    color: var(--color-text-light);
    font-size: 0.875rem;
  }
</style>
