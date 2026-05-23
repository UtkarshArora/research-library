import type { Collection, Paper } from '$lib/types/models';

export const collections: Collection[] = [
  {
    id: 'root-ml',
    parentId: null,
    name: 'Machine Learning Thesis',
    description: 'Core reading queue for dissertation planning.',
    tagFocus: ['survey', 'methodology', 'baseline']
  },
  {
    id: 'sub-llm-eval',
    parentId: 'root-ml',
    name: 'LLM Evaluation',
    description: 'Benchmarks, faithfulness, and rubric design.',
    tagFocus: ['evaluation', 'benchmark', 'hallucination']
  },
  {
    id: 'sub-rag-systems',
    parentId: 'root-ml',
    name: 'RAG Systems',
    description: 'Retrieval, indexing, and memory architectures.',
    tagFocus: ['retrieval', 'indexing', 'latency']
  },
  {
    id: 'root-hci',
    parentId: null,
    name: 'HCI Side Project',
    description: 'Interface and behavior studies for collaboration tools.',
    tagFocus: ['user-study', 'design', 'synthesis']
  },
  {
    id: 'sub-annotation-ux',
    parentId: 'root-hci',
    name: 'Annotation UX',
    description: 'How annotation interfaces affect cognition.',
    tagFocus: ['usability', 'cognitive-load', 'annotation']
  }
];

export const papers: Paper[] = [
  {
    id: 'p-rag-1',
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    authors: ['Patrick Lewis', 'Ethan Perez', 'Aleksandra Piktus'],
    year: 2020,
    venue: 'NeurIPS',
    abstract:
      'Introduces RAG as a hybrid parametric and non-parametric memory model for generation.',
    url: 'https://arxiv.org/abs/2005.11401',
    tags: ['retrieval', 'baseline', 'architecture'],
    collectionId: 'root-ml',
    subCollectionId: 'sub-rag-systems',
    annotations: [
      {
        id: 'a-rag-1',
        text: 'Useful baseline for our question-answering experiments.',
        createdAt: '2026-01-05T16:31:00.000Z'
      }
    ]
  },
  {
    id: 'p-tru-1',
    title: 'TruthfulQA: Measuring How Models Mimic Human Falsehoods',
    authors: ['Stephanie Lin', 'Jacob Hilton', 'Owain Evans'],
    year: 2022,
    venue: 'ACL',
    abstract:
      'Evaluates model truthfulness under adversarially selected questions where humans often answer falsely.',
    url: 'https://arxiv.org/abs/2109.07958',
    tags: ['evaluation', 'hallucination', 'benchmark'],
    collectionId: 'root-ml',
    subCollectionId: 'sub-llm-eval',
    annotations: []
  },
  {
    id: 'p-chat-1',
    title: 'Why Writing by Hand Helps You Remember Better',
    authors: ['Pam A. Mueller', 'Daniel M. Oppenheimer'],
    year: 2014,
    venue: 'Psychological Science',
    abstract:
      'Compares note-taking modalities and outcomes for conceptual retention and synthesis.',
    url: 'https://journals.sagepub.com/doi/10.1177/0956797614524581',
    tags: ['annotation', 'cognitive-load', 'user-study'],
    collectionId: 'root-hci',
    subCollectionId: 'sub-annotation-ux',
    annotations: [
      {
        id: 'a-chat-1',
        text: 'Could support argument for inline annotation over detached notes.',
        createdAt: '2026-03-15T12:10:00.000Z'
      }
    ]
  },
  {
    id: 'p-latency-1',
    title: 'Prompt Cache: Modular Caching for Retrieval Pipelines',
    authors: ['Mina Zhao', 'Arjun Patel'],
    year: 2025,
    venue: 'arXiv',
    abstract:
      'Explores cache-aware retrieval orchestration to cut latency in conversational systems.',
    url: 'https://arxiv.org/abs/2501.01234',
    tags: ['retrieval', 'latency', 'systems'],
    collectionId: 'root-ml',
    subCollectionId: 'sub-rag-systems',
    annotations: []
  }
];
