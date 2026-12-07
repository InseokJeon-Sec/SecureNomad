---
title: Dark Web and Tor (Onion Routing)
sidebar_label: Dark Web and Tor
sidebar_position: 2
tags: [security, privacy]
description: Surface/deep/dark web distinctions, how onion routing works, safe Tor install and settings, the legal vs illegal line, and the defender's view in one topic
---

import YouTube from '@site/src/components/YouTube';

# Dark Web and Tor (Onion Routing)

This page is also available as a video.

<YouTube id="ILGjInoemPE" title="다크웹 접속하는 법 — 원리부터 Tor 설치·안전 설정까지 (보안 리터러시)"/>

## I. Overview
- **Definition**: The dark web is a web space reachable only through special networks like Tor, **characterized by anonymity**. It is not indexed by search engines.
- **The key line**: **Accessing the dark web is not itself illegal.** What is illegal are the unlawful acts (trading, crime) done inside it. This topic focuses on the principles, safe use, and the defender's perspective.
- **Common misconception**: "deep web = dark web = crime" is wrong. Your own mailbox and banking are deep web too, and the dark web also has legitimate uses such as journalism tip-offs and censorship circumvention.

## II. The three layers of the web
| Layer | Description | Examples |
|---|---|---|
| Surface | Public web indexed by search engines — a tiny slice of the whole | Blogs, news, public sites |
| Deep | Pages behind login/payment — mostly ordinary and legal | Mailbox, online banking, intranet |
| Dark | Anonymous space reachable only via Tor and similar networks | Onion (.onion) services |

## III. How it works — Onion Routing
Tor routes a request through **at least three nodes** and encrypts each hop in **layers**. Like peeling an onion one layer at a time, hence "onion routing."

```text
[User] → (encrypt) → [Guard entry] → [Middle relay] → [Exit] → [Destination]
            each node knows only the 'next node'
            entry = who / exit = where → no single node sees both
            exit-to-destination segment may be plaintext → HTTPS required
```

| Node | Knows | Does not know |
|---|---|---|
| Guard (entry) | Who the user is | The final destination |
| Exit | Where the destination is | Who the user is |

- **The circuit is rebuilt each time.** Even for the same site, the middle and exit nodes change.
- However, the first **guard node stays fixed for a while**. Changing it too often raises the risk of de-anonymization through long-term correlation attacks, so keeping it fixed is a **security design choice**, not a bug.

## IV. What it protects, and its limits
| Aspect | Content |
|---|---|
| Protects | Ever-changing multi-hop path (3 hops), per-hop layered encryption — middle nodes cannot see content |
| Limits | The exit-to-site segment may be plaintext (needs HTTPS); anonymity collapses if the user leaks their own identity |
| Takeaway | Tor **only hides the path**. The rest is completed by settings and habits |

## V. Install · Connect · Safe settings
- **The official source is everything**: download only from `torproject.org`. Fake sites and tampered installers at the top of search results are the most common trap. Always verify the address bar domain.
- **Connect**: after install, run → `Connect` → once connected, the default search is the no-tracking DuckDuckGo.
- **Check the real circuit**: while on a site, click the **chain icon** on the left of the address bar to see that site's Tor circuit (with countries and IPs). (The **lock** next to it is for certificate verification; the circuit is the chain icon beside it.)

**Safe-settings checklist**

| Item | Why |
|---|---|
| Set security level to Safer/Safest | Reduces risky scripts |
| Do not maximize the window | Prevents screen-size fingerprinting |
| No plugins/extensions | Blocks real-IP leak paths |
| No real-name account login | Identity separation |
| Do not open downloaded files outside Tor | Prevents tracking/malware |
| Always HTTPS · separate from everyday identity | Protects the exit segment |

## VI. The legal vs illegal line
| Legal (tool · access) | Illegal (acts inside) |
|---|---|
| Installing/using Tor itself | Trading drugs, weapons, personal data |
| Accessing the dark web itself | Content whose access/possession is a crime |
| Censorship bypass, journalism, research, security monitoring | Fraud, using/commissioning hacking services |

The point is that crime is defined by **"what you do," not "where you are."**

**Examples of legitimate onion services**: BBC News (official onion mirror), Tor Project (the source of the technology), SecureDrop (anonymous tip-offs for newsrooms), DuckDuckGo (privacy search). Never trust an onion address given by others — **verify it on each service's official website** to avoid phishing clones.

## VII. The defender's view — why security teams watch the dark web
- **Threat intelligence**: monitoring leaked credentials, attack trends, and sale activity.
- **Early warning**: you must first know whether your accounts and data are being traded there to respond proactively (rotating passwords and keys).
- Security teams "know" the dark web for **defense**, not crime.

## VIII. Conclusion
- The dark web's anonymity comes from **layered encryption + multiple paths**, but it is not complete — settings and habits complete it.
- For ordinary users, the dark web is enough to **"understand," not to "go in and do something."**
- One-line summary: **access is legal; unlawful acts inside are what's illegal.**
