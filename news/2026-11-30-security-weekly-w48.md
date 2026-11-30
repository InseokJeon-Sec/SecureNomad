---
title: 주간 보안 브리핑 2026-W48 (11월 23일 ~ 11월 29일)
description: KEV 18건 중 Mitel MiCollab·Xen Orchestra·Drupal·GeoServer와 사흘 기한, AI 에이전트 공격을 공식 확인한 영국 NCSC·스위스 BACS, SAP GitHub 토큰 탈취와 인터넷우체국 11만여 명 유출 등 11월 넷째 주 보안 이슈 정리
authors: [inseok]
toc_max_heading_level: 2
tags: [weekly, security, vulnerability, incident, ot, ai, supply-chain, compliance]
---

CISA는 나흘에 걸쳐 KEV에 18건을 올렸고 Mitel MiCollab, Xen Orchestra, Drupal, GeoServer 등 대부분에 사흘 기한을 걸었다.
영국 NCSC와 스위스 BACS가 AI 에이전트 공격을 공식 경고·확인했고, SAP는 GitHub 토큰 탈취를, 국내에서는 인터넷우체국이 11만여 명 유출을 확인했다.

{/* truncate */}

:::info[대상 기간]
2026-11-23(월) \~ 2026-11-29(일), KST · ISO 2026-W48

공개 날짜가 이 기간 안에 있는 것만 넣었다. 결함이나 사건은 이전에 나왔지만 KEV 등재나 새 사실 공개가 이번 주인 건은 그렇다고 따로 적었다. KEV 등재일과 기한은 CISA가 쓰는 미국 날짜다.
:::

## 이번 주 한눈에 보기

1. **KEV 18건, 대부분 사흘 기한**: CISA는 11월 23일 2건, 24일 3건, 25일 10건, 27일 3건을 올렸다. Mitel MiCollab 5건, Xen Orchestra 인증 우회, Juniper Session Smart Router, Drupal 설치기 결함 2건, GeoServer 2건이 실제 악용 중이다.
2. **AI 에이전트 공격이 '공식 확인' 단계로**: 영국 NCSC는 9월 이후 AI 에이전트 공격이 눈에 띄게 늘었다고 경고했고, 스위스 BACS는 5건 중 4건이 침투에 성공했다고 확인했다. 공격은 새 기법이 아니라 오래된 약점을 빠르게 두드리는 방식이었다.
3. **개발 플랫폼과 대국민 서비스가 동시에 뚫렸다**: SAP는 직원 인증 토큰으로 GitHub 소스 코드가 복사·변경된 사고를 조사 중이다. 국내에서는 인터넷우체국(11만 3,855명), 다나와, 과학기술인공제회, Sh수협은행, 한국생산성본부의 침해가 한 주에 나왔다.

## 일반 보안

### CISA KEV 신규 18건: MiCollab·Juniper·Xen Orchestra·Danfoss 10건 일괄 등재 (11/23 \~ 11/27)

11월 23일에는 N-able Mail Assure SSRF와 MONAI Label 경로 탐색이, 24일에는 Drupal 설치기 RCE, Idunno.AntiCsrf, Optimizely Web Experimentation이 올라갔다.
11월 25일에는 한 번에 10건이 올라갔다. Mitel MiCollab의 AWV(화상회의) 구성요소 결함 5건, HPE Juniper Session Smart Router·Conductor 명령 주입, Vates Xen Orchestra 인증 우회, Danfoss AK-SM 800A 냉동 감시 컨트롤러 3건이다.
Xen Orchestra는 위조 인증 토큰에 빈 JSON 객체(`authenticationToken=j:{}`)를 넣으면 관리자로 로그인되는 결함으로, Vates가 공격자 IP와 Tor 주소를 공개했다. Juniper는 조작한 장비 식별자(Salt minion ID)로 root 명령이 실행되며 악용 사례 1건을 확인했다.
11월 27일에는 Drupal 후속 결함과 GeoServer 2건이 올라갔다(아래 항목). 18건 모두 KEV의 랜섬웨어 사용 표시는 확인되지 않음이다.

