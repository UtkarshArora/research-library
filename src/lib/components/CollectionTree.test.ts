import { render, screen } from '@testing-library/svelte';
import { describe, expect, test } from 'vitest';
import CollectionTree from './CollectionTree.svelte';
import type { CollectionNode } from '$lib/types/models';

const nodes: CollectionNode[] = [
  {
    id: 'root',
    parentId: null,
    name: 'Root Collection',
    description: 'Top level',
    tagFocus: [],
    children: [
      {
        id: 'child',
        parentId: 'root',
        name: 'Child Collection',
        description: 'Nested',
        tagFocus: [],
        children: []
      }
    ]
  }
];

describe('CollectionTree', () => {
  test('renders nested collection names', () => {
    render(CollectionTree, { nodes });

    expect(screen.getByText('Root Collection')).toBeInTheDocument();
    expect(screen.getByText('Child Collection')).toBeInTheDocument();
  });
});
