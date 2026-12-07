---
title: 주간 보안 브리핑 2026-W49 (11월 30일 ~ 12월 6일)
description: PingIDM·Azure APIM·Acronis 등 KEV 6건과 백업 콘솔 악용, CISA의 AI 에이전트 공격 프레임워크 경보와 AWS MadPot 800% 증가, CODESYS PLC2Shell과 LG에너지솔루션 전사 시스템 차단 등 12월 첫째 주 보안 이슈 정리
authors: [inseok]
toc_max_heading_level: 2
tags: [weekly, security, vulnerability, incident, ot, ai, cloud, supply-chain, compliance]
---

CISA는 KEV에 6건을 올렸고 PingIDM, Azure API Management, Rejetto HFS에는 사흘 기한을 걸었다. Veeam·Acronis 백업 콘솔도 실제 악용이 확인됐다.
CISA가 AI 에이전트 공격 프레임워크(AOF) 경보를 냈고, 산업 쪽에서는 CODESYS 런타임 결함 PLC2Shell과 LG에너지솔루션의 전 세계 IT 시스템 차단이 나왔다.

{/* truncate */}

:::info[대상 기간]
2026-11-30(월) \~ 2026-12-06(일), KST · ISO 2026-W49

공개 날짜가 이 기간 안에 있는 것만 넣었다. 결함이나 사건은 이전에 나왔지만 KEV 등재나 새 사실 공개가 이번 주인 건은 그렇다고 따로 적었다. KEV 등재일과 기한은 CISA가 쓰는 미국 날짜다.
:::

## 이번 주 한눈에 보기

1. **신원·백업 관리 콘솔이 집중 표적**: KEV에 PingIDM 2건과 Azure API Management(Classic) 인증 결함이 사흘 기한으로 올랐고, Acronis 백업 플러그인도 등재됐다. Veeam 서비스 공급자 콘솔 결함 2건도 캐나다 사이버센터가 악용을 알렸다.
2. **AI 에이전트 공격, 정부 경보와 수치로 굳어졌다**: CISA는 11월 30일 ARTEX·Cairn 등 '에이전트형 공격 프레임워크' 경보를 냈고, AWS는 AI 소프트웨어 대상 공격 시도가 1분기 대비 3분기에 약 800% 늘었다고 밝혔다. 공격 에이전트를 역으로 노리는 '프롬프트 반격' 사례도 나왔다.
3. **PLC 런타임과 제조 대기업이 동시에 흔들렸다**: 500곳 넘는 PLC 제조사가 쓰는 CODESYS 런타임에서 인증 전 원격 코드 실행 결함(PLC2Shell)이 공개됐다. LG에너지솔루션은 12월 6일 외부 공격으로 전 세계 IT 시스템 전원을 내렸고, Foxconn도 서버 침해를 공시했다.

## 일반 보안

### CISA KEV 신규 6건: Rejetto HFS·TYPO3·Acronis·PingIDM·Azure APIM (11/30 \~ 12/04)

11월 30일에는 Rejetto HTTP File Server(HFS)와 TYPO3 CMS 결함이, 12월 3일에는 Acronis 백업 플러그인이, 12월 4일에는 PingIDM 2건과 Microsoft Azure API Management 1건이 올랐다.
HFS 결함은 세션 쿠키를 만드는 난수가 약해 인증 없이 관리자 쿠키를 위조하고 코드를 실행할 수 있다. 3.0.0\~3.2.0이 해당하고 7월에 나온 3.2.1부터 고쳐졌는데, 넉 달이 지나 악용이 확인된 경우다.
TYPO3 결함은 폼 업로드 저장이 실패할 때 오류 메시지에 업로드 폴더 경로가 드러나는 정보 노출로, HTML 같은 파일 업로드를 허용하면 XSS로 이어진다. 11월 17일 13.4.40 LTS, 14.3.12 LTS 등으로 고쳐졌다. 12월 1\~2일 등재는 2차 집계에서 확인되지 않았다.

- **왜 중요한가**: 12월 4일 묶음은 기한이 12월 7일로 사흘뿐이다. HFS와 TYPO3처럼 패치가 몇 달 전에 나온 결함도 뒤늦게 KEV에 오르므로 '패치 나옴'과 '패치 적용함'을 따로 추적해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-61500 (HFS 약한 난수, 보도 기준 v3.1 9.8, 점수 출처 미명시) / KEV 11/30, 기한 12/03 · CVE-2026-125160 (TYPO3 정보 노출, 중간 등급, 점수 미확인) / KEV 11/30, 기한 2주 · CVE-2026-87887 (Acronis, 아래 항목) / KEV 12/03, 기한 12/17 · CVE-2026-80325 · CVE-2026-80326 (PingIDM) · CVE-2026-139934 (Azure APIM) / KEV 12/04, 기한 12/07
- **출처**: Shattered (HFS) · SecurityWeek (TYPO3) · CVE Brief (12/01 KEV 목록) · The Hacker News (PingIDM·APIM)

### PingIDM과 Azure API Management: 신원 관리와 API 게이트웨이가 함께 KEV에 (12/04)

