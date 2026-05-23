import { getAllTags, getRootCollections } from '$lib/server/researchRepo';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const [collections, tags] = await Promise.all([getRootCollections(), getAllTags()]);

  return {
    collections,
    tags
  };
};
