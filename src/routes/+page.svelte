<script lang="ts">
  import CollectionTree from '$lib/components/CollectionTree.svelte';
  import TagFilter from '$lib/components/TagFilter.svelte';

  export let data;
</script>

<section class="home-grid">
  <div class="panel">
    <h1>Collections</h1>
    <p>Start at a top-level project and drill down to sub-collections with annotated papers.</p>
    <CollectionTree nodes={data.collections} />
  </div>

  <TagFilter tags={data.tags} />
</section>

<style>
  .home-grid {
    display: grid;
    gap: 1rem;
  }

  .panel {
    background: white;
    border: 1px solid #d8e0fb;
    border-radius: 14px;
    padding: 1rem;
  }

  h1 {
    margin: 0;
    font-size: 1.25rem;
  }

  p {
    margin: 0.5rem 0 1rem;
    color: #4f5d85;
  }
</style>
