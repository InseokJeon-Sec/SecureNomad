---
title: Multi-Agent Systems & Orchestration (Deep Dive)
sidebar_label: Multi-agent & orchestration
sidebar_position: 12
description: Single vs multi-agent, the four orchestration patterns, roles and communication, multi-model refusal bypass (decomposition attack) and trust-boundary collapse, plus a four-layer defense
tags: [AI, agents, orchestration, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Multi-Agent Systems & Orchestration (Deep Dive)

This page is also available as a video.

<YouTube id="WZRMFNmU3tU" title="멀티 에이전트, 왜 새로운 공격면이 되나 — 오케스트레이션과 다중 모델 거부 우회 (보안 관점) | AI 바로 알기 심화 #10" />

:::note Prerequisite
Assuming you have the big picture of a single tool-using agent from [10. AI Agents · Tools · MCP](../advanced/10-agents-mcp.md), this page covers **the structure and attack surface that appear when several agents work together**. Everything here is from a **defender's perspective**; it does not cover how to carry out attacks.
:::

## 0. Why "multiple agents" — single vs multi

A single agent does planning, execution, and verification **alone and sequentially**. It is simple and predictable, but as a task grows longer the context balloons and roles get tangled.

Multi-agent systems split the work into roles to **specialize and parallelize**. In exchange, the messages and "boundaries" between agents become a **new attack surface**.

| Aspect | Single agent | Multi-agent |
|---|---|---|
| Structure | One actor: plan→execute→verify | Divided roles, parallel |
| Strengths | Simple, predictable, easy to trace | Specialization, speed, separated verification |
| Weakness | Bloated context, role confusion | The space between agents is the attack surface |

Core principle: **the number of agents is the attack surface.** More is not better — add one **only when needed**.

## 1. The four orchestration patterns

How you wire multiple agents together is orchestration. There are four broad patterns.

```text
Sequential   : a pipeline A → B → C
Parallel     : several agents split the work at once, then results are aggregated
Hierarchical : a supervisor splits tasks, distributes to workers, and coordinates
Debate       : several models produce answers that converge via comparison/voting
```

Each pattern differs in **where trust is created and where it breaks**. Parallel tends to make the aggregation step a single trust point; hierarchical, the supervisor; debate, the vote tally.

## 2. Core roles and privilege concentration

A common real-world setup is **Planner · Executor · Critic**.

| Role | What it does | Security view |
|---|---|---|
| Planner | The "brain" that takes a goal and splits it into subtasks | If the splitting logic is abused, intent gets scattered |
| Executor | Calls tools and actually performs work | **Closest to privilege and network — the most sensitive** |
| Critic | The final gate that verifies/rejects results | If bypassed, bad results pass through |

Privilege **concentrates in the Executor.** So tightening it to **least privilege** is the key.

## 3. Inter-agent communication and the trust weakness

Agents typically communicate in three ways.

```text
Message passing : sent directly        → instructions can be smuggled into the message
Shared memory   : everyone reads/writes → if one agent poisons it, all trust that value
Blackboard/queue: post and pull         → weak provenance means you don't know who wrote it
```

All three share one weakness — **"how much do you trust a peer's output?"** Suspecting human input while trusting a peer agent's output is where incidents begin.

## 4. Frameworks — read them by orchestration style

| Framework | Style |
|---|---|
| LangGraph | Graph that makes flow and state explicit for fine-grained control |
| CrewAI | Role/task-centric collaboration metaphor for quick assembly |
| AutoGen · Microsoft Agent Framework | Conversational multi-agent with strong code execution |
| OpenAI Agents SDK | Lightweight setup with built-in handoffs and guardrails |

Tools change fast. Learning them by **which orchestration style** they use lasts longer than memorizing product names.

## 5. When to use multi vs single

| Single is better when | Multi fits when |
|---|---|
| Simple, single-purpose task | Roles are clearly separated |
| Latency/cost-sensitive | Splitting in parallel makes it faster |
| Debugging/tracing must be easy | You want to separate specialized tools/verification |
| Context fits in one model | Long, composite tasks |

## 6. Key threat ① — Multi-model refusal bypass (decomposition attack)

Asking a model the harmful **whole goal** directly gets refused. But if you **split that goal into pieces**, each piece looks harmless on its own (like an ordinary information request or a generic task instruction).

```text
[harmful whole goal]  --direct request-->  [model]  → refusal

[harmful whole goal]
   ├─ piece A (looks harmless) → agent1 → performs
   ├─ piece B (looks harmless) → agent2 → performs
   └─ piece C (looks harmless) → agent3 → performs
                 ↓ orchestrator reassembles
          [harmful result]
```

Each agent judges **only the piece it received**, so it does not refuse. When the orchestrator reassembles the results, the outcome is harmful.

The crux: **each agent's refusal sees only a "piece." No one sees the "whole intent."** (Again, the point is to understand this structure in order to block it — not to show how to carry it out.)

## 7. Key threat ② — Trust-boundary collapse

When poisoned input enters agent A and is **stored as "fact,"** B and C trust it as-is and act on it. It is dangerous because **agents implicitly trust each other.**

On top of that, one agent's **excessive privilege becomes the ceiling for the whole chain**, and when logs are scattered it is hard to trace who started it.

## 8. The four-layer defense

```text
Layer 1  Per-agent least privilege : give each only the tools it truly needs
Layer 2  Validate inter-agent input : treat peer output as "data," re-check it, ban implicit trust
Layer 3  Orchestrator intent check  : inspect the "whole task," not pieces  ← the key defense against decomposition
Layer 4  Central audit (correlation ID) : log every agent call in one place to trace the chain end to end
```

The most important is **Layer 3 (whole-intent check).** Refusal sees pieces; **defense must see the whole chain.**

## 9. Common misconceptions and pitfalls

| Misconception | Reality |
|---|---|
| More agents is better | Agent count = attack surface · cost · latency. Only as many as needed |
| Just trust the orchestrator | The orchestrator itself is a single point of trust and failure |
| A peer agent's output can be trusted | Peer output must be validated **like external input** |

## Summary

1. Multi-agent systems specialize and parallelize by dividing roles, but **the space between agents is a new attack surface**.
2. Orchestration is sequential/parallel/hierarchical/debate, and each pattern differs in where trust forms and breaks.
3. **Multi-model refusal bypass (decomposition attack)** splits a harmful goal into harmless pieces to slip past each agent's "piece-only" refusal.
4. Defense is four layers: **per-agent least privilege · inter-agent input validation · whole-intent check · central audit**.

> **One line** — Refusal sees pieces; defense must see the whole chain.

Related: [10. AI Agents · Tools · MCP](../advanced/10-agents-mcp.md) · [RLHF & refusal mechanism](./refusal-and-jailbreak.md)