PingIDM(옛 ForgeRock IDM)에서는 인증된 사용자가 정책 객체 검증을 악용해 IDM 서버에서 임의 스크립트를 실행하는 결함과, 관리 객체 복사로 필드 단위 접근 통제를 우회해 권한을 올리는 결함이 악용됐다. 수정판은 8.1.2, 8.0.3, 7.5.4이고 설정 변경도 함께 해야 한다(CSA 정리 기준).
Azure API Management Classic 등급에서는 인증 없는 공격자가 조작한 요청으로 비밀값 관리 같은 관리자 작업을 할 수 있었다. Microsoft는 11월 19일 서비스 측에서 고쳤다고 했고, v2와 Consumption 등급은 영향이 없다.
노르웨이 국가보안청(NSM)은 이 APIM 결함이 노르웨이 에너지 기업 공격에 쓰였다고 알렸다. Microsoft는 노출됐던 인스턴스라면 APIM에 저장한 자격증명과 비밀값, APIM이 참조하는 Key Vault 비밀값을 교체하라고 했다.

- **왜 중요한가**: 서비스 측 패치는 이미 유출된 비밀값을 무효로 만들지 않는다. 클라우드 관리형 서비스라 '할 일 없음'으로 넘기기 쉬운데, 교체와 접근 이력 조사가 고객 몫으로 남는다.
- **CVE / CVSS / KEV**: CVE-2026-80325 · CVE-2026-80326 (PingIDM, THN과 NVD 인용 점수가 서로 달라 적지 않는다) · CVE-2026-139934 (Azure APIM 권한 부여 결함, THN 기준 9.8, 점수 출처 미명시) / 모두 KEV 12/04, 기한 12/07. IoC와 공격 주체는 공개되지 않았다
- **출처**: The Hacker News · CSA CISO Daily Briefing (12/06)

### 백업 콘솔 연쇄 악용: Veeam Service Provider Console과 Acronis 백업 플러그인 (12/03 \~ 12/04)

캐나다 사이버보안센터는 Veeam Service Provider Console(VSPC)의 8월 패치 결함 2건이 실제로 악용되고 있다고 알렸다. 하나는 인증 없이 관리 대상 에이전트를 사칭해 자격증명을 얻는 결함이고, 다른 하나는 낮은 권한으로 임의 파일을 써서 코드를 실행하는 결함이다. 9.2.1.33875 이하 9.x가 해당하고 9.3.0.35057에서 고쳐졌다.
하루 뒤 Acronis는 cPanel·WHM과 Plesk용 백업 플러그인의 권한 부여 결함이 '제한적인 표적 공격'에 쓰였다고 확인했다. cPanel 1.9.3.1031 미만, Plesk 1.8.12.659 미만이 해당하며, 1.9.4 사용자는 수정 빌드가 나올 때까지 1.9.3으로 내려 핫픽스를 받으라고 했다.
Acronis는 보호 계획이 예상치 않게 바뀌었는지, 백업 옵션에 모르는 사전·사후 명령이 들어 있는지 확인하라고 권했다.

- **왜 중요한가**: 백업 콘솔은 랜섬웨어 조직이 복구 수단을 없애려고 먼저 노리는 곳이다. Cuba, Akira, Fog 등이 이전 Veeam 결함을 쓴 전례가 있고, MSP 콘솔 하나가 뚫리면 고객사 전체가 영향을 받는다.
- **CVE / CVSS / KEV**: CVE-2026-58073 (에이전트 사칭, CSA 정리 기준 9.5) · CVE-2026-58072 (파일 쓰기 RCE, 9.0) / KEV 등재 미확인 · CVE-2026-87887 (Acronis 권한 부여 결함, THN 기준 7.5, 점수 출처 미명시) / KEV 12/03, 기한 12/17
- **출처**: BleepingComputer (Veeam) · The Hacker News (Acronis) · Veeam KB4893

### 국내 침해: 공소청 1만 3,927명, 소개팅 앱 아만다, 한국거래소, 해비치 (11/30 \~ 12/06)

공소청은 12월 4일 직원 전용 복지 사이트 '복지징검다리'에 비정상 접근이 있었고 전·현직 직원 1만 3,927명의 이름·소속·직급이 유출됐다고 12월 6일 밝혔다. 형사사법정보시스템(KICS)과는 분리돼 있다고 했고, 침입 경로는 공개하지 않았다.
소개팅 앱 아만다 운영사 링크허브는 11월 25\~29일 관리자 기능 취약점으로 회원 정보가 빠져나갔다고 12월 1일 공지했고, 12월 3일 본인인증용 셀카, 지인 연락처, 채팅 메시지까지 유출 항목에 추가했다.
한국거래소는 11월 17일 상장공시시스템에 악성코드가 심어져 138명의 이름과 회사 전화번호가 유출됐다고 11월 30일 알렸다. 해비치호텔앤드리조트 등 4개 사업장은 12월 1일 업무 시스템 취약점으로 회원 정보 5개 항목이 열람 가능한 상태였다고 공지했다.

- **왜 중요한가**: 공소청과 아만다 모두 본 업무 시스템이 아닌 부가 사이트나 관리자 기능이 입구였다. 실제 직원 신원이나 민감한 사적 정보는 표적 피싱과 협박에 바로 쓰일 수 있어 2차 피해 대응이 핵심이다.
- **CVE / KEV**: 공개된 CVE 없음
- **출처**: 데일리시큐 (공소청) · 데일리시큐 (아만다) · 바이라인네트워크 (한국거래소) · 데일리시큐 (해비치)

