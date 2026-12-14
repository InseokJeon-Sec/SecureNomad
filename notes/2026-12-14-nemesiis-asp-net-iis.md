---
title: NemesIIS — ASP.NET·IIS를 노린 무인증 원격코드실행, 지금 업계가 대응 중
description: 2026년 12월 초 Microsoft가 잇달아 공개·긴급패치한 IIS/ASP.NET 취약점 묶음(NemesIIS CVE-2026-142748, IIS2Bleed CVE-2026-145705, CVE-2026-105519)을 방어 관점으로 정리한다. .NET Framework와 IIS 구조부터 machineKey 회전까지, 지금 무엇을 해야 하는지 설명한다.
authors: [inseok]
tags: [security, vulnerability, incident, cloud]
---

import YouTube from '@site/src/components/YouTube';

2026년 12월, Microsoft 웹 서버 스택이 연이어 긴급 패치를 받았다. ASP.NET과 IIS를 노린 취약점이 **무인증 원격코드실행(RCE)**으로 이어지고, 공개 직후부터 실제 공격에 쓰이고 있다. CISA·CERT-EU·금융당국이 잇달아 경보를 냈고, 지금 보안 업계 전체가 대응에 들어간 상태다.

{/* truncate */}

이 글의 영상 버전이다. IIS·ASP.NET 구조부터 machineKey, 세 취약점, 그리고 지금 해야 할 일까지 방어자 눈높이로 정리했다.

<YouTube id="oRrIVsNmEJc" title="요청 한 번에 서버 장악 — NemesIIS, 지금 IIS·ASP.NET 패치 경쟁 중 | SecureNomad 보안이슈" />

핵심만 먼저 말하면 이렇다. **패치는 한 번이 아니라 두 번(12월 8일, 12월 10일) 나왔고, 패치만으로는 부족하며 machineKey까지 교체해야 한다.** 왜 그런지 구조부터 풀어 본다.

## 배경 — IIS, ASP.NET, .NET Framework가 무엇인가

이번 사안을 이해하려면 Windows 웹 서버가 어떻게 포개져 있는지 알아야 한다.

- **.NET Framework** — Microsoft의 Windows용 애플리케이션 실행 환경(런타임)이다. C# 같은 언어로 짠 코드가 이 위에서 돌아간다. 오래된 사내 웹 시스템이 아직도 많이 올라타 있는 토대다.
- **ASP.NET** — 그 .NET Framework 위에서 '웹 애플리케이션'을 만드는 틀이다. 로그인, 게시판, 결제 페이지 같은 걸 이걸로 만든다.
- **IIS(Internet Information Services)** — 그 웹 애플리케이션을 바깥(인터넷)에 띄워 주는 Microsoft의 웹 서버다. 들어온 HTTP 요청을 받아 ASP.NET으로 넘기고, 결과를 돌려준다.

즉 **IIS(문지기) → ASP.NET(웹 앱 틀) → .NET Framework(실행 토대)** 가 한 줄로 이어진다. 이번 취약점은 바로 이 연결 지점, 특히 '요청의 경로(URL)를 해석하는' 단계에서 터졌다.

하나 더 알아 둘 용어가 **machineKey**다. ASP.NET은 사용자 세션·인증 토큰·ViewState 같은 데이터를 서버 비밀 키(machineKey)로 서명·암호화한다. 이 키가 새면 공격자가 **정상인 척 위조한 데이터를 서버가 믿게** 만들 수 있다. 그래서 키 유출은 그 자체로 추가 코드 실행의 발판이 된다. 이번 대응에서 '패치 후 machineKey 교체'가 반복해서 강조되는 이유다.

## 무엇이 뚫렸나 — 세 개의 취약점

이번 건은 단일 취약점이 아니라 **세 개가 겹쳐 나온 묶음**이다.

| CVE | 별칭 | 대상 | 성격 | 심각도 | 악용 |
|---|---|---|---|---|---|
| CVE-2026-142748 | NemesIIS | ASP.NET on .NET Framework (3.5, 4.6.2–4.8.1) | 무인증 코드 인젝션 → RCE | CVSS 9.8 | 활발히 악용 중 |
| CVE-2026-145705 | IIS2Bleed | Windows HTTP.sys (HTTP/2·HTTP/3) | 메모리 범위 초과 읽기(정보 유출) | CVSS 7.5 | 공개 악용 미확인 |
| CVE-2026-105519 | — | IIS(Forms 인증 + 설정 기반 접근 규칙) | 접근 제어 우회 → RCE | CVSS 8.1 | 활발히 악용 중 |

