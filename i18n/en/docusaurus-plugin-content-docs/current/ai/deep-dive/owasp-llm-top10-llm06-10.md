---
title: OWASP LLM Top 10 ② LLM06–10 (Deep Dive)
sidebar_label: OWASP LLM Top 10 ② (LLM06–10)
sidebar_position: 19
description: The remaining five of the OWASP LLM Top 10 2025 (excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation, unbounded consumption), their attack paths and defenses, and a full mapping of the Top 10 to the deep-dive chapters.
tags: [AI, OWASP, LLMTop10, excessive-agency, system-prompt-leakage, embeddings, hallucination, unbounded-consumption, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# OWASP LLM Top 10 ② LLM06–10 (Deep Dive)

This page is also available as a video.

<YouTube id="lBDaTTvQCxs" title="OWASP LLM Top 10 완전정복 (하) — 자율성·유출·벡터·환각·과소비 (보안 관점) | AI 바로 알기 심화 #17" />

> Following [① LLM01–05](/en/ai/deep-dive/owasp-llm-top10-llm01-05), this is the other half, LLM06–10. From here the problem shifts from **"inside the model" to "agents and operations."**

## Where this sits on the map

[Part ①](/en/ai/deep-dive/owasp-llm-top10-llm01-05) covered the first five of the OWASP LLM Top 10 2025 (injection, disclosure, supply chain, poisoning, output). The takeaway was **treat both input and output as data to be doubted.** This chapter is the other half — agency, leakage, vector weaknesses, misinformation, over-consumption. Together with the first five, the ten are complete.

## LLM06 — Excessive Agency

Agency can be read as **privilege × autonomy**: *what it can do* (privilege) times *who approves* (autonomy). When both are large you have excessive agency, and when the model is fooled the damage **turns into real actions.** That is the blast radius.

**Defense**: least privilege, a tool allowlist, a human approval gate.

> Ties back to: Deep Dive 10–12 (agent defenses).

## LLM07 — System Prompt Leakage

Coaxing or injection surfaces the hidden instructions in the answer — internal rules, paths, tools, sometimes even **hardcoded secrets** — handing over clues for bypass.

The core defense is **"safe even if it leaks"** — design so that a leak causes no harm.

- Keep **no secrets** in the system prompt.
- Draw the boundary **with permissions**, so a leaked prompt enables nothing.
- **Filter** system content out of output and **log** leak attempts.

> Ties back to: Deep Dive 4.

## LLM08 — Vector and Embedding Weaknesses

The vector store behind RAG becomes an attack surface.

- **Permission boundary collapse** — without user isolation, someone else's documents get retrieved.
- **Embedding inversion** — the original text and sensitive data are reconstructed from vectors.
- **Store poisoning** — malicious documents are injected to manipulate retrieval.

**Defense**: per-user permission filters, access control and encryption on the vector store, injection validation.

> Ties back to: Deep Dive 8 and 9.

## LLM09 — Misinformation

Plausible-but-wrong generation — **hallucination** — is especially dangerous in code, numbers, and citations. Add **overreliance** (believing and acting without verification) and people and systems accept wrong answers as-is. *Hallucination is not a quality issue; met with overreliance and automatic execution it becomes a security incident.*

**Defense**: provide sources and a verification loop, human confirmation for important decisions, and limits on automatic execution.

## LLM10 — Unbounded Consumption

Resources are consumed without bound.

- **Token flooding** — exhausts resources.
- **Denial of Wallet** — triggers a billing bomb.
- **Model extraction** — mass queries clone the model.
- **Amplification loops** — infinite self-invocation drives load up.

**Defense**: rate limits per user and key, token budgets and timeouts, anomaly-detection cutoffs.

> Ties back to: Deep Dive 13.

## Mapping the full Top 10 to the deep-dive chapters

Mapped to the deep dives, the Top 10 falls into three groups:

| Group | OWASP items | Linked deep dives |
|---|---|---|
| Injection & leakage | LLM01 · LLM07 | 3 · 4 · 6 (roles · refusal) |
| Data & RAG | LLM02 · LLM04 · LLM08 | 7 · 8 · 9 (poisoning · vectors) |
| Agents & operations | LLM03 · LLM06 · LLM10 | 10–14 (multi-agent · isolation · serving · supply chain) |

The whole deep-dive track ultimately sits on this map.

## Common misconceptions and pitfalls

- **"More autonomy is better"** — autonomy × privilege is the blast radius. Give only as much as needed.
- **"Hallucination is just a quality issue"** — met with overreliance and automatic execution it becomes a security incident.
- **"Block the Top 10 and you're done"** — it is a map and a priority order; run it alongside an environment-specific threat model.

## One-line summary

> The Top 10 is not a checklist — it is the map that threads the whole deep-dive track.

LLM06 agency makes privilege × autonomy the blast radius, blocked by least privilege, allowlists, and human approval. LLM07 leakage is "safe even if it leaks"; LLM08 vector weakness needs per-user filters and access control. LLM09 misinformation is hallucination plus overreliance, broken by sources, verification, and human confirmation. LLM10 over-consumption is rate limits, budgets, and timeouts. Next we change the lens: where OWASP maps *what to block*, **MITRE ATLAS** maps *how attackers move* — their tactics and techniques.