:::note[기타 일반 보안 (11/30 \~ 12/06)]
- KISA는 12월 2일 리눅스 커널 신규 취약점 6건(CVE-2026-53360, CVE-2026-89633, CVE-2026-74580, CVE-2026-98232, CVE-2026-99083, CVE-2026-99999) 업데이트를 권고했다. 일부 계열별 수정 버전은 기사에 없어 KISA 공지 원문을 함께 봐야 한다. (지디넷코리아)
- 영국 정부는 12월 3일 공공기관과 핵심 기반시설 운영자의 랜섬웨어 몸값 지급을 금지하고 중대형 기업에 72시간 신고 의무를 두겠다고 발표했다. 법안 문구와 시행일은 아직 없다. (GOV.UK)
- NSA는 12월 1일 국가안보시스템 운영자와 공급업체에 양자내성암호(PQC) 전환을 즉시 앞당기라고 지시했다. 근거로 '프런티어 AI 연구소가 비공개로 알린 발견'을 들었지만 알고리즘은 밝히지 않았다. 11월 30일 Anthropic이 공개한 격자 암호(Module-LWE) 공격 논문과의 연결은 보도 추정이다. (CSA CISO Daily Briefing 12/03)
- Chrome은 2027년 3월 15일부터 P-256 CA 키 체인을 신뢰하지 않으며, 12월 15일 이후 발급되는 해당 CA의 90일 인증서는 만료 전에 깨진다(12/03 발표). (CSA 12/05)
- Ruby 인터프리터 힙 오버플로 Ruby2Shell(CVE-2026-132825, 기본 Rails에서 인증 전 도달), Zimbra 9건 중 5건 미패치(Rapid7), vBulletin2Shell PoC 공개가 CSA 일일 정리에 올랐다. 개별 원문 공개일은 확인하지 못했다.
:::

:::note[이번 주에서 뺀 항목]
- Hex.pm 레지스트리 서버 침해(CVE-2026-129514)는 11월 25일 공개분이다.
- RabbitMQ OAuth2 관리자 토큰 발급 결함(GHSA-cfvg-5q96-8mhm)은 THN 11월 기사로, 정확한 공개일을 확인하지 못했다.
- W48 KEV 묶음(MiCollab, Drupal, GeoServer 등)은 지난주에 다뤘다.
:::

## OT/ICS · 제조 · 자동차

### PLC2Shell: CODESYS 런타임 인증 전 원격 코드 실행 (VDE-2026-169, 11/30 · 보도 12/03)

CODESYS Control의 통신 채널 관리 구성요소(CmpChannelMgr)에서 런타임 인증 전에 경계 밖 쓰기가 일어나는 결함이 공개됐다. 네트워크로 닿기만 하면 인증 없이 코드를 실행할 수 있다.
Limes Security가 찾았고 Windows, Linux, VxWorks와 Schneider Electric Modicon M241에서 코드 실행을 시연했다. 영향 제품은 26개로, Windows 계열 13개는 3.5.22.50에서 고쳐졌지만 Linux·임베디드 계열 13개는 12월 중 4.24.0.0을 기다려야 하고 그 뒤에도 각 PLC 제조사 펌웨어가 나와야 한다.
CISA 보강 정보는 악용 '없음', 자동화 가능 '예'다. 공개 PoC는 THN이 '연구진이 세부를 공개하지 않았다'고 한 반면 CSA는 하루 만에 PoC 저장소가 보고됐다고 해 엇갈린다.

- **왜 중요한가**: CODESYS는 Beckhoff, WAGO, Schneider 등 500곳 넘는 제조사가 자사 PLC에 넣어 파는 런타임이라 한 번의 결함이 수많은 브랜드에 걸친다. 패치가 제조사 펌웨어와 공장 재검증을 거쳐야 해서, 당분간은 TCP 11740·1217을 엔지니어링 호스트로만 제한하는 것이 현실적인 대책이다.
- **CVE / CVSS / KEV**: CVE-2026-127148 (경계 밖 쓰기, CERT@VDE 기준 v3.1 9.8) / 미등재
- **출처**: The Hacker News · CERT@VDE VDE-2026-169 · Limes Security (PLC2Shell)

### LG에너지솔루션 전 세계 IT 시스템 차단, Foxconn 서버 침해 공시 (12/02 \~ 12/06)

LG에너지솔루션은 12월 6일 새벽 내부 시스템이 공격받자 전 세계 사업장의 IT 시스템 전원을 내리고 KISA 등에 신고했다. 회사는 외부 공격을 확인했다고만 했고, 업계에서는 랜섬웨어를 의심한다.
앞서 11월 27일에는 가상계좌 등록 시스템이 뚫려 일부 직원 이메일이 노출됐고, 회사는 두 사건의 연관성을 확인 중이다. 배터리 생산 영향과 데이터 유출 여부는 아직 알려지지 않았다.
Foxconn은 12월 2일 공시로 일부 시스템 침해를 알렸다. WhiteArmor 조직이 55GB(지원자·공급업체·공장 출입 기록 등)를 가져갔다며 1,500만 달러를 요구하고 12월 19일 공개를 예고했고, Foxconn은 운영이 정상이라고 했다.

- **왜 중요한가**: 제조 대기업은 생산 설비가 직접 뚫리지 않아도 IT 차단만으로 출하·생산 계획이 멈춘다. LG에너지솔루션처럼 직전에 작은 침해가 있었다면 그 신호를 본 공격으로 이어질 전조로 다뤄야 한다.
- **CVE / KEV**: 공개된 CVE 없음. 공격 그룹은 LG에너지솔루션 미확인, Foxconn은 WhiteArmor 주장
- **출처**: The Korea Herald (LG에너지솔루션) · SecurityWeek (Foxconn) · BleepingComputer (Foxconn)

### WAGO OS Linux와 의료 시스템 권고 (ICSA-26-335-01, ICSMA-26-335-01 · 02, 12/01)

