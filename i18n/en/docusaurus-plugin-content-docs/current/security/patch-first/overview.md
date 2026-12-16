---
title: "Patch First — Reading the Risk Indicators"
sidebar_label: Patch First
sidebar_position: 6
description: How to read the Patch First vulnerability-prioritization dashboard (patch.securenomad.kr) — what CVSS, EPSS, KEV, and SSVC each answer, and how the site's own grade thresholds differ from the official standards.
tags: [security, vulnerability-management, CVSS, EPSS, KEV, SSVC, PatchFirst]
---

# Patch First — Reading the Risk Indicators

> The detailed guide is written in Korean. See the Korean version for the full walkthrough.

**Patch First** ([patch.securenomad.kr](https://patch.securenomad.kr)) is a dashboard that surfaces, from the flood of daily CVEs, the ones to act on first. Its order of judgment is: **is it being exploited → how likely is exploitation → how severe**.

It combines four indicators, each answering a different question:

- **CVSS** (FIRST) — severity in theory, 0.0–10.0. *How bad if exploited?*
- **EPSS** (FIRST) — probability of exploitation in the next 30 days, plus a percentile rank. *How likely to be used?*
- **KEV** (CISA) — the catalog of vulnerabilities with confirmed, real-world exploitation. *Is it actually exploited?*
- **SSVC** (CISA Vulnrichment) — decision points (Exploitation / Automatable / Technical Impact). *What should we do about it?*

The final grade (**즉시 / 우선 / 계획 / 관찰 / 정보 부족** — act now / prioritize / plan / watch / insufficient data) is assigned top-down, taking the first matching tier; any one condition in a tier is enough (OR). The grade thresholds (e.g. EPSS 50%/10%, CVSS 9.0/7.0) are **Patch First's own criteria, not an accredited standard**, and do not account for asset exposure or business context.

See the Korean page for the full explanation, screenshots, worked examples, and official source links (FIRST, CISA, NVD).
