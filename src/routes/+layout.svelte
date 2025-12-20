<script lang="ts">
  import '../app.css';
  import favicon from '$lib/assets/favicon.svg';
  import { language, t } from '$lib/i18n';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>{t('title', $language)} | {t('subtitle', $language)}</title>
  <meta name="description" content={t('description', $language)} />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#8B4513" />
</svelte:head>

{@render children()}
