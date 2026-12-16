---
title: Patch First — 취약점 위험지표 읽는 법
sidebar_label: Patch First
sidebar_position: 6
description: 취약점 우선순위 대시보드 Patch First(patch.securenomad.kr)의 화면과 지표를 읽는 법. CVSS·EPSS·KEV·SSVC가 각각 무엇이고 어떤 질문에 답하는지, 사이트의 자체 등급 기준과 공식 표준을 구분해 정리한다.
tags: [security, vulnerability-management, CVSS, EPSS, KEV, SSVC, PatchFirst]
---

# Patch First — 취약점 위험지표 읽는 법

**Patch First**([patch.securenomad.kr](https://patch.securenomad.kr))는 매일 쏟아지는 취약점(CVE) 중 **먼저 조치할 것**을 추려 보여 주는 대시보드다. 이 문서는 그 화면에 나오는 각 지표가 무엇이고 어떤 기준으로 묶이는지를 설명한다. 판단 순서는 한 줄로 요약된다 — **악용 여부 → 악용 가능성 → 심각도**.

:::info 이 문서의 범위
각 지표의 **공식 정의**는 FIRST·CISA·NVD 기준으로 적고, Patch First가 정한 **자체 기준**(등급 임계값 등)은 "사이트 기준"으로 따로 표시한다. 본문의 수치·예시는 2026-12-16 기준이며, 사이트 데이터는 하루 4회 갱신되어 매일 바뀐다. 공격 방법·익스플로잇 코드는 다루지 않는다(방어·우선순위 관점).
:::

## 1. 사이트가 하는 일

![Patch First 대시보드](/img/patch-first/dashboard.jpg)

대시보드 맨 위에는 요약 수치 6개가 있다. 왼쪽부터 **실제 악용 확인(KEV·SSVC 악용 중) → 악용 가능성 높음 → 3일 안에 조치 기한 → KEV 신규 등재 → 신규 CVE → 전체 CVE** 순으로, 숫자가 작을수록(왼쪽일수록) 더 급한 묶음이다.

담는 범위는 세 가지다.

- **CISA KEV 전체** — 실제로 악용이 확인된 취약점 목록.
- **최근 90일에 공개된 CVE** — 새로 나온 것 전부.
- **SecureNomad 위키 주간 News에서 다룬 CVE** — 우리가 브리핑한 것.

데이터 출처는 CISA KEV, CVE Program(CISA Vulnrichment/SSVC 포함), FIRST EPSS, NVD이며 하루 4회 자동 수집한다.

## 2. 재료가 되는 지표 4개

Patch First는 서로 다른 질문에 답하는 네 지표를 조합한다. 하나만 보면 놓치는 것을, 넷을 겹쳐 보며 메운다.

| 지표 | 성격 | 답하는 질문 | 만드는 곳 |
|---|---|---|---|
| CVSS | 심각도(이론) | 뚫리면 얼마나 심각한가 | CNA·NVD·CISA |
| EPSS | 가능성(예측) | 가까운 미래에 악용될 확률은 | FIRST |
| KEV | 사실(확인됨) | 실제로 악용됐나 | CISA |
| SSVC | 판단 | 어떻게 대응을 결정할까 | CISA(Vulnrichment) |

### 2-1. CVSS — 심각도(이론)

**무엇인가.** CVSS(Common Vulnerability Scoring System)는 취약점이 **뚫렸을 때 얼마나 심각한지**를 0.0~10.0으로 나타내는 업계 표준 점수다. FIRST가 관리하며 NVD 등 대부분의 DB가 쓴다. 점수는 "얼마나 심각한가"이지 "악용될 가능성"이 아니다 — 그 가능성은 EPSS·KEV가 답한다.

**벡터 읽는 법(v3.1 기준).** 점수는 여러 지표(metric)를 조합해 나온다. 예: `AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`.

| 기호 | 지표 | 값의 의미(예) |
|---|---|---|
| AV | 공격 경로(Attack Vector) | N 네트워크 · A 인접 · L 로컬 · P 물리 |
| AC | 공격 난도(Attack Complexity) | L 낮음 · H 높음 |
| PR | 필요 권한(Privileges Required) | N 없음 · L 낮음 · H 높음 |
| UI | 사용자 상호작용(User Interaction) | N 불필요 · R 필요 |
| S | 범위(Scope) | U 그대로 · C 변경(다른 구성요소로 번짐) |
| C/I/A | 기밀성·무결성·가용성 | H 높음 · L 낮음 · N 없음 |

위 예시는 "네트워크에서, 낮은 난도로, 권한·클릭 없이, 기밀·무결·가용성을 모두 완전히 침해"이므로 심각도가 매우 높다.

**심각도 구간(사이트 표시).** 9.0 이상 **심각**, 7.0 이상 **높음**, 4.0 이상 **보통**, 0.1 이상 **낮음**.

**v3.1과 v4.0의 차이.** v4.0(2023년 11월 공개)은 v3.1(2019년)을 재구성했다. 요지만 보면:

- 지표 묶음을 **Base·Threat·Environmental·Supplemental**로 나누고, 점수 표기도 CVSS-B / CVSS-BT / CVSS-BE 등으로 세분했다(기본 점수만 쓰는 관행을 분명히 하려는 것).
- Base에 **공격 요구조건(AT, Attack Requirements)** 지표가 새로 들어오고, **UI**가 N/Passive/Active로 세분됐다.
- v3.1의 **Scope(S)** 가 없어지고, 영향을 **취약 시스템(VC/VI/VA)** 과 **후속 시스템(SC/SI/SA)** 으로 나눠 표현한다.
- v3.1의 Temporal이 **Threat** 로 이름이 바뀌며 일부 지표(RL·RC)가 빠졌다.

**대표 점수 고르는 순서(사이트 기준).** 한 CVE에 점수가 여러 개일 때 Patch First는 **발급 기관(CNA) → NVD → CISA** 순으로 대표 점수를 고른다. 같은 출처에 여러 버전이 있으면 **v3.1 → v3.0 → v4.0** 순이다. 상세 화면에는 모든 점수를 출처와 함께 보여 준다.

### 2-2. EPSS — 가능성(예측)

**무엇인가.** EPSS(Exploit Prediction Scoring System)는 FIRST가 만드는 머신러닝 모델로, 어떤 취약점이 **앞으로 30일 안에 실제로 악용될 확률**을 0~100%로 추정한다. CVSS가 "얼마나 심각한가"라면 EPSS는 "얼마나 쓰일 것 같은가"다. 모델은 매일 갱신되고, 현재 버전은 v4다.

**확률과 백분위의 차이.** EPSS 값은 두 가지로 나온다.

- **확률(probability)** — 30일 내 악용 추정 확률 그 자체(예: 20%).
- **백분위(percentile)** — 전체 CVE 중 상대적 위치(예: 97.6 백분위 = 전체의 약 97.6%보다 높음).

**왜 확률 20%가 상위 3%인가.** 대부분의 CVE는 확률이 1% 미만으로 바닥에 몰려 있다. 그래서 확률 20%만 돼도 상위권(97~98 백분위)에 든다. 절대 확률이 낮아 보여도 백분위가 높으면 "남들보다 훨씬 위험한 축"이라는 뜻이다. 분류(triage)에는 백분위가 더 실용적일 때가 많다.

### 2-3. KEV — 사실(확인됨)

**무엇인가.** KEV(Known Exploited Vulnerabilities)는 CISA가 **실제로 악용이 확인된** 취약점만 모은 목록이다. 예측이 아니라 사실이라, Patch First에서 가장 강한 신호다.

**등재 조건(공식).** CISA는 보통 세 가지를 모두 만족할 때 등재한다 — ① CVE 번호가 부여돼 있고, ② 실제 악용의 신뢰할 수 있는 증거가 있으며, ③ 명확한 조치(패치·완화)가 있다.

**조치 기한.** KEV의 조치 기한은 미국 연방 민간기관(FCEB)에 **BOD 22-01**로 의무화된 날짜다. 국내 기업에 법적 구속력은 없으므로 **긴급도 참고값**으로 본다(최근에는 더 짧은 기한을 요구하는 지침도 나왔다).

**보조 표시(KEV 기반).**

- **랜섬웨어** — 랜섬웨어 공격에 쓰인 것이 확인됨.
- **침해 흔적 조사** — 패치뿐 아니라 이미 침해됐는지까지 조사해야 하는 대상.

### 2-4. SSVC — 판단

**무엇인가.** SSVC(Stakeholder-Specific Vulnerability Categorization)는 점수 하나로 줄 세우는 대신, 몇 개의 결정 지점(decision point)을 따라 **어떻게 대응할지 결정**하는 방식이다. CISA가 **Vulnrichment** 프로그램으로 CVE에 붙인다. Patch First는 그중 세 항목을 쓴다.

| 항목 | 값 | 화면 표시 |
|---|---|---|
| Exploitation | active / poc / none | 악용 중 / 공개 PoC 있음 / 확인된 악용 없음 |
| Automatable | yes / no | 공격 자동화 가능 / 어려움 |
| Technical Impact | total / partial | 시스템 전체 / 일부 |

점수 방식(CVSS)과 다른 점은, SSVC는 "그래서 지금 무엇을 할까"에 바로 답한다는 것이다(CISA 전체 트리는 여기에 Mission Prevalence·Public Well-being을 더해 Track/Track*/Attend/Act 결정을 낸다). 참고로 CVSS v4.0의 Automatable 지표는 SSVC의 Automatable과 사실상 같은 개념이다.

**공개 PoC 표시.** SSVC의 Exploitation이 `poc`일 때 "공개 PoC"로 표시한다. **링크와 코드는 싣지 않는다.**

:::note CVE와 CWE는 점수가 아니다
**CVE**는 취약점 하나하나의 고유 번호(예: CVE-2026-123903), **CWE**는 약점의 유형(예: CWE-287 인증 미흡)이다. 둘 다 위험 "점수"가 아니라 식별·분류용이다.
:::

**그 밖의 보조 표시.** **EPSS 급상승**(7일 전보다 2%p 이상 오른 것 중 상승 폭 순), **News**(위키 주간 브리핑에서 다룬 CVE).

## 3. 최종 등급 — 조합해서 정하는 법

![산정 기준 화면](/img/patch-first/criteria.jpg)

네 지표를 조합해 **위에서부터** 확인하고, **처음 맞는 등급**을 준다. 한 등급의 조건은 **하나만 맞아도**(OR) 된다.

| 등급 | 조건(하나라도) | 권장 대응 |
|---|---|---|
| **즉시** | KEV 등재 / SSVC Exploitation = active | 노출 자산을 바로 확인하고 패치 또는 차단 |
| **우선** | EPSS 50% 이상 / poc + Automatable yes + Impact total / poc + CVSS 9.0 이상 | 정기 패치를 기다리지 말고 앞당겨 처리 |
| **계획** | CVSS 7.0 이상 / EPSS 10% 이상 / poc 있음 | 정기 패치 주기에 포함 |
| **관찰** | 위 조건에 모두 해당 없음 | 변화가 있는지 관찰 |
| **정보 부족** | CVSS·SSVC가 모두 없고 위에도 해당 없음 | 벤더 권고를 직접 확인 |

:::warning 이 임계값은 사이트 자체 기준이다
등급 기준값(EPSS 50%·10%, CVSS 9.0·7.0)은 **Patch First가 정한 자체 기준**이며 공인된 표준이 아니다. 과거 데이터로 효과를 검증하지도 않았다. 조직 환경에 맞게 조정해 쓰는 출발점으로 본다.
:::

## 4. 지표가 엇갈리는 실제 예시

![먼저 볼 취약점 목록](/img/patch-first/priority-list.jpg)

한 지표만 보면 놓친다는 것을 보여 주는 사례다(2026-12-16 기준).

| CVE | 제품 | CVSS | EPSS(백분위) | KEV | SSVC | 등급 |
|---|---|---|---|---|---|---|
| CVE-2026-123903 | VMware vCenter 인증 우회 | 9.8 | 20.7%(97.6) | 등재·침해조사 | active/yes/total | 즉시 |
| CVE-2026-41709 | VMware ESX 로깅 미흡 | 2.7 | 0.9%(61.3) | 등재 | active/no/partial | 즉시 |
| CVE-2026-23871 | WhatsApp IP 정보 노출 | 3.5 | 2.7%(86.4) | 등재 | active/no/partial | 즉시 |
| CVE-2026-115560 | PHP 세션 직렬화 | 9.2(v4.0) | 88.1%(99.8) | 없음 | none/no/total | 우선 |
| CVE-2026-132191 | ADTRAN 하드코딩 키 | 9.8 | 0.16%(5.2) | 없음 | none/yes/total | 계획 |

읽는 법:

- **vCenter** — 네 지표가 모두 높은 전형적 최우선. 아래 상세 화면이 이 사례다.
- **ESX·WhatsApp** — CVSS는 낮지만 **실제 악용돼** "즉시". CVSS만 보면 놓친다.
- **PHP** — KEV에 없고 SSVC도 악용 없음이지만 **EPSS가 매우 높아** "우선". 지표끼리 의견이 갈리는 사례.
- **ADTRAN** — CVSS 9.8이지만 **악용 징후가 없어** "계획".

참고로 최근 90일 CVSS 9.0 이상은 약 4,200건이지만, 그중 KEV·악용 중·EPSS 10% 이상 중 하나라도 해당하는 것은 약 77건뿐이다. **심각도만으로 줄 세우면 97% 이상이 거짓 급함**이 된다 — 이것이 네 지표를 겹쳐 보는 이유다.

## 5. 상세 화면 읽는 법

![취약점 상세 화면](/img/patch-first/detail.jpg)

상세 화면은 한 CVE의 네 지표를 한자리에 모은다.

- **맨 위 빨간 박스** — 등급과 "이렇게 판단한 근거"(어떤 조건에 걸렸는지), 그리고 KEV 조치 기한.
- **설명** — 한글 번역을 위에, 영문 원문을 아래에 함께 둔다(번역은 수동 보강분).
- **CVSS** — 발급 기관(CNA)·버전·대표 점수·벡터·NVD 상태.
- **EPSS** — 확률과 백분위.
- **CISA 판단(SSVC)** — 악용/공격 자동화/기술적 영향.
- **약점 유형(CWE)·영향받는 제품과 버전**.

## 6. 한계 (반드시 함께 기억할 것)

- 등급 임계값은 **사이트 자체 기준**이고 공인 표준이 아니며, 과거 데이터로 검증하지 않았다.
- **자산의 사용 여부·인터넷 노출·업무 중요도·보완 통제는 반영하지 않는다.** 실제 우선순위는 조직 환경에 맞춰 조정해야 한다.
- **KEV에 없다고 악용되지 않는다는 뜻은 아니다.** 아직 확인·등재가 안 됐을 수 있다.
- KEV에 **오래전 등재된 항목도 "즉시"** 로 표시된다(최신 위협만이 아님).
- 공개 직후의 CVE는 점수가 아직 없어 **"정보 부족"이나 낮은 등급**으로 나올 수 있다.

## 7. 더 공부할 거리

- CVSS 벡터를 한 칸씩 읽는 법과 v3.1↔v4.0 차이.
- EPSS 확률과 백분위의 관계(왜 20%가 상위 3%인가).
- KEV 등재 조건과 조치 기한이 정해지는 방식.
- SSVC가 점수 방식과 다른 점, 세 항목의 기준.
- 지표가 엇갈릴 때(PHP 사례)의 판단법.
- 조직 자산 정보를 더하려면 무엇을 추가해야 하나.

## 참고

- [FIRST — EPSS](https://www.first.org/epss/) · [FIRST — CVSS](https://www.first.org/cvss/)
- [CISA — Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) · [CISA — SSVC](https://www.cisa.gov/ssvc) · [CISA — Vulnrichment](https://github.com/cisagov/vulnrichment)
- [NVD](https://nvd.nist.gov/)
- Patch First: [patch.securenomad.kr](https://patch.securenomad.kr)
