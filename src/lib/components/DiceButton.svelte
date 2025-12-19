<script lang="ts">
  interface Props {
    onclick: () => void;
    label?: string;
    variant?: 'primary' | 'secondary' | 'accent' | 'outline';
    size?: 'normal' | 'large' | 'small';
    disabled?: boolean;
  }

  let {
    onclick,
    label = 'Würfeln',
    variant = 'primary',
    size = 'normal',
    disabled = false
  }: Props = $props();

  let rolling = $state(false);

  function handleClick() {
    if (disabled || rolling) return;

    rolling = true;
    setTimeout(() => {
      rolling = false;
    }, 500);

    onclick();
  }
</script>

<button
  class="dice-button btn btn-{variant}"
  class:btn-large={size === 'large'}
  class:btn-small={size === 'small'}
  onclick={handleClick}
  {disabled}
>
  <span class="dice-icon" class:rolling>🎲</span>
  <span class="dice-label">{label}</span>
</button>

<style>
  .dice-button {
    position: relative;
    overflow: hidden;
  }

  .dice-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  .dice-icon {
    display: inline-block;
    font-size: 1.2em;
    transition: transform var(--transition-fast);
  }

  .dice-icon.rolling {
    animation: roll 0.5s ease-out;
  }

  @keyframes roll {
    0% { transform: rotate(0deg) scale(1); }
    25% { transform: rotate(90deg) scale(1.1); }
    50% { transform: rotate(180deg) scale(1); }
    75% { transform: rotate(270deg) scale(1.1); }
    100% { transform: rotate(360deg) scale(1); }
  }

  .dice-label {
    margin-left: var(--spacing-xs);
  }
</style>
