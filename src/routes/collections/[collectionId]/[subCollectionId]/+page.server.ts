import { error } from '@sveltejs/kit';
import { getAllTags, getCollectionById, getPapersForCollection } from '$lib/server/researchRepo';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const [collection, subCollection, papers, tags] = await Promise.all([
    getCollectionById(params.collectionId),
    getCollectionById(params.subCollectionId),
    getPapersForCollection(params.collectionId, params.subCollectionId),
    getAllTags()
  ]);

  if (!collection || !subCollection) {
    error(404, 'Collection path not found');
  }

  const initialAnnotations = Object.fromEntries(papers.map((paper) => [paper.id, paper.annotations]));

  return {
    collection,
    subCollection,
    papers,
    tags,
    initialAnnotations
  };
};