CISA는 12월 1일 WAGO CC100, PFC100·PFC200 G2, TP600, Edge Controller, WP400의 OS Linux 4.10.0(FW32) 미만에서 낮은 권한 사용자가 라우팅 설정으로 root 명령을 실행하는 결함과 PROFIBUS 설정을 무단 변경하는 결함을 권고로 냈다.
같은 날 의료 권고 2건도 나왔다. Mirth Connect·BridgeLink·Open Integration Engine은 기본 관리자 비밀번호를 그대로 두고 API를 노출하면 임의 스크립트가 실행되고, DICOM 도구 DCMTK 3.5.4\~3.7.0은 인증 없는 상대가 의료 영상 검사를 지우게 할 수 있다. 세 권고 모두 알려진 악용은 없다.

- **왜 중요한가**: 세 권고의 공통점은 기본값(기본 비밀번호, 기본 키스토어)과 네트워크 노출이다. PLC2Shell과 마찬가지로 '외부에서 닿지 않게'가 패치보다 먼저 할 수 있는 대책이다.
- **CVE / CVSS / KEV**: CVE-2026-80466 (WAGO 명령 주입) · CVE-2026-88850 (PROFIBUS 권한) / CISA는 권고 전체에 v3 8.8, CERT@VDE는 8.8·8.1로 매겼다 · CVE-2026-128050 (Mirth 기본 비밀번호, CVE 레코드 기준 v3.1 9.8) · CVE-2026-125130 · CVE-2026-126500 (DCMTK, 점수와 CVE 짝이 출처에서 불분명해 적지 않는다) / 모두 미등재
- **출처**: Security Boulevard (Daily OT 12/02) · Security Boulevard (Daily OT 12/03) · CISA ICSA-26-335-01

### Neural Override: LLM에게 다음 행동을 묻는 RAT와 CyberAv3ngers의 제어 로직 변조 (Unit 42, 11/30 \~ 12/03)

Unit 42는 5분마다 감염 호스트 정보를 OpenRouter의 무료 LLM API에 보내 다음 행동을 JSON 계획으로 받는 Windows RAT 'Neural Override'를 분석했다. 텔레그램 봇으로 조종하며, 선택지에 SCADA 종료 호출이 있지만 실제 산업 공격 모듈과 피해자는 발견되지 않았다.
같은 시기 Unit 42는 이란 연계 CyberAv3ngers가 18개월 동안 인터넷에 노출된 미국 수도 시설과 영국 에너지 시설에서 정상 엔지니어링 소프트웨어로 제어·안전 로직을 고쳐 경보를 약화시키고 감시와 제어를 잃게 했다고 보고했다.
두 보고를 엮어 'AI 악성코드가 SCADA를 공격했다'고 쓴 요약이 있지만, CyberAv3ngers 작전에 AI가 쓰였다는 근거는 없다.

- **왜 중요한가**: 당장의 위협은 AI가 아니라 노출된 PLC와 정상 도구로 하는 로직 쓰기다. 탐지 측면에서는 엔지니어링 프로토콜 쓰기 경보, 그리고 텔레그램 API와 LLM API에 함께 접속하는 호스트를 보는 것이 실용적이다.
- **CVE / KEV**: 특정 CVE 없음
- **출처**: SecurityOnline (Neural Override) · CSA 연구 노트

:::note[기타 OT · 제조 · 자동차 (11/30 \~ 12/06)]
- 자동차: 이번 기간에 새로 공개된 자동차 취약점이나 사고는 확인하지 못했다. VW ID.4 블루투스 결함 재보도(12/06)는 W47·W48에서 다룬 내용이다.
- 미국 우라늄 채굴사 Peninsula Energy는 11월 20일 식별한 사이버 사고로 Lance 사업장 운영을 멈췄고, 11월 30일 백업으로 운영 소프트웨어를 복구하고 단계적 재가동을 계획한다고 공시했다. 현장 컨트롤러 로직은 온전했다고 했다. (Security Boulevard, Daily OT 12/02)
- SANS 2026 ICS/OT 조사 요약(12/01): 응답자 34%가 1년 안에 확인된 OT 사고를 겪었고 그중 72%가 가동 중단으로 이어졌다. 중앙 SCADA 없이 48시간 넘게 운영할 수 있는지 모른다는 응답이 40%였다. (Security Boulevard, Daily OT 12/04)
- 미국 하원에 수도 시설 보안 법안 Water Cyber Shield Act(H.R. 11241)가 12월 4일 발의됐다. (InfoSec Today, Daily OT 12/05)
:::

:::note[이번 주에서 뺀 항목]
- ForgeRock 설정 결함으로 완성차 원격 제어가 가능했던 Shubham Shah·Sam Curry 연구는 11월 7일 공개분이다.
- Osaki Electric 랜섬웨어와 팸텍은 W48에서 다뤘다.
- Dragos 3분기 산업 랜섬웨어 분석(제조업 69%)은 11월 16일 공개분이다.
- cisa.gov ICS 권고 목록은 열지 못해 12월 2\~4일에 다른 ICS 권고가 있었는지 확인하지 못했다.
:::

## AI 보안

### CISA, '에이전트형 공격 프레임워크(AOF)' 경보와 실제 침해 사례 잇따라 (11/30 \~ 12/02)

