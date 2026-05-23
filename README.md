# Research Library (SvelteKit)

A lean SvelteKit project built for the portfolio/job-description prompt: nested research collections, paper-level tag filtering, and inline annotations.

## Why this project is interview-strong

- Uses SvelteKit file-based routing for collection and sub-collection pages.
- Uses Svelte stores (`writable`, `derived`) for annotation and tag state.
- Uses page `load` functions for route-level data fetching.
- Uses Svelte transitions (`fade`, `fly`, `slide`) for micro-interactions.
- Includes a small Svelte-native test layer: Vitest + Svelte Testing Library.

## Routes

- `/` → top-level collection tree + global tag chips
- `/collections/[collectionId]` → selected collection, child collections, and papers
- `/collections/[collectionId]/[subCollectionId]` → papers scoped to one sub-collection

## State design

- `src/lib/stores/tagStore.ts` handles selected tags and filter toggles.
- `src/lib/stores/annotationStore.ts` handles note creation/deletion and aggregate note count.

## Run locally

```bash
npm install
npm run dev
```

## Test

```bash
npm run test
```

Included tests (component-focused):

- `TagFilter.test.ts`
- `PaperCard.test.ts`
- `CollectionTree.test.ts`
