---
title: Sandboxing & Isolation Design (Deep Dive)
sidebar_label: Sandboxing & isolation
sidebar_position: 14
description: Assume refusal (first line) is breached and box in what the agent can actually do with isolation (second line) — the five layers, network and credential separation, metadata blocking, escape paths, and permission design, all from a defender's view
tags: [AI, agents, sandbox, isolation, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Sandboxing & Isolation Design (Deep Dive)

This page is also available as a video. (The video is in Korean.)

<YouTube id="3ue2470vBIY" title="뚫려도 번지지 않게 — 에이전트를 상자에 가두는 샌드박스·격리 설계 (보안 관점) | AI 바로 알기 심화 #12" />

> Defender's view only: not how to escape, but which loose points to tighten first.

## Why sandbox — refusal (1st) and isolation (2nd)

Refusal and memory defenses are all conditional; they can be breached once. So flip the assumption.

- **No sandbox**: when refusal is breached once, *all* of the model's permissions open up.
- **With a sandbox**: even if breached, what it can do is confined to a small box.

**Refusal is the first line of defense; isolation is the second** — it bounds the blast radius on the assumption the first line is conditional.

## The five layers of isolation

| Layer | What it boxes in |
|---|---|
| **Process** | Run agent and tools as separate processes so one dying doesn't take everything |
| **Container / VM** | Run code in a disposable environment and discard it when done |
| **Network** | Allow-list outbound traffic; block internal and metadata access |
| **Credentials** | The agent never sees secrets — only short-lived, scoped tokens |
| **Filesystem** | Narrow write scope; reset after the session |

## Network isolation (the core)

- **Deny by default**; open only required destinations via an allow-list. This narrows exfiltration and C2 channels.
- **Block the cloud metadata address `169.254.169.254`.** If SSRF reaches it, the instance role token — i.e. the whole cloud credential — leaks.
- Don't place the agent on the same plane as production; put it on a separate network to cut **lateral movement**.

## Credential separation

The agent **never knows secrets**. When a token is needed, it asks a **broker/vault**, which issues a **short-lived token** and calls the external API on its behalf. Real credentials live only at the external edge.

1. No keys in the agent's context.
2. Tokens short and tightly scoped.
3. The broker **audits** who used what.

## Tool-execution isolation

- Arbitrary code runs only in a **disposable, single-use container**, isolated from the host.
- Filesystem write scope is narrow and **wiped at session end**.
- **Don't trust tool results blindly** — re-check them as input (indirect prompt injection).

## Where sandboxes leak

Attackers target **loose isolation**: over-granted "just in case" permissions, an open network (SSRF → metadata), shared keys across agents (combined blast radius), and always-on connections / long sessions (exfil and C2 channels).

## Permission design — four principles

1. **Least privilege, deny by default** — open only what's needed.
2. **Tool allow-list** — permitted actions only; arbitrary code and URLs denied by default.
3. **Human approval gate** — for irreversible actions (delete, transfer, payment).
4. **Single-use + audit** — disposable runtime, log every action.

## Common misconceptions

- "The model is smart, it'll be careful" — caution is conditional; narrow *what it can do*.
- "Sandbox it once and you're done" — permissions creep up over time; prune periodically.
- "Leave the network open for convenience" — an open network is the most common escape route; deny by default.

## One line

> So a breach doesn't spread, box in what it can do.

The core is **network (outbound path + metadata blocking) and credential separation**, plus **deny-by-default, allow-list, human approval, single-use, and audit** permission design.