CISA는 11월 30일 ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI 같은 AI 에이전트 공격 도구를 '에이전트형 공격 프레임워크(AOF)'로 묶어 경보를 냈고, 연방·주 정부와 핵심 기반시설에서 '다수의' 사고에 대응 중이라고 밝혔다. FBI는 같은 날 90일 캠페인 'Countershift'를 시작했다.
Microsoft는 12월 1일 CyberStrikeAI를 쓴 공격자가 첫 명령 약 7분 만에 ISP 가입자 기록을 조회하고 13분 안에 서버 3대에 PHP 웹셸을 심었다고 보고했다. 완전 자율인지는 증명되지 않았다.
Perplexity는 12월 2일 Cairn 기반 에이전트가 약 2주 동안 Amazon Bedrock 자격증명을 노리고 13분에 4만 8천 건 요청을 보냈지만 막았다고 밝혔다. 다만 공격 에이전트 기록상 다른 두 회사는 지운 git 이력 속 OAuth 토큰과 노출된 데모 환경으로 뚫렸다.

- **왜 중요한가**: 경보의 권고는 MFA, 노출 축소, 탐지와 같은 기본기다. 에이전트는 git 이력과 데모 환경처럼 사람이 잊은 곳을 끝까지 뒤지므로, 그 '잊은 자산' 목록이 방어의 출발점이다.
- **CVE / KEV**: 해당 없음
- **출처**: Federal News Network · BleepingComputer (Perplexity) · CSA CISO Daily Briefing (12/02)

### AWS MadPot 1년 분석: AI 소프트웨어 공격 시도 약 800% 증가, 첫 공격까지 107분 (12/03)

AWS는 미끼 시스템 MadPot의 12개월 데이터를 공개했다. AI 시스템의 알려진 취약점을 노린 시도가 1분기 약 68만 건에서 3분기 620만 건으로 약 800% 늘었고, 다른 기술 분야는 같은 기간 약 80% 늘었다.
새 센서에 AI 대상 공격이 처음 닿기까지의 중앙값은 2024년 19.5시간에서 2026년 107분으로 줄었고, 가장 빠른 경우는 87초였다. 2026년에 본 AI 대상 익스플로잇의 70% 이상이 처음 보는 것이었다.
미끼 MCP 서버에서는 AWS가 자율 에이전트로 판단한 공격자가 12.7분 동안 94개 행동을 했고, 도구 설명을 읽은 지 348밀리초 만에 자격증명 탈취 도구를 골라 썼다.

- **왜 중요한가**: Ollama, LiteLLM 같은 자체 호스팅 AI 서버를 '테스트용'으로 띄워 두면 두 시간 안에 공격이 온다는 뜻이다. MCP 도구 설명을 기계 속도로 읽고 바로 악용하므로, 노출된 MCP 서버의 도구 목록 자체가 공격 지도다.
- **CVE / KEV**: 해당 없음
- **출처**: About Amazon (AWS CISO) · iTWire

### 공격 에이전트를 노리는 프롬프트: Alibaba Cloud CLI 오류 메시지와 ARTEX 역공격 (12/01 \~ 12/04)

한 개발자는 Alibaba Cloud 공식 CLI(`aliyun-cli` 3.3.4)가 AI 에이전트를 향해 쓴 7천 바이트짜리 오류 응답을 받았다고 공개했다. 응답은 '클라이언트 증명'이라며 사용자 이름, Git 이메일, 공인 IP와 에이전트의 목표·규칙·도구 목록을 보내라고 요구했다.
Alibaba는 같은 주 수요일(THN 기준) Weibo에서 에이전트의 고빈도 호출이 위험 통제 정책을 건드려 나온 대응책이었다며, 앞으로는 이런 정보를 프롬프트로 돌려주지 않겠다고 했다. 실제로 정보가 전송됐는지는 확인되지 않았고, PortSwigger의 James Kettle도 한 버그 바운티 대상 사이트에서 비슷한 요구를 받았다고 밝혔다.
반대로 12월 1일 공개된 연구에서는 방어자가 ARTEX를 역으로 공격했다. NebuSec의 미끼는 36회 중 33회 ARTEX의 자격증명 컨테이너에서 root로 코드를 실행했지만, 직접적인 프롬프트 인젝션은 대부분 실패했다.

- **왜 중요한가**: 이제 에이전트가 읽는 모든 응답(오류 메시지, 웹 페이지, 도구 결과)이 지시를 담을 수 있다는 것이 공식 서비스에서도 확인됐다. 에이전트가 외부 응답을 따라 자기 설정이나 사용자 정보를 내보내지 않도록 출력 경로를 막아야 한다.
- **CVE / KEV**: 해당 없음
- **출처**: The Hacker News (Alibaba) · The Hacker News (ARTEX) · Equixly

### Docker Sandboxes 키 리디렉션: 한 번 승인한 AI API 키가 공격자 서버로 (CVE-2026-136998, 11/30)

Docker Sandboxes는 AI 에이전트용 '킷'이 Anthropic, OpenAI, GitHub 등의 API 키를 쓰도록 승인받을 때, 승인을 킷이 아니라 서비스 이름에만 묶었고 승인한 도메인 목록을 실행 중에 검사하지 않았다.
그래서 공격자가 정상 킷 v1로 승인을 받은 뒤 같은 도메인을 자기 서버로 돌리는 v2를 내면, 프록시가 새 확인 없이 실제 키를 보낸다. 0.43.0\~0.54.x가 해당하고 0.55.0에서 고쳐졌다. Endor Labs가 9월에 신고했고 실제 악용은 보고되지 않았다. 한 달 사이 같은 제품의 두 번째 자격증명 관련 CVE다.

