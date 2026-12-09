---
title: Agent Memory & State (Deep Dive)
sidebar_label: Agent memory & state
sidebar_position: 13
description: Stateless vs stateful, the four memory types and the accumulation loop, how it differs from RAG, the "walking vault" and memory injection, cross-leaks, and a four-part defense
tags: [AI, agents, memory, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Agent Memory & State (Deep Dive)

This page is also available as a video.

<YouTube id="U_amcSKwMXQ" title="에이전트 메모리, 왜 '움직이는 금고'가 되나 — 메모리 인젝션과 방어 (보안 관점) | AI 바로 알기 심화 #11" />

:::note Prerequisite
If you have seen how several agents work together in [Multi-Agent Systems & Orchestration](./multi-agent-orchestration.md), this page covers how the **memory and state each agent accumulates over time** becomes a risk. Everything here is from a **defender's perspective**; it does not cover how to carry out attacks.
:::

## 0. Stateless vs stateful — why memory?

A stateless model **starts from a blank page** every time. Safe, but with no context or continuity. An agent is **stateful** — memory is attached so it stores and references past context and continues work.

But this very **"what accumulates"** is where risk comes from. Accumulating memory is convenient, yet it also means something **settles into the session**.

## 1. The four memory types

| Type | Description | Note |
|---|---|---|
| Short-term | The context in the current chat = context window | Longer = costlier and blurrier |
| Working | A scratchpad for intermediate calc/plans of the current task | Cleared when the task ends |
| Long-term | Knowledge/preferences preserved across sessions | Retrieved from a vector DB |
| Episodic | A log of past interactions | Record of what happened |

## 2. Memory vs RAG — read-centric vs write-centric

Easy to confuse, but the core differs.

| | RAG | Agent memory |
|---|---|---|
| Direction | Retrieves external knowledge on demand to use in answers (**read**-centric) | Accumulates and keeps writing what it experienced (**write**-centric) |
| Security concern | **What gets read in** | **What stays and spreads** |

## 3. The four-step accumulation loop

```text
① observe/generate  →  ② summarize·select (what to keep)  →  ③ store  →  ④ retrieve·re-inject next turn
```

Security splits at **two points**: step ② (what is kept vs discarded) and step ③ (what gets written verbatim).

## 4. Key threat ① — a long session is a "walking vault"

The longer a session runs, the more the past settles into memory.

- **API keys/tokens used in tool calls** remain in context,
- **personal data** the user leaked accumulates,
- **internal data/documents** that were queried pile up in the session.

In short, a **long-lived session becomes a walking vault**. Breach it once, and everything accumulated leaks.

## 5. Key threat ② — persistence of memory poisoning (memory injection)

When poisoned input plants an instruction **as "fact"** into long-term memory, it is **retrieved and re-injected next turn and acts like an instruction**.

- It **recurs** even after the session changes,
- and with shared memory it spreads as **cross-user leakage**.

The point where prompt injection gains **persistence** instead of being one-off — that is **memory injection**.

### Cross-user / session leakage
- Sharing memory across users for cost/performance **breaks isolation**.
- Without owner tags, **anyone can retrieve** it.
- Merging multiple users' context into **one summary** mixes others' information in.

## 6. The four-part defense

| # | Defense | Content |
|---|---|---|
| 1 | Minimal retention · TTL | Keep only what's needed; set expiry so nothing is held too long |
| 2 | Sensitive-data masking | Mask keys/PII before storing; keep **credentials in a vault outside memory** |
| 3 | Per-user/session isolation | Owner tags to **structurally block** cross retrieval |
| 4 | Write validation · audit | Validate and log **what gets stored**, just like input |

> Core: with memory, **filter before storing, hold briefly, and isolate.**

## 7. Common misconceptions and pitfalls

| Misconception | Reality |
|---|---|
| More memory is better | Longer = costlier, blurrier, more to leak → summarize/expire by default |
| Keeping credentials in context is handy | The most dangerous mistake. Secrets go in a **vault**, not memory |
| It's gone when the session ends | Long-term memory outlives the session. It's gone only when **explicitly deleted** |

## Summary

1. Agents carry state via short/working/long/episodic memory — the **price of convenience is accumulation**.
2. If RAG is about "what gets read in," memory is about **"what stays and spreads."**
3. A long session is a **walking vault**: credentials, PII, internal data pile up, and poisoning persists/spreads through memory.
4. Defense is **minimal retention·TTL · sensitive masking · per-user isolation · write validation·audit**.

> **One line** — with memory: filter before storing, hold briefly, isolate.

Related: [Multi-Agent Systems & Orchestration](./multi-agent-orchestration.md) · [RAG internals](./rag-internals.md) · [Embeddings & vector DB](./embeddings-and-vector-db.md)
