<script lang="ts">
  import { fly, slide } from 'svelte/transition';
  import { addAnnotation, annotationStore, deleteAnnotation } from '$lib/stores/annotationStore';
  import { selectedTags } from '$lib/stores/tagStore';
  import type { Paper } from '$lib/types/models';

  export let paper: Paper;

  let noteDraft = '';
  let showAnnotations = false;

  $: paperAnnotations = $annotationStore[paper.id] ?? [];
  $: passesTagFilter =
    $selectedTags.length === 0 || $selectedTags.every((tag) => paper.tags.includes(tag));

  const submitAnnotation = () => {
    addAnnotation(paper.id, noteDraft);
    noteDraft = '';
    showAnnotations = true;
  };
</script>

{#if passesTagFilter}
  <article class="paper" in:fly={{ y: 8, duration: 220 }}>
    <header>
      <h3>{paper.title}</h3>
      <p class="meta">{paper.authors.join(', ')} · {paper.year} · {paper.venue}</p>
    </header>

    <p class="abstract">{paper.abstract}</p>

    <div class="tags">
      {#each paper.tags as tag}
        <span>{tag}</span>
      {/each}
    </div>

    <div class="actions">
      <a href={paper.url} target="_blank" rel="noreferrer">Open paper</a>
      <button type="button" on:click={() => (showAnnotations = !showAnnotations)}>
        {showAnnotations ? 'Hide notes' : 'Show notes'} ({paperAnnotations.length})
      </button>
    </div>

    {#if showAnnotations}
      <section class="annotations" transition:slide>
        <label for={`annotation-${paper.id}`}>Inline annotation</label>
        <textarea
          id={`annotation-${paper.id}`}
          bind:value={noteDraft}
          rows="3"
          placeholder="Add a takeaway, critique, or method note"
        ></textarea>
        <button type="button" class="save" on:click={submitAnnotation}>Save note</button>

        <ul>
          {#each paperAnnotations as annotation (annotation.id)}
            <li>
              <p>{annotation.text}</p>
              <button type="button" on:click={() => deleteAnnotation(paper.id, annotation.id)}>
                Delete
              </button>
            </li>
          {/each}
        </ul>
      </section>
    {/if}
  </article>
{/if}

<style>
  .paper {
    border: 1px solid #d6def6;
    border-radius: 12px;
    padding: 1rem;
    background: white;
  }

  h3 {
    margin: 0;
    line-height: 1.3;
  }

  .meta {
    margin: 0.3rem 0 0;
    color: #546188;
    font-size: 0.9rem;
  }

  .abstract {
    margin: 0.9rem 0;
    color: #1f2440;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .tags span {
    font-size: 0.78rem;
    padding: 0.23rem 0.62rem;
    border-radius: 999px;
    background: #eef2ff;
    color: #3d4ca8;
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.85rem;
  }

  .actions a {
    color: #2742c4;
    font-weight: 600;
    text-decoration: none;
  }

  .actions a:hover {
    text-decoration: underline;
  }

  .actions button,
  .save,
  li button {
    border: 1px solid #c2cff8;
    background: #f3f6ff;
    padding: 0.38rem 0.75rem;
    border-radius: 8px;
    cursor: pointer;
  }

  .annotations {
    margin-top: 0.8rem;
    padding-top: 0.7rem;
    border-top: 1px solid #e5eafb;
  }

  label {
    display: block;
    font-size: 0.85rem;
    color: #42507b;
    margin-bottom: 0.4rem;
  }

  textarea {
    width: 100%;
    border: 1px solid #ccd5f6;
    border-radius: 8px;
    padding: 0.5rem;
    font: inherit;
    resize: vertical;
  }

  .save {
    margin-top: 0.55rem;
  }

  ul {
    margin: 0.9rem 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.6rem;
  }

  li {
    border: 1px solid #e2e7fb;
    border-radius: 10px;
    padding: 0.6rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  li p {
    margin: 0;
    font-size: 0.9rem;
  }
</style>