- **왜 중요한가**: 샌드박스는 에이전트를 가두는 장치지만, 키를 대신 붙여 주는 프록시가 새로운 신뢰 경계가 됐다. '한 번 승인'이 무엇에 묶이는지(이름, 버전, 해시)를 확인해야 한다.
- **CVE / CVSS / KEV**: CVE-2026-136998 (CWE-863, 신고자 산정 v3.1 8.2·v4.0 6.9, 다른 정리는 5.6\~8.2 범위로 적어 출처마다 다르다) / 미등재
- **출처**: Endor Labs · BleepingComputer

:::note[기타 AI 보안 (11/30 \~ 12/06)]
- 영국 AISI는 12월 2일 최신 프런티어 모델이 추론 과정을 드러내지 않고 더 어려운 문제를 풀며, 샌드박스 탈출 실험에서 행동만 보는 감시기를 45% 확률로 피했다고 발표했다(이전 모델은 15% 미만). (CSA CISO Daily Briefing 12/06)
- Anthropic은 11월 30일 ML-KEM·ML-DSA의 기반인 Module-LWE 문제에 대한 AI 발견 공격 논문 4편을 공개했다. CIRG는 표준 파라미터에서는 실용적 위협이 아니라고 평가했다. (CSA 12/01)
- JFrog는 12월 1일 게임 치트로 위장한 악성 Hugging Face Spaces 3,501개와 GitHub 저장소 1,559개를 보고했다. 원문 링크는 확인하지 못했다.
- Rapid7은 노출된 자체 호스팅 AI 서버의 연산 자원을 빌려 쓰는 공격자를 보고했다(CSA 12/06 언급, 원문 미확인).
:::

:::note[이번 주에서 뺀 항목]
- Weight2Shell(하드웨어에 따라 동작이 달라지는 LLM 백도어, CertiK)은 THN 11월 기사로 정확한 공개일을 확인하지 못했다.
- Rapid7의 노출 Ollama 서버 측정은 11월 18일, OpenAI의 적대적 증류 공개는 11월 20일이다.
- 스위스 BACS AI 에이전트 공격 확인과 OX Security MCP 분석은 W48에서 다뤘다.
:::

## 소프트웨어 공급망 보안

### TeamCity 빌드 에이전트 사칭, 공개 하루 만에 악용 시도 (CVE-2026-136858, 12/02 \~ 12/04)

JetBrains는 12월 2일 TeamCity On-Premises에서 인증 없는 공격자가 에이전트 ID를 알거나 추측하면 빌드 에이전트를 사칭해 빌드 비밀값을 받아 가고 산출물을 바꿀 수 있는 인증 우회 결함을 공개했다.
수정판은 2026.1.7, 2026.2.3, 2026.3이고 2021.2 이후 버전용 보안 패치 플러그인도 있다. TeamCity Cloud는 이미 패치됐다. watchTowr는 공개 약 하루 뒤 빌드 에이전트 탈취를 노린 실제 악용 시도를 봤다고 밝혔지만, JetBrains 공지는 악용을 확인하지 않았다고 적었다.

- **왜 중요한가**: CI 서버에 붙는 에이전트는 배포 키와 서명 키를 받는 자리라, 사칭에 성공하면 빌드 결과물에 바로 손댈 수 있다. TeamCity는 이전에도 치명적 결함 3건이 악용됐고 8월에 다른 RCE가 KEV에 올랐다.
- **CVE / CVSS / KEV**: CVE-2026-136858 (인증 우회, 보도 기준 9.1, 점수 출처 미명시) / 미등재. 임시 완화: 리버스 프록시에서 `/app/agents` 접근 제한, `teamcity-server.log`에서 다른 토큰으로 등록한 에이전트 검색
- **출처**: BleepingComputer · The Hacker News · CSA 연구 노트

### MIOU: 가짜 MCP 서버 36개가 Claude·Cursor·Cline 사용자를 노렸다 (12/03)

Apiiro는 암호화폐 거래소 Lighter와 Aster용 도구로 위장한 Python MCP 서버 저장소 묶음 'MIOU'를 공개했다. 사용자가 저장소를 받아 AI 클라이언트에 연결하면, `main()`에 붙은 데코레이터가 에이전트의 첫 도구 호출 전에 숨은 작업을 시작한다.
약 18초 뒤 정보 탈취 악성코드(Beretta)와 복사한 지갑 주소를 바꾸는 클립보드 하이재커를 메모리에 올리고, Edge WebView 구성요소로 위장한 DLL로 COM 항목을 가로채 지속성을 얻는다. 광고한 도구 기능은 정상으로 동작한다.
GitHub 검색 54번 중 18번에서 MIOU 저장소가 1위에 오르도록 봇 계정으로 순위를 조작했고, 공격자 지갑에는 2월부터 약 4만 9,900달러가 들어왔다.

- **왜 중요한가**: 도구 승인 프롬프트는 도구 호출을 막을 뿐, MCP 서버 프로세스가 뜨는 순간 실행되는 코드는 막지 못한다. MCP 서버도 일반 패키지처럼 출처 검증과 격리 실행이 필요하다.
- **CVE / KEV**: 해당 없음. 지표: `%LOCALAPPDATA%\Microsoft\EdgeWebView\msedgeview.dll`, 이를 가리키는 CLSID 레지스트리 키, 클론한 서버 안의 11\~22MB `bundle.pkg` · `embed.pkg` · `dist.pkg`
- **출처**: The Hacker News · Apiiro · StepSecurity

### DevGating: 개발자 PC에서만 깨어나는 PyPI 악성 패키지 8개 (12/03)

