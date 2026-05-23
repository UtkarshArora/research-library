import { error } from '@sveltejs/kit';
import {
  getAllTags,
  getCollectionById,
  getPapersForCollection,
  getSubCollections
} from '$lib/server/researchRepo';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const collectionId = params.collectionId;

  const [collection, subCollections, papers, tags] = await Promise.all([
    getCollectionById(collectionId),
    getSubCollections(collectionId),
    getPapersForCollection(collectionId),
    getAllTags()
  ]);

  if (!collection) {
    error(404, 'Collection not found');
  }

  const initialAnnotations = Object.fromEntries(papers.map((paper) => [paper.id, paper.annotations]));

  return {
    collection,
    subCollections,
    papers,
    tags,
    initialAnnotations
  };
};
