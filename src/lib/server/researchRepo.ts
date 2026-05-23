import { collections, papers } from '$lib/data/mock';
import type { Collection, CollectionNode, Paper } from '$lib/types/models';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mapChildren = (nodes: Collection[], parentId: string | null): CollectionNode[] =>
  nodes
    .filter((collection) => collection.parentId === parentId)
    .map((collection) => ({
      ...collection,
      children: mapChildren(nodes, collection.id)
    }));

export const getRootCollections = async (): Promise<CollectionNode[]> => {
  await wait(40);
  return mapChildren(collections, null);
};

export const getCollectionById = async (collectionId: string): Promise<Collection | undefined> => {
  await wait(30);
  return collections.find((collection) => collection.id === collectionId);
};

export const getSubCollections = async (collectionId: string): Promise<Collection[]> => {
  await wait(30);
  return collections.filter((collection) => collection.parentId === collectionId);
};

export const getPapersForCollection = async (
  collectionId: string,
  subCollectionId?: string
): Promise<Paper[]> => {
  await wait(50);
  return papers.filter((paper) => {
    if (subCollectionId) {
      return paper.collectionId === collectionId && paper.subCollectionId === subCollectionId;
    }

    return paper.collectionId === collectionId;
  });
};

export const getAllTags = async (): Promise<string[]> => {
  await wait(20);
  return Array.from(new Set(papers.flatMap((paper) => paper.tags))).sort();
};
