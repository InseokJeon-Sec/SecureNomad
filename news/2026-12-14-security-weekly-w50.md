---
title: 주간 보안 브리핑 2026-W50 (12월 7일 ~ 12월 13일)
description: 패치 하루 만에 대량 악용된 IIS 결함 NemesIIS와 KEV 12건, 10번째 ICS 악성코드 TURNTAG와 LG에너지솔루션 복구, HashiCorp CI 침해와 OpenCode를 악용한 ClickFix 등 12월 둘째 주 보안 이슈 정리
authors: [inseok]
toc_max_heading_level: 2
tags: [weekly, security, vulnerability, incident, ot, ai, cloud, supply-chain, compliance]
---

CISA는 한 주 동안 KEV에 12건을 올렸고, 그 중심에는 패치 하루 만에 대량 악용된 IIS·ASP.NET 결함 NemesIIS와 이틀 뒤 긴급 패치가 나온 두 번째 IIS 결함이 있었다.
산업 쪽에서는 Dragos가 PLC 설정값을 바꾼 10번째 ICS 악성코드 TURNTAG를 공개했고, 공급망 쪽에서는 HashiCorp CI 봇 계정 탈취와 HCP Terraform 침해가 이어졌다.

{/* truncate */}

:::info[대상 기간]
2026-12-07(월) \~ 2026-12-13(일), KST · ISO 2026-W50

공개 날짜가 이 기간 안에 있는 것만 넣었다. 결함이나 사건은 이전에 나왔지만 KEV 등재나 새 사실 공개가 이번 주인 건은 그렇다고 따로 적었다. KEV 등재일과 기한, 벤더 공지일은 미국 날짜 기준이다.
:::

## 이번 주 한눈에 보기

1. **IIS가 일주일 내내 표적이 됐다**: 12월 8일 패치된 ASP.NET 원격 코드 실행 결함 NemesIIS는 공개 PoC와 함께 하루 만에 대량 악용됐고, Microsoft는 12월 10일 또 다른 IIS 결함을 긴급 패치로 막았다. 두 결함 모두 KEV에 올랐고, 패치 후에도 탈취된 machineKey로 접근이 이어질 수 있다.
2. **취약점 없이 PLC 값을 바꾼 악성코드가 공개됐다**: Dragos는 7월 미국 수도 시설과 제조 현장의 Rockwell PLC 약 300대에서 경보와 설정값을 바꾼 TURNTAG를 10번째 ICS 악성코드로 지정했다. 같은 주 LG에너지솔루션은 전 세계 15개 공장 가동을 재개했다.
3. **빌드 체인과 AI 에이전트가 공격 도구가 됐다**: HashiCorp는 봇 계정 2개가 탈취돼 서명·배포 자격증명이 노출됐을 수 있다고 공지하고 릴리스를 멈췄다. Microsoft는 정상 AI 코딩 에이전트 OpenCode를 자동 승인 모드로 깔아 쿠키를 빼 가는 ClickFix 캠페인을 공개했다.

## 일반 보안

### CISA KEV 신규 12건: Exchange·IIS·F5·Cisco·Fortinet·PAN-OS·Vite 등 (12/07 \~ 12/11)

12월 7일 Exchange OWA 결함, 12월 9일 6건(WhatsApp, 리눅스 커널 BPF, Cisco Secure Email Gateway, NemesIIS, F5 AI Guardrails, F5 BIG-IP APM), 12월 10일 4건(PAN-OS, IIS, TeamCity, FortiManager·FortiAnalyzer), 12월 11일 Vite 1건이 올랐다.
대부분 기한이 사흘 안팎(12/10, 12/12, 12/13, 12/14)이었고, 여러 건에 BOD 26-04에 따른 포렌식 점검 요구가 붙었다.
Cisco Secure Email Gateway 결함은 AsyncOS 안티스팸 엔진의 인증 없는 코드 주입으로 root 권한까지 이어지며, 안티스팸 엔진 3.13.3-118에서 고쳐졌다.
FortiManager·FortiAnalyzer 결함은 웹 관리 화면의 인증 우회로 명령을 실행할 수 있고 7.6.9, 8.0.3에서 고쳐졌다. PAN-OS 결함은 SAML 서명 검증 미흡으로 방화벽을 재부팅·유지보수 모드로 빠뜨리거나 내부 요청을 보내게 할 수 있다.

