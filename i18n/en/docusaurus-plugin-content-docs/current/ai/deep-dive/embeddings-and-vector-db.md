---
title: Embeddings and the Vector DB — A New Attack Surface (Technical Deep Dive)
sidebar_label: Embeddings & Vector DB Security
sidebar_position: 8
description: How embeddings turn meaning into vectors and how RAG searches by meaning, why the vector DB where organizational knowledge pools becomes a new attack surface (unauthorized access, embedding inversion, poisoned-document injection), and a defense design across access control, data and operations (OWASP LLM08)
tags: [AI, embeddings, vector-db, RAG, OWASP, LLM08, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Embeddings and the Vector DB — A New Attack Surface (Technical Deep Dive)

Prefer to get the core ideas from a video first? See below ("AI Essentials" Deep Dive #8 — meaning into numbers, and guard the store; Korean audio).

<YouTube id="9-t0tpRUqdg" title="Meaning into numbers — embeddings, the vector DB & the 'search is all we need' trap | AI Essentials Deep Dive #8" />

:::note Prerequisite
Up to the previous episode we looked at the side that **builds** a model. Starting here, two episodes dive into **RAG** — attaching external knowledge to an already-built model. The first step is **embeddings** (turning meaning into numbers) and the **vector DB** that holds those numbers. This document covers the mechanics and, from a **defensive** standpoint, why the vector store becomes a new attack surface (OWASP LLM08). For RAG's retrieval/reranking details, see [How RAG works internally](./rag-internals.md).
:::

## 1. Embeddings — meaning into numbers

A model turns the **meaning** of a word or sentence into a vector of hundreds of dimensions — an array of numbers.

```text
cat  →  [0.82, -0.11,  0.44, ... ]   ┐ similar numbers
dog  →  [0.79, -0.08,  0.49, ... ]   ┘
car  →  [-0.23, 0.61, -0.50, ... ]   ← quite different numbers
```

Plotted in a 'meaning space', similar meanings cluster **close together** and different meanings sit far apart. In other words, embeddings build a **'map of meaning'**. That map is what makes searching **by meaning** possible.

## 2. How RAG searches 'by meaning'

When a question arrives, **the question is turned into a vector too**. Then, among the stored document chunks, the ones whose meaning is closest to the question vector are pulled out, **ranked by similarity**.

The key point is that this is **not keyword matching**. Even when no words overlap, close meaning is found. This is exactly how RAG fetches external knowledge.

## 3. Where the vector DB sits — where two paths meet

```text
[offline] documents → chunking → embedding → store in vector DB
[query]   question → embedding → search vector DB → relevant chunks → LLM prompt
                               ▲
                      where the two paths meet
```

The point where the two paths meet is the **vector DB**. This is where the organization's knowledge **pools in one place** — which makes it the most tempting target.

## 4. Why the vector DB is a new attack surface (LLM08)

It's simple. It is a store just like an ordinary database, but with one difference: it is a **collection point for organizational knowledge**. Yet many teams, thinking 'as long as search works', **skip access control**. The result opens threats like unauthorized access, missing permission boundaries, sensitive-data leakage, and poisoned-document injection. OWASP covers this as **LLM08**. Focus only on the search feature and it's easy to miss **'store security'** entirely.

## 5. A common misconception — 'numbers, so it's safe'

:::danger The wrong idea
"Embeddings are just a blob of numbers, not the original text, so they're safe" — **wrong.**
:::

A vector **compresses and holds the meaning** of the source, so from the vector alone you can **reconstruct a good part** of the original text or sensitive information. In other words, the moment it goes into the vector DB it is not anonymized numbers but **sensitive data**. So the vector store needs **the same security** as an ordinary database.

## 6. Three threats to the vector store

| Threat | What it is |
|---|---|
| **Unauthorized access / leak** | If the store is breached, the whole knowledge base leaks at once |
| **Embedding inversion** | From the vector alone, much of the source and sensitive data can be reconstructed |
| **Poisoned-document injection** | A document with malicious instructions, once stored, gets pulled out at retrieval and steers the model |

See the store as a **sensitive data store, not a search engine**, and these three threats come into view.

## 7. Defense — two axes

### ① Access control and isolation

The core question is **'who can search what'**, and the store must enforce it.

- **Namespaces** — partition storage per tenant/user
- **Permission-aware search** — filter results by the searching user's permissions
- **Least privilege** — grant the search service only what it needs
- **Network isolation** — keep the store unreachable directly from outside

Crucially, **apply permissions to the search results too**.

### ② Data and operations

- **Encryption** — at rest and in transit
- **Sensitive-data masking** — mask PII/secrets **before** embedding, reducing the sensitive data that enters the store at all
- **Logging & anomaly detection** — record who pulled what and how much; alert on bulk or abnormal query patterns
- **Input-document validation** — screen poisoned or malicious-instruction documents before storage

The core: **reduce before you put in, and watch after you put in.**

## Summary

1. An embedding **turns the meaning** of words/sentences into a vector, and similar meanings cluster close.
2. RAG turns a question into a vector, finds the **closest-meaning chunks**, and puts them in the prompt — and that store is the vector DB.
3. The vector DB is a **collection point for organizational knowledge**, so it becomes a new attack surface: unauthorized access/leak, embedding inversion, and poisoned-document injection are the **LLM08** threats.
4. So guard it **like an ordinary DB** — access control and isolation, encryption and sensitive-data filtering, and monitoring.

> **One line** — Turning it into a vector does not make it safe. **Guard the store.**

:::tip Up next
The next episode covers RAG's other half: how you split documents (**chunking**) shapes retrieval quality, and — more importantly — **how to keep the permission boundary when different users may see different knowledge**. Pair it with the retrieval details in [How RAG works internally](./rag-internals.md) and the big picture in [AI security threat map (OWASP LLM Top 10)](../advanced/14-ai-threat-map.md).
:::
