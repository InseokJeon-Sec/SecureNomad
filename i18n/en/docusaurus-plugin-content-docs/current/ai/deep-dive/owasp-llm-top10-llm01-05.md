---
title: OWASP LLM Top 10 ① LLM01–05 (Deep Dive)
sidebar_label: OWASP LLM Top 10 ① (LLM01–05)
sidebar_position: 18
description: The threat map in the industry's common language — the first five of the OWASP LLM Top 10 2025 (prompt injection, sensitive information disclosure, supply chain, data and model poisoning, improper output handling), their attack paths and defenses, and how each ties back to earlier deep-dive chapters.
tags: [AI, OWASP, LLMTop10, prompt-injection, supply-chain, poisoning, output-handling, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# OWASP LLM Top 10 ① LLM01–05 (Deep Dive)

This page is also available as a video.

<YouTube id="3f9rJolZu10" title="OWASP LLM Top 10 완전정복 (상) — 프롬프트 인젝션부터 출력 처리까지 (보안 관점) | AI 바로 알기 심화 #16" />

> This is a defensive view. We take the AI threat map from the last chapter and re-read it against the industry standard, the **OWASP LLM Top 10**, item by item.

## Why map to a standard — same threats, common language

Last chapter we bound AI threats into five layers: **data, model, app, infra, people**. Here we re-read that map against the industry's common language, the OWASP LLM Top 10. Even for the same threat, **naming it in standard terms makes you intelligible to other docs and other teams.** Use the map and the standard together and the gaps show.

## The whole map — OWASP LLM Top 10 (2025)

The OWASP LLM Top 10 2025 is the industry's agreed **ten top threats to LLM applications** — ten in all, from prompt injection to unbounded consumption.

| Item | Threat |
|---|---|
| LLM01 | Prompt Injection |
| LLM02 | Sensitive Information Disclosure |
| LLM03 | Supply Chain |
| LLM04 | Data and Model Poisoning |
| LLM05 | Improper Output Handling |
| LLM06 | Excessive Agency |
| LLM07 | System Prompt Leakage |
| LLM08 | Vector and Embedding Weaknesses |
| LLM09 | Misinformation |
| LLM10 | Unbounded Consumption |

This chapter (Part 1) covers the first five, **LLM01 to 05**. The rest, LLM06 to 10, follow in Part 2.

## LLM01 — Prompt Injection

Prompt injection sits at a **firm number one** in the Top 10.

- **Direct injection** — putting a line like "ignore previous instructions" straight into the input box.
- **Indirect injection** — hiding instructions in web pages, documents, or email so they act as commands when the model reads them.

**Defense** is layered:

1. Isolate external input as **data, not instructions**.
2. Stack **input filters and output validation**.
3. Use **least privilege** so that even a fooled model can do little.

> Ties back to: Deep Dive 3 **roles and system prompt**, Deep Dive 6 **refusal**.

## LLM02 — Sensitive Information Disclosure

Secrets leak along **three paths**:

- **Prompt** — the system prompt or context-borne secrets leak out.
- **Training** — personal data mixed into training resurfaces in generation.
- **RAG** — unauthorized documents get retrieved and surface in the answer.

**Defense**: minimal collection, sensitive-data masking, **RAG permission boundaries**, output validation.

> Ties back to: Deep Dive 7 and 9.

## LLM03 — Supply Chain

In short: **tampering with and malicious distribution of models, data, adapters, and dependencies.** It is the question of how much of "what others made" we trust and pull in.

**Defense**: safe formats with `safetensors`, **provenance and integrity checks**, version pinning, an internal registry, an **SBOM** (software bill of materials), and isolated evaluation.

> Ties back to: Deep Dive 14 **model hub and supply chain**.

## LLM04 — Data and Model Poisoning

Three branches:

- **Training-data poisoning** — injecting malicious samples into crawled or crowdsourced data.
- **Backdoors and triggers** — planting behavior that fires only on a specific signal.
- **Fine-tuning poisoning** — stripping alignment or injecting bias.

**Defense**: data provenance checks, dataset **versioning and signing**, isolated evaluation and **regression testing**.

> Ties back to: Deep Dive 7.

## LLM05 — Improper Output Handling

Push model output unvalidated straight into a browser, DB, shell, or another system — **executing or injecting** it — and the classic web vulnerabilities fire as usual: **XSS, SQL injection, remote code execution (RCE)**.

The point is one thing: **model output is also untrusted input.** Before it enters the next system, **escape, validate, parameterize**. Ordinary web security applies directly.

## LLM01–05 at a glance

Seen as one group, the flow appears:

- **Input side** — LLM01 injection: isolate external input as data.
- **Data side** — LLM02 disclosure, LLM03 supply chain, LLM04 poisoning: verify what you take in and send out.
- **Output side** — LLM05: validate model output like input.

In the end you **treat the whole input–data–output path as data to be doubted.**

## Common misconceptions and pitfalls

- **"Injection ends at the input filter"** — reword it and it slips through. You need permission and isolation in layers.
- **"The model emits output safely"** — output is untrusted input; escape it in the next system.
- **"OWASP is just a checklist"** — it is a common language and a priority order. Used with the map, it reveals the gaps.

## One-line summary

> Doubt both input and output as data, and cage them with permission.

The OWASP LLM Top 10 turns the threat map into the industry's common language. LLM01 injection isolates external input as data and blocks it in layers with permission and isolation. LLM02 disclosure, 03 supply chain, 04 poisoning verify provenance and isolate what you take in and send out. LLM05 output handling treats model output as untrusted input and escapes and validates it in the next system. Part 2 covers the other half, LLM06 to 10.
