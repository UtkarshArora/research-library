export type Annotation = {
  id: string;
  text: string;
  createdAt: string;
};

export type Paper = {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  abstract: string;
  url: string;
  tags: string[];
  collectionId: string;
  subCollectionId?: string;
  annotations: Annotation[];
};

export type Collection = {
  id: string;
  parentId: string | null;
  name: string;
  description: string;
  tagFocus: string[];
};

export type CollectionNode = Collection & {
  children: CollectionNode[];
};
