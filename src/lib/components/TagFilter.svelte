<script lang="ts">
  import { tagStore } from '$lib/stores/tagStore';

  export let tags: string[] = [];
</script>

<div class="filter-shell">
  <div class="header-row">
    <h2>Filter by tags</h2>
    <button type="button" class="clear" on:click={tagStore.clearTags}>Clear</button>
  </div>

  <div class="chips" aria-label="tag filters">
    {#each tags as tag}
      <button
        type="button"
        class:selected={$tagStore.has(tag)}
        on:click={() => tagStore.toggleTag(tag)}
      >
        {tag}
      </button>
    {/each}
  </div>
</div>

<style>
  .filter-shell {
    border: 1px solid #d9e0f6;
    border-radius: 12px;
    padding: 0.85rem;
    background: white;
  }

  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  h2 {
    margin: 0;
    font-size: 1rem;
  }

  .clear {
    border: none;
    background: transparent;
    color: #475bc5;
    cursor: pointer;
    font-weight: 600;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
  }

  .chips button {
    border: 1px solid #c6d0f8;
    border-radius: 999px;
    padding: 0.3rem 0.75rem;
    font-size: 0.85rem;
    background: #f4f6fe;
    cursor: pointer;
    transition: transform 0.16s ease;
  }

  .chips button:hover {
    transform: translateY(-1px);
  }

  .chips button.selected {
    border-color: #3952d4;
    background: #e7edff;
    color: #1f3188;
  }
</style>
