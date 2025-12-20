<script lang="ts">
  import { language, t } from '$lib/i18n';

  interface Props {
    onclick: () => void;
    labelKey?: string;
    variant?: 'primary' | 'secondary' | 'accent' | 'outline';
    size?: 'normal' | 'large' | 'small';
    disabled?: boolean;
  }

  let {
    onclick,
    labelKey = 'buttons.roll',
    variant = 'primary',
    size = 'normal',
    disabled = false
  }: Props = $props();

  let rolling = $state(false);

  function handleClick() {
    if (disabled || rolling) return;

    rolling = true;
    setTimeout(() => {
      onclick();
      rolling = false;
    }, 300);
  }
</script>

<button
  class="dice-button {variant} {size}"
  class:rolling
  onclick={handleClick}
  {disabled}
>
  <span class="dice" class:rolling>🎲</span>
  <span class="label">{t(labelKey, $language)}</span>
</button>

<style>
  .dice-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 600;
    font-family: var(--font-display);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .dice-button.primary {
    background: var(--color-primary);
    color: white;
  }

  .dice-button.primary:hover:not(:disabled) {
    background: var(--color-primary-light);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
  }

  .dice-button.secondary {
    background: var(--color-secondary);
    color: white;
  }

  .dice-button.secondary:hover:not(:disabled) {
    background: var(--color-secondary-light);
    transform: translateY(-2px);
  }

  .dice-button.accent {
    background: var(--color-accent);
    color: var(--color-text);
  }

  .dice-button.accent:hover:not(:disabled) {
    background: var(--color-accent-light);
    transform: translateY(-2px);
  }

  .dice-button.outline {
    background: transparent;
    border: 2px solid var(--color-primary);
    color: var(--color-primary);
  }

  .dice-button.outline:hover:not(:disabled) {
    background: var(--color-primary);
    color: white;
  }

  .dice-button.large {
    padding: 1rem 2rem;
    font-size: 1.25rem;
  }

  .dice-button.small {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }

  .dice-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .dice {
    font-size: 1.25em;
    display: inline-block;
    transition: transform 0.3s ease;
  }

  .dice.rolling {
    animation: roll 0.3s ease-in-out;
  }

  @keyframes roll {
    0% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(180deg) scale(1.2); }
    100% { transform: rotate(360deg) scale(1); }
  }
</style>