- **NemesIIS(CVE-2026-142748)** — 이번 사태의 중심이다. IIS·ASP.NET이 URL 경로를 해석·정규화하는 과정의 허점을 이용해, 조작된 입력이 ASP.NET 런타임 컴파일러까지 도달한다. 결과적으로 **인증 없이, 조작된 HTTP 요청 한 번**으로 공격자 코드가 IIS 작업자 프로세스(w3wp.exe) 권한으로 실행된다. 공개 몇 시간 만에 PoC가 돌았고, 공격 후에는 machineKey 탈취·자격증명 수색·2차 악성코드 설치가 관측됐다. Windows 10·11, Server 2016~2025가 영향권이다.
- **IIS2Bleed(CVE-2026-145705)** — HTTP 요청을 가장 먼저 받는 커널 드라이버 HTTP.sys의 결함이다. HTTP/2·HTTP/3에서 다중 범위(range) 요청을 셈하는 버그로 **인접 메모리가 새거나 서버가 다운**된다. 새는 메모리에 web.config나 machineKey가 섞이면 추가 공격으로 번진다. HTTP/1.1만 쓰면 해당하지 않는다.
- **CVE-2026-105519** — IIS가 경로를 '같은 경로'로 잘못 보는 문제(path equivalence)로, 설정상 막아 둔 영역의 접근 제한을 우회해 RCE로 이어진다. 제로데이로 악용돼 **12월 10일 별도 긴급(OOB) 패치**가 나왔다.

## 왜 특히 위험한가

- **무인증**이다. 로그인 없이, 사용자 클릭도 없이, 바깥에서 요청 한 번으로 성립한다.
- **기본 구성도 대상**이다. 특수한 설정이 아니라 기본 애플리케이션까지 노출된다고 CISA가 명시했다.
- **연쇄된다**. 정보 유출(IIS2Bleed)로 machineKey가 새면, 그 키로 다른 공격의 성공률이 올라간다. 세 취약점이 서로를 돕는다.
- **이미 쓰이고 있다**. NemesIIS와 105519는 실제 악용이 확인됐고, 공개 직후부터 공격이 관측됐다. '패치 경쟁'이 이미 시작된 상태다.

## 지금 해야 할 일

1. **패치를 두 번 모두 적용한다.** 12월 8일 .NET Framework 업데이트(NemesIIS·IIS2Bleed)와 12월 10일 IIS OOB 업데이트(CVE-2026-105519)는 **별개**다. 하나만 적용하면 다른 구멍이 남는다. 적용 후 재부팅 또는 IIS 재시작이 필요하다.
2. **machineKey를 교체한다.** 패치만으로는 이미 샜을 수 있는 키가 무효화되지 않는다. 키를 새로 발급하고, 로드밸런싱된 서버들 사이에서 동일하게 동기화한다.
3. **침해 흔적을 찾는다.** w3wp.exe가 cmd.exe·PowerShell·vbc.exe 같은 자식 프로세스를 띄운 적이 있는지, 예상치 못한 프로세스 생성이 없는지 점검한다. 노출된 IIS 호스트가 어디인지부터 파악한다.
4. **WAF는 임시 가림막일 뿐이다.** 엣지 WAF 규칙은 시간을 벌어 줄 뿐 근본 수정이 아니다. 패치가 우선이다.

## 한 줄 정리

> 패치는 두 번, machineKey는 한 번 더 — IIS/ASP.NET은 지금 '패치 경쟁' 중이다.

Windows 웹 서버(IIS·ASP.NET·.NET Framework)를 외부에 노출해 운영 중이라면, 12월 8일·10일 업데이트를 모두 적용하고 machineKey를 교체한 뒤 침해 흔적을 점검하는 것이 지금 가장 시급한 일이다.

## 참고

- [Microsoft Security Blog — Critical ASP.NET and IIS vulnerabilities](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)
- [CISA — Critical Vulnerabilities Impacting ASP.NET and .NET Framework Require Immediate Patching](https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching)
- [CERT-EU — Critical Vulnerabilities in Microsoft IIS, .NET Framework and HTTP.sys (2026-024)](https://cert.europa.eu/publications/security-advisories/2026-024/)
- [Unit 42 — NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited](https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/)
