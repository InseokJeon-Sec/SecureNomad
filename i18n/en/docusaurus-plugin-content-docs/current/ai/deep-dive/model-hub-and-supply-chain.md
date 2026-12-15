---
title: Model Hubs & the Supply Chain (Deep Dive)
sidebar_label: Model hubs & supply chain
sidebar_position: 16
description: Where models come from — model hubs, registries, and supply-chain security. Dangerous file formats (pickle vs safetensors), malicious/tampered models (OWASP LLM03), dependencies and trust_remote_code, and treating models like software you verify, pin, and isolate.
tags: [AI, supply-chain, model-hub, OWASP, LLM03, safetensors, security, deep-dive]
---

import YouTube from '@site/src/components/YouTube';

# Model Hubs & the Supply Chain (Deep Dive)

This page is also available as a video.

<YouTube id="1jB7pplv-7U" title="모델을 '여는 것'만으로 서버가 뚫린다 — 모델 허브와 공급망 보안 (보안 관점) | AI 바로 알기 심화 #14" />

> This is a defensive view. Having covered the gateway that fronts a served model (inference serving and the API gateway), we now look at where that model came from in the first place — the supply chain.

## Where do models come from — the start of the supply chain

The starting point is one question: **how much of "something someone else built" do we take on trust?**

Typically you download from a public model hub (e.g. Hugging Face), verify and version it in an internal registry, then push it to serving or an agent. What matters is that it is not just the model weights. **Tokenizers, adapters, and datasets are all brought in as someone else's work.** The whole of it is the supply chain.

## Supply-chain components — that is a lot to trust

Each one is a channel through which an attack can arrive.

| Component | What it is |
|---|---|
| Base model | Weight files |
| Tokenizer | Vocabulary and rule files |
| Adapter | LoRA, etc. |
| Dataset | Training and evaluation data |
| Runtime | Libraries and custom code |
| Metadata | config, model card |

## Dangerous file formats — pickle vs safetensors

The crux is that **the model file format itself can be dangerous.**

- **pickle family (pt, bin, ckpt)** — serialization with code mixed in, so arbitrary code can run the moment it is loaded. Simply "opening" the model compromises the server.
- **safetensors** — holds pure tensors only, so there is structurally no code-execution path.

> Prefer safetensors where possible, and allow pickle-family files only from trusted sources.

## Malicious / tampered models — OWASP LLM03

Being public and widely downloaded does not mean safe. Provenance and integrity must be verified **separately**.

| Type | Description |
|---|---|
| Typosquatting | A fake model published under a similar name |
| Backdoor weights | Planted to react only to a specific trigger |
| Jailbroken fine-tune | A version with alignment stripped away |
| Registry tampering | Original swapped out via account takeover |

## Dependencies and adapters are supply chain too

- **Runtime libraries** — the packages that run the model can carry malicious code.
- **trust_remote_code** — this option a model card may require is, in effect, running someone else's code.
- **LoRA adapters** — small files of unknown origin that still change the model's behavior.

## Four supply-chain defenses

1. **Safe formats and scanning** — prefer safetensors, and scan received files for malware and pickle payloads before admitting them.
2. **Provenance and integrity** — verify the original with hashes, signatures, and provenance, and pin the version.
3. **Internal registry** — keep only vetted models in an internal registry, and forbid direct links to external hubs in production.
4. **SBOM and isolated evaluation** — inventory models, data, and dependencies in an SBOM, and evaluate a new model in an isolated environment first.

> A model is software. Verify its origin, pin it, and bring it in isolated.

## Checklist for admitting a new model

- **Source and uploader** — an official org account? Are there signatures and provenance?
- **Format** — is it safetensors? Does it require trust_remote_code?
- **Integrity** — does the hash match? Is it pinned to a specific version?

If it does not clear these three, keep it out of production until it passes isolated evaluation.

## Updates are supply chain too

Verifying once is not the end.

- **Pin versions** — pulling latest automatically means one day you take in a changed model as-is.
- **Verify re-training/re-deployment** — fine-tuning and quantization pipelines are tamper points too, so verify and sign their outputs.
- **Continuous monitoring** — watch deployed models for behavior drift and run regression evaluation.

## Common misconceptions and pitfalls

- **"A famous hub means it's safe"** — a hub is just a distribution channel. Individual models and uploaders must be verified separately.
- **"A heavily downloaded model is fine"** — download count is no guarantee of quality or safety, and is unrelated to tampering or backdoors.
- **"A model is just data, so it isn't dangerous"** — pickle and remote_code are code execution. Opening it is the risk.

## One-line summary

> A model is software — verify it, pin it, and bring it in isolated.

Models, tokenizers, adapters, data, and dependencies all arrive as someone else's work, so all of it is supply chain. pickle-family files can execute arbitrary code just by being opened, so prefer safetensors; sort out malicious/tampered models (typosquatting, backdoors, poisoned fine-tunes, registry tampering) by provenance and integrity rather than popularity. The defenses are safe formats and scanning, provenance/integrity verification and version pinning, an internal registry, and SBOM with isolated evaluation.
