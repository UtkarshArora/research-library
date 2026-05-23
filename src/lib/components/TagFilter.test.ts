import { fireEvent, render, screen } from '@testing-library/svelte';
import { beforeEach, describe, expect, test } from 'vitest';
import TagFilter from './TagFilter.svelte';
import { tagStore } from '$lib/stores/tagStore';

describe('TagFilter', () => {
  beforeEach(() => {
    tagStore.clearTags();
  });

  test('toggles selected tag classes on click', async () => {
    render(TagFilter, { tags: ['retrieval', 'evaluation'] });

    const chip = screen.getByRole('button', { name: 'retrieval' });
    expect(chip).not.toHaveClass('selected');

    await fireEvent.click(chip);
    expect(chip).toHaveClass('selected');
  });
});
