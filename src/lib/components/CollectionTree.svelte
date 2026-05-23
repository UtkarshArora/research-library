<script lang="ts">
  import { fade } from 'svelte/transition';
  import type { CollectionNode } from '$lib/types/models';

  export let nodes: CollectionNode[] = [];
  export let basePath = '/collections';
</script>

<ul class="tree">
  {#each nodes as node, i (node.id)}
    <li in:fade={{ delay: i * 60, duration: 200 }}>
      <a href={`${basePath}/${node.id}`} class="collection-link">{node.name}</a>
      <p>{node.description}</p>

      {#if node.children.length}
        <div class="children">
          <svelte:self nodes={node.children} basePath={basePath} />
        </div>
      {/if}
    </li>
  {/each}
</ul>

<style>
  .tree {
    list-style: none;
    margin: 0;
    padding-left: 0;
    display: grid;
    gap: 0.85rem;
  }

  li {
    border-left: 3px solid #d7def8;
    padding-left: 0.8rem;
  }

  .collection-link {
    font-weight: 700;
    color: #13246e;
    text-decoration: none;
  }

  .collection-link:hover {
    text-decoration: underline;
  }

  p {
    margin: 0.2rem 0 0;
    color: #45517a;
    font-size: 0.92rem;
  }

  .children {
    margin-top: 0.55rem;
    padding-left: 0.55rem;
  }
</style>