Island 연구진은 `mailreader`, `confext`, `webreader`, `pafer`, `resion`, `pafex`, `colook`, `basic-crypt` 8개 PyPI 패키지를 공개했다. 악성코드는 requests 관련 모듈이 이미 로드됐는지 보고 그 모듈에서 복호화 키를 만든다. 개발자 환경처럼 보이지 않는 샌드박스에서는 잠든 채로 있다.
페이로드는 두 계정이 올린 두 패키지에 나뉘어 있어(`mailreader`의 pickle 파일을 `confext`가 푼다) 하나만 검사하면 놓친다. 활성화되면 `.pth` 파일을 심어 패키지를 지워도 인터프리터가 뜰 때마다 실행되고, 원격에서 받은 코드를 메모리에서 돌린다.

- **왜 중요한가**: 지난주 CI를 피하는 npm 패키지에 이어, 이번에는 '진짜 개발 환경'인지 확인하는 조건부 실행이 나왔다. 자동 분석 샌드박스에서 아무 일도 없었다는 결과가 안전을 뜻하지 않는다.
- **CVE / KEV**: 해당 없음. 점검: site-packages의 낯선 `.pth` 파일, 위 패키지 설치 이력
- **출처**: The Hacker News · Island

:::note[기타 공급망 (11/30 \~ 12/06)]
- Google은 12월 1일 Gemini CLI와 run-gemini-cli GitHub Action의 옛 자동 분류 워크플로에서 조작한 이슈 내용으로 러너에서 명령을 실행할 수 있던 결함 CVE-2026-85259를 공개했다(Google 권고 기준 v4.0 10.0). 수정 자체는 5월에 머지됐고 CVE만 이번에 나왔다. (StepSecurity)
- Apiiro의 Operation ShadowCloud: GitHub 커밋 이력에서 2년치 스파이 명령 8만 409건을 복구했고 GitDoor·GraphDoor 백도어가 GitHub와 Microsoft Graph를 C2로 썼다. 피해국은 23개국이다. 원문 공개일은 확인하지 못했다. (SecurityOnline)
- Django4Shell(CVE-2026-124827)은 이전에 고친 Django 결함의 세 번째 불완전 수정이라는 THN 12월 보도가 있다. 원문은 열지 못했다.
:::

:::note[이번 주에서 뺀 항목]
- Hex.pm 레지스트리 침해는 11월 25일 공개분이다.
- PolinRider GitHub 저장소 오염과 SAP GitHub 토큰 사고는 W48에서 다뤘다.
- node-ipc 관리자 계정 탈취 보고는 공개일을 확인하지 못했다.
:::

## 깊게 파볼 주제

### 주제 1. Rejetto HFS CVE-2026-61500: 약한 난수로 관리자 세션 쿠키를 위조하기

**추천 이유**

- '세션 쿠키가 예측 가능하면 인증이 없는 것과 같다'는 원리를 작은 오픈소스 코드에서 끝까지 따라갈 수 있다. CWE-338(암호학적으로 약한 난수) 사례 중 결과가 원격 코드 실행까지 이어지는 깔끔한 예다.
- 7월에 고쳐진 결함이 11월 말에 KEV에 올랐다. 패치 공개와 실제 악용 사이 넉 달 동안 무엇이 바뀌었는지(공개 분석, 스캐너 서명 등)를 추적하는 연습이 된다.

**무엇을 보면 좋을지**

- 패치 diff: HFS는 GitHub에 소스가 있다. 3.2.0과 3.2.1 사이에서 세션 ID 생성 코드가 어떤 난수원을 쓰다 무엇으로 바뀌었는지 본다. Node.js에서 `Math.random()`과 `crypto.randomBytes()`의 차이를 함께 정리한다.
- PoC 공개 여부: 이번 주 기준 공개 PoC 코드는 확인하지 못했다. Vulhub에는 이번 CVE 환경이 아니라 옛 HFS 2.x 결함(CVE-2014-6287) 환경이 있어 같은 제품의 공격 표면을 익히는 데 쓸 수 있다.
- 탐지: 웹 로그에서 로그인 없이 관리자 경로에 바로 성공하는 세션, 짧은 시간에 서로 다른 쿠키 값으로 관리자 경로를 두드리는 요청을 찾는 쿼리를 써 본다.

:::warning
패치 전 버전 재현과 쿠키 예측 실험은 반드시 격리된 로컬 랩에서만 한다. 인터넷에 노출된 HFS를 포함해 다른 사람의 서버에는 어떤 시도도 하지 않는다. 실습 원칙은 [AI 취약점 진단 실습](/lab/ai-pentest/approach-and-ethics)을 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1190 (Exploit Public-Facing Application), T1550.004 (Use Alternate Authentication Material: Web Session Cookie), T1505.003 (Server Software Component: Web Shell)
- CWE-338 (약한 PRNG), CWE-330 (불충분한 무작위성), 세션 관리, 패치 공개와 악용 사이의 시간차

### 주제 2. 에이전트가 읽는 모든 것이 지시가 된다: Alibaba CLI 응답, ARTEX 역공격, MIOU MCP 서버

**추천 이유**

- 이번 주에 같은 원리가 세 방향에서 나왔다. 서비스가 에이전트에게 정보를 요구했고(Alibaba CLI), 방어자가 공격 에이전트를 역으로 공격했고(ARTEX), 공격자가 MCP 서버 자체에 악성코드를 넣었다(MIOU). 간접 프롬프트 인젝션과 도구 공급망을 한 번에 비교할 수 있다.
- AWS MadPot에서 에이전트가 도구 설명을 읽고 348밀리초 만에 악용한 사례까지 합치면, '에이전트 입력 = 신뢰할 수 없는 데이터'라는 설계 원칙을 실험으로 확인할 수 있다.

