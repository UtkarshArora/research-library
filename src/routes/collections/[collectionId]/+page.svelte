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

<a href="/" class="back">← All collections</a>

<section class="header">
  <h1>{data.collection.name}</h1>
  <p>{data.collection.description}</p>
</section>

{#if data.subCollections.length}
  <section class="subcollections">
    <h2>Sub-collections</h2>
    <ul>
      {#each data.subCollections as child}
        <li>
          <a href={`/collections/${data.collection.id}/${child.id}`}>{child.name}</a>
          <p>{child.description}</p>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<TagFilter tags={data.tags} />

<section class="paper-list">
  <h2>Papers in this collection</h2>
  {#if data.papers.length === 0}
    <p>No papers yet.</p>
  {:else}
    {#each data.papers as paper (paper.id)}
      <PaperCard {paper} />
    {/each}
  {/if}
</section>

<style>
  .back {
    color: #2b46cc;
    text-decoration: none;
    font-weight: 600;
  }

  .back:hover {
    text-decoration: underline;
  }

  .header {
    margin: 0.7rem 0 1rem;
  }

  h1,
  h2 {
    margin: 0;
  }

  .header p,
  .subcollections p {
    margin: 0.35rem 0 0;
    color: #4a577f;
  }

  .subcollections {
    margin-bottom: 1rem;
    border: 1px solid #d8e1fb;
    background: white;
    border-radius: 12px;
    padding: 0.8rem;
  }

  .subcollections ul {
    list-style: none;
    margin: 0.7rem 0 0;
    padding: 0;
    display: grid;
    gap: 0.65rem;
  }

  .subcollections li {
    border-left: 2px solid #d8dff7;
    padding-left: 0.7rem;
  }

  .subcollections a {
    text-decoration: none;
    font-weight: 700;
    color: #1c2f8d;
  }

  .subcollections a:hover {
    text-decoration: underline;
  }

  .paper-list {
    margin-top: 1rem;
    display: grid;
    gap: 0.75rem;
  }
</style>
