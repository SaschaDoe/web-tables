<script lang="ts">
  import '../app.css';
  import favicon from '$lib/assets/favicon.svg';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Fabel-Generator | Kindergeschichten & Fabeln</title>
  <meta name="description" content="Generiere zufällige Charaktere, Orte und Abenteuer für Fabel-Rollenspiele und Kindergeschichten" />
</svelte:head>

{@render children()}
