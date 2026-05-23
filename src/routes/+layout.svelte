<script lang="ts">
  import { totalAnnotationCount } from '$lib/stores/annotationStore';
</script>

<svelte:head>
  <title>Research Library</title>
</svelte:head>

<div class="app-shell">
  <header>
    <a href="/">Research Library</a>
    <p>Nested projects, paper notes, and tag filtering in one lightweight workspace.</p>
    <small>Total inline notes: {$totalAnnotationCount}</small>
  </header>

  <main>
    <slot />
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: "Inter", "Avenir Next", system-ui, sans-serif;
    background: radial-gradient(circle at top right, #f3f6ff 0%, #edf2ff 42%, #f8faff 100%);
    color: #131726;
  }

  .app-shell {
    max-width: 980px;
    margin: 0 auto;
    padding: 1.2rem 1rem 2rem;
  }

  header {
    margin-bottom: 1.2rem;
    display: grid;
    gap: 0.35rem;
  }

  header a {
    font-weight: 800;
    letter-spacing: 0.01em;
    font-size: 1.45rem;
    color: #1f2f7c;
    text-decoration: none;
    width: fit-content;
  }

  header p {
    margin: 0;
    color: #465276;
  }

  small {
    color: #5b6792;
    font-weight: 600;
  }
</style>