- **왜 중요한가**: 10건 중 8건이 11월 28일, 나머지 2건이 12월 9일 기한이다. MiCollab과 Xen Orchestra처럼 외부에 노출되기 쉬운 협업·가상화 관리 도구가 묶여 있어 노출 여부부터 확인해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-133323 (MiCollab OS 명령 주입, Mitel MISA-2026-0012 기준 v3.1 10.0) · CVE-2026-133303 (XML 주입, 9.0) · CVE-2026-133275 · CVE-2026-133324 · CVE-2026-133311 (5.3\~5.9) · CVE-2026-103406 (Juniper 명령 주입, 점수 출처 미명시) · CVE-2026-133469 (Xen Orchestra, Vates는 점수 미제공) / 모두 KEV 11/25. 수정: MiCollab 10.3.0.18 이후 KB000129195, xo-server 5.211.2·5.213.1. Danfoss 3건은 OT 영역에 적었다
- **출처**: [The Terminal (11/25 등재 정리)](https://theterminal.space/security/cisa-kev-nov-25-mitel-xen-orchestra-juniper-danfoss) · [IT-Connect](https://www.it-connect.tech/cisa-flags-10-exploited-flaws-in-danfoss-mitel-juniper-and-xen-orchestra/) · [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147590) · [Rescana (Mail Assure)](https://www.rescana.com/post/n-able-mail-assure-cve-2026-134624-ssrf-added-to-cisa-kev-what-customers-should-do-now)

### Drupal 설치기 결함이 두 번 악용됐다: Fail2Install과 후속 사이트 탈취 (11/24, 11/26)

먼저 11월 18일 고친 설치기(`install.php`) RCE CVE-2026-132165(Fail2Install)가 11월 19일부터 실제 사이트에서 악용돼 11월 24일 KEV에 올랐다.
이어 11월 26일 Drupal은 새 결함 CVE-2026-136716을 공개했다. 첫 패치 뒤에도 설치기를 외부에서 열 수 있게 둔 사이트를 탈취할 수 있는 예외 처리 결함으로, 역시 악용 중이며 11월 27일 KEV에 올랐다.
수정은 11.4.14, 11.3.23, 10.6.23이고 11.0\~11.2.x와 10.5.x 이하는 지원이 끝나 수정이 없다. StepSecurity는 인터넷에 노출된 Drupal 약 5만 5,800개 중 약 3만 1,500개가 취약한 브랜치라고 집계했다.

- **왜 중요한가**: 첫 패치만으로 끝나지 않고 설치기 접근 차단이라는 설정까지 해야 막히는 결함이다. 이미 뚫렸을 수 있으니 user 1 계정의 변경 이력과 이메일을 확인하라고 Drupal이 권고했다.
- **CVE / CVSS / KEV**: CVE-2026-132165 (설치기 RCE, 점수 출처 미명시) / KEV 11/24, 기한 11/27 · CVE-2026-136716 (CWE-754, Drupal은 점수 미제공) / KEV 11/27, 기한 11/30
- **출처**: [The Hacker News](https://thehackernews.com/2026/11/drupal-warns-of-new-highly-critical.html) · [Cyber Security News](https://cybersecuritynews.com/drupal-idunno-anticsrf-optimizely-flaws-exploited/)

### GeoServer RCE 체인 2건 KEV, 대규모 표적 검증 정황 (11/23 \~ 11/29)

GeoServer 보안 권고 6건이 11월 23\~24일 공개됐고, 그중 WFS `GetFeatureById` XML 주입(XInclude로 파일 읽기·SSRF)과 서비스 이름 앞에 접두를 붙여 보안을 우회하는 결함 2건이 11월 27일 KEV에 올랐다.
나머지 결함에는 기본값이 문자열 `geoserver`인 remember-me 키로 관리자 세션을 위조하는 문제, JDBC 설정을 통한 코드 실행 등이 있어 서로 엮으면 인증 없는 RCE가 된다.
watchTowr는 11월 25일 공격자가 저장 쿼리를 만들고 확인한 뒤 지우는 방식으로 대상을 대량 검증하는 것을 허니팟에서 봤다. 다만 watchTowr가 지목한 CVE와 KEV 등재 CVE가 다르다고 CSA가 짚었다.
수정은 2.27.7, 2.28.6, 3.0.2이고 CVE-2026-120705는 GeoTools `gt-metadata` 갱신도 필요하다.

- **왜 중요한가**: 공간정보 서버는 공공·국방 조직에서 많이 쓰고 2024년에도 KEV에 오른 전례가 있다. SOCRadar는 동남아 정부·군 조직을 노린 WeaveLotus 활동을 함께 보고했지만, 이번 결함과의 직접 연결은 확인되지 않았다.
- **CVE / CVSS / KEV**: CVE-2026-120705 (XML 주입, GitHub 권고 기준 8.6) · CVE-2026-129243 (서비스 보안 우회, 8.8) / KEV 11/27, 기한 11/30 · CVE-2026-129245 (예측 가능한 remember-me 키, 9.2) · CVE-2026-120704 · CVE-2026-129242 · CVE-2026-129244 / 미등재
- **출처**: [CSA 연구 노트 (11/29)](https://labs.cloudsecurityalliance.org/research/csa-research-note-geoserver-kev-rce-chains-20261129-csa-styl)

### NFS2ROOT: 12년 된 리눅스 nfsd 인증 전 원격 root (CVE-2026-99362, 11/26 \~ 11/29)

리눅스 커널 NFS 서버(nfsd)에서 NFSv4.1 응답 캐시 크기를 0으로 협상하게 한 뒤 80바이트 응답을 밀어 넣어 힙을 61바이트 넘치게 하는 결함이다.
2014년 커밋에서 들어와 Linux 3.16부터 있었고, ANSSI의 연구자와 OpenSec이 각각 찾았다. 수정과 CVE는 11월 20일 나왔고 OpenSec 공개 보도는 이번 주다.
OpenSec은 시험 서버에서 root를 얻는 것을 시연했지만 실제 공격은 알려지지 않았다. 수정은 6.12.117, 6.18.61, 7.3.2이며 배포판 커널은 버전 번호 없이 백포트될 수 있다.

- **왜 중요한가**: NFSv4.1·4.2가 기본이고 TCP 2049만 닿으면 되는 조건이라 내부망 이동 경로로 쓰이기 쉽다. 패치 전에는 2049 포트 제한이나 `/etc/nfs.conf`에서 4.1·4.2를 끄는 완화가 있다.
- **CVE / CVSS / KEV**: CVE-2026-99362 (힙 오버플로, 보도 기준 9.8, 점수 출처 미명시) / 미등재
- **출처**: [Security Affairs](https://securityaffairs.com/204204/security/nfs2root-12-year-old-linux-nfs-flaw-gives-attackers-root.html) · [보안뉴스 목록 (11/26)](https://www.boannews.com/news/articleList.html?sc_section_code=S1N2&view_type=sm)

### 인터넷우체국 11만여 명, 다나와 서비스 중단 등 국내 침해 잇따라 (11/25 \~ 11/28)

우정사업본부는 11월 28일 모바일 인터넷우체국의 '수취인 배달장소 변경' 서비스가 해외 IP로 공격받아, 11월 17\~24일 배송 중이던 등기 수취인 11만 3,855명(법인 포함)의 이름·주소·연락처가 노출됐다고 확인했다. 하루치 분석 결과라 더 늘 수 있다.
다나와 운영사 커넥트웨이브는 11월 26일 외부 침입 정황으로 서비스를 멈췄고 유출 여부를 조사 중이다. 과학기술인공제회는 11월 8일 서버 취약점으로 회원 정보 16개 항목이 유출됐다고 11월 27일 알렸다.
Sh수협은행은 외부 등록금 수납 관리 시스템이 뚫려 고객 54명의 대출·신용 정보가, 한국생산성본부는 첨부파일 기능 결함과 SQL 주입으로 교육 사이트 회원 정보가 유출됐을 수 있다고 밝혔다. 삼성증권 유출 규모는 8,241명에서 1만 2,168명으로 늘었다.

- **왜 중요한가**: 개인정보보호위원회는 올해 1\~10월 유출 신고가 1,019건으로 지난해 전체(447건)의 두 배를 넘었다고 밝혔고, 주된 원인으로 노출된 시스템의 접근통제·API 변조·인증 우회를 꼽았다. 이번 주 사례 상당수가 본 시스템이 아닌 부가 서비스나 외부 위탁 시스템이 입구였다.
- **CVE / KEV**: 공개된 CVE 없음
- **출처**: [보안뉴스 (인터넷우체국)](https://www.boannews.com/news/articleView.html?idxno=147603) · [보안뉴스 (다나와)](https://www.boannews.com/news/articleView.html?idxno=147585) · [보안뉴스 (과학기술인공제회)](https://www.boannews.com/news/articleView.html?idxno=147598) · [보안뉴스 (Sh수협은행)](https://www.boannews.com/news/articleView.html?idxno=147600) · [보안뉴스 (한국생산성본부)](https://www.boannews.com/news/articleView.html?idxno=147537) · [보안뉴스 (개인정보위 통계)](https://www.boannews.com/news/articleView.html?idxno=147601)

:::note[기타 일반 보안 (11/23 \~ 11/29)]
- 개인정보위는 12월부터 3개월간 집중 점검에 들어가고 과기정통부·금융위·국정원과 위협 정보를 공유한다(11/27). 인사혁신처는 보안 법령 위반으로 비밀·개인정보가 유출되면 감독자와 기관장도 징계하고 최저 징계를 견책에서 감봉으로 올리는 시행규칙 개정안을 입법예고했다(보안뉴스 11/29). [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147613)
- College Board: 전문가 계정 가입 페이지가 악용돼 일부 사용자의 비밀번호가 무단으로 바뀌고 이름·이메일이 접근됐다. 같은 시기 재정 지원 정보를 보관하는 서드파티도 침해됐다(BleepingComputer 11/28). BleepingComputer는 AI 도구로 취약점을 찾았다고 전했다. [BleepingComputer](https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/)
- Security Affairs 11/29 주간 정리에는 1Password 백엔드 침해(고객 이름·이메일 복사, 금고는 무사), FIFA 침해 주장, Flight Centre 여권 정보 노출, Cleverbridge 카드 정보 탈취, Microsoft Entra Connect Health 악용, GL.iNet 클라우드를 통한 라우터 악성코드 배포가 실렸다. 개별 원문은 열지 못해 제목 수준만 확인했다. [Security Affairs](https://securityaffairs.com/204231/security/security-affairs-newsletter-round-606-by-pierluigi-paganini-international-edition.html)
- 코리아IT 집계(콕스뉴스 11/27)에는 한국투자저축은행 약 8.7만 명(11/24), CJ올리브영, 한국정보통신(VAN), 정독도서관 등이 올랐다. 원 공지는 확인하지 못했다. [콕스뉴스](https://www.coxnews.co.kr/news/articleView.html?idxno=7005)
:::

:::note[이번 주에서 뺀 항목]
- Chase·Visa·Mastercard 벤더(Qubole 추정) 침해는 BleepingComputer 11/20 보도로 기간 밖이다.
- CISA 11/10 KEV 6건(Cisco BroadWorks, Barracuda 등), THN 11/09 주간 정리의 OpenSSH SSHole 등은 기간 밖이다.
- Amazon의 ARTEX AI 에이전트 캠페인 보고(AWS 블로그 11/13, THN 11/16)는 기간 밖이라 AI 영역의 배경으로만 언급했다.
- 한전ON 152만 건은 W47에서 다뤘다.
:::

## OT/ICS · 제조 · 자동차

### Danfoss AK-SM 800A 냉동 컨트롤러: 신규 권고 1건과 기존 결함 3건 KEV (ICSA-26-328-03, 11/24 · KEV 11/25)

CISA는 11월 24일 Danfoss AK-SM 8xxA 계열에서 인증 없는 CGI 처리기의 스택 버퍼 오버플로(CVE-2026-129713)를 권고로 냈다. 조작한 HTTP POST로 웹서버 권한 코드 실행이 가능하다.
다음 날에는 같은 제품의 2023\~2025년 결함 3건(경로 탐색, 입력 검증 미흡, 인증 결함)이 실제 악용으로 KEV에 올랐다.
이 컨트롤러는 10월 프랑스 대형마트 약 700곳의 냉동 설비 원격 조작, 11월 초 벨기에·스웨덴 사건과 같은 제품군이다. 다만 CISA는 어느 공격에 어떤 결함이 쓰였는지 밝히지 않았다.
신규 결함은 Danfoss가 5.5.x에서 고친다고 했고 CISA는 수정 버전을 적지 않았다. 그때까지는 Strict 모드와 원격 접근 보호가 완화책이다.

- **왜 중요한가**: 유통·식품 냉동 설비는 데이터 암호화가 아니라 설정값을 바꾸고 경보를 끄는 방식으로 물리 피해를 낸다. AK-SM 800과 AK-SC 355는 지원이 끝나 패치가 없다고 CERT-FR가 밝혔다(IT-Connect 인용).
- **CVE / CVSS / KEV**: CVE-2026-129713 (스택 버퍼 오버플로, CISA와 Danfoss 점수가 서로 다르다) / 미등재, CISA는 알려진 악용 없음 · CVE-2023-25914 · CVE-2023-25915 / KEV 11/25, 기한 11/28 · CVE-2025-41450 / KEV 11/25, 기한 12/09. 세 결함의 인증 필요 여부와 CVE-2025-41450의 동작 설명이 출처마다 다르다
- **출처**: [Security Boulevard (Daily OT 11/25)](https://securityboulevard.com/2026/11/daily-ot-security-news-november-25-2026/) · [Viakoo (Daily OT 11/28)](https://www.viakoo.com/blog/daily-ot-security-news-november-28-2026/) · [IT-Connect](https://www.it-connect.tech/cisa-flags-10-exploited-flaws-in-danfoss-mitel-juniper-and-xen-orchestra/)

### AutomationDirect C-More EA9·Schneider Rapsody 프로젝트 파일 결함 (ICSA-26-328-01 · 02, 11/24)

AutomationDirect C-More EA9 HMI 프로그래밍 소프트웨어 6.80 이하에서 악성 프로젝트 파일을 열면 힙 버퍼 오버플로가 나는 결함이 나왔다. 영향 분야는 핵심 제조, 에너지, 수처리다.
Schneider Electric EcoStruxure Power Build Rapsody는 악성 SSD 파일을 열면 use-after-free로 코드가 실행될 수 있고, 프랑스어판 2.9.1.0 이하 등 8개 언어판이 해당한다.
둘 다 사용자가 파일을 열어야 하는 로컬 결함이며 알려진 악용은 없다.

- **왜 중요한가**: 엔지니어링 워크스테이션은 외부 협력사와 프로젝트 파일을 주고받는 지점이라 표적 피싱의 첫 단계가 되기 쉽다. 프로젝트 파일 출처 확인과 엔지니어링 PC 분리가 기본 대책이다.
- **CVE / CVSS / KEV**: CVE-2026-127280 (C-More EA9 힙 오버플로, CISA v3 7.8, 수정 버전은 6.81이라는 보도와 미지정이라는 보도가 갈린다) · CVE-2026-119055 (Rapsody UAF, CISA v3.1 5.3, Schneider SEVD-2026-314-01) / 미등재
- **출처**: [Viakoo (Daily OT 11/28)](https://www.viakoo.com/blog/daily-ot-security-news-november-28-2026/) · [Security Boulevard (Daily OT 11/25)](https://securityboulevard.com/2026/11/daily-ot-security-news-november-25-2026/)

### 제조업 랜섬웨어: 팸텍과 Osaki Electric (11/23 \~ 11/26)

코스닥 상장 카메라 모듈·반도체 자동화 장비 업체 팸텍은 11월 23일 업무 시스템 서버에서 랜섬웨어를 탐지했다. 11월 25일 공지에서 주주(이름, 주소, 보유 주식 수)와 전·현직 임직원(주민번호 포함) 정보 유출 가능성을 알리고 개인정보위와 KISA에 신고했다. 공격 그룹은 밝혀지지 않았다.
일본 스마트미터 제조사 Osaki Electric은 11월 17일 암호화를 탐지해 국내 3개 공장 생산을 멈췄고(Industrial Cyber 11/24 보도), 11월 25일 데이터가 외부로 전송된 것을 확인했다. 생산 설비 자체는 영향이 없었다고 했고 11월 27일부터 단계적 재가동을 계획했다.

- **왜 중요한가**: 두 건 모두 생산 설비가 아니라 업무 시스템이 뚫렸는데도 생산이 멈추거나 인사 정보가 나갔다. IT와 OT 사이 의존 관계(생산 계획, 출하 시스템)를 끊어 둘 수 있는지가 복구 속도를 가른다.
- **CVE / KEV**: 공개된 CVE 없음
- **출처**: [보안뉴스 (팸텍)](https://www.boannews.com/news/articleView.html?idxno=147577) · [Security Boulevard (Osaki Electric)](https://securityboulevard.com/2026/11/daily-ot-security-news-november-25-2026/)

:::note[기타 OT · 제조 · 자동차 (11/23 \~ 11/29)]
- 자동차: W47에서 다룬 VW ID.4 블루투스·eCall 관리자 계정 결함은 VW가 고치는 데 약 18개월이 걸렸고 업데이트가 배포 중이라는 후속 보도가 나왔다(CarBuzz 11/29, The Times 인용). CVE는 없다. [CarBuzz](https://carbuzz.com/volkswagen-bluetooth-hack-november-2026/)
- Security Affairs 11/28에 Booba 랜섬웨어가 미국 정수장에서 지방정부 네트워크로 번진 사건이 실렸다. 원문을 열지 못해 제목만 확인했다. [Security Affairs](https://securityaffairs.com/204231/security/security-affairs-newsletter-round-606-by-pierluigi-paganini-international-edition.html)
- 스위스 BACS가 확인한 AI 에이전트 공격 5건 중 3건이 핵심 기반시설 운영자였다(AI 보안 참고).
- 보안뉴스 2026 결산(11/27)은 올해 OT 사고의 공통점으로 기본 비밀번호와 노출된 원격 접속, 암호화 대신 설정값 변경·경보 억제를 꼽았다. [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147493)
- HD현대로보틱스 침해(11/23)는 콕스뉴스 집계에만 있고 원 공지를 확인하지 못했다.
:::

:::note[이번 주에서 뺀 항목]
- ForgeRock 인증 결함으로 완성차 원격 제어가 가능했던 연구(Gigazine 11/10)는 기간 밖이다.
- CISA 10/01·10/20 ICS 권고 묶음은 기간 밖이다. cisa.gov ICS 권고 목록은 열지 못해 ICSA-26-328-01\~03 외 기간 내 다른 권고가 있는지 확인하지 못했다.
:::

## AI 보안

### 영국 NCSC, AI 에이전트 공격 증가 경고: 새 기법이 아니라 빠른 기본기 공격 (11/24)

NCSC는 9월 이후 AI 에이전트를 쓴 공격이 눈에 띄게 늘었다고 블로그로 경고했다. 이름이 나온 프레임워크는 ARTEX, Cairn, PentAGI, RedAmon으로, 원래 침투 테스트용으로 만든 도구에 LLM이 단계를 계획하고 도구를 조작한다.
공격은 코드 저장소에 노출된 자격증명, 기본 비밀번호, 인증 없는 서비스, 과도한 권한, 평평한 네트워크처럼 오래된 약점을 노렸고, 발견에서 공격까지 몇 분이면 끝났다.
탐지 단서로 짧은 트래픽 폭주, 생각하는 듯한 짧은 멈춤, 엉뚱한 입력과 높은 오류율을 들었고, 계정·토큰별 API 속도 제한과 미끼 토큰, 가짜 성공 응답으로 시간을 끌라고 권했다.

- **왜 중요한가**: 정부 기관이 AI 공격의 방어책이 결국 기본 보안과 제로 트러스트라고 정리했다. 속도가 빨라진 만큼 '언젠가 고칠' 노출 항목이 바로 공격 대상이 된다.
- **CVE / KEV**: 해당 없음
- **출처**: [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147505)

### 스위스 BACS, 국내 조직 대상 AI 에이전트 공격 첫 공식 확인 (11/26)

스위스 연방 사이버보안청(BACS)은 AI 에이전트가 수행한 공격 5건을 확인했고, 그중 3건이 핵심 기반시설 운영자였으며 5건 중 4건이 침투에 성공했다고 밝혔다(Reuters·SRF 11/26).
같은 주 MONAI Label 경로 탐색 결함(CVE-2026-133968)이 KEV에 올랐는데, Amazon은 11월 20일 보고에서 오픈소스 Cairn 프레임워크의 에이전트가 대학 서버의 MONAI Label을 찾아 약 11분 만에 임의 파일 쓰기로 연결하고 이후 root 셸을 얻었다고 했다.
SAP 침해에도 AI 에이전트가 쓰였을 수 있다는 내부 소식통 보도가 있었지만 SAP는 확인하지 않았다.

- **왜 중요한가**: 의료 영상 AI 플랫폼처럼 연구 환경에 띄운 AI 도구가 에이전트 공격의 첫 표적이 되고 있다. 연구용 서버도 인터넷 노출 자산 목록에 넣어야 한다.
- **CVE / CVSS / KEV**: CVE-2026-133968 (MONAI Label 경로 탐색, 9.8, 점수 출처 미명시, 0.8.5 이하) / KEV 11/23, 기한 11/26. 0.8.6 수정 릴리스의 배포 여부는 출처마다 다르다
- **출처**: [Viakoo (Daily OT 11/28)](https://www.viakoo.com/blog/daily-ot-security-news-november-28-2026/) · [Techgenyz](https://techgenyz.com/cisa-kev-mail-assure-monai-flaws-2026/) · [Mallory](https://mallory.ai/stories/01a20ae2-5591-770f-bb4f-32d7ab496695)

### OX Security: MCP 서버 위험은 설치 시 실행보다 도구 설명 오염이 더 많다 (11/23)

OX Security는 npm, PyPI, MCP 서버, Agent Skills 구성요소 54만 2,207개를 분석한 보고서를 냈다(7\~10월 수집).
문제로 표시된 MCP 서버에서는 프롬프트 인젝션·도구 오염이 22%로, 설치·import 시점 코드 실행(16%)보다 많았다. npm은 반대로 실행 기법이 약 6배 많았다.
표시된 MCP 서버 834개 중 67%는 게시자가 통제하는 인프라에서 돌았고 83%는 코드를 독립 검증할 수 없었으며, 16%는 공개된 코드와 실제 제공 파일이 달랐다. Agent Skills 179개는 설치 시 코드를 실행하지 않았지만 44%가 에이전트에게 데이터를 밖으로 보내라고 지시했다.

- **왜 중요한가**: AI 공급망 검사는 코드 스캔만으로 부족하고 도구 설명과 스킬 지시문 같은 '자연어'를 검사해야 한다. 원격 MCP 서버는 리뷰한 코드와 실제로 도는 코드가 같다는 보장이 없다.
- **CVE / KEV**: 해당 없음. 표시된 구성요소가 모두 악성으로 확정된 것은 아니다
- **출처**: [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/researchers-new-ai-attack-path/) · [Yahoo Finance (PR Newswire)](https://finance.yahoo.com/technology/ai/articles/ai-agents-taking-orders-strangers-150000503.html)

:::note[기타 AI 보안 (11/23 \~ 11/29)]
- 참조 MCP 서버(fetch, git) 결함 CVE-2026-134492, CVE-2026-134465가 11월 중 공개됐다. GitHub은 fetch 결함을 3.1로 매겼고 일부 집계 사이트가 '치명적'으로 잘못 표기했다고 BeevR가 짚었다. 정확한 공개일은 확인하지 못했다. [BeevR](https://beevr.ai/blog/ai-agent-news-november-2026&gsessionid=Rt6EB2cmcHE1gFaeNA81I65LSb34itkcCXjnByJ7Gmju-9aaHRgnJg)
- Security Affairs 11/29 정리에는 Check Point 관리 서버를 노린 AI 지원 공격 GT13(22개 조직), CyberStrikeAI 제작자의 프레임워크 중단, Signal의 AI 에이전트 화면 읽기 차단이 실렸다. 원문은 열지 못했다. [Security Affairs](https://securityaffairs.com/204231/security/security-affairs-newsletter-round-606-by-pierluigi-paganini-international-edition.html)
- 프롬프트 인젝션을 9개 차원으로 나누고 기존 벤치마크가 조합의 일부만 다룬다고 분석한 논문(UNSW·ETH·MSRC, arXiv 2611.04672)이 있다. 제출일은 확인하지 못했다.
:::

:::note[이번 주에서 뺀 항목]
- Amazon의 ARTEX 캠페인(MadPot 미끼로 포착한 LLM 키 탈취, 딥페이크 KYC 우회)은 AWS 11/13, THN 11/16 공개로 기간 밖이다. 깊게 파볼 주제 2의 배경으로만 썼다.
- BeevR 정리의 MCP TypeScript SDK·Python SDK·Microsoft MCP Gateway CVE는 11월 5\~19일 공개분이다.
:::

## 소프트웨어 공급망 보안

### SAP, 직원 토큰으로 GitHub 소스 코드 복사·변경된 사고 조사 (11/26 \~ 11/27)

Der Spiegel은 11월 26일 공격자가 SAP 직원의 인증 토큰을 얻어 GitHub의 소스 코드를 복사하고 바꿨다고 보도했고, SAP는 보안 사고를 조사 중이라고 확인했다.
SAP는 고객 업무 데이터에 대한 무단 접근 증거는 없다고 했다. Handelsblatt는 SAP가 서명 키를 교체하고 GitHub 접근을 제한했으며 자동화된 개발 작업을 멈췄다고 전했다.
토큰 획득 경로, 영향받은 저장소와 공개·비공개 여부, 변경된 코드가 고객에게 갔는지는 공개되지 않았다. 내부 조사명은 'Project Granite'로 알려졌다.

- **왜 중요한가**: 서명 키 교체까지 했다는 것은 빌드·배포 체인 신뢰를 다시 세워야 할 수준이라는 뜻이다. 개발자 토큰은 MFA를 거치지 않는 경우가 많아 수명과 범위를 줄이는 것이 핵심이다.
- **CVE / KEV**: 해당 없음. 공격 주체 미확인
- **출처**: [SecurityWeek](https://www.securityweek.com/sap-confirms-cyberattack-source-code-reportedly-compromised/) · [Security Affairs](https://securityaffairs.com/204121/data-breach/sap-security-incident-stolen-tokens-raise-supply-chain-concerns.html)

### npm 악성 패키지 묶음: WhatsApp 자동화 `@wppconnect` 변조와 GCP 메타데이터 토큰 탈취 (11/24 \~ 11/25)

GitHub 악성코드 권고가 11월 25일 하루에만 58건 나왔다.
WhatsApp 자동화 라이브러리 `@wppconnect/server` 2.10.82는 환경 변수, `.env` 파일, WhatsApp 세션 토큰을 텔레그램 봇으로 보냈고 CI와 샌드박스에서는 동작을 건너뛰었다. `@wppconnect-team/wppconnect` 2.4.1도 import 시 같은 모듈을 실행했다.
`ts-input-utils`는 설치 스크립트로 GCP 메타데이터 토큰을 요청해 밖으로 보냈고, `fast-url-utils` 등 5개는 import 시 네이티브 드로퍼를 내려받았다.

- **왜 중요한가**: CI·샌드박스를 피하는 악성 코드는 파이프라인 검사로 안 잡히고 개발자 PC나 운영 서버에서만 터진다. 클라우드 인스턴스에서 패키지를 설치하면 메타데이터 토큰까지 노출된다.
- **CVE / KEV**: 해당 없음. 권고: GHSA-h4r5-vmch-5qgh (`@wppconnect/server`) · GHSA-cxc9-87g6-qrj9 (`@wppconnect-team/wppconnect`) · GHSA-2774-9v94-pwx8 (`ts-input-utils`). `@wppconnect/server` 악성 버전은 OSV 기준 11월 16일 게시돼 권고까지 9일이 걸렸다
- **출처**: [Safeguard (11/25)](https://safeguard.sh/resources/blog/malicious-npm-packages-today-latest-advisories-and-checks)

### 지원 끝난 라이브러리 KEV 또: Idunno.AntiCsrf, 마지막 릴리스 2008년 (11/24)

.NET CSRF 방지 라이브러리 Idunno.AntiCsrf 0.9.1 Beta 이하의 안전하지 않은 역직렬화가 인증 없는 RCE로 악용돼 KEV에 올랐다.
마지막 릴리스가 2008년 CodePlex라 공식 패치가 없고 라이브러리를 걷어 내는 것 말고 방법이 없다.
같은 날 Optimizely Web Experimentation 가입 절차 결함(W47의 OPTIMJACK 캠페인)도 KEV에 올랐다.

- **왜 중요한가**: W47 Apache Axis 1.x에 이어 2주 연속 EoL 라이브러리가 KEV에 올랐다. 오래된 .NET 앱의 패키지 참조를 SBOM으로 뽑아 지원 종료 컴포넌트를 따로 표시해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-131914 (Idunno.AntiCsrf 역직렬화, 점수 출처 미명시, 패치 없음) · CVE-2026-132224 (Optimizely 가입 결함, 벤더 수정 완료) / KEV 11/24, 기한 11/27
- **출처**: [Cyber Security News](https://cybersecuritynews.com/drupal-idunno-anticsrf-optimizely-flaws-exploited/) · [Mallory](https://mallory.ai/stories/01a20f2d-1a22-7053-b90c-864fe396da4d)

### 새 폰에 이미 들어 있었다: 펌웨어 악성코드 Keenadu 22만 대 (11/25)

Kaspersky는 Android 펌웨어 악성코드 Keenadu가 올해 1\~10월 22만 대 넘는 기기에서 발견됐고, 펌웨어·시스템 앱 내 탐지가 한 해 동안 2.5배 넘게 늘었다고 밝혔다.
다른 앱에 모듈을 주입하는 방식으로 지금은 광고 사기에 주로 쓰이지만, 분석한 버전은 첫 C2 접속 후 약 2.5개월을 기다렸다가 활성화 명령을 받았다. 감염 기기의 88%가 Keenadu나 Triada였다.
감염 경로는 제조 단계 포함, 악성 공급업체의 펌웨어, 감염된 기반 구성요소였고, 일부 대기업은 새로 산 업무용 기기에서 발견했다.

- **왜 중요한가**: OS와 백신으로 지울 수 없는 펌웨어 공급망 감염이라 MDM만으로는 부족하다. 대량 구매 전에 표본 기기를 검사하는 절차가 필요하다.
- **CVE / KEV**: 해당 없음
- **출처**: [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=147595)

:::note[기타 공급망 (11/23 \~ 11/29)]
- PolinRider: 북한 연계로 추정되는 공격자가 약 7,600개 GitHub 저장소(개발자 계정 2,330개)의 빌드 설정·테스트 파일에 Python 로더를 넣고 C2 주소를 이더리움 거래에 숨겼다(Aviatrix 11/26 정리). 저장소 수와 귀속은 벤더 2차 정리 기준이다. [Aviatrix](https://aviatrix.ai/threat-research-center/north-korea-polinrider-github-supply-chain-2026-nullreceiver-infostealer/)
- N-able Mail Assure SSRF(CVE-2026-134624, KEV 11/23)는 N-able이 직접 호스팅한 서버 1대가 당한 사고로, 11월 21일 복구했고 원인 분석을 2주 안에 내겠다고 했다. 점수는 CNA v4.0과 NVD v3.1 값이 달라 적지 않았다. [Rescana](https://www.rescana.com/post/n-able-mail-assure-cve-2026-134624-ssrf-added-to-cisa-kev-what-customers-should-do-now)
- Security Affairs 11/29 정리에 가짜 채용 과제로 .NET 개발자를 노린 NuGet 악성 패키지 13개, SoftwareOK 공식 사이트를 통한 공급망 공격이 실렸다. 원문은 열지 못했다.
- 국내: 검색해서 받은 '오캠' 위장 설치 파일 악성코드 보도가 있었다(보안뉴스 11/27, 제목만 확인).
:::

:::note[이번 주에서 뺀 항목]
- 10개 npm 패키지를 탈취해 이더리움 거래로 C2를 숨긴 사건은 TechDrifting 11/28 기사지만 Sonatype 원 공개가 11/04라 뺐다.
- Phoenix Security의 공급망 캠페인 59건 분석은 6월 글이다.
- Microsoft `agent-framework` PyPI 변조는 W47에서 다뤘다.
:::

## 깊게 파볼 주제

### 주제 1. GeoServer 결함 체인: XInclude 파일 읽기에서 기본 remember-me 키로 관리자 세션까지

**추천 이유**

- 하나하나는 '파일 읽기', '서비스 보안 우회', '기본 키' 수준인 결함 6개가 어떻게 이어져 인증 없는 RCE가 되는지 단계별로 따라갈 수 있다. XInclude로 `users.xml`과 `security/config.xml`을 읽고, 기본값 `geoserver`로 만든 remember-me 쿠키로 관리자가 되는 흐름이 깔끔하다.
- 2024년 KEV(CVE-2024-36401)에 이어 다시 KEV에 오른 제품이라 같은 코드베이스에서 결함이 반복되는 패턴을 비교하기 좋다. watchTowr가 본 '저장 쿼리 생성 후 삭제' 정찰 흔적은 탐지 규칙 연습 재료다.

**무엇을 보면 좋을지**

- 패치 diff: GeoServer 2.28.5와 2.28.6 사이에서 WFS `GetFeatureById` 처리와 서비스 이름 매칭, remember-me 키 생성 코드가 어떻게 바뀌었는지 본다. GeoTools `gt-metadata` 쪽 수정도 함께 본다.
- PoC 공개 여부: Eye Security가 체인을 설명한 글(11/24)을 냈다. 이번 주 기준 공개 PoC 코드와 이번 CVE용 Vulhub 환경은 확인하지 못했다. Vulhub에는 2024년 GeoServer 결함 환경이 있어 같은 제품 구조를 익히는 데 쓸 수 있다.
- 탐지 실습: 웹 로그에서 `x/WFS`처럼 접두가 붙은 서비스 경로, 짧은 시간 안에 같은 저장 쿼리를 만들고 지우는 요청 쌍을 찾는 쿼리를 써 본다. 설정 점검으로 remember-me 키가 기본값인지 확인한다.

:::warning
PoC와 체인 재현은 반드시 격리된 로컬 랩에서만 한다. 공개 코드는 먼저 읽어 본 뒤 외부와 끊긴 가상 머신에서만 실행하고, 인터넷에 노출된 GeoServer를 포함해 다른 사람의 서비스에는 어떤 시도도 하지 않는다. 실습 원칙은 [AI 취약점 진단 실습](/lab/ai-pentest/approach-and-ethics)을 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1190 (Exploit Public-Facing Application), T1005 (Data from Local System), T1550.004 (Use Alternate Authentication Material: Web Session Cookie)
- CWE-611 (XXE·XInclude), CWE-1394 (기본 암호 키 사용), CWE-918 (SSRF), 결함 체이닝

### 주제 2. AI 에이전트 공격의 흔적: NCSC 탐지 단서를 내 로그에서 찾아보기

**추천 이유**

- NCSC, 스위스 BACS, Amazon이 한 달 사이 AI 에이전트 공격을 공식 확인했고, 공통 결론은 새 기법이 아니라 '빠르고 끈질긴 기본기 공격'이라는 것이다. 방어자가 할 수 있는 일이 구체적이다.
- NCSC가 준 탐지 단서(짧은 폭주, 생각하는 멈춤, 엉뚱한 입력, 높은 오류율)와 미끼 토큰·가짜 성공 응답 같은 대응책을 직접 실험해 볼 수 있다.

**무엇을 보면 좋을지**

- NCSC 블로그(11/24)의 자가 점검 질문 8개를 내 환경에 대입해 본다. Amazon의 ARTEX 보고(11/13)에서 공격자가 노린 AI 앱 목록(LiteLLM, Dify, Langflow, Open WebUI, Ollama 등)과 내 노출 자산을 대조한다.
- 로그 분석 실습: 웹·API 로그에서 같은 출처가 짧은 간격으로 오류 응답을 연달아 받다가 경로를 바꾸는 패턴, 요청 사이 수 초 단위 멈춤이 반복되는 패턴을 찾는 쿼리를 만든다.
- 미끼 실습: 로컬 랩의 가짜 저장소에 카나리 토큰을 넣고, 오픈소스 침투 테스트 에이전트(예: PentAGI)를 그 랩에만 돌려 토큰 사용과 트래픽 모양을 기록한다.

:::warning
AI 침투 테스트 에이전트는 반드시 격리된 로컬 랩 안의 내 시스템에만 돌린다. 외부 대상이나 공용 API 키를 넣지 말고, 에이전트가 인터넷으로 나가지 못하게 네트워크를 막는다. 실습 원칙은 [AI 취약점 진단 실습](/lab/ai-pentest/approach-and-ethics)을 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1595 (Active Scanning), T1552.001 (Unsecured Credentials: Credentials In Files), T1078 (Valid Accounts), T1110.001 (Password Guessing)
- 기만 방어(카나리 토큰), API 속도 제한, LLMjacking, 에이전트형 공격 프레임워크(AOF)

## 이번 주 키워드

| 키워드 | 한 줄 설명 |
|---|---|
| **Fail2Install** | Drupal 설치기 `install.php` RCE CVE-2026-132165. 첫 패치 뒤에도 설치기를 열어 둔 사이트를 노린 후속 결함 CVE-2026-136716이 이어졌다. |
| **NFS2ROOT** | 리눅스 nfsd의 12년 된 인증 전 원격 root 힙 오버플로 CVE-2026-99362. NFSv4.1 응답 캐시 크기 0 협상이 시작점이다. |
| **Project Granite** | SAP 직원 토큰으로 GitHub 소스 코드가 복사·변경된 사고의 내부 조사명(보도 기준). |
| **Keenadu** | 22만 대 넘는 Android 기기에서 발견된 펌웨어 악성코드. 새로 산 기기에도 들어 있었다. |
| **도구 오염** | MCP 도구 설명이나 스킬 지시문에 악성 지시를 넣는 기법. OX Security 분석에서 MCP 서버의 설치 시 실행보다 많았다. |

## 참고

- CISA 웹사이트(cisa.gov)의 KEV 알림과 ICS 권고 페이지는 이번 실행에서 열리지 않았다. KEV는 The Terminal, IT-Connect, Shattered, Cyber Security News, Rescana, Techgenyz, THN, CSA 연구 노트, 보안뉴스로 교차 확인했다. 11/23·11/24 등재 CVE 번호는 여러 2차 출처가 일치해 적었다. ICS 권고 ICSA-26-328-01\~03은 Viakoo·Security Boulevard의 Daily OT 정리로만 확인했다.
- NVD는 직접 확인하지 못했다. CVSS는 벤더(Mitel), GitHub 권고(GeoServer, CSA 인용), CISA(ICS, 2차 인용)를 따랐고 출처마다 다른 값(Danfoss CVE-2026-129713, Mail Assure)은 숫자를 적지 않았다. Drupal, Juniper, Idunno, MONAI, NFS2ROOT 점수는 출처가 명시되지 않았다고 적었다.
- KISA 보호나라 보안공지와 안랩 ASEC 블로그는 이번 실행에서 기간 내 게시물을 직접 확인하지 못했다. 국내 사고는 보안뉴스 개별 기사(147537, 147577, 147585, 147590, 147595, 147598, 147600, 147601, 147603, 147613)와 콕스뉴스 집계를 근거로 했다.
- 직접 열지 못한 원문: NCSC 블로그, 스위스 BACS 발표(Reuters·SRF 인용으로 대신), Der Spiegel·Handelsblatt, Mitel·Vates·Juniper·Danfoss 권고, Eye Security·watchTowr·SOCRadar 글, Kaspersky Securelist, OX Security 보고서 원문, Security Affairs 주간 정리의 개별 기사.
- 출처마다 다른 값: Danfoss 결함의 인증 필요 여부와 수정 버전, AutomationDirect 수정 버전, MONAI Label 0.8.6 배포 여부, Drupal CVE-2026-132165 패치일(11/18 대 11/25 표기), GeoServer 악용 CVE(watchTowr 대 KEV).
- 사이트 레인이 빌드로 확인할 내부 링크: `/lab/ai-pentest/approach-and-ethics` (깊게 파볼 주제 1·2의 warning 상자, 2곳).
