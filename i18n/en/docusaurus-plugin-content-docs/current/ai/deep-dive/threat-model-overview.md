---
title: AI Threat Model — The Whole Map (Deep Dive)
sidebar_label: AI threat model overview
sidebar_position: 17
description: A map, not fragments — group the AI threats covered so far into five layers (data, model, app, infra, people), then look at the attack surface (entry points, assets, impact), the common axes, trust boundaries, and the five design-time threat-modeling questions with defense priorities.
tags: [AI, threat-modeling, zero-trust, OWASP, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# AI Threat Model — The Whole Map (Deep Dive)

This page is also available as a video.

<YouTube id="jzzOuWw5COk" title="조각이 아니라 지도를 보라 — AI 위협 모델 전체 조망, 5개 레이어로 묶기 (보안 관점) | AI 바로 알기 심화 #15" />

> This is a defensive view. We take the threats covered piece by piece and bind them into a single map, so you can decide what to defend and where.

## Why a threat model — a map, not fragments

So far we have looked at alignment, refusal, poisoning, RAG permissions, memory, isolation, key leakage, and the supply chain **one fragment at a time**. Grouping them into **data, model, app, infra, and people** layers makes it obvious what to defend and where. **You need the map to find the gaps.** Without the whole picture, you cannot decide what to fix first.

## Five AI threat layers

| Layer | Key threats |
|---|---|
| People & operations | Misuse, social engineering, shadow AI, over-permissioning |
| App & agent | Prompt injection, refusal bypass, tool abuse, excessive autonomy, output leakage |
| Model | Jailbreak, model extraction, backdoor, alignment collapse |
| Data | Training poisoning, RAG poisoning, sensitive-data leakage |
| Infra | Key leakage / LLMjacking, unbounded consumption, supply chain, isolation breakout |

## Attack surface — entry points, assets, impact

Look at the attack surface along three axes.

- **Entry points (where things get in)** — user input, external documents, tool results, upstream data/models.
- **Assets (what to protect)** — the system prompt, keys and credentials, internal data, the model itself.
- **Impact (what it can become)** — data leakage, unauthorized actions, cost blow-ups, loss of trust.

Every layer repeats the same weakness: **input becomes instruction**. So you defend in layers, not with a single wall.

## Three axes that run through every layer

Different layers, same recurring principles.

1. **Input becomes instruction** — externally supplied content acts like a command.
2. **Defense is conditional** — alignment and refusal break under the right conditions; you need control outside the model.
3. **Permission is the blast radius** — what can be done once breached is the size of the damage.

## Trust boundary — permission, verification, isolation, not roles

- **The outside (users, web, documents) is not trusted.**
- **The model and agents treat that input as data**, not as instructions.
- **Internal assets (keys, data, tools) are protected by permissions.**
- Draw the boundary with **permission, verification, and isolation** — not by role.

The key: **keep the model outside the trust boundary and rely on system controls, not the model's good intentions.**

## Five threat-modeling questions

Before shipping a new feature — at design time, not after an incident — run these five.

1. **Assets** — what are we protecting?
2. **Entry points** — where does it come in?
3. **Threats** — what could it become?
4. **Mitigation** — how do we stop it?
5. **Observability** — how do we see it?

## What to defend first — priorities

- **The most common and cheapest attacks first** — prompt injection, key leakage, no limits: lock down the basics.
- **Irreversible impact first** — put human approval and isolation on delete / transfer / payment / data-exfiltration paths.
- **Exposed assets first** — internet-facing endpoints, research servers, shared memory.

## Common misconceptions and pitfalls

- **"If the model is safe, we're done"** — threats are more numerous in data, app, infra, and people. The model is only one part.
- **"One defense is enough"** — every layer shares the same weakness, so one layer will certainly be breached.
- **"AI needs special security"** — much of it is basic security and zero trust re-applied.

## One-line summary

> See the map, not the fragments, and defend in layers.

Group AI threats into data/model/app/infra/people and it becomes clear where to defend. Input becomes instruction, defense is conditional, permission is the blast radius — the axes recur. Draw trust boundaries with permission, verification, and isolation, and keep the model outside them. At design time, run the five questions (assets, entry points, threats, mitigation, observability) and fix the common, cheap things first.