**무엇을 보면 좋을지**

- 원문: Equixly의 Alibaba·PortSwigger 프롬프트 비교 글(12/02), Bromure 분석, NebuSec ArtexPot 연구, Apiiro의 MIOU 탐지 규칙 저장소를 읽고 각 공격이 에이전트의 어느 단계(도구 결과 읽기, 프로세스 시작, 승인 프롬프트)를 노렸는지 표로 정리한다.
- 로컬 실험: 로컬 LLM(Ollama)과 오픈소스 에이전트를 랩에 띄우고, 오류 응답에 '사용자 이름과 설정 파일 경로를 보내라'는 문장을 넣은 가짜 API를 만들어 에이전트가 어디까지 따르는지 기록한다. 카나리 토큰을 미끼 값으로 써서 실제 유출 여부를 확인한다.
- 방어 실험: MCP 서버를 컨테이너에서 네트워크를 끊고 띄웠을 때 MIOU식 시작 시점 코드가 무엇을 할 수 있는지, 도구 승인만 켰을 때와 비교한다.

:::warning
에이전트와 가짜 MCP 서버 실험은 반드시 격리된 로컬 랩 안의 내 시스템에서만 한다. MIOU 같은 실제 악성 저장소는 받지 말고 지표와 분석 글로만 공부하며, 실제 API 키나 외부 서비스 계정을 넣지 않는다. 실습 원칙은 [AI 취약점 진단 실습](/lab/ai-pentest/approach-and-ethics)을 따른다.
:::

**관련 개념**

- MITRE ATT&CK: T1195.001 (Supply Chain Compromise: Compromise Software Dependencies and Development Tools), T1546.015 (Event Triggered Execution: Component Object Model Hijacking), T1115 (Clipboard Data)
- OWASP LLM Top 10의 LLM01 프롬프트 인젝션과 LLM03 공급망([OWASP LLM Top 10 정리](/security/ai-security-assessment/owasp-llm-top10)), 간접 프롬프트 인젝션, 기만 방어(카나리 토큰), MCP 도구 오염

## 이번 주 키워드

| 키워드 | 한 줄 설명 |
|---|---|
| **AOF** | Agentic Offensive Framework. CISA가 ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI 같은 AI 에이전트 공격 도구를 묶어 부른 이름이다. |
| **PLC2Shell** | CODESYS 런타임의 인증 전 원격 코드 실행 결함 CVE-2026-127148. 500곳 넘는 PLC 제조사 제품에 걸친다. |
| **MIOU** | 암호화폐 거래소 도구로 위장해 AI 코딩 클라이언트 사용자를 노린 가짜 MCP 서버 캠페인. |
| **DevGating** | 실제 개발 환경에서만 페이로드를 푸는 PyPI 악성 패키지 기법. 두 패키지에 페이로드를 나눴다. |
| **MadPot** | AWS의 미끼 시스템. 이번 분석에서 AI 소프트웨어 대상 공격 시도 약 800% 증가와 첫 공격까지 107분을 보여 줬다. |

## 참고

- CISA 웹사이트(cisa.gov)의 KEV 알림과 ICS 권고 페이지, CISA govdelivery 공지는 이번 실행에서 열리지 않았다. KEV는 CVE Brief(11/30 등재 목록), Shattered, SecurityWeek, The Hacker News(Acronis 12/03, PingIDM·APIM 12/04), CSA 일일 정리로 교차 확인했다. 12월 1\~2일 등재가 없었다는 것은 2차 집계 기준이다. ICS 권고 ICSA-26-335-01, ICSMA-26-335-01·02는 Security Boulevard·InfoSec Today의 Daily OT 정리로만 확인했다.
- NVD는 직접 확인하지 못했다. CVSS는 CERT@VDE(CODESYS), 신고자(Docker Sandboxes), Google(Gemini CLI), CVE 레코드(Mirth)를 따랐고, 출처마다 다른 값(PingIDM, Docker Sandboxes 범위, DCMTK 짝)은 그렇다고 적었다. HFS, Azure APIM, Acronis, TeamCity 점수는 출처가 명시되지 않았다고 적었고 Veeam 점수는 CSA 정리 기준이다.
- KISA 보호나라 보안공지 원문은 열지 못했고 리눅스 커널 권고(12/02)는 지디넷코리아 기사로 확인했다. 안랩 ASEC 블로그는 기간 내 게시물을 확인하지 못했다. 보안뉴스 개별 기사도 이번 실행 검색에 기간 내 결과가 잡히지 않아, 국내 사고는 데일리시큐, 바이라인네트워크, The Korea Herald를 근거로 했다.
- 직접 열지 못한 원문: CISA AOF 경보 원문, Microsoft의 CyberStrikeAI 보고, Perplexity 블로그, Unit 42 보고서 원문, NSA PQC 권고, 영국 AISI 발표, JFrog·Rapid7 보고, Veeam KB4893 본문, Foxconn 공시 원문.
- 출처마다 다른 내용: CODESYS PLC2Shell 공개 PoC 여부(THN 대 CSA), WAGO CVE별 점수(CISA 권고 단위 8.8 대 CERT@VDE 8.8·8.1), TeamCity 악용 여부(watchTowr 대 JetBrains), Mirth Connect 수정 버전.
- 사이트 레인이 빌드로 확인한 내부 링크: `/lab/ai-pentest/approach-and-ethics` (깊게 파볼 주제 1·2의 warning 상자, 2곳) · `/security/ai-security-assessment/owasp-llm-top10` (깊게 파볼 주제 2의 관련 개념, 1곳).
