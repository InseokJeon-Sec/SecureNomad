---
title: Inference Serving & API Gateway (Deep Dive)
sidebar_label: Inference serving & API gateway
sidebar_position: 15
description: Serving a model and securing its gateway — key leakage and LLMjacking, unbounded consumption (OWASP LLM10), rate/cost limits, multi-tenancy isolation, and four gateway defenses, all from a defender's view
tags: [AI, inference-serving, API-gateway, LLMjacking, OWASP, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Inference Serving & API Gateway (Deep Dive)

This page is also available as a video. (The video is in Korean.)

<YouTube id="QrZWtPHOkro" title="게이트웨이는 하나의 관문이자 하나의 한도 — 추론 서빙과 API 게이트웨이 보안 (보안 관점) | AI 바로 알기 심화 #13" />

> Defender's view only: not how to attack, but where to set limits so damage is contained.

## Why the gateway — one gate, one limit

The moment you ship a model as a service, the center of gravity for security shifts to **inference serving** and the **API gateway** in front of it.

- **The inference server's goal is "fast and cheap"** — it loads model weights and drives the GPU efficiently with batching and a KV cache.
- **The gateway's goal is "safe"** — it is the single gate every call passes through.

So **the gateway is the critical point**. If you can't stop it here, cost leaks.

## Serving architecture

```
Client → API gateway (auth · limits · routing · logging) → Inference server (batching · KV cache · GPU)
```

- **Inference server**: loads weights and handles many requests efficiently via batching and KV cache.
- **Gateway**: in front of it, handles auth, limits, routing, and logging. The server focuses on speed, the gateway on safety.

## What the gateway does

Being the gate every call passes, it is where defenses converge.

| Role | What it does |
|---|---|
| **Auth** | Verify who is calling |
| **Limits** | Enforce per-second/daily call and token limits |
| **Routing** | Branch by model and version |
| **Guardrails** | Filter harmful/evasive input, block sensitive output |
| **Logging & observability** | Record who used what and how much; watch tokens/cost to catch leakage early |

## Key leakage & LLMjacking

The common paths by which an **API key leaks**, and the end of that road — **LLMjacking** (using someone else's key to run the model).

- **Embed a key in the frontend/app** and anyone can extract it.
- Keys get pushed into **git commits or config files**.
- Keys get printed in **request logs or stack traces**.

A leaked key leads **immediately to bill shock and data access**.

> **Keys stay on the server only, behind the gateway.**

## Unbounded consumption — OWASP LLM10

Because you pay for what you use, **consumption itself becomes the attack**.

| Attack | Description |
|---|---|
| **Token flood** | Exhaust resources with very long input/output |
| **Denial of Wallet** | Trigger bill shock on usage-based pricing |
| **Model extraction** | Replicate model/data via mass queries |
| **Amplification loop** | An agent calls itself endlessly |

**Without limits, it goes straight through.**

## Rate & cost limits — the basics

- Limit per-second/daily **calls and tokens** **per user and per key**.
- Enforce **max input/output tokens** and a **timeout** per request.
- **Above a threshold, alert and auto-block** to cut off bill shock.

## Multi-tenancy — tenant isolation

Real services often have one serving stack **shared by many customers (tenants)**. Mixing them is an incident.

- Tag **whose request it is** on every call.
- Confine damage with **per-tenant keys**.
- Isolate **prompt cache, logs, and memory** so they don't leak across tenants.
- Add limits and isolation so one tenant's **surge doesn't starve others**.

## Operating model & security responsibility

| Model | What you own | Note |
|---|---|---|
| **Self-hosting** | Model, server, gateway, keys — all | More control, more operational burden |
| **Managed API** | Keys, calls, data | Provider owns the infrastructure |

Either way, **key management, limits, logging, and I/O validation are ultimately yours.**

## Four gateway defenses

1. **Limits** — per-key/per-tenant rate limits and token budgets.
2. **I/O caps** — enforce max input length, output tokens, and timeouts.
3. **Key management** — short-lived, least-scope keys; rotate and mask in logs.
4. **Anomaly detection** — watch surge/repeat/mass-extraction patterns; auto-block and isolate.

## Common misconceptions

- "One key for everything is convenient" — a shared key blurs damage and tracing. **Split by purpose and tenant.**
- "Limits can wait" — the **first day without limits is bill-shock day**. **Turn them on by default.**
- "Log everything to be safe" — keeping prompts and keys in full makes **the log itself a leak point**.

## One line

> The gateway is one gate and one limit.

Keep keys on the server, turn limits on from day one. Cut key leakage (→ LLMjacking) and unbounded consumption (OWASP LLM10) at the gate with **rate/cost limits, I/O caps, key rotation/masking, and anomaly blocking**.
