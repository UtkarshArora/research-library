import { fireEvent, render, screen } from '@testing-library/svelte';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import PaperCard from './PaperCard.svelte';
import { initAnnotations } from '$lib/stores/annotationStore';
import { tagStore } from '$lib/stores/tagStore';
import type { Paper } from '$lib/types/models';

const paper: Paper = {
  id: 'paper-123',
  title: 'Test paper',
  authors: ['Alex Doe'],
  year: 2026,
  venue: 'TestConf',
  abstract: 'Testing annotations.',
  url: 'https://example.com',
  tags: ['systems'],
  collectionId: 'root',
  annotations: []
};

describe('PaperCard', () => {
  beforeEach(() => {
    initAnnotations({ [paper.id]: [] });
    tagStore.clearTags();
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('123e4567-e89b-12d3-a456-426614174000');
  });

  test('adds an inline annotation', async () => {
    render(PaperCard, { paper });

    await fireEvent.click(screen.getByRole('button', { name: /show notes/i }));
    await fireEvent.input(screen.getByPlaceholderText(/add a takeaway/i), {
      target: { value: 'Important method detail' }
    });
    await fireEvent.click(screen.getByRole('button', { name: /save note/i }));

    expect(screen.getByText('Important method detail')).toBeInTheDocument();
  });
});
