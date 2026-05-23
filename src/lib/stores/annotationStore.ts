import { derived, writable } from 'svelte/store';
import type { Annotation } from '$lib/types/models';

type AnnotationMap = Record<string, Annotation[]>;

const annotationMap = writable<AnnotationMap>({});

export const initAnnotations = (initial: AnnotationMap) => {
  annotationMap.set(initial);
};

export const addAnnotation = (paperId: string, text: string) => {
  const trimmed = text.trim();
  if (!trimmed) return;

  annotationMap.update((map) => {
    const nextForPaper = map[paperId] ?? [];
    const nextAnnotation: Annotation = {
      id: crypto.randomUUID(),
      text: trimmed,
      createdAt: new Date().toISOString()
    };

    return {
      ...map,
      [paperId]: [nextAnnotation, ...nextForPaper]
    };
  });
};

export const deleteAnnotation = (paperId: string, annotationId: string) => {
  annotationMap.update((map) => {
    const nextForPaper = (map[paperId] ?? []).filter((annotation) => annotation.id !== annotationId);

    return {
      ...map,
      [paperId]: nextForPaper
    };
  });
};

export const annotationStore = {
  subscribe: annotationMap.subscribe
};

export const totalAnnotationCount = derived(annotationMap, ($map) =>
  Object.values($map).reduce((count, item) => count + item.length, 0)
);