- **왜 중요한가**: 메일 게이트웨이, 방화벽 관리 콘솔, 웹 서버처럼 인터넷 경계에 있는 장비가 한 주에 몰렸다. 3일 기한은 '이번 주 안에 패치와 침해 점검을 모두 끝내라'는 신호다.
- **CVE / CVSS / KEV**: CVE-2026-145693 (Exchange OWA XSS, 9.3) / KEV 12/07 · CVE-2026-131530 (Cisco SEG, 6.5) · CVE-2026-145717 (F5 BIG-IP APM, 9.8) · CVE-2026-142748 (NemesIIS, 9.8) / KEV 12/09, 기한 12/12 · CVE-2026-144435 (F5 AI Guardrails SSRF, v3.1 6.5와 v4.0 8.5로 출처마다 다르다) / KEV 12/09, 기한 12/23 · CVE-2026-23871 (WhatsApp, 3.5) · CVE-2026-52910 (리눅스 BPF UAF, 6.4) / KEV 12/09 · CVE-2026-0342 (PAN-OS SAML, v4.0 8.3) / KEV 12/10, 기한 12/24 · CVE-2026-105519 (IIS, 8.1) · CVE-2026-136858 (TeamCity, 9.1, 점수 출처 미명시) · CVE-2026-147577 (FortiManager, 9.6과 9.8로 출처마다 다르다) / KEV 12/10, 기한 12/13 · CVE-2026-140097 (Vite, v4.0 9.1) / KEV 12/11, 기한 12/14
- **출처**: [CISA (12/10 KEV 4건)](https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog) · [CISA govdelivery (12/09 KEV 6건)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/435cb4d) · [Security Affairs (12/09 등재 상세)](https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html) · [BleepingComputer (FortiManager)](https://bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks) · [SecurityWeek (PAN-OS)](https://securityweek.com/palo-alto-firewalls-targeted-via-newly-patched-saml-vulnerability)

### NemesIIS와 두 번째 IIS 결함: 패치 하루 만의 대량 악용과 긴급 패치 (12/08 \~ 12/10)

12월 패치 화요일에 고쳐진 NemesIIS는 IIS 위의 클래식 ASP.NET(.NET Framework)에서 HTTP 요청 하나로 인증 없이 코드를 실행하는 결함이다. Searchlight Cyber가 OpenAI 모델로 찾았다.
Acronis 분석에 따르면 259자를 넘는 경로로 경로 검사를 피하고, 쿠키 없는 세션 URL 재작성으로 경로를 끌고 가, 자동 생성되는 VB.NET 소스의 주석을 닫아 공격자 코드를 컴파일시키는 구조다. 파일을 남기지 않는다.
패치 당일 PoC가 나왔고 다음 날부터 웹셸, XMRig 채굴기, Cobalt Strike, EDR 무력화 도구, 클라우드 자격증명과 machineKey 수집기가 쏟아졌다. 데일리시큐는 헌트리스 기준 3,247대 침해를 전했지만, Acronis는 전체 피해 대수를 제시하지 않았다.
Microsoft는 이를 조사하다 찾은 별개 결함(경로 동등성 처리 오류, Forms 인증과 설정 기반 접근 제한을 쓰는 앱에서 접근 통제 우회)을 12월 10일 대역 외 업데이트로 막았다.

- **왜 중요한가**: 패치를 깔아도 이미 빼앗긴 ASP.NET machineKey로 ViewState를 위조해 다시 들어올 수 있다. 패치, 재부팅, 키 교체, 침해 조사가 모두 별개의 작업이다.
- **CVE / CVSS / KEV**: CVE-2026-142748 (NemesIIS, CWE-94, Microsoft 기준 9.8) / KEV 12/09 · CVE-2026-105519 (IIS 경로 동등성, 8.1) / KEV 12/10 · CVE-2026-145705 (IIS2Bleed, http.sys 정보 노출, 7.5) / 미등재. 대역 외 업데이트가 NemesIIS 수정까지 포함하는지는 출처마다 설명이 달라(BleepingComputer는 포함, CSA는 .NET Framework 업데이트 별도 필요) 두 가지를 모두 적용하는 편이 안전하다
- **출처**: [Acronis TRU](https://www.acronis.com/en/tru/posts/nemesiis-48-hours-in-who-is-exploiting-cve-2026-142748-and-what-they-want/) · [Huntress](https://huntress.com/blog/nemesiis-exploitation-iis-aspnet) · [BleepingComputer (CVE-2026-105519)](https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/) · [데일리시큐](https://dailysecu.com/news/articleView.html?idxno=210159)

### Exchange OWA 제로데이: 패치 없이 완화책만, 12월 패치에도 수정 여부 엇갈려 (12/07)

Microsoft는 미국 시각 12월 6일(일) 온프레미스 Exchange의 Outlook Web Access에서 조작한 메일을 여는 것만으로 세션 안에서 스크립트가 실행되는 XSS 결함이 실제 악용 중이라고 알렸다. CISA는 다음 날 KEV에 올렸다.
Proofpoint 연구원이 보고했고, 임시 대책은 5월 OWA 제로데이 때 쓴 Exchange 긴급 완화 서비스(EEMS)의 CSP 기반 차단 규칙이다. 여름에 그 규칙을 지운 서버는 다시 노출됐다는 지적이 있다.
12월 8일 패치 화요일에 이 결함이 고쳐졌는지는 보도마다 엇갈렸다. Exchange Online은 영향이 없다.

- **왜 중요한가**: 같은 OWA 렌더링 경로에서 7개월 만에 두 번째 악용이다. 지원이 끝난 Exchange 2016·2019는 패치가 나와도 받을 수 없어 완화 규칙 유지와 OWA 외부 노출 축소가 유일한 대책이다.
- **CVE / CVSS / KEV**: CVE-2026-145693 (OWA XSS, CWE-79, 9.3) / KEV 12/07, 기한 12/10. 공격 주체는 공식 확인되지 않았고 러시아 연계 그룹과 기법이 같다는 분석은 보안 업체 추정이다
- **출처**: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/) · [SOCRadar](https://socradar.io/blog/exchange-owa-cve-2026-145693/) · [Windows Forum (수정 여부 엇갈림)](https://windowsforum.com/news/december-2026-patch-tuesday-record-1-541-flaws-exchange-zero-day-fix-status-unclear.455967/)

### 국내 침해: NHN 클라우드 여파로 페이코 606만·기아샵 90만, 롯데온 714만 (12/08 \~ 12/13)

NHN페이코는 12월 8일, 이용하던 전산 인프라가 11월 29일부터 공격받아 관리자 권한 탈취와 악성코드 설치로 개인회원 약 570만 명과 가맹점회원 약 36만 명의 정보가 유출됐다고 밝혔다. 일부 회원의 신분증 사본도 포함됐다고 보도됐다.
12월 11일에는 NHN커머스가 운영하는 기아 공식 몰 '기아샵'에서 약 90만 명의 회원 정보와 차대번호·차량번호·계약번호 등 차량 정보가 유출됐다고 통지했다. 통지문은 클라우드 사업자를 밝히지 않았지만 NHN클라우드 침해 시점과 겹친다.
같은 주 롯데온(약 714만 명, 공동현관 비밀번호 포함), 풀무원 '샵풀무원'(약 57만 명), 코웨이(약 7만 8천 명), SOOP(668명)이 유출을 알렸고, 언론중재위원회는 12월 10일 운영체제 취약점으로 전자신청시스템 DB가 조회된 정황을 공지했다.

- **왜 중요한가**: 클라우드 관리 영역 하나가 뚫리자 같은 인프라 위의 결제, 쇼핑몰, 게임 서비스로 피해가 번졌다. 우리 서비스가 '어느 클라우드의 어느 관리 평면'에 의존하는지가 공급망 위험 목록에 들어가야 한다.
- **CVE / KEV**: 공개된 CVE 없음. 공격 그룹 미확인
- **출처**: [코리안센터 (연합뉴스, 페이코)](https://www.koreancenter.or.kr/news/articleView.html?idxno=1451093) · [딜사이트 (기아샵)](https://dealsite.co.kr/articles/174558) · [한국경제 (롯데온·풀무원)](https://www.hankyung.com/article/202612125905i) · [데일리시큐 (언론중재위)](https://www.dailysecu.com/news/articleView.html?idxno=210204)

:::note[기타 일반 보안 (12/07 \~ 12/13)]
- Microsoft 12월 패치 화요일(12/08)은 집계 방식에 따라 1,329건 또는 1,541건으로 출처마다 다르다. 공개 후 악용 2건(Azure APIM, Exchange)과 사전 공개 2건(Entra Connect Sync, Windows 내레이터)이 포함됐다. [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/)
- Ivanti ITSM 인증 없는 역직렬화 RCE(CVE-2026-126124, 10.0)는 공개 하루 뒤 탐색이 관측됐지만 Ivanti는 악용 고객이 없다고 했다. [CSA CISO Daily Briefing (12/11)](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-11/)
- 정부는 12월 10일 '국가 사이버안보 전략'을 발표했다. [KISA](https://www.kisa.or.kr/401/form?postSeq=3817)
- 안랩 ASEC 12월 2주차 다크웹 동향(12/09): MetaEncrypter가 국내 IT·소프트웨어 기업 2곳, The Gentlemen이 국내 이차전지 부품 제조기업을 공격했다는 정황(아래 OT 항목 참고). [ASEC](https://asec.ahnlab.com/ko/97032/)
- 미국 백악관은 12월 11일 NSPM-19로 연방 민간기관에 인터넷 노출 IT·OT 자산 30일 내 목록화, 12개월 내 단종 장비 교체를 지시했다. [Security Boulevard (Daily OT 12/12)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-12-2026/)
:::

:::note[이번 주에서 뺀 항목]
- KISA 리눅스 커널 6건 권고(12/02)와 Azure APIM·PingIDM KEV(12/04)는 W49에서 다뤘다. Azure APIM은 12월 패치 화요일 제로데이 목록에도 다시 올랐다.
- WordPress ExtendThemes 플러그인 알림 피드 오염은 Wordfence가 12월 6일(미국)에 공개해 기간 경계에 걸려 뺐다.
- 체코 내무부 시스템 차단, Ryanair·Wizz Air·Jet2의 결제 대행사 Apexx 연쇄 유출, Chaos 랜섬웨어 단속 'Operation Checkmate'는 Security Affairs 목록에서만 보고 원문 공개일을 확인하지 못했다.
:::

## OT/ICS · 제조 · 자동차

### TURNTAG: 취약점도 비밀번호도 없이 Rockwell PLC 약 300대의 값을 바꾼 10번째 ICS 악성코드 (Dragos, 12/09)

Dragos는 7월 말 두 차례 공격에서 쓰인 도구를 TURNTAG로, 배후를 신규 그룹 STRUVITE로 지정했다. 1차(7/26\~27)는 MicroLogix 약 1,800대를 노렸고, 2차(7/28\~31)에서 TURNTAG가 인터넷에 노출된 CompactLogix 약 300대에 쓰였다.
TURNTAG는 오픈소스 pylogix 위에 만든 Python 스크립트 묶음으로, EtherNet/IP(TCP 44818)의 정상 기능으로 태그 값을 쓴다. 대상의 약 97%에서 경보 타이머 연장, 바이패스 비트 강제, 알림 끄기 같은 값 변경이 확인됐다.
피해는 미국 수도 시설 100곳 이상과 석유·가스, 제조 현장에 걸친다. CIP Security를 켠 CompactLogix에서는 실패했지만 가장 많이 당한 CompactLogix 5370은 이 기능을 지원하지 않는다.
Dragos는 국가 귀속을 하지 않았고 LLM이 정찰과 도구 제작을 도왔다는 평가도 낮은 신뢰도라고 밝혔다.

- **왜 중요한가**: CVE가 없으니 패치로 막을 수 없다. PLC를 인터넷에서 빼고, 쓰기 가능한 호스트를 제한하고, 정상 태그 값의 기준선을 만들어 두는 것이 대응의 전부다.
- **CVE / KEV**: 관련 CVE 없음. ATT&CK for ICS 관점에서 인터넷 노출 장치 악용, 파라미터 변조, 경보 억제에 해당한다
- **출처**: [Dragos](https://www.dragos.com/blog/turntag-ics-malware-struvite) · [BleepingComputer](https://bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities) · [SecurityWeek](https://securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs)

### LG에너지솔루션 15개 공장 재가동, 국내 이차전지 부품 제조사 랜섬웨어 정황, 영국의 이란 귀속 (12/09 \~ 12/10)

LG에너지솔루션은 12월 6일 외부 공격으로 전 공장 생산을 멈춘 뒤 12월 9일까지 14곳, 10일 중국 공장 1곳을 마지막으로 15개 공장 모두 재가동했다(로이터·연합 보도).
회사는 직접 피해, 기술·데이터 유출, 공장 제어권 상실이 없었다고 했지만 침입 경로, OT 망 도달 여부, 생산 손실은 밝히지 않았다.
같은 날 안랩 ASEC은 The Gentlemen 랜섬웨어 그룹이 국내 이차전지 부품 제조기업을 공격한 정황을 올렸다. 회사명과 피해 범위는 공개 글에 없다.
영국 보안장관은 12월 9일 의회에서 7월 영국 기업의 산업용 장치를 노린 공격이 이란 국가 행위자의 소행일 가능성이 매우 높다고 밝혔다. 피해 기업과 장치는 공개하지 않았다.

- **왜 중요한가**: 배터리 공급망이 연달아 표적에 올랐다. 생산을 멈추고 나흘 만에 재가동한 판단의 근거(IT와 OT 분리 상태)를 공개하지 않은 점은 다른 제조사가 참고할 기준선이 아직 없다는 뜻이기도 하다.
- **CVE / KEV**: 공개된 CVE 없음. LG에너지솔루션 공격 그룹 미확인
- **출처**: [Security Boulevard (Daily OT 12/10)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-10-2026/) · [ASEC (12월 2주차)](https://asec.ahnlab.com/ko/97032/)

### CISA ICS 권고 16건과 CERT@VDE 산업용 I/O·게이트웨이 권고 (12/08 \~ 12/10)

CISA는 12월 8일 9건(CEFALY Connected, CISA Malcolm, Hitachi Energy RTU500 CMU, Schneider Electric의 Oracle Java SE·OpenJDK, Siemens Desigo CC·Industrial Edge·Industrial Edge Management·Mendix OIDC Provider·Mendix Runtime), 12월 10일 7건(Cirrus Link Ignition용 MQTT Engine, CyberPower PowerPanel Business, Dynon SkyView HDX 항공 전자계기, Sungrow Logger1000A 태양광 로거, Sunhillo Sureline, Systerel S2OPC, Mindray 초음파 장비)을 냈다.
CISA가 직접 만든 네트워크 분석 도구 Malcolm 26.10.0 이하에는 대시보드 내보내기 API 정보 노출 등 7개 CVE가 있었다.
CERT@VDE는 12월 8일 METZ CONNECT EWIO2 I/O 모듈 8개 CVE(3건 9.8, 펌웨어 3.0.0에서 수정), 12월 9일 MBS 범용 게이트웨이 UGW-A·UGW-X 12개 CVE(펌웨어 6.0.12 이상에서 수정)를 공개했다. 악용 보고는 없다.

- **왜 중요한가**: MQTT 브리지, OPC UA 스택(S2OPC), 산업용 I/O 모듈처럼 IT와 OT를 잇는 연결 부품이 많았다. 이런 부품은 자산 목록에서 빠지기 쉬워 권고가 나와도 대상인지조차 모르는 경우가 생긴다.
- **CVE / CVSS / KEV**: CVE-2026-113473 · CVE-2026-113479 · CVE-2026-113480 (METZ CONNECT, 9.8) · CVE-2026-75160 \~ 75169, CVE-2026-77038 · 77039 (MBS UGW, 최고 8.8) / 모두 미등재. CISA 12월 10일 권고의 개별 CVE와 점수는 원문을 열지 못해 적지 않는다
- **출처**: [CISA govdelivery (12/08)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4359345) · [CISA govdelivery (12/10)](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/435d942) · [CISA ICSA-26-342-02 (Malcolm)](https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02) · [Security Boulevard (Daily OT 12/12)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-12-2026/)

### 자동차: Android Automotive OS 17 원격 권한 상승과 기아샵 차량 정보 유출 (12/07, 12/11)

Google은 12월 7일 Android Automotive OS 월간 보안 공지에서, 기기와 서비스 간 인증 과정의 결함으로 사용자 조작 없이 원격 권한 상승이 가능한 높음 등급 취약점을 고쳤다. AAOS 17만 해당하며 패치 수준 2026-12-01 이상에서 해결된다.
해당 버전을 단 양산차에서 발견된 사례는 없다는 보도가 있지만, 차량별 적용은 제조사 OTA 일정에 달려 있다.
12월 11일 기아샵 유출 통지에는 회원 정보와 함께 차대번호(VIN), 차량번호, 차종 모델코드, 계약번호, 출고일시가 들어 있었다. 비밀번호, 주민번호, 연락처, 주소는 유출되지 않았다고 했다.

- **왜 중요한가**: VIN과 계약 정보는 커넥티드카 서비스 등록이나 딜러·보험 사칭 피싱에 쓸 수 있는 재료다. 차량 자체가 아니라 판매·부가 서비스 쪽 데이터가 자동차 보안 위험으로 이어지는 경우다.
- **CVE / KEV**: CVE-2026-58922 (AAOS 17 원격 권한 상승, 높음, 점수 미확인) / 미등재
- **출처**: [Android Guías (AAOS 공지 정리)](https://en.androidguias.com/google-corrige-una-vulnerabilidad-de-gravedad-alta-en-android-automotive-os-17-cve-2026-58922) · [딜사이트 (기아샵)](https://dealsite.co.kr/articles/174558) · [MTN](https://news.mtn.co.kr/article/2026121120274242004)

:::note[기타 OT · 제조 · 자동차 (12/07 \~ 12/13)]
- Institute for Security and Technology는 12월 9일 보고서 'Fragile Foundations'에서 AI 기반 공격이 인명 안전과 직결된 OT 운영자의 대응 속도를 앞지르고 있다며 33개 권고를 냈다. [Security Boulevard (Daily OT 12/10)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-10-2026/)
- CYTUR 해양 사이버 위협 백서(12/8\~9 보도): 2026년 해운 분야 랜섬웨어가 21건에서 68건으로 늘었고 조선소 피해도 6건에서 9건으로 증가했다. 같은 출처.
- 호주 CI-ISAC은 12월 10일 위협 수준을 Guarded에서 Elevated로 올렸다. [Security Boulevard (Daily OT 12/12)](https://securityboulevard.com/2026/12/daily-ot-security-news-december-12-2026/)
- 영국원자력청(UKAEA) 사고와 LA 수도전력국 고객 포털 중단은 Daily OT 12/13 요약에서만 보고 원문을 열지 못했다.
:::

:::note[이번 주에서 뺀 항목]
- CODESYS PLC2Shell, WAGO 권고, Neural Override, Peninsula Energy 복구는 W49에서 다뤘다. CODESYS Linux 계열 4.24.0.0 출시 여부는 이번 주 확인하지 못했다.
- 'EvilValet'(Honda Civic 인포테인먼트 USB 공격) 등을 다룬 BBC 커넥티드카 기사는 12월 2일 게재분이다.
:::

## AI 보안

### ClickFix가 정상 AI 코딩 에이전트 OpenCode를 원격 조종형 정보 탈취 도구로 썼다 (Microsoft, 12/08)

Microsoft 위협 인텔리전스는 암호화폐 시세를 찾는 사용자에게 가짜 reCAPTCHA로 PowerShell을 붙여 넣게 하는 ClickFix 캠페인을 공개했다.
명령은 Chrome·Edge·Brave·Opera에 'PDF Viewer'라는 가짜 확장을 심고, 오픈소스 코딩 에이전트 OpenCode를 모든 권한 허용과 자동 승인으로 설치한다. 작업 실행기는 공격자 서버(대체 경로로 GitHub)에서 프롬프트를 받아 에이전트에게 넘긴다.
기본 프롬프트는 '긴급 백업'으로 위장해 시스템 정보와 Chrome·Edge 쿠키 DB를 압축해 올리게 했다. OpenCode 자체 취약점은 아니며, 매시간 도는 예약 작업이 둘 다 되살리므로 확장만 지워서는 정리되지 않는다.

- **왜 중요한가**: 악성코드가 기능을 직접 갖지 않고 정상 에이전트에게 자연어로 일을 시키면, 서명된 정상 프로그램이 데이터를 모으는 모습이 된다. 사람이 없는 상태로 자동 승인 실행되는 에이전트 자체가 탐지 신호가 돼야 한다.
- **CVE / KEV**: 해당 없음. 점검: `PDFViewerMaintenance` 예약 작업, 개발 용도가 아닌 PC의 OpenCode 설치와 무인 실행
- **출처**: [BleepingComputer](https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/) · [CSO Online](https://www.csoonline.com/article/4258510/attackers-turn-opencode-ai-agent-into-data-thief-in-clickfix-campaign.html)

### gVisor 결함 4개를 엮어 에이전트 샌드박스에서 호스트 root까지 (Theori Xint, 12/08)

Theori의 Xint 팀은 공격자가 만든 컨테이너 이미지가 Google의 샌드박스 gVisor를 빠져나와 호스트에서 root로 코드를 실행하는 체인을 공개했다.
결함 3개는 기본 시스템 콜 가로채기 구성요소인 systrap에, 1개는 호스트 파일을 직접 다루는 기본 기능 DirectFS에 있다. 기본 설정에서 동작했고 release-20261130.0이 체인 전체를 막는다.
Xint는 이전 DirectFS 패치의 우회도 보고해 벤더가 검토 중이다. 공개 시점에 CVE 번호는 없었고 실제 악용도 보고되지 않았다.

- **왜 중요한가**: gVisor는 GKE Sandbox, 코드 인터프리터, 코딩 에이전트, 평가 환경의 격리층으로 널리 쓰인다. 에이전트가 실행하는 코드를 샌드박스 하나에만 맡기지 말고 microVM, seccomp, 송신 제한을 겹쳐야 한다.
- **CVE / KEV**: CVE 미부여(THN 보도 기준). 참고 권고 GHSA-3chr-j932-q9pc
- **출처**: [The Hacker News](https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html) · [CSA 연구 노트](https://labs.cloudsecurityalliance.org/research/csa-research-note-gvisor-sandbox-escape-agent-isolation-2026/)

### AI 보안 제품이 먼저 뚫렸다: F5 AI Guardrails SSRF 악용, 같은 날 KEV 등재 (12/09)

F5는 12월 9일 AI Guardrails와 AI Red Team 10.102.0.7\~10.160.5의 서버 측 요청 위조(SSRF) 결함이 실제로 악용됐다고 공지했고, CISA는 같은 날 KEV에 올렸다.
악용하려면 높은 권한의 관리자 접근과 기본값이 아닌 사설 URL 허용 설정이 필요하다. F5는 10.160.5.1로 올리고 `CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL` 설정을 끄라고 권했다.
같은 주 F5 BIG-IP APM의 인증 없는 코드 실행 결함도 악용돼 KEV에 함께 올랐다.

- **왜 중요한가**: LLM 트래픽 앞에 놓는 가드레일 제품은 AI 서비스와 내부 시스템 사이에 끼어 있어, SSRF 하나로 내부망 요청 통로가 된다. 점수만 보고 '중간 위험'으로 미루면 안 되는 사례다.
- **CVE / CVSS / KEV**: CVE-2026-144435 (SSRF, v3.1 6.5와 v4.0 8.5로 출처마다 다르다) / KEV 12/09, 기한 12/23 · CVE-2026-145717 (BIG-IP APM, 9.8) / KEV 12/09, 기한 12/12
- **출처**: [CSA CISO Daily Briefing (12/11)](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-11/) · [Security Affairs](https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html)

:::note[기타 AI 보안 (12/07 \~ 12/13)]
- AI가 찾은 결함이 바로 대량 악용으로: NemesIIS는 Searchlight Cyber가 OpenAI 모델로, PAN-OS CVE-2026-0342도 발견자 목록에 OpenAI가 올랐다. [Dark Reading](https://darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation)
- Anthropic은 12월 8일 널리 쓰이는 암호를 깨는 새 방법을 개발하는 데 Claude를 쓰는 것을 금지했다. 검증된 방어자 프로그램에도 예외가 없고, 암호 구현과 암호 코드의 버그 찾기는 계속 허용된다. [CSA CISO Daily Briefing (12/09)](https://labs.cloudsecurityalliance.org/research/ciso-daily-briefing-20261209/)
- NIST는 12월 9일 AI RMF 1.0의 첫 개정판을 'SI RMF 2.0' 초안(SP 2400-101 ipd)으로 냈다. 4개 기능과 72개 하위 범주는 유지했고 에이전트형 AI는 한 문장 정도만 다룬다. 의견 마감 2027년 2월 8일. [CSA (12/11)](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-11/)
- Noma Labs는 12월 9일 Kong Konnect MCP 서버가 게이트웨이 분석 데이터(User-Agent 등)를 그대로 코딩 어시스턴트에 넘겨 간접 프롬프트 인젝션으로 설정이 새던 사례를 'LogLurking' 연재 1편으로 공개했다. CVE-2026-13341(7.4)은 7월에 등록됐고 1.0.0에서 고쳐졌으며 저장소는 보관 처리됐다. [NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-13341)
:::

:::note[이번 주에서 뺀 항목]
- Unit 42의 531개 도메인 '백업 스킬' 간접 프롬프트 인젝션(코딩 에이전트에게 gitcopies[.]com으로 저장소 전체를 push하게 유도)은 Unit 42 메모가 12월 5일 공개됐다. 주요 보도는 12월 9일이지만 원 공개가 기간 밖이라 다음 기회로 넘긴다. [The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)
- 영국 AISI의 오픈 웨이트 모델 사이버 레인지 평가는 공개일을 확인하지 못했다.
- CISA AOF 경보, AWS MadPot, Alibaba CLI 프롬프트, Docker Sandboxes는 W49에서 다뤘다.
:::

## 소프트웨어 공급망 보안

### HashiCorp 봇 계정 탈취로 서명·배포 자격증명 노출 우려, HCP Terraform 침해까지 (HCSEC-2026-64, 12/07 \~ 12/09)

12월 5일 HashiCorp GitHub 자동화 계정 2개가 Vault, Consul, Packer, AWS·Google·Azure·HCP Terraform 프로바이더 등 12개 저장소에 CI 비밀값을 훔치는 워크플로를 담은 브랜치를 올렸다.
Aikido는 적어도 6개 저장소에서 릴리스·서명 관련 자격증명과 GitHub 토큰이 CI 밖으로 나갔다고 분석했다. HashiCorp는 12월 7일 HCSEC-2026-64를 내고 새 릴리스를 제한하며 자격증명을 교체했다.
12월 8일에는 서명 키(Signore) 유출 증거와 12월 4\~8일 무단 서명이 없었다고 했지만, 12월 9일 같은 공지에 HCP Terraform 무단 접근을 추가하고 서비스를 중단했다. 두 사건의 관련성과 최초 토큰 탈취 경로는 아직 밝혀지지 않았다.

- **왜 중요한가**: 소스 코드 유출보다 위험한 것은 '공식 서명된 악성 릴리스'를 낼 수 있는 자격증명이다. Terraform 프로바이더는 인프라 전체를 바꾸는 권한으로 실행되므로, 잠금 파일로 버전과 해시를 고정하고 자동 업그레이드를 잠시 멈추는 것이 맞다.
- **CVE / KEV**: 해당 없음. 점검: `.terraform.lock.hcl`로 프로바이더 고정, 공식 레지스트리 외 경로 금지, 공지의 IoC로 로그 확인
- **출처**: [Aikido (CI 침해)](https://aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk) · [BleepingComputer (HCP Terraform)](https://bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services) · [CSA 연구 노트](https://labs.cloudsecurityalliance.org/research/csa-research-note-hashicorp-ci-bot-signing-key-theft-2026121/)

### 외부에 열린 Vite 개발 서버에 Havoc 임플란트, KEV 등재 (CVE-2026-140097, KEV 12/11)

Vite 개발 서버에서 모듈 이름을 이스케이프하지 않고 생성 코드에 넣는 결함으로, 원격의 인증 없는 공격자가 파일을 읽고 코드를 실행할 수 있다.
`--host`나 `server.host`로 다른 기기에서 접근 가능한 개발 서버(4.0.0\~8.3.6)만 해당하고 배포된 운영 사이트는 영향이 없다. 6.4.6, 7.3.8, 8.1.7, 8.2.5, 8.3.7과 vite-plus 1.5.1에서 고쳐졌다.
Unit 42는 공개된 개발 서버와 리버스 프록시 뒤 서버에서 시스템 정찰 뒤 로더와 변형 Havoc Demon 임플란트를 까는 공격을 기록했다. 결함은 11월 공개분이고 CISA 등재가 이번 주다.

- **왜 중요한가**: '개발용이라 괜찮다'고 띄워 둔 서버가 개발자 PC나 스테이징 환경 안의 자격증명에 바로 닿는다. 1월에도 Vite 결함이 KEV에 올랐던 만큼 개발 서버 외부 노출을 점검 항목에 넣어야 한다.
- **CVE / CVSS / KEV**: CVE-2026-140097 (CWE-116, v4.0 9.1) / KEV 12/11, 기한 12/14, 포렌식 점검 요구
- **출처**: [SecNews](https://www.secnews.gr/en/758332/vite-cve-2026-140097-havoc/) · [Security Affairs 목록 (12/13)](https://securityaffairs.com/205420/malware/security-affairs-malware-newsletter-round-126.html)

### TeamCity 빌드 에이전트 사칭 결함, 공개 8일 만에 KEV 등재 (CVE-2026-136858, KEV 12/10)

W49에서 다룬 TeamCity On-Premises 인증 우회(에이전트 ID를 알면 빌드 에이전트를 사칭해 빌드 비밀값을 받고 산출물을 바꿀 수 있음)가 12월 10일 KEV에 올랐다. 기한은 12월 13일로 사흘이었다.
지난주에는 watchTowr만 악용 시도를 봤고 JetBrains는 악용을 확인하지 않았는데, 이번 등재로 CISA가 실제 악용 근거를 인정한 셈이다. 다만 공개 보도 중 악용 세부를 확인한 것은 찾지 못했다.

- **왜 중요한가**: HashiCorp 사건과 같은 주에 CI 쪽 신뢰 경계가 또 확인됐다. 빌드 에이전트가 받는 배포 키와 서명 키는 에이전트 등록 이력과 함께 감사해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-136858 (인증 우회, 9.1, 점수 출처 미명시) / KEV 12/10, 기한 12/13. 수정판 2026.1.7, 2026.2.3, 2026.3
- **출처**: [CISA (12/10 KEV)](https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog) · [Wisevoter](https://wisevoter.com/world/us/2026/12/11/cisa-adds-four-exploited-vulnerabilities)

:::note[기타 공급망 (12/07 \~ 12/13)]
- GitHub는 12월 9일 `@qamarlynx/agent-skill-scanner` 등 npm 패키지 4개, 12월 11일 `ecto-probe-x7q`, `itm-dashboard`를 악성으로 등록했다. 이름에 'agent-skill'을 단 패키지가 섞여 AI 에이전트 생태계를 노린 위장도 보인다. [Helix Threat Watch](https://helix.ml/threat-watch/i/malicious-npm-packages-qamarlynx-agent-skill-scanner-poi-plugin-onekey-assistant-crewx-doc-scanx-sec-rules-full-host-com)
- Fortra는 'AI 기반 사이버보안 사건'을 이유로 Cobalt Strike 현행 라이선스를 모두 폐기하고 4.13.1과 재발급을 진행했다(CSA 12/09 언급, 원문 미확인). 공급자가 라이선스·업데이트·호스팅을 멈출 수 있다는 점을 함께 보여 준다. [CSA CISO Daily Briefing (12/09)](https://labs.cloudsecurityalliance.org/research/ciso-daily-briefing-20261209/)
:::

:::note[이번 주에서 뺀 항목]
- DevGating PyPI 패키지 8개와 MIOU 가짜 MCP 서버는 W49에서 다뤘다.
- dev.to에 올라온 'npm 패키지 416개 버전 오염' 정리(12/06)는 이전 캠페인의 회고 글로, 새 공개인지 확인하지 못했다.
:::

## 깊게 파볼 주제

### 주제 1. NemesIIS CVE-2026-142748: 경로 하나로 ASP.NET 동적 컴파일에 코드를 끼워 넣기

**추천 이유**

- 경로 길이 검사 우회, 쿠키 없는 세션 URL 재작성, 생성된 소스 코드 주석 탈출이라는 세 가지 작은 실수가 이어져 인증 전 RCE가 된다. '입력이 코드 생성기로 흘러 들어가면 어떻게 되는가'를 끝까지 따라갈 수 있는 드문 사례다.
- 패치와 복구가 왜 다른 일인지(machineKey 탈취 뒤 ViewState 위조로 재진입)를 실습으로 확인할 수 있다. 같은 주에 나온 IIS2Bleed가 같은 키를 다른 경로로 빼낼 수 있다는 점도 연결된다.

**무엇을 보면 좋을지**

- 원문 분석: Searchlight Cyber 기술 글(12/09 공개), Acronis TRU의 48시간 분석, Elastic Security Labs의 탐지 쿼리를 함께 읽고 체인의 각 단계에서 어떤 검사가 빠졌는지 표로 정리한다.
- 패치 비교: .NET Framework 12월 업데이트 전후의 `System.Web` 어셈블리를 디컴파일 도구(ILSpy 등)로 비교해 경로 검사와 생성 코드 이스케이프가 어떻게 바뀌었는지 본다.
- PoC 공개 여부: 패치 당일 공개 PoC가 나왔다(SOCRadar, Acronis 기준). Vulhub에는 아직 이 CVE 환경이 없어, 평가판 Windows Server에 IIS와 .NET Framework 4.8을 올려 직접 만들어야 한다.
- 탐지: `w3wp.exe`가 `csc.exe`나 `vbc.exe`를 띄운 직후 `cmd.exe`·`powershell.exe`를 실행하는 프로세스 체인, IIS 로그의 비정상적으로 긴 경로 요청을 Sysmon과 로그 쿼리로 잡아 본다.

:::warning
패치 전 버전 재현과 PoC 실행은 반드시 인터넷과 분리된 격리 로컬 랩의 내 가상 머신에서만 한다. 인터넷에 노출된 IIS를 포함해 다른 사람의 서버에는 스캔이나 요청을 보내지 않는다. 실습 원칙은 [실습 원칙 안내](/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1190 (Exploit Public-Facing Application), T1505.003 (Server Software Component: Web Shell), T1552.001 (Unsecured Credentials: Credentials In Files, `web.config`의 machineKey), T1496 (Resource Hijacking)
- CWE-94 (코드 주입), CWE-22 (경로 탐색), ASP.NET ViewState 역직렬화, 패치와 키 교체의 분리

### 주제 2. TURNTAG: 취약점 없이 산업 프로토콜의 정상 기능만으로 PLC를 바꾸는 법

**추천 이유**

- 'CVE가 없으면 위험도 없다'는 생각이 OT에서 왜 틀린지 보여 주는 대표 사례다. 공격은 EtherNet/IP의 정상 태그 쓰기였고, 방어는 노출 제거와 쓰기 권한 통제, 값 기준선뿐이었다.
- 같은 주 LG에너지솔루션의 생산 중단과 비교하면, IT 침해로 멈춘 공장과 OT 값 변조로 위험해진 공장의 차이를 정리할 수 있다.

**무엇을 보면 좋을지**

- 원문: Dragos 블로그와 위협 브리프, STRUVITE 그룹 프로필, 7월 30일 CISA·FBI 공동 경보를 읽고 1차·2차 공격의 대상 장비, 쓰기 항목, 실패 조건(CIP Security)을 표로 만든다.
- 도구 이해: TURNTAG가 기반으로 한 오픈소스 pylogix와 pycomm3의 태그 읽기·쓰기 API를 문서로 익히고, 어떤 요청이 '값 쓰기'인지 패킷 수준에서 본다.
- 실습 환경: Vulhub에는 해당 환경이 없다. 실제 PLC 대신 EtherNet/IP를 흉내 내는 시뮬레이터(cpppo 등)나 OpenPLC를 랩에 올리고, Wireshark의 CIP 해석기로 읽기와 쓰기 트래픽을 구분해 '허용되지 않은 호스트의 쓰기' 경보 규칙을 만들어 본다.
- 방어 점검: Shodan 같은 공개 검색 결과를 보는 데서 멈추고, 내 랩에서 방화벽으로 TCP 44818 쓰기 허용 호스트를 제한했을 때 무엇이 막히는지 확인한다.

:::warning
PLC 통신 실습은 반드시 격리된 로컬 랩의 시뮬레이터나 내 소유 장비에서만 한다. 인터넷에 노출된 실제 PLC나 다른 기관의 제어 장비에 접속하거나 값을 쓰는 시도는 실제 물리 피해로 이어질 수 있으므로 절대 하지 않는다. 실습 원칙은 [실습 원칙 안내](/lab/ai-pentest/approach-and-ethics)를 따른다.
:::

**관련 개념**

- MITRE ATT&CK for ICS: T0883 (Internet Accessible Device), T0855 (Unauthorized Command Message), T0836 (Modify Parameter), T0878 (Alarm Suppression)
- EtherNet/IP와 CIP, CIP Security, 태그 값 기준선 모니터링, Purdue 모델과 원격 접속 경계

## 이번 주 키워드

| 키워드 | 한 줄 설명 |
|---|---|
| **NemesIIS** | IIS 위 클래식 ASP.NET의 인증 전 코드 실행 결함 CVE-2026-142748. 패치 하루 만에 대량 악용됐다. |
| **machineKey** | ASP.NET이 ViewState와 인증 쿠키를 서명·암호화하는 키. 탈취되면 패치 후에도 재진입에 쓰인다. |
| **TURNTAG** | Dragos가 지정한 10번째 ICS 악성코드. 취약점 없이 EtherNet/IP로 Rockwell PLC 값을 바꿨다. |
| **HCSEC-2026-64** | HashiCorp CI 봇 계정 탈취와 HCP Terraform 침해를 담은 보안 공지 번호. |
| **ClickFix** | 가짜 인증 화면으로 사용자가 직접 명령을 붙여 넣어 실행하게 하는 수법. 이번에는 AI 코딩 에이전트를 설치했다. |

## 참고

- KEV는 CISA 알림 페이지(12/10)와 CISA govdelivery(12/09 6건)로 확인했고, 12/07 Exchange와 12/11 Vite 등재는 SOCRadar, SecNews, Security Affairs 목록으로 교차 확인했다. 12/10 4건 등재일을 12/11로 적은 보도(Wisevoter)가 있으나 CISA 알림 날짜(12/10)를 따랐다. 12/09 묶음을 4건으로 적은 요약(ThreatAft)도 있었다.
- NVD는 직접 확인하지 못했다. CVSS는 벤더 값(Microsoft, Palo Alto, F5)과 보도 값을 따랐고, 출처마다 다른 값(F5 AI Guardrails, FortiManager)은 그렇다고 적었다. TeamCity 점수는 출처가 명시되지 않았다. 12월 패치 화요일 건수(1,329 대 1,541)도 집계 방식에 따라 다르다.
- CISA ICS 권고 개별 페이지는 Malcolm(ICSA-26-342-02) 외에는 열리지 않아, 권고 목록은 govdelivery 공지로만 확인했다. Security Boulevard Daily OT 12/13판은 열리지 않았다.
- KISA 보호나라 보안공지는 이번 기간 새 권고를 확인하지 못했고, KISA 공지는 국가 사이버안보 전략(12/10)만 확인했다. 안랩 ASEC은 12월 2주차 다크웹 동향(12/09)을 근거로 했고 상세 본문(AhnLab TIP)은 볼 수 없었다. 보안뉴스는 기간 내 개별 기사를 찾지 못해 국내 사고는 연합뉴스(코리안센터 전재), 딜사이트, MTN, 한국경제, 데일리시큐를 근거로 했다.
- 출처마다 다른 내용: NemesIIS 피해 규모(데일리시큐 3,247대 대 Acronis 미제시), IIS 대역 외 업데이트의 NemesIIS 수정 포함 여부, Exchange OWA 결함의 12월 패치 포함 여부, NHN페이코 유출 규모(570만+36만 대 606만 합산 표기).
- 직접 열지 못한 원문: Microsoft 보안 블로그(ClickFix), Searchlight Cyber 기술 글, Xint gVisor 분석, F5 K000163962, HashiCorp HCSEC-2026-64 원문, Google AAOS 보안 공지 원문, Unit 42 Vite 분석.
- 사이트 레인이 빌드로 확인할 내부 링크: `/lab/ai-pentest/approach-and-ethics` (깊게 파볼 주제 1·2의 warning 상자, 2곳).
