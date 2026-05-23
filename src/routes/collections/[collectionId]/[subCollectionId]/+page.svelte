<script lang="ts">
  import { onMount } from 'svelte';
  import PaperCard from '$lib/components/PaperCard.svelte';
  import TagFilter from '$lib/components/TagFilter.svelte';
  import { initAnnotations } from '$lib/stores/annotationStore';

  export let data;

  onMount(() => {
    initAnnotations(data.initialAnnotations);
  });
</script>

<nav class="crumbs">
  <a href="/">Collections</a>
  <span>/</span>
  <a href={`/collections/${data.collection.id}`}>{data.collection.name}</a>
  <span>/</span>
  <strong>{data.subCollection.name}</strong>
</nav>

<section class="header">
  <h1>{data.subCollection.name}</h1>
  <p>{data.subCollection.description}</p>
</section>

<TagFilter tags={data.tags} />

<section class="paper-list">
  {#if data.papers.length === 0}
    <p>No papers in this sub-collection yet.</p>
  {:else}
    {#each data.papers as paper (paper.id)}
      <PaperCard {paper} />
    {/each}
  {/if}
</section>

<style>
  .crumbs {
    display: flex;
    gap: 0.45rem;
    align-items: center;
    font-size: 0.9rem;
    margin-bottom: 0.7rem;
  }

  .crumbs a {
    color: #2b45bf;
    text-decoration: none;
  }

  .crumbs a:hover {
    text-decoration: underline;
  }

  .header {
    margin-bottom: 1rem;
  }

  h1 {
    margin: 0;
  }

  p {
    margin: 0.4rem 0 0;
    color: #4d5b83;
  }

  .paper-list {
    margin-top: 1rem;
    display: grid;
    gap: 0.75rem;
  }
</style>
