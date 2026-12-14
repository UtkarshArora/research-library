# Research Library

A SvelteKit app for organizing research papers: nested collections, tag filtering, and inline notes on each paper.

<!-- Add a screenshot here -->

## Features

- **Nested collections:** browse a collection tree, open a collection, then drill into a sub-collection. Each level is its own route.
- **Tag filtering:** pick one or more tags to narrow the papers shown.
- **Inline annotations:** add and delete notes on a paper, with a running note count.
- Small Svelte transitions: collections fade in, paper cards fly in, and the notes section slides open.

## How it's built

- **Routing:** SvelteKit file-based routes. Each page has a server `load` function that fetches its data.
  - `/` shows the collection tree and all tags
  - `/collections/[collectionId]` shows a collection, its child collections and its papers
  - `/collections/[collectionId]/[subCollectionId]` shows the papers in one sub-collection
- **State:** Svelte stores. `tagStore.ts` holds the selected tags, and `annotationStore.ts` holds notes with a derived note count.
- **Data:** a small mock dataset in `src/lib/data/mock.ts`, served through `src/lib/server/researchRepo.ts`. Swapping in a real database only means changing that file.
- **Tests:** component tests with Vitest and Svelte Testing Library for the tag filter, the paper card and the collection tree.

## Run it

```bash
npm install
npm run dev
npm run test
```
