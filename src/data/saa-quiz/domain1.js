// SAA-C03 Domain 1 — 보안 아키텍처 설계 (신규 시나리오 20문항)
// 각 문항: { q, options[4], answer(0-based), explain }
const domain1 = [
  {
    q: '한 핀테크 회사가 Lambda 함수에서 RDS for PostgreSQL에 접속한다. 보안팀은 DB 자격 증명을 코드·환경 변수에 두지 말고, 30일마다 자동으로 교체하되 애플리케이션 변경 없이 최신 값을 가져가길 원한다. 가장 적합한 것은?',
    options: [
      'Secrets Manager에 자격 증명을 저장하고 자동 교체(rotation)를 켠 뒤 런타임에 조회',
      'SSM Parameter Store의 String 파라미터에 저장하고 매달 수동 갱신',
      '자격 증명을 KMS로 암호화해 S3에 두고 Lambda가 복호화',
      'Lambda 환경 변수에 저장하고 KMS로 암호화',
    ],
    answer: 0,
    explain: 'Secrets Manager는 RDS 등과 연동한 자동 교체(rotation)를 기본 제공하고 런타임 조회 API를 제공한다. Parameter Store 표준 파라미터는 자동 교체가 없고, S3·환경 변수 방식은 교체 자동화와 감사가 떨어진다.',
  },
  {
    q: 'AWS Organizations로 50개 계정을 운영하는 기업이, 모든 계정의 CloudTrail 로깅을 누구도(루트 포함) 중지·삭제하지 못하게 조직 차원에서 강제하려 한다. 무엇을 쓰나?',
    options: [
      '각 계정에 IAM 정책으로 cloudtrail:StopLogging을 Deny',
      '서비스 제어 정책(SCP)으로 cloudtrail:StopLogging·DeleteTrail을 Deny',
      'CloudTrail 조직 트레일을 켜고 끝',
      'AWS Config 규칙으로 로깅 중지를 탐지',
    ],
    answer: 1,
    explain: 'SCP는 계정 내 모든 보안 주체(루트 포함)의 최대 권한 상한을 정하므로 조직 전체 강제에 적합하다. IAM Deny는 각 계정에 일일이 적용해야 하고 루트에는 적용되지 않으며, Config는 탐지만 할 뿐 차단하지 못한다.',
  },
  {
    q: '외부 모니터링 SaaS 업체가 고객 AWS 계정의 읽기 전용 지표를 수집하려 한다. 고객은 장기 액세스 키 공유 없이 안전하게 위임하고, 제3자가 다른 고객을 사칭하는 혼동된 대리인(confused deputy) 문제를 막고 싶다. 가장 적합한 방법은?',
    options: [
      'IAM 사용자를 만들어 액세스 키를 업체에 전달',
      '업체 계정을 신뢰하는 IAM 역할을 만들되 외부 ID(external ID) 조건을 요구',
      'S3 사전 서명 URL로 지표를 공유',
      '루트 사용자 자격 증명을 임시로 제공',
    ],
    answer: 1,
    explain: '교차 계정 third-party 접근은 external ID 조건이 있는 IAM 역할이 정석이다. external ID는 confused deputy 공격을 방지한다. 액세스 키·루트 자격 증명 공유는 금지 패턴이고, 사전 서명 URL은 지표 수집 용도에 부적합하다.',
  },
  {
    q: 'ALB 뒤의 공개 웹 애플리케이션이 특정 국가에서의 접근을 차단하고, 단일 IP에서 5분간 1,000회를 초과하는 요청을 자동 제한해야 한다. 가장 적합한 것은?',
    options: [
      'Network ACL에 국가별 IP를 모두 등록',
      'AWS WAF에 지리 일치 규칙과 요율 기반(rate-based) 규칙을 적용',
      'Security Group에서 국가 IP 대역을 거부',
      'Shield Standard를 활성화',
    ],
    answer: 1,
    explain: 'WAF는 지리(geo match) 차단과 rate-based 규칙으로 L7 요청을 제어할 수 있어 ALB/CloudFront 앞단에 적합하다. NACL·SG는 국가 단위나 요율 기반 제어에 부적합하고(수작업·대규모), Shield Standard는 DDoS 완화용이지 세밀한 요청 규칙을 제공하지 않는다.',
  },
  {
    q: '보안팀이 계정 전반에서 암호화폐 채굴 관련 통신, 비정상 API 호출, 알려진 악성 IP와의 트래픽을 에이전트 설치 없이 지속 탐지하려 한다. 가장 적합한 서비스는?',
    options: ['Amazon Inspector', 'Amazon GuardDuty', 'AWS Config', 'Amazon Macie'],
    answer: 1,
    explain: 'GuardDuty는 CloudTrail·VPC Flow Logs·DNS 로그를 분석하는 에이전트리스 위협 탐지 서비스로 채굴·악성 IP·비정상 API를 탐지한다. Inspector는 취약점(CVE) 점검, Config는 구성 준수, Macie는 S3의 민감정보 탐지에 특화된다.',
  },
  {
    q: '여러 계정에 걸쳐 WAF 규칙과 Security Group 감사를 중앙에서 일괄 배포·강제하려 한다. 가장 적합한 것은?',
    options: [
      'AWS Firewall Manager',
      '각 계정에서 WAF를 개별 설정',
      'AWS Config 집계자(aggregator)만 사용',
      'AWS Shield Advanced',
    ],
    answer: 0,
    explain: 'Firewall Manager는 Organizations와 연동해 WAF·Shield·SG·Network Firewall 정책을 여러 계정에 중앙 배포·강제한다. 계정별 개별 설정은 일관성이 떨어지고, Config aggregator는 가시성만 제공하며, Shield Advanced는 DDoS 보호 용도다.',
  },
  {
    q: '프라이빗 서브넷의 리눅스 EC2 집단을 인바운드 22번 포트와 베스천 호스트 없이 패치·원격 명령 관리하려 한다. 인터넷 경유도 피하고 싶다. 가장 적합한 조합은?',
    options: [
      '각 인스턴스에 탄력적 IP를 붙이고 SSH',
      'Systems Manager Session Manager·Patch Manager를 VPC 엔드포인트로 사용',
      'NAT 게이트웨이를 두고 SSH 키를 배포',
      '사이트 투 사이트 VPN으로 SSH',
    ],
    answer: 1,
    explain: 'SSM Session Manager는 인바운드 포트·베스천 없이 셸 접속을, Patch Manager는 패치를 제공하며, 인터페이스 VPC 엔드포인트를 쓰면 인터넷을 거치지 않는다. EIP·NAT+SSH는 공격면을 넓히고, VPN도 포트 개방이 필요하다.',
  },
  {
    q: '규정상 암호화 키의 키 자료가 AWS를 벗어나지 않으면서 고객이 단독 소유·통제해야 하고, FIPS 140-2 Level 3 전용 HSM이 요구된다. 가장 적합한 것은?',
    options: [
      'AWS KMS 고객 관리형 키(CMK)',
      'AWS CloudHSM',
      'KMS에 외부 키 자료 가져오기(import)',
      'S3 관리형 암호화(SSE-S3)',
    ],
    answer: 1,
    explain: 'CloudHSM은 고객 전용 단일 테넌트 HSM(FIPS 140-2 Level 3)으로 키를 고객이 단독 통제한다. KMS는 멀티테넌트이며 Level 3 전용 HSM을 보장하지 않고, import된 키도 KMS 내부에서 다뤄진다. SSE-S3는 AWS 관리형이다.',
  },
  {
    q: '모든 S3 버킷에 대해 HTTP(비암호화) 요청을 전면 거부하고 TLS 전송만 허용하려 한다. 버킷 정책에서 사용할 조건은?',
    options: [
      'aws:SecureTransport가 false인 요청을 Deny',
      's3:x-amz-server-side-encryption을 요구',
      'aws:SourceIp로 제한',
      'Block Public Access를 켬',
    ],
    answer: 0,
    explain: '전송 중 암호화 강제는 버킷 정책에서 aws:SecureTransport = false인 요청을 Deny하는 것이 표준이다. x-amz-server-side-encryption은 저장 시 암호화 강제, SourceIp는 출처 제한, Block Public Access는 퍼블릭 노출 차단으로 목적이 다르다.',
  },
  {
    q: '수백만 모바일 사용자가 소셜/이메일 로그인으로 가입·인증하고, 로그인한 사용자에게 자신의 S3 접두사에만 접근하는 임시 자격 증명을 주려 한다. 각각 무엇을 쓰나?',
    options: [
      'IAM 사용자 + 액세스 키를 사용자마다 발급',
      'Cognito 사용자 풀(인증) + 자격 증명 풀(임시 AWS 자격 증명)',
      'IAM Identity Center로 모바일 사용자 관리',
      'STS GetSessionToken만 사용',
    ],
    answer: 1,
    explain: 'Cognito 사용자 풀이 가입·로그인(소셜 연동)을, 자격 증명 풀이 STS 기반 임시 AWS 자격 증명을 발급한다. IAM 정책 변수(${cognito-identity.amazonaws.com:sub})로 사용자별 접두사 격리가 가능하다. IAM 사용자 대량 발급은 비현실적이고, Identity Center는 직원 SSO용이다.',
  },
  {
    q: '온프레미스 Active Directory를 쓰는 기업이 직원들을 기존 AD 계정으로 여러 AWS 계정에 SSO 접속시키고, 계정·권한 집합을 중앙에서 관리하려 한다. 가장 적합한 것은?',
    options: [
      '각 계정에 IAM 사용자 생성',
      'IAM Identity Center(AWS SSO)를 AD와 연동하고 권한 집합(permission set)을 배정',
      'Cognito 사용자 풀로 직원 관리',
      '계정마다 SAML IdP를 개별 구성',
    ],
    answer: 1,
    explain: 'IAM Identity Center는 외부 IdP·AD와 연동해 여러 계정에 걸친 SSO와 권한 집합을 중앙 관리한다. IAM 사용자/계정별 SAML 개별 구성은 운영 부담이 크고, Cognito는 애플리케이션 사용자(고객) 대상이다.',
  },
  {
    q: '조직 전체에서 퍼블릭으로 노출된 S3 버킷이 생기면 지속 탐지하고, 발견 시 자동으로 퍼블릭 액세스를 차단하려 한다. 가장 적합한 조합은?',
    options: [
      'AWS Config 관리형 규칙으로 탐지 + SSM Automation 자동 교정',
      'CloudTrail만으로 탐지',
      '분기마다 수동으로 버킷을 점검',
      'GuardDuty로 퍼블릭 버킷을 교정',
    ],
    answer: 0,
    explain: 'Config의 s3-bucket-public-read/write-prohibited 같은 관리형 규칙으로 비준수를 지속 탐지하고, 연결된 SSM Automation 문서로 자동 교정한다. 예방 측면에서는 계정 수준 S3 Block Public Access도 함께 권장된다. CloudTrail은 감사, GuardDuty는 위협 탐지 용도다.',
  },
  {
    q: '애플리케이션이 다른 계정의 역할을 맡아 작업하는데, 자격 증명이 영구적이지 않고 1시간 뒤 만료되길 원한다. 가장 적합한 메커니즘은?',
    options: [
      'IAM 사용자 액세스 키 공유',
      'STS AssumeRole로 임시 자격 증명 발급(세션 기간 설정)',
      '루트 자격 증명 사용',
      'EC2 키 페어 사용',
    ],
    answer: 1,
    explain: 'STS AssumeRole은 지정한 세션 기간(최대 역할의 max session duration) 동안만 유효한 임시 자격 증명을 발급한다. 액세스 키·루트·키 페어는 영구 또는 용도가 다른 자격 증명이다.',
  },
  {
    q: 'CloudFront로 서비스하는 대형 이커머스 사이트가 대규모 DDoS에 대비해, 공격 중 WAF 비용 급증 방어(요금 보호)와 24/7 대응팀(DRT) 지원을 원한다. 가장 적합한 것은?',
    options: ['AWS Shield Standard', 'AWS Shield Advanced', 'AWS WAF만', 'Network Firewall'],
    answer: 1,
    explain: 'Shield Advanced는 고도화된 L3/4·L7 DDoS 보호에 더해 DDoS 비용 보호(요금 크레딧)와 Shield Response Team 지원을 제공한다. Shield Standard는 기본 보호만, WAF 단독은 요금 보호·DRT가 없고, Network Firewall은 VPC 트래픽 필터링 용도다.',
  },
  {
    q: 'S3에 저장되는 객체를 KMS로 암호화하되, 누가 언제 복호화했는지 감사하고 키 교체·사용 권한을 직접 통제하려 한다. 가장 적합한 것은?',
    options: [
      'SSE-S3(S3 관리형 키)',
      'SSE-KMS(고객 관리형 키) + CloudTrail로 키 사용 감사',
      '클라이언트가 자체 키로 암호화 후 업로드하되 감사는 포기',
      '버킷 정책으로만 접근 제어',
    ],
    answer: 1,
    explain: 'SSE-KMS의 고객 관리형 키(CMK)는 키 정책·교체를 고객이 통제하고, KMS의 Encrypt/Decrypt 호출이 CloudTrail에 남아 감사가 된다. SSE-S3는 키 통제·감사가 제한적이다.',
  },
  {
    q: '여러 팀이 하나의 대형 공유 S3 버킷을 쓰는데, 접두사(폴더)별로 팀마다 서로 다른 접근 정책을 깔끔하게 적용하려 한다. 가장 적합한 접근은?',
    options: [
      '버킷을 팀 수만큼 분리',
      '버킷 정책/IAM 정책에서 접두사(prefix) 조건으로 팀별 권한 분리',
      '객체마다 ACL을 수동 설정',
      '팀마다 루트 계정을 분리',
    ],
    answer: 1,
    explain: '하나의 버킷에서 리소스 ARN의 접두사 조건(예: team-a/*)으로 IAM/버킷 정책을 나누면 팀별 격리를 깔끔하게 할 수 있다. 버킷 분리는 불필요한 복잡도, 객체 ACL 수동 설정은 확장성·관리성이 나쁘며 현재는 권장되지 않는다.',
  },
  {
    q: '프라이빗 서브넷의 EC2가 S3에 접근해야 하는데, NAT 게이트웨이 비용과 인터넷 경유를 모두 피하려 한다. 가장 적합한 것은?',
    options: [
      'S3용 게이트웨이 VPC 엔드포인트',
      'NAT 게이트웨이',
      '인터넷 게이트웨이 + 퍼블릭 IP',
      'S3 Transfer Acceleration',
    ],
    answer: 0,
    explain: 'S3(및 DynamoDB)는 게이트웨이 VPC 엔드포인트를 지원해 라우팅 테이블을 통해 인터넷/NAT 없이 접근하며 추가 요금이 없다. NAT·IGW는 인터넷 경유·비용이 발생하고, Transfer Acceleration은 장거리 업로드 가속 용도다.',
  },
  {
    q: 'S3 버킷들에 개인정보(PII)가 저장돼 있는지 자동으로 탐지·분류하려 한다. 가장 적합한 서비스는?',
    options: ['Amazon Macie', 'Amazon GuardDuty', 'Amazon Inspector', 'AWS Config'],
    answer: 0,
    explain: 'Macie는 머신러닝으로 S3의 민감정보(PII 등)를 탐지·분류한다. GuardDuty는 위협 탐지, Inspector는 취약점 점검, Config는 구성 준수로 목적이 다르다.',
  },
  {
    q: '누군가 운영 환경의 S3 버킷을 삭제했다. "누가, 언제, 어떤 API 호출로" 수행했는지 확인하려면 어디를 보나?',
    options: [
      'VPC Flow Logs',
      'CloudTrail 이벤트 기록',
      'S3 서버 액세스 로그만',
      'CloudWatch 지표',
    ],
    answer: 1,
    explain: 'CloudTrail은 계정의 API 호출(주체·시각·소스 IP·요청 파라미터)을 기록하므로 관리 작업 감사에 적합하다. Flow Logs는 네트워크 메타데이터, 서버 액세스 로그는 객체 수준 요청, CloudWatch 지표는 수치 모니터링이다.',
  },
  {
    q: '개발자에게 넓은 권한을 주되, 그가 생성하는 IAM 역할·사용자가 가질 수 있는 권한의 상한을 제한해 권한 상승을 막으려 한다. 가장 적합한 것은?',
    options: [
      '권한 경계(permissions boundary)를 사용',
      '개발자에게 AdministratorAccess 부여',
      'SCP로 개발자 계정을 전부 Deny',
      'MFA를 요구',
    ],
    answer: 0,
    explain: '권한 경계는 IAM 주체가 가질 수 있는 "최대 권한"을 제한하는 기능으로, 위임 생성 시 생성자가 만들 주체의 권한 상한을 강제할 수 있다. SCP는 계정 단위 상한, MFA는 인증 강화로 이 목적에 직접 맞지 않는다.',
  },
];
export default domain1;
