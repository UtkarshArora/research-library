import { derived, writable } from 'svelte/store';

const selectedTagSet = writable<Set<string>>(new Set());

const toggleTag = (tag: string) => {
  selectedTagSet.update((set) => {
    const next = new Set(set);
    if (next.has(tag)) {
      next.delete(tag);
    } else {
      next.add(tag);
    }
    return next;
  });
};

const clearTags = () => {
  selectedTagSet.set(new Set());
};

export const tagStore = {
  subscribe: selectedTagSet.subscribe,
  toggleTag,
  clearTags
};

export const selectedTags = derived(tagStore, ($tagStore) => Array.from($tagStore));
