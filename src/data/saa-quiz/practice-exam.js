// SAA-C03 종합 모의고사 — 4개 도메인 혼합 신규 시나리오 100문항
// 각 문항: { q, options[4], answer(0-based), explain }
// 보기 순서는 무작위화되어 정답 위치(A~D)가 고르게 분산되어 있다.

const practiceExam = [
  {
    "q": "비용 관리를 위해 조직 전체 결제를 하나로 묶고, 볼륨 할인·RI/SP 공유 혜택을 받으려 한다. 가장 적합한 것은?",
    "options": [
      "계정마다 개별 결제",
      "단일 계정에 모든 리소스 통합",
      "각 계정 RI 분리 구매",
      "AWS Organizations 통합 결제(consolidated billing)"
    ],
    "answer": 3,
    "explain": "Organizations 통합 결제로 사용량을 합산해 볼륨 할인과 RI/Savings Plans 공유 혜택을 받는다. 개별 결제는 이런 혜택이 없다."
  },
  {
    "q": "대규모 팬아웃이 필요하다. 하나의 이벤트를 수천 개의 구독자(SQS 큐·Lambda·이메일)에 동시에 전달하려 한다. 가장 적합한 것은?",
    "options": [
      "SQS 단일 큐",
      "Step Functions",
      "Kinesis",
      "SNS 토픽(팬아웃)"
    ],
    "answer": 3,
    "explain": "SNS는 1:N 팬아웃으로 여러 구독자에게 동시에 메시지를 전달한다. SNS+SQS 팬아웃 패턴이 흔하다. SQS 단일 큐는 점대점이다."
  },
  {
    "q": "GuardDuty가 의심스러운 활동을 탐지하면 자동으로 격리·알림 워크플로를 실행하려 한다. 가장 적합한 조합은?",
    "options": [
      "Config → CloudTrail",
      "GuardDuty → EventBridge → Lambda/SNS",
      "GuardDuty → S3 직접 쓰기",
      "Inspector → WAF"
    ],
    "answer": 1,
    "explain": "GuardDuty 발견 항목을 EventBridge 규칙으로 받아 Lambda(격리)·SNS(알림)로 자동 대응한다. 나머지 조합은 탐지-대응 자동화 흐름에 맞지 않는다."
  },
  {
    "q": "접근 패턴을 예측할 수 없는 다양한 S3 객체의 저장 비용을 수동 관리 없이 최적화하려 한다. 가장 적합한 스토리지 클래스는?",
    "options": [
      "S3 Glacier Flexible Retrieval",
      "S3 One Zone-IA",
      "S3 Standard",
      "S3 Intelligent-Tiering"
    ],
    "answer": 3,
    "explain": "접근 패턴이 불규칙하고 수동 관리를 피하려면 S3 Intelligent-Tiering이 자동으로 계층을 이동시켜 비용을 최적화한다. 나머지는 접근 패턴을 알아야 효율적이다."
  },
  {
    "q": "컴퓨팅 집약적 작업에 특화된 인스턴스를 고르려 한다. CPU 성능이 중요한 배치 처리·고성능 웹 서버에 적합한 EC2 패밀리는?",
    "options": [
      "T 계열(버스터블)",
      "C 계열(컴퓨팅 최적화)",
      "I 계열(스토리지 최적화)",
      "R 계열(메모리 최적화)"
    ],
    "answer": 1,
    "explain": "CPU 집약 워크로드는 컴퓨팅 최적화 C 계열이 적합하다. R은 메모리, I는 스토리지, T는 가변·버스터블 범용이다."
  },
  {
    "q": "멀티 계정 환경에서 중앙 보안 계정이 모든 계정의 위협 탐지 결과를 한곳에서 보려 한다. 가장 적합한 것은?",
    "options": [
      "GuardDuty 위임 관리자(조직 통합)",
      "Config 집계자만",
      "계정마다 개별 확인",
      "CloudTrail만"
    ],
    "answer": 0,
    "explain": "GuardDuty를 조직에 통합하고 위임 관리자 계정을 지정하면 모든 계정의 탐지 결과를 중앙에서 본다. 개별 확인은 비효율적이다."
  },
  {
    "q": "멀티 리전 애플리케이션에서 사용자를 가장 가까운 정상 엔드포인트로 보내고, 리전 장애 시 다른 리전으로 즉시 전환하며 고정 IP가 필요하다. 가장 적합한 것은?",
    "options": [
      "Route 53 단순 라우팅",
      "CloudFront",
      "AWS Global Accelerator",
      "ALB"
    ],
    "answer": 2,
    "explain": "Global Accelerator는 고정 Anycast IP로 가장 가까운 정상 엔드포인트로 라우팅하고 리전 장애 시 빠르게 전환한다. CloudFront는 콘텐츠 캐싱 중심이다."
  },
  {
    "q": "인터넷에서 들어오는 요청에 대해 서브넷 수준에서 상태 비저장(stateless) 허용/거부 규칙을 적용하려 한다. 가장 적합한 것은?",
    "options": [
      "Route 53",
      "Security Group",
      "Network ACL",
      "WAF"
    ],
    "answer": 2,
    "explain": "NACL은 서브넷 경계에서 작동하는 상태 비저장 규칙(명시적 허용·거부)이다. 보안 그룹은 인스턴스 수준의 상태 저장 규칙으로 성격이 다르다."
  },
  {
    "q": "EBS 볼륨의 데이터를 리전 장애에도 보호하려 한다. 가장 간단하고 비용 효율적인 백업 전략은?",
    "options": [
      "EFS로 마이그레이션",
      "EBS 스냅샷(S3에 저장) + 크로스 리전 복사",
      "RAID 1 구성",
      "인스턴스를 2개 리전에 상시 복제"
    ],
    "answer": 1,
    "explain": "EBS 스냅샷은 내구성 높은 S3에 저장되며 크로스 리전 복사로 리전 장애에 대비한다. 상시 복제·RAID는 비용·복잡도가 크고 리전 장애를 간단히 못 막는다."
  },
  {
    "q": "애플리케이션 로그를 중앙에서 수집·검색·경보하려 한다. 서버에서 실시간으로 스트리밍하고 지표·대시보드로 보려 한다. 가장 적합한 것은?",
    "options": [
      "CloudTrail",
      "S3에 저장만",
      "Config",
      "CloudWatch Logs(+ Logs Insights·경보)"
    ],
    "answer": 3,
    "explain": "CloudWatch Logs로 로그를 수집·검색(Logs Insights)하고 지표 필터·경보를 만든다. CloudTrail은 API 감사, Config는 구성 평가로 목적이 다르다."
  },
  {
    "q": "S3 버킷에 올라오는 이미지에 대해 썸네일을 즉시 생성하려 한다. 서버를 상시 띄우지 않고 이벤트 기반으로 처리하려 한다. 가장 적합한 것은?",
    "options": [
      "EC2 cron 폴링",
      "Batch 수동 실행",
      "S3 이벤트 알림 → Lambda",
      "Kinesis"
    ],
    "answer": 2,
    "explain": "S3 이벤트 알림이 객체 생성 시 Lambda를 트리거해 서버리스로 썸네일을 생성한다. EC2 폴링은 유휴 비용·지연이 크다."
  },
  {
    "q": "트래픽이 거의 없다가 가끔 폭발하는 API 백엔드다. 상시 가동 비용을 없애고 요청당 과금받으려 한다. 데이터 저장도 요청량에 맞춰 자동 확장되길 원한다. 조합으로 가장 적합한 것은?",
    "options": [
      "CloudFront + S3 + Redshift",
      "NLB + ECS + Aurora 프로비저닝",
      "API Gateway + Lambda + DynamoDB 온디맨드",
      "ALB + EC2 + RDS"
    ],
    "answer": 2,
    "explain": "서버리스 조합(API Gateway·Lambda·DynamoDB 온디맨드)은 유휴 비용 없이 요청량에 따라 자동 확장·과금된다. EC2·RDS 기반은 기본 가동 비용이 든다."
  },
  {
    "q": "IoT 센서가 초당 수만 건의 이벤트를 보낸다. 추가 코드 없이 버퍼링·변환 후 S3와 Redshift로 자동 적재만 하면 된다. 가장 적합한 것은?",
    "options": [
      "SQS 표준 큐",
      "Amazon MSK",
      "Kinesis Data Streams",
      "Kinesis Data Firehose"
    ],
    "answer": 3,
    "explain": "커스텀 실시간 처리 없이 버퍼링·변환 후 목적지로 자동 적재만 하면 완전관리형 Kinesis Data Firehose다. Data Streams·MSK는 직접 소비·처리 코드가 필요하다."
  },
  {
    "q": "트래픽이 예측 불가하게 변동하는 콘텐츠 API에서 DynamoDB 용량을 수동 관리 없이 비용 효율적으로 맞추려 한다. 대부분 시간은 트래픽이 적다. 가장 적합한 것은?",
    "options": [
      "DynamoDB 온디맨드 용량 모드",
      "Auto Scaling 없이 프로비저닝 최소",
      "프로비저닝 용량 최대 고정",
      "RDS로 전환"
    ],
    "answer": 0,
    "explain": "예측 불가·간헐적 트래픽은 온디맨드 모드가 사용량에 맞춰 자동 과금되어 관리 부담 없이 비용 효율적이다. 최대 고정은 낭비, 최소 고정은 스로틀링 위험이 있다."
  },
  {
    "q": "AWS Organizations로 80개 계정을 운영한다. 루트 사용자를 포함해 누구도 특정 리전 밖에서 리소스를 생성하지 못하도록 조직 차원에서 강제하려 한다. 무엇을 쓰나?",
    "options": [
      "AWS Config 규칙으로 비준수 리소스를 자동 삭제",
      "IAM 권한 경계(permissions boundary) 설정",
      "서비스 제어 정책(SCP)으로 허용 리전 외 작업을 Deny",
      "각 계정의 IAM 정책에 리전 제한을 Deny로 추가"
    ],
    "answer": 2,
    "explain": "SCP는 계정 내 모든 주체(루트 포함)의 최대 권한을 제한하므로 조직 차원 리전 가드레일에 맞다. IAM 정책·권한 경계는 루트를 제약하지 못하고, Config는 탐지·수정이지 예방이 아니다."
  },
  {
    "q": "멀티 계정 환경에서 새 계정을 표준화된 가드레일(보안·로깅·네트워킹)과 함께 자동 생성·관리하려 한다. 가장 적합한 것은?",
    "options": [
      "AWS Control Tower",
      "IAM Identity Center만",
      "CloudFormation StackSets만",
      "Organizations SCP만"
    ],
    "answer": 0,
    "explain": "Control Tower는 모범 사례 가드레일과 함께 멀티 계정을 자동 설정·관리하는 랜딩 존을 제공한다. 나머지는 구성 요소 일부일 뿐 전체 거버넌스 자동화를 대체하지 않는다."
  },
  {
    "q": "S3 버킷의 객체를 실수로 삭제·덮어써도 이전 버전을 복구할 수 있어야 한다. 가장 적합한 것은?",
    "options": [
      "버킷 정책으로 삭제 차단",
      "S3 복제 활성화",
      "S3 버전 관리(Versioning) 활성화",
      "Glacier로 수명주기 이동"
    ],
    "answer": 2,
    "explain": "S3 버전 관리를 켜면 삭제·덮어쓰기 시 이전 버전이 보존되어 복구할 수 있다. 복제는 다른 버킷으로의 사본이고, 수명주기 이동은 복구 기능이 아니다."
  },
  {
    "q": "ALB 액세스 로그·VPC 플로우 로그 등 다양한 로그를 저비용으로 장기 저장하고 가끔 SQL로 분석하려 한다. 가장 적합한 조합은?",
    "options": [
      "Redshift 상시",
      "EBS 보관",
      "S3 저장 + Athena 분석",
      "CloudWatch Logs 영구 보관"
    ],
    "answer": 2,
    "explain": "로그를 S3에 저렴하게 쌓고 필요 시 Athena로 서버리스 SQL 분석하는 조합이 비용 효율적이다. 상시 Redshift·CloudWatch 영구 보관은 비용이 크다."
  },
  {
    "q": "배치 작업이 하루 중 아무 때나 몇 시간 돌아도 되고, 중단되어도 재시작하면 된다. 비용을 가장 많이 절감하는 컴퓨팅 구매 옵션은?",
    "options": [
      "Spot 인스턴스",
      "Reserved Instance(1년 선결제)",
      "Dedicated Host",
      "On-Demand 인스턴스"
    ],
    "answer": 0,
    "explain": "중단 허용·유연한 시간의 내결함성 워크로드는 Spot 인스턴스가 최대 90%까지 저렴하다. 중단 시 재시작이 가능하므로 Spot의 중단 위험을 감수할 수 있다."
  },
  {
    "q": "웹 애플리케이션 앞에 CloudFront를 두고, 특정 사용자만 콘텐츠에 접근하도록 만료 시간이 있는 서명된 URL을 발급하려 한다. 가장 적합한 것은?",
    "options": [
      "WAF",
      "CloudFront 서명된 URL/쿠키",
      "IAM 역할",
      "S3 퍼블릭 링크"
    ],
    "answer": 1,
    "explain": "시간 제한·사용자 제한 콘텐츠 배포는 CloudFront 서명된 URL/쿠키를 쓴다. 퍼블릭 링크는 제한이 없고, IAM·WAF는 용도가 다르다."
  },
  {
    "q": "대규모 정적 웹사이트를 가장 단순·저비용으로 호스팅하려 한다. 서버를 운영하지 않는다. 가장 적합한 것은?",
    "options": [
      "S3 정적 웹 호스팅 + CloudFront",
      "Elastic Beanstalk",
      "EC2 웹 서버",
      "ECS"
    ],
    "answer": 0,
    "explain": "정적 사이트는 S3 호스팅 + CloudFront(HTTPS·캐싱)가 서버리스로 가장 단순·저렴하다. EC2·Beanstalk·ECS는 서버 운영 부담이 있다."
  },
  {
    "q": "S3에 저장되는 개인정보를 자동으로 발견·분류하고 노출 위험을 알려주는 서비스는?",
    "options": [
      "Inspector",
      "GuardDuty",
      "Amazon Macie",
      "Config"
    ],
    "answer": 2,
    "explain": "Macie는 머신러닝으로 S3의 민감 데이터(PII 등)를 발견·분류하고 위험을 알린다. GuardDuty는 위협 탐지, Inspector는 취약점, Config는 구성 평가다."
  },
  {
    "q": "트랜잭션이 많은 관계형 DB에서 스토리지·컴퓨팅이 자동 확장되고, 복제·백업·장애 복구가 관리형으로 제공되며 MySQL/PostgreSQL 호환이 필요하다. 가장 적합한 것은?",
    "options": [
      "Amazon Aurora",
      "self-managed MySQL on EC2",
      "DynamoDB",
      "Redshift"
    ],
    "answer": 0,
    "explain": "Aurora는 MySQL/PostgreSQL 호환 관리형 DB로 스토리지 자동 확장·고가용성·빠른 복구를 제공한다. EC2 자체 운영은 관리 부담이 크다."
  },
  {
    "q": "Lambda 함수의 콜드 스타트로 지연이 민감한 API에서 간헐적 지연이 발생한다. 일정 수준의 즉시 응답을 보장하려면?",
    "options": [
      "VPC에 배치",
      "Provisioned Concurrency 설정",
      "메모리를 최소로",
      "타임아웃을 늘림"
    ],
    "answer": 1,
    "explain": "Provisioned Concurrency로 미리 초기화된 실행 환경을 확보하면 콜드 스타트 지연을 없앤다. 메모리 축소·VPC 배치는 오히려 지연을 늘릴 수 있다."
  },
  {
    "q": "여러 리전에 걸친 재해 복구에서 비용을 최소화하되, 재해 시 복구에 수 시간이 걸려도 되는 전략은?",
    "options": [
      "Backup & Restore",
      "Multi-site Active/Active",
      "Warm Standby",
      "Pilot Light"
    ],
    "answer": 0,
    "explain": "Backup & Restore는 비용이 가장 낮고 RTO·RPO가 가장 큰 DR 전략으로, 수 시간 복구를 허용할 때 적합하다. 나머지는 비용이 더 든다."
  },
  {
    "q": "데이터베이스 백업을 리전 장애에 대비해 다른 리전에도 보관하고, 보존 기간·암호화를 중앙에서 정책으로 관리하려 한다. 가장 적합한 것은?",
    "options": [
      "AWS Backup(크로스 리전 복사 정책)",
      "S3 복제",
      "cron으로 pg_dump",
      "각 서비스에서 개별 스냅샷 수동 생성"
    ],
    "answer": 0,
    "explain": "AWS Backup은 여러 서비스의 백업을 중앙 정책으로 스케줄·보존·암호화하고 크로스 리전/계정 복사를 지원한다. 수동 스냅샷·스크립트는 운영 부담과 누락 위험이 크다."
  },
  {
    "q": "사용자 업로드가 몰리는 시간대에 처리 작업이 밀린다. 생산 속도와 소비 속도를 분리하고, 소비자(워커)를 큐 길이에 따라 자동 확장하려 한다. 가장 적합한 조합은?",
    "options": [
      "Kinesis Firehose + Lambda",
      "SNS + 단일 EC2",
      "SQS + Auto Scaling(큐 깊이 지표 기반)",
      "EventBridge + Step Functions"
    ],
    "answer": 2,
    "explain": "SQS로 버퍼링하고 큐 깊이(ApproximateNumberOfMessages) 지표로 워커 Auto Scaling을 구동하는 것이 전형적인 분리·탄력 패턴이다."
  },
  {
    "q": "대용량 객체를 S3로 업로드하는 중 네트워크 오류로 자주 실패한다. 처리량과 안정성을 높이려면?",
    "options": [
      "멀티파트 업로드(Multipart Upload)",
      "Snowball 사용",
      "Glacier 직접 업로드",
      "단일 PUT으로 재시도"
    ],
    "answer": 0,
    "explain": "멀티파트 업로드는 큰 객체를 병렬로 나눠 올려 처리량과 실패 복원력을 높인다. 단일 PUT 재시도는 비효율적이고, Snowball은 오프라인 대량 이전용이다."
  },
  {
    "q": "온프레미스 데이터센터와 AWS 간 전용 연결(Direct Connect)이 단일 회선이라 장애가 걱정된다. 가용성을 높이는 비용 효율적 방법은?",
    "options": [
      "VPN만 사용",
      "Direct Connect 회선을 2개로 이중화",
      "Transit Gateway 추가",
      "Direct Connect + Site-to-Site VPN 백업"
    ],
    "answer": 3,
    "explain": "Direct Connect를 주 경로로 두고 Site-to-Site VPN을 백업으로 구성하면 비용 대비 가용성을 높인다. DX 이중화는 더 비싸고, VPN 단독은 성능이 떨어진다."
  },
  {
    "q": "프로덕션 계정에서 개발자가 실수로 리소스를 삭제하는 것을 줄이려 한다. 중요한 작업에 추가 인증을 요구하려면?",
    "options": [
      "CloudTrail 활성화",
      "액세스 키 회전",
      "루트 계정으로만 작업",
      "IAM 정책에 MFA 조건(aws:MultiFactorAuthPresent)"
    ],
    "answer": 3,
    "explain": "민감 작업에 MFA를 요구하려면 IAM 정책 조건으로 aws:MultiFactorAuthPresent를 건다. CloudTrail은 사후 기록이지 예방이 아니다."
  },
  {
    "q": "여러 계정·VPC가 중앙 집중식으로 서로, 그리고 온프레미스와 통신해야 한다. 라우팅을 단순화하는 허브 역할이 필요하다. 가장 적합한 것은?",
    "options": [
      "Direct Connect만 사용",
      "Transit Gateway",
      "VPN 연결을 각 VPC마다",
      "VPC 피어링을 전수(full mesh)로 구성"
    ],
    "answer": 1,
    "explain": "Transit Gateway는 다수 VPC·온프레미스를 허브로 연결해 라우팅을 단순화한다. VPC 피어링 full mesh는 연결 수가 폭증하고 전이적 라우팅이 안 된다."
  },
  {
    "q": "웹 애플리케이션이 급격한 트래픽 스파이크를 겪는다. 서버 관리 없이 자동으로 확장되고, 유휴 시 비용이 들지 않길 원한다. 아키텍처로 가장 적합한 것은?",
    "options": [
      "Elastic Beanstalk",
      "EC2 + Auto Scaling",
      "API Gateway + Lambda",
      "ECS on EC2"
    ],
    "answer": 2,
    "explain": "서버리스 API Gateway + Lambda는 요청에 따라 자동 확장되고 유휴 시 비용이 들지 않는다. EC2 기반은 기본 인스턴스가 떠 있어 유휴 비용이 발생한다."
  },
  {
    "q": "수백 TB를 온프레미스에서 AWS로 옮기면서, 이전 중에도 로컬에서 데이터를 계속 써야 하고 네트워크가 제한적이다. 가장 적합한 것은?",
    "options": [
      "DataSync만",
      "Direct Connect 신규 구축 후 전송",
      "S3 CLI 업로드",
      "AWS Snowball Edge(일부는 Snow, 전환기 Storage Gateway 병행)"
    ],
    "answer": 3,
    "explain": "대용량·제한된 네트워크의 대량 이전은 Snowball/Snow 패밀리가 현실적이다. 온라인 수단(CLI·DataSync·DX 구축)은 시간·대역폭 제약이 크다."
  },
  {
    "q": "멀티 AZ로 배포된 애플리케이션에서 ALB가 비정상 인스턴스로 트래픽을 보내지 않게 하려 한다. 어떻게 구성하나?",
    "options": [
      "CloudWatch 경보",
      "Route 53 장애 조치",
      "대상 그룹의 상태 검사(health check) 구성",
      "Auto Scaling 수명주기 후크"
    ],
    "answer": 2,
    "explain": "ALB는 대상 그룹 상태 검사로 비정상 인스턴스를 제외하고 정상 대상에만 라우팅한다. Route 53 장애 조치는 DNS 수준(엔드포인트 간)이다."
  },
  {
    "q": "RDS 비용을 줄이려 한다. 꾸준한 24/7 프로덕션 DB가 1년 이상 운영될 예정이다. 가장 적합한 것은?",
    "options": [
      "On-Demand 유지",
      "Aurora Serverless",
      "읽기 복제본 추가",
      "Reserved DB Instance"
    ],
    "answer": 3,
    "explain": "꾸준히 가동하는 DB는 Reserved DB Instance로 선약정 할인을 받는 게 가장 저렴하다. Serverless는 변동 부하용, 읽기 복제본은 비용을 늘린다."
  },
  {
    "q": "S3 데이터 레이크에서 스키마를 탐색·카탈로그화하고 서버리스 ETL을 수행하려 한다. 가장 적합한 것은?",
    "options": [
      "Athena",
      "AWS Glue",
      "Redshift",
      "EMR"
    ],
    "answer": 1,
    "explain": "서버리스 ETL과 데이터 카탈로그(스키마 탐색)는 AWS Glue다. Athena는 쿼리, EMR은 클러스터 기반 처리, Redshift는 웨어하우스다."
  },
  {
    "q": "웹 애플리케이션이 SQL 인젝션·XSS 같은 7계층 공격을 받는다. CloudFront/ALB 앞단에서 이런 요청을 필터링하려 한다. 무엇을 쓰나?",
    "options": [
      "AWS WAF",
      "AWS Shield Standard",
      "Network ACL로 차단",
      "Security Group 규칙 강화"
    ],
    "answer": 0,
    "explain": "L7 애플리케이션 공격(SQLi·XSS)은 AWS WAF의 규칙으로 필터링한다. 보안 그룹·NACL은 IP·포트 수준이고, Shield는 DDoS 완화용이다."
  },
  {
    "q": "멀티 AZ 웹 애플리케이션에서 ALB가 특정 사용자 요청을 같은 인스턴스로 보내야 하는 레거시 세션 요구가 있다(상태 비저장화 전까지 임시). 가장 적합한 것은?",
    "options": [
      "NLB로 교체",
      "CloudFront",
      "Route 53 가중치",
      "ALB 고정 세션(sticky session) 활성화"
    ],
    "answer": 3,
    "explain": "임시로 같은 대상에 보내야 하면 ALB 고정 세션(쿠키 기반)을 쓴다. 장기적으론 상태 외부화가 바람직하지만, 요구된 동작은 고정 세션이다."
  },
  {
    "q": "주문 처리 시스템에서 프런트엔드와 백엔드 워커를 분리(decoupling)하려 한다. 트래픽이 급증해도 메시지가 유실되지 않아야 하고, 처리 순서는 중요하지 않다. 가장 적합한 것은?",
    "options": [
      "EventBridge 규칙",
      "SNS 표준 토픽",
      "Kinesis Data Firehose",
      "SQS 표준 큐"
    ],
    "answer": 3,
    "explain": "생산·소비 속도를 분리하는 버퍼는 SQS다. 순서가 중요하지 않으므로 표준 큐가 맞다(순서가 중요하면 FIFO). SNS는 1:N 팬아웃, Firehose는 적재용이다."
  },
  {
    "q": "단일 장애점 없이 상태 비저장(stateless) 웹 계층을 구성하려 한다. 트래픽에 따라 인스턴스를 자동으로 늘리고 줄이며, 여러 AZ에 분산하려 한다. 조합으로 가장 적합한 것은?",
    "options": [
      "ALB + Auto Scaling 그룹(다중 AZ)",
      "NLB + 고정 인스턴스 2대",
      "CloudFront + 단일 EC2",
      "단일 대형 EC2 + Elastic IP"
    ],
    "answer": 0,
    "explain": "다중 AZ에 걸친 Auto Scaling 그룹 앞에 ALB를 두면 고가용성·탄력성·부하 분산을 모두 얻는다. 단일 인스턴스나 고정 대수는 탄력성·HA가 부족하다."
  },
  {
    "q": "온디맨드로 운영 중인 분석 클러스터가 야간에만 집중적으로 돌고 낮에는 유휴다. 비용을 줄이려 한다. 가장 적합한 접근은?",
    "options": [
      "RDS로 이전",
      "상시 대형 클러스터",
      "Redshift 상시 최대 노드",
      "야간에만 클러스터를 띄우는 일시적(transient) EMR + Spot"
    ],
    "answer": 3,
    "explain": "야간 집중 작업은 일시적 EMR 클러스터를 Spot으로 띄워 작업 후 종료하면 비용을 크게 아낀다. 상시 대형 클러스터는 유휴 낭비가 크다."
  },
  {
    "q": "외부 파트너가 S3 버킷의 특정 접두사에만 업로드하도록 임시로 접근을 주려 한다. AWS 계정을 만들지 않고, 자격 증명을 장기 보관하지 않는 방법은?",
    "options": [
      "버킷을 퍼블릭으로 공개",
      "루트 자격 증명 공유",
      "STS로 임시 자격 증명(역할 수임)을 발급",
      "IAM 사용자와 액세스 키를 발급해 전달"
    ],
    "answer": 2,
    "explain": "STS 임시 자격 증명(AssumeRole)은 수명이 짧고 장기 키를 공유하지 않아 외부·임시 접근에 적합하다. 장기 액세스 키나 퍼블릭 공개, 루트 공유는 위험하다."
  },
  {
    "q": "비용 가시성을 높이기 위해 팀·프로젝트별로 비용을 분류하고, 예산 초과 시 알림을 받으려 한다. 가장 적합한 조합은?",
    "options": [
      "CloudWatch 지표만",
      "Trusted Advisor만",
      "비용 할당 태그 + AWS Budgets",
      "Cost Explorer 보고서만"
    ],
    "answer": 2,
    "explain": "리소스에 비용 할당 태그를 달아 분류하고 AWS Budgets로 임계값 알림을 설정한다. Cost Explorer는 분석 시각화, Trusted Advisor는 권고로 알림 자동화는 Budgets가 담당한다."
  },
  {
    "q": "ALB 뒤의 애플리케이션에서 세션 고정(sticky session) 없이도 사용자 상태를 유지하려 한다. 아키텍처 원칙상 가장 바람직한 방법은?",
    "options": [
      "ALB에서 쿠키 기반 고정 세션 활성화",
      "단일 인스턴스로 축소",
      "EBS에 세션 저장",
      "상태를 외부 저장소(DynamoDB/ElastiCache)로 분리해 상태 비저장화"
    ],
    "answer": 3,
    "explain": "확장성·복원력을 위해 상태를 외부(DynamoDB·ElastiCache)로 빼 인스턴스를 상태 비저장으로 만드는 것이 바람직하다. 고정 세션은 확장·장애 복원에 불리하다."
  },
  {
    "q": "RDS for MySQL의 읽기 트래픽이 급증해 성능이 저하된다. 쓰기에는 영향을 주지 않고 읽기 확장을 하려 한다. 가장 적합한 것은?",
    "options": [
      "Multi-AZ 대기 인스턴스를 늘린다",
      "읽기 전용 복제본(Read Replica)을 추가한다",
      "Provisioned IOPS를 올린다",
      "인스턴스 클래스를 더 크게 바꾼다"
    ],
    "answer": 1,
    "explain": "읽기 확장은 읽기 전용 복제본으로 한다. Multi-AZ 대기본은 읽기 트래픽을 받지 않고(장애 대비용), 수직 확장·IOPS 증가는 한계가 있고 비용이 크다."
  },
  {
    "q": "Auto Scaling이 트래픽 급증에 느리게 반응해 응답 지연이 발생한다. 예측 가능한 주기적 피크(매일 오전 9시)가 있다. 가장 적합한 조정은?",
    "options": [
      "최소 용량을 최대로 고정",
      "대상 추적만 사용",
      "수동 확장",
      "예약 조정(Scheduled Scaling)으로 피크 전 미리 확장"
    ],
    "answer": 3,
    "explain": "예측 가능한 시간대 피크는 예약 조정으로 미리 용량을 올려 지연을 방지한다. 최소 용량 고정은 유휴 비용 과다, 수동은 운영 부담이 크다."
  },
  {
    "q": "ECS 서비스가 트래픽에 따라 태스크 수를 자동 조정하도록 하려 한다. 가장 적합한 것은?",
    "options": [
      "Lambda 동시성",
      "EC2 Auto Scaling만",
      "수동 조정",
      "Service Auto Scaling(대상 추적)"
    ],
    "answer": 3,
    "explain": "ECS Service Auto Scaling(대상 추적 등)으로 CPU·요청 수 기준 태스크 수를 자동 조정한다. EC2 ASG는 노드 수준이고 태스크 수를 직접 맞추지 않는다."
  },
  {
    "q": "프로덕션 변경 승인·감사를 위해, 인프라 변경을 코드 리뷰를 거쳐 배포하고 변경 이력을 추적하려 한다. 가장 적합한 접근은?",
    "options": [
      "개별 CLI 명령 임시 실행",
      "콘솔 수동 변경",
      "루트로 직접 수정",
      "IaC(CloudFormation/CDK) + 버전 관리 + 파이프라인"
    ],
    "answer": 3,
    "explain": "IaC를 버전 관리·파이프라인과 결합하면 코드 리뷰·승인·이력 추적·재현성이 확보된다. 수동 변경은 추적·일관성이 약하다."
  },
  {
    "q": "스토리지 성능을 위해 데이터베이스 로그 볼륨에 일관된 고 IOPS가 필요하다. 가장 적합한 EBS 유형은?",
    "options": [
      "standard(마그네틱)",
      "sc1(콜드 HDD)",
      "gp3 또는 io2(프로비저닝 IOPS)",
      "st1(처리량 최적화 HDD)"
    ],
    "answer": 2,
    "explain": "일관된 고 IOPS·낮은 지연은 gp3 또는 io2(Provisioned IOPS SSD)가 적합하다. HDD 계열(sc1·st1)은 처리량 중심으로 IOPS가 낮다."
  },
  {
    "q": "메시지를 정확히 한 번(exactly-once), 보낸 순서대로 처리해야 하는 결제 파이프라인이다. 가장 적합한 것은?",
    "options": [
      "SQS FIFO 큐",
      "SNS 표준",
      "Kinesis Firehose",
      "SQS 표준 큐"
    ],
    "answer": 0,
    "explain": "순서 보장·중복 제거(정확히 한 번 처리)는 SQS FIFO 큐다. 표준 큐는 최소 한 번·순서 미보장이다."
  },
  {
    "q": "사용자에게 가장 가까운 엣지에서 간단한 요청 변형(헤더 추가·리다이렉트·A/B)을 저지연으로 수행하려 한다. 가장 적합한 것은?",
    "options": [
      "CloudFront Functions(또는 Lambda@Edge)",
      "Global Accelerator",
      "오리진 EC2에서 처리",
      "API Gateway"
    ],
    "answer": 0,
    "explain": "엣지에서의 경량 요청/응답 조작은 CloudFront Functions(초경량) 또는 Lambda@Edge(더 복잡한 로직)로 한다. 오리진 처리·API Gateway는 지연이 크다."
  },
  {
    "q": "API에 대한 과도한 요청(브루트포스·스크래핑)을 속도 제한(rate limiting)으로 막으려 한다. 가장 적합한 것은?",
    "options": [
      "Security Group",
      "Network ACL",
      "AWS WAF 속도 기반 규칙",
      "Shield Standard"
    ],
    "answer": 2,
    "explain": "WAF의 속도 기반 규칙(rate-based rule)으로 IP당 요청 수를 제한한다. 보안 그룹·NACL은 속도 제한 기능이 없고, Shield는 DDoS용이다."
  },
  {
    "q": "비용 최적화를 위해 야간·주말에 개발용 EC2 인스턴스를 자동으로 껐다가 다시 켜려 한다. 운영 부담이 가장 적은 방법은?",
    "options": [
      "Instance Scheduler(또는 EventBridge Scheduler)로 일정 기반 중지/시작",
      "Auto Scaling 그룹의 예약 조정으로 용량을 0으로",
      "Lambda를 cron으로 호출해 인스턴스 중지/시작",
      "Savings Plans를 구매"
    ],
    "answer": 0,
    "explain": "정해진 시간에 켜고 끄는 일정 기반 자동화는 Instance Scheduler나 EventBridge Scheduler가 관리형으로 가장 간단하다. Lambda 수동 구현은 운영 부담이 크고, Savings Plans는 가동 시간을 바꾸지 않는다."
  },
  {
    "q": "게임 서버가 TCP·UDP 트래픽을 처리하며 전 세계 플레이어에게 낮은 지연과 고정 진입 IP가 필요하다. 가장 적합한 것은?",
    "options": [
      "CloudFront",
      "API Gateway",
      "Route 53 가중치 라우팅",
      "Global Accelerator"
    ],
    "answer": 3,
    "explain": "Global Accelerator는 비 HTTP(TCP·UDP) 트래픽을 AWS 글로벌 네트워크로 가속하고 고정 Anycast IP 2개를 제공한다. CloudFront는 주로 HTTP 콘텐츠 캐싱용이다."
  },
  {
    "q": "규정상 특정 S3 객체는 작성 후 7년간 누구도(관리자 포함) 삭제·수정하지 못하게 해야 한다. 가장 적합한 것은?",
    "options": [
      "S3 Object Lock(규정 준수 모드, Retention)",
      "MFA Delete",
      "S3 버킷 정책으로 Delete Deny",
      "Glacier Vault 수명주기"
    ],
    "answer": 0,
    "explain": "S3 Object Lock의 규정 준수(Compliance) 모드와 보존 기간을 설정하면 루트·관리자도 기간 내 삭제·변경을 못 한다(WORM). 버킷 정책·MFA Delete는 우회·해제 여지가 있다."
  },
  {
    "q": "DynamoDB에서 특정 속성으로 자주 조회하는데 그 속성이 기본 키가 아니다. 쿼리 성능을 높이려면?",
    "options": [
      "RCU 증설만",
      "테이블 재생성",
      "Scan 사용",
      "글로벌 보조 인덱스(GSI) 생성"
    ],
    "answer": 3,
    "explain": "비키(非-key) 속성으로 효율적으로 쿼리하려면 GSI를 만든다. Scan은 전체 테이블을 훑어 비효율적이다."
  },
  {
    "q": "규정상 특정 리전에서만 데이터를 저장·처리해야 하고, 다른 리전으로의 복제를 막아야 한다. 조직 차원에서 강제하려면?",
    "options": [
      "IAM 정책 권고",
      "Config 알림만",
      "SCP로 비허용 리전 작업 Deny + 리전별 서비스 통제",
      "Budgets"
    ],
    "answer": 2,
    "explain": "데이터 주권·리전 제한은 SCP로 비허용 리전의 작업을 예방적으로 차단한다. 알림·권고는 강제력이 없다."
  },
  {
    "q": "고성능 컴퓨팅(HPC) 작업이 S3의 대용량 데이터셋을 초고속으로 읽어야 한다. 가장 적합한 파일 시스템은?",
    "options": [
      "EBS gp2",
      "FSx for Windows",
      "FSx for Lustre(S3 연동)",
      "EFS"
    ],
    "answer": 2,
    "explain": "FSx for Lustre는 S3와 연동되는 고성능 병렬 파일 시스템으로 HPC·머신러닝 데이터 처리에 적합하다. EFS·Windows FSx는 처리량이 부족하다."
  },
  {
    "q": "수백 개 계정의 사용자가 단일 자격 증명으로 로그인하고 역할 기반으로 접근하도록 하려 한다. 기업 IdP(SAML/OIDC)와 연동한다. 가장 적합한 것은?",
    "options": [
      "IAM Identity Center(SSO)와 외부 IdP 연동",
      "루트 계정 공유",
      "액세스 키 배포",
      "계정마다 IAM 사용자 생성"
    ],
    "answer": 0,
    "explain": "IAM Identity Center로 외부 IdP를 연동해 SSO와 계정·역할 기반 접근을 중앙 관리한다. 계정별 IAM 사용자는 확장·관리가 어렵다."
  },
  {
    "q": "프라이빗 서브넷의 EC2가 소프트웨어 업데이트를 위해 인터넷에 아웃바운드로만 접속해야 한다. 인바운드는 허용하지 않는다. 가장 적합한 것은?",
    "options": [
      "NAT 게이트웨이",
      "인터넷 게이트웨이에 직접 연결",
      "Egress-Only 인터넷 게이트웨이",
      "VPC 엔드포인트"
    ],
    "answer": 0,
    "explain": "IPv4 프라이빗 서브넷의 아웃바운드 전용 인터넷 접근은 NAT 게이트웨이다. Egress-Only IGW는 IPv6 전용이고, VPC 엔드포인트는 AWS 서비스로의 프라이빗 접근이다."
  },
  {
    "q": "ECS/EKS 워크로드가 AWS API(S3 등)에 접근할 때, 노드가 아니라 태스크/파드 단위로 최소 권한을 주려 한다. 가장 적합한 것은?",
    "options": [
      "액세스 키를 컨테이너에 주입",
      "ECS 태스크 역할 / EKS IRSA(서비스 계정 IAM 역할)",
      "루트 자격 증명",
      "노드 인스턴스 역할에 모두 부여"
    ],
    "answer": 1,
    "explain": "태스크/파드 단위 최소 권한은 ECS 태스크 역할, EKS IRSA로 구현한다. 노드 역할에 몰아주면 같은 노드의 모든 워크로드가 과도한 권한을 공유한다."
  },
  {
    "q": "S3에 저장된 정적 웹사이트를 HTTPS로 제공하고 사용자 지역 제한(geo-restriction)을 걸려 한다. 가장 적합한 것은?",
    "options": [
      "ALB 앞단",
      "Global Accelerator",
      "S3 정적 호스팅만 사용",
      "CloudFront + OAC + 지역 제한"
    ],
    "answer": 3,
    "explain": "CloudFront로 HTTPS 제공·OAC로 S3 비공개 유지·지역 제한을 적용한다. S3 정적 호스팅 단독은 HTTPS·지역 제한이 제한적이다."
  },
  {
    "q": "EC2 인스턴스 스토어와 EBS의 차이를 고려할 때, 인스턴스를 중지(stop)했다 시작하면 데이터가 보존되는 것은?",
    "options": [
      "둘 다 보존",
      "EBS 볼륨",
      "인스턴스 스토어",
      "둘 다 소실"
    ],
    "answer": 1,
    "explain": "EBS는 네트워크 연결 영구 스토리지로 중지·시작에도 데이터가 보존된다. 인스턴스 스토어(로컬)는 중지·종료 시 데이터가 사라진다."
  },
  {
    "q": "사내 직원이 AWS 리소스에 접근할 때 기존 Active Directory 자격 증명을 그대로 쓰게 하려 한다. 가장 적합한 것은?",
    "options": [
      "루트 계정 공유",
      "액세스 키 배포",
      "IAM Identity Center + AWS Managed Microsoft AD(또는 AD Connector)",
      "직원마다 IAM 사용자 수동 생성"
    ],
    "answer": 2,
    "explain": "기존 AD와 연동해 SSO로 AWS 접근을 제공하려면 IAM Identity Center + Managed Microsoft AD/AD Connector를 쓴다. IAM 사용자 수동 생성은 확장성이 없다."
  },
  {
    "q": "S3에 저장된 민감 데이터를 고객이 관리하는 키로 암호화하고, 키 사용에 대한 감사 추적이 필요하다. 키 교체도 자동화하려 한다. 가장 적합한 것은?",
    "options": [
      "클라이언트 측에서 직접 암호화 후 업로드",
      "SSE-S3 (S3 관리 키)",
      "S3 버킷 정책으로 접근 제한",
      "SSE-KMS (고객 관리 KMS 키)"
    ],
    "answer": 3,
    "explain": "SSE-KMS는 고객 관리 KMS 키로 암호화하며 CloudTrail에 키 사용 로그가 남고 자동 교체를 지원한다. SSE-S3는 감사·키 제어가 약하고, 버킷 정책은 암호화가 아니다."
  },
  {
    "q": "EC2 인스턴스의 운영체제·애플리케이션 취약점(CVE)과 네트워크 노출을 자동 평가하려 한다. 가장 적합한 것은?",
    "options": [
      "GuardDuty",
      "Macie",
      "Amazon Inspector",
      "Trusted Advisor"
    ],
    "answer": 2,
    "explain": "Inspector는 EC2·컨테이너·Lambda의 소프트웨어 취약점과 네트워크 도달성을 자동 평가한다. Macie는 데이터 분류, GuardDuty는 위협 탐지다."
  },
  {
    "q": "대량의 작은 파일을 매우 낮은 지연으로 반복 읽는 컨테이너 워크로드가 여러 AZ에 걸쳐 있다. 공유 스토리지로 가장 적합한 것은?",
    "options": [
      "instance store",
      "EBS 단일 볼륨",
      "EFS(범용 성능 모드)",
      "S3"
    ],
    "answer": 2,
    "explain": "다중 AZ 컨테이너의 공유 POSIX 스토리지는 EFS다. EBS는 단일 AZ·단일(또는 소수) 연결, S3는 파일 시스템 의미가 아니다."
  },
  {
    "q": "마이크로서비스 간 동기 호출의 장애 전파를 줄이고 비동기 버퍼링으로 복원력을 높이려 한다. 주문 폭주 시에도 유실을 막아야 한다. 가장 적합한 것은?",
    "options": [
      "SQS로 비동기 분리",
      "직접 HTTP 동기 호출 유지",
      "단일 DB 트랜잭션으로 묶기",
      "EC2 수직 확장"
    ],
    "answer": 0,
    "explain": "SQS로 비동기·버퍼링하면 소비자 장애·폭주에도 메시지가 큐에 남아 유실을 막고 장애 전파를 줄인다. 동기 호출은 장애가 연쇄된다."
  },
  {
    "q": "글로벌 파일 배포에서, 자주 바뀌지 않는 대용량 다운로드 파일을 전 세계에 낮은 지연·저비용으로 제공하려 한다. 가장 적합한 것은?",
    "options": [
      "CloudFront(캐싱)",
      "S3 Transfer Acceleration",
      "Global Accelerator",
      "여러 리전에 S3 복제 후 직접 제공"
    ],
    "answer": 0,
    "explain": "정적 대용량 콘텐츠의 글로벌 저지연 배포·오리진 부하 절감은 CloudFront 캐싱이 가장 적합·경제적이다. Transfer Acceleration은 업로드 가속, GA는 비 HTTP용이다."
  },
  {
    "q": "글로벌 애플리케이션이 쓰기 지연을 줄이려 전 세계에 분산된 쓰기 엔드포인트가 필요하고, 관계형보다 키-값 모델이 맞다. 운영 부담을 최소화하려면?",
    "options": [
      "RDS 크로스 리전 복제본",
      "self-managed Cassandra",
      "DynamoDB 글로벌 테이블",
      "Aurora Global Database"
    ],
    "answer": 2,
    "explain": "키-값·다중 리전 액티브-액티브 쓰기·완전관리형은 DynamoDB 글로벌 테이블이 적합하다. Aurora Global은 쓰기 리더가 단일 리전이다."
  },
  {
    "q": "컨테이너 이미지의 취약점을 빌드·배포 파이프라인에서 스캔하려 한다. AWS 관리형 레지스트리와 통합된 방법은?",
    "options": [
      "GuardDuty",
      "Macie",
      "Config",
      "Amazon ECR 이미지 스캔(Inspector 통합)"
    ],
    "answer": 3,
    "explain": "ECR의 이미지 스캔(기본/고급, Inspector 통합)으로 컨테이너 이미지 취약점을 검사한다. Macie는 데이터, GuardDuty는 위협, Config는 구성이다."
  },
  {
    "q": "웹 애플리케이션 방화벽에서 특정 국가의 트래픽을 차단하려 한다. 가장 적합한 것은?",
    "options": [
      "Security Group",
      "Route 53",
      "Shield",
      "WAF 지리적 일치 규칙(geo match)"
    ],
    "answer": 3,
    "explain": "WAF의 지리적 일치 규칙으로 국가 단위 허용·차단을 설정한다. 보안 그룹은 IP·포트 기반으로 국가 기준이 없다."
  },
  {
    "q": "EC2에서 돌던 애플리케이션을 컨테이너로 옮기면서, 쿠버네티스 호환 오케스트레이션이 필요하고 멀티 클라우드 이식성도 고려한다. 가장 적합한 것은?",
    "options": [
      "Elastic Beanstalk",
      "ECS",
      "Amazon EKS",
      "Lambda"
    ],
    "answer": 2,
    "explain": "쿠버네티스 호환·이식성이 필요하면 EKS다. ECS는 AWS 고유 오케스트레이터로 쿠버네티스 호환은 아니다."
  },
  {
    "q": "백엔드가 수십 개의 마이크로서비스 호출을 순서·분기·재시도와 함께 오케스트레이션해야 한다. 상태를 시각적으로 관리하려면?",
    "options": [
      "SQS",
      "EventBridge",
      "AWS Step Functions",
      "SNS"
    ],
    "answer": 2,
    "explain": "Step Functions는 상태 머신으로 순서·분기·재시도·에러 처리를 시각적으로 오케스트레이션한다. SQS·SNS·EventBridge는 메시징/이벤트 전달에 가깝다."
  },
  {
    "q": "전 세계 사용자에게 정적·동적 웹 콘텐츠를 낮은 지연으로 제공하고 오리진(S3·ALB) 부하를 줄이려 한다. 무엇을 쓰나?",
    "options": [
      "CloudFront",
      "Transit Gateway",
      "Route 53 지연 기반 라우팅",
      "Global Accelerator"
    ],
    "answer": 0,
    "explain": "엣지 캐싱 CDN은 CloudFront다. Global Accelerator는 캐싱이 아니라 비 HTTP 트래픽 경로 가속·고정 IP에 쓴다. Route 53은 DNS 라우팅이다."
  },
  {
    "q": "다중 리전 액티브-액티브로 전 세계 쓰기를 낮은 지연으로 처리하는 NoSQL이 필요하다. 가장 적합한 것은?",
    "options": [
      "DynamoDB 글로벌 테이블",
      "Aurora 읽기 복제본",
      "ElastiCache",
      "RDS Multi-AZ"
    ],
    "answer": 0,
    "explain": "DynamoDB 글로벌 테이블은 다중 리전 액티브-액티브 복제로 전 세계 저지연 읽기·쓰기를 제공한다. RDS/Aurora는 쓰기 리더가 단일이다."
  },
  {
    "q": "데이터 레이크에서 여러 팀이 S3 데이터에 대한 세분화된(테이블·열 수준) 접근 권한을 중앙에서 관리하려 한다. 가장 적합한 것은?",
    "options": [
      "IAM 정책만",
      "AWS Lake Formation",
      "KMS",
      "각 버킷 정책 개별 관리"
    ],
    "answer": 1,
    "explain": "Lake Formation은 데이터 레이크의 테이블·열·행 수준 권한을 중앙에서 관리한다. 버킷 정책·IAM만으로는 세분화·일관 관리가 어렵다."
  },
  {
    "q": "비용을 줄이기 위해 다양한 워크로드(EC2·Fargate·Lambda)에 유연하게 적용되는 할인을 1년 약정으로 받으려 한다. 가장 적합한 것은?",
    "options": [
      "전용 호스트",
      "Compute Savings Plans",
      "Standard RI",
      "Spot"
    ],
    "answer": 1,
    "explain": "Compute Savings Plans는 EC2·Fargate·Lambda에 걸쳐 유연하게 적용되는 약정 할인이다. Standard RI는 EC2 특정 조건에 묶여 유연성이 낮다."
  },
  {
    "q": "수백만 사용자의 모바일 앱이 임시 자격 증명으로 직접 AWS 리소스(S3 등)에 접근해야 한다. 사용자 디렉터리·소셜 로그인도 필요하다. 가장 적합한 것은?",
    "options": [
      "STS만",
      "Amazon Cognito",
      "Directory Service",
      "IAM 사용자 대량 생성"
    ],
    "answer": 1,
    "explain": "Cognito는 사용자 풀(디렉터리·소셜 로그인)과 자격 증명 풀(임시 AWS 자격 증명)을 제공해 모바일·웹 앱 인증에 적합하다. IAM 사용자 대량 생성은 비현실적이다."
  },
  {
    "q": "전 세계 사용자 업로드를 먼 리전의 S3로 빠르게 올리려 한다. 네트워크 경로를 가속해 업로드 시간을 줄이려면?",
    "options": [
      "Global Accelerator",
      "CloudFront",
      "DataSync",
      "S3 Transfer Acceleration"
    ],
    "answer": 3,
    "explain": "원거리 S3 업로드 가속은 S3 Transfer Acceleration(엣지 경유)이다. CloudFront는 다운로드 캐싱, GA는 비 HTTP 가속, DataSync는 동기화다."
  },
  {
    "q": "프라이빗 API(사내 전용)를 다른 VPC·온프레미스에 안전하게 노출하되 인터넷을 거치지 않게 하려 한다. 가장 적합한 것은?",
    "options": [
      "PrivateLink(인터페이스 엔드포인트) + NLB",
      "Transit Gateway만",
      "퍼블릭 ALB",
      "CloudFront"
    ],
    "answer": 0,
    "explain": "PrivateLink로 서비스(NLB 뒤)를 인터페이스 엔드포인트로 노출하면 트래픽이 AWS 네트워크 내에서만 흐른다. 퍼블릭 ALB·CloudFront는 인터넷 경유다."
  },
  {
    "q": "트래픽이 전혀 없는 야간에 Aurora 클러스터가 유휴로 비용을 낭비한다. 간헐적·예측 불가 워크로드다. 가장 적합한 것은?",
    "options": [
      "Aurora Serverless v2(자동 일시정지/축소)",
      "DynamoDB로 전면 전환",
      "Aurora 프로비저닝 대형 고정",
      "RDS Single-AZ"
    ],
    "answer": 0,
    "explain": "간헐적·예측 불가 부하에는 Aurora Serverless v2가 용량을 자동 축소·확장해 유휴 비용을 줄인다. 프로비저닝 고정은 낭비가 크다."
  },
  {
    "q": "애플리케이션이 특정 리전에서만 쓸 수 있는 규정 데이터를 처리한다. 사용자를 그 데이터가 있는 리전으로 보내되 위치 기반으로 라우팅하려 한다. 가장 적합한 것은?",
    "options": [
      "Route 53 지리적 위치(geolocation) 라우팅",
      "CloudFront",
      "가중치 라우팅",
      "지연 기반 라우팅"
    ],
    "answer": 0,
    "explain": "사용자 위치 기준으로 특정 엔드포인트에 보내는 것은 지리적 위치 라우팅이다(규정·현지화). 지연 기반은 성능 기준이라 규정 요건과 다를 수 있다."
  },
  {
    "q": "온프레미스와 AWS 간에 일관되고 낮은 지연·높은 대역폭의 전용 연결이 필요하다. 인터넷을 경유하지 않아야 한다. 가장 적합한 것은?",
    "options": [
      "Transit Gateway",
      "Client VPN",
      "AWS Direct Connect",
      "Site-to-Site VPN"
    ],
    "answer": 2,
    "explain": "Direct Connect는 전용 물리 회선으로 일관된 지연·대역폭을 제공하고 인터넷을 우회한다. VPN은 인터넷을 경유해 지연 변동이 크다."
  },
  {
    "q": "여러 가용 영역에 걸친 웹 애플리케이션이 상태를 공유해야 한다. 세션 데이터를 밀리초 단위로 읽고 쓰며, 수평 확장에도 일관되게 접근하려 한다. 가장 적합한 것은?",
    "options": [
      "ElastiCache for Redis",
      "인스턴스 로컬 메모리",
      "S3 Standard",
      "EBS 볼륨에 세션 저장"
    ],
    "answer": 0,
    "explain": "분산 세션 저장소로는 밀리초 지연의 ElastiCache for Redis가 적합하다. EBS·로컬 메모리는 인스턴스에 묶여 공유가 안 되고, S3는 세션 캐시 용도로는 지연이 크다."
  },
  {
    "q": "규정상 데이터를 전송 중(in transit)에도 암호화해야 한다. ALB와 백엔드 간, 사용자와 ALB 간 모두 TLS를 적용하려 한다. 인증서를 관리형으로 발급·갱신하려면?",
    "options": [
      "AWS Certificate Manager(ACM)",
      "직접 발급한 자체 서명 인증서",
      "IAM 서버 인증서 수동 업로드",
      "KMS"
    ],
    "answer": 0,
    "explain": "ACM은 공인 TLS 인증서를 무료로 발급·자동 갱신하고 ALB·CloudFront와 통합된다. 자체 서명·수동 업로드는 갱신·신뢰 문제를 야기한다."
  },
  {
    "q": "컨테이너 워크로드를 서버(EC2) 관리 없이 실행하려 한다. 노드 패치·스케일링 부담을 없애고 태스크 단위로 과금받길 원한다. 가장 적합한 것은?",
    "options": [
      "EC2 Spot 플릿",
      "ECS on EC2",
      "AWS Fargate",
      "EKS self-managed 노드"
    ],
    "answer": 2,
    "explain": "Fargate는 서버리스 컨테이너 실행으로 노드 관리가 없고 태스크 리소스 단위로 과금된다. ECS/EKS on EC2는 노드를 직접 관리해야 한다."
  },
  {
    "q": "프라이빗 서브넷의 EC2가 S3에 접근하는데, 트래픽이 인터넷(NAT)을 타지 않고 AWS 백본으로만 흐르게 하려 한다. 데이터 전송 비용도 줄이려 한다. 가장 적합한 것은?",
    "options": [
      "Transit Gateway",
      "인터넷 게이트웨이",
      "S3용 게이트웨이 VPC 엔드포인트",
      "NAT 게이트웨이"
    ],
    "answer": 2,
    "explain": "S3·DynamoDB는 게이트웨이 VPC 엔드포인트로 프라이빗하게 접근하며 NAT 비용을 없앤다. NAT/IGW는 인터넷 경로이고, TGW는 VPC 간 라우팅이다."
  },
  {
    "q": "한 미디어 기업이 EC2 Auto Scaling 그룹 뒤의 애플리케이션이 S3 버킷에 접근하도록 하려 한다. 자격 증명 유출 위험을 최소화하면서 운영 부담도 줄이는 방법은?",
    "options": [
      "액세스 키를 Systems Manager Parameter Store에 넣고 부팅 시 내려받는다",
      "루트 계정의 액세스 키를 환경 변수로 주입한다",
      "EC2 인스턴스 프로파일에 IAM 역할을 연결한다",
      "IAM 사용자 액세스 키를 생성해 AMI에 구워 넣는다"
    ],
    "answer": 2,
    "explain": "EC2에 IAM 역할(인스턴스 프로파일)을 연결하면 임시 자격 증명이 자동 발급·교체되어 키를 저장할 필요가 없다. 나머지 방식은 장기 액세스 키를 어딘가에 저장해 유출·관리 부담이 생긴다."
  },
  {
    "q": "CloudFront로 S3 오리진을 서비스하되, 사용자가 S3 URL로 직접 접근하지 못하게 막으려 한다. 가장 적합한 것은?",
    "options": [
      "Origin Access Control(OAC)로 S3 접근을 CloudFront로 제한",
      "Signed Cookie만",
      "S3 버킷을 퍼블릭으로 공개",
      "S3 정적 호스팅 활성화"
    ],
    "answer": 0,
    "explain": "OAC(또는 레거시 OAI)로 S3 버킷을 비공개로 두고 CloudFront만 접근하게 한다. 버킷 공개·정적 호스팅은 직접 접근을 허용해 버린다."
  },
  {
    "q": "분석 팀이 S3에 쌓인 로그를 가끔 SQL로 조회한다. 인프라를 관리하지 않고, 조회한 만큼만 비용을 내려 한다. 가장 적합한 것은?",
    "options": [
      "Amazon Athena",
      "Redshift 클러스터 상시 운영",
      "EMR 클러스터",
      "RDS for MySQL"
    ],
    "answer": 0,
    "explain": "S3를 서버리스로 SQL 조회하고 스캔한 데이터만큼만 과금되는 것은 Athena다. 가끔 쓰는 애드혹 분석에 상시 Redshift·EMR은 비용 과다다."
  },
  {
    "q": "수백 개 계정에 공통 네트워크·보안 리소스를 반복 배포·갱신하려 한다. 코드로 일관되게 관리하려면?",
    "options": [
      "CloudFormation StackSets",
      "계정마다 개별 템플릿 복붙",
      "Lambda 스크립트",
      "콘솔에서 수동 생성"
    ],
    "answer": 0,
    "explain": "StackSets는 하나의 템플릿을 여러 계정·리전에 일괄 배포·갱신한다. 수동·복붙은 일관성·확장성이 떨어진다."
  },
  {
    "q": "결제 정보를 다루는 애플리케이션에서 KMS 키에 대한 접근을 특정 IAM 역할만, 그리고 특정 조건(소스 VPC 엔드포인트)에서만 허용하려 한다. 어디에 설정하나?",
    "options": [
      "Security Group",
      "S3 버킷 정책",
      "IAM 사용자 정책에만",
      "KMS 키 정책과 조건 키"
    ],
    "answer": 3,
    "explain": "KMS 키 접근 제어는 키 정책(및 조건 키, 예: aws:sourceVpce)으로 세밀하게 제한한다. 보안 그룹은 네트워크용이고 S3 버킷 정책은 KMS 키 접근을 통제하지 않는다."
  },
  {
    "q": "VPC 내 리소스가 DynamoDB에 접근하면서 인터넷을 경유하지 않도록 하려 한다. 가장 적합한 것은?",
    "options": [
      "NAT 게이트웨이",
      "인터페이스 엔드포인트(PrivateLink)로만 가능",
      "Direct Connect",
      "DynamoDB용 게이트웨이 VPC 엔드포인트"
    ],
    "answer": 3,
    "explain": "DynamoDB와 S3는 게이트웨이 VPC 엔드포인트로 프라이빗 접근한다. 다른 대부분의 AWS 서비스는 인터페이스 엔드포인트(PrivateLink)를 쓰지만, DynamoDB는 게이트웨이형이다."
  },
  {
    "q": "사용자 인증 토큰 검증을 API Gateway에서 수행하려 한다. 커스텀 로직이나 외부 IdP(OIDC) 토큰 검증이 필요하다. 가장 적합한 것은?",
    "options": [
      "WAF",
      "API Gateway Lambda 오소라이저(또는 JWT/Cognito 오소라이저)",
      "NACL",
      "각 백엔드에서 개별 검증"
    ],
    "answer": 1,
    "explain": "API Gateway의 Lambda 오소라이저나 JWT/Cognito 오소라이저로 요청 단계에서 토큰을 검증한다. 백엔드 개별 검증은 중복·불일치를 낳는다."
  },
  {
    "q": "데이터 전송 비용을 줄이기 위해, 같은 리전 내 여러 AZ에 걸친 트래픽을 분석했다. 비용 최적화 관점에서 일반적으로 맞는 설명은?",
    "options": [
      "모든 리전 내 통신은 무료다",
      "같은 AZ 내 통신은 AZ 간 통신보다 데이터 전송 비용이 유리하다",
      "인터넷 아웃바운드가 가장 저렴하다",
      "AZ 간 통신이 항상 더 저렴하다"
    ],
    "answer": 1,
    "explain": "동일 AZ 내 통신(프라이빗 IP)은 AZ 간 통신보다 전송 비용이 유리한 경우가 많다. 아키텍처에서 AZ 간 불필요한 트래픽을 줄이면 비용을 아낄 수 있다."
  },
  {
    "q": "외부 SaaS가 내 AWS 계정의 리소스에 접근해야 한다. 장기 키 공유 없이 안전하게 위임하려면?",
    "options": [
      "IAM 사용자 액세스 키 전달",
      "외부 ID(external ID)를 건 교차 계정 IAM 역할",
      "퍼블릭 액세스 허용",
      "루트 자격 증명 공유"
    ],
    "answer": 1,
    "explain": "서드파티에는 외부 ID 조건을 건 교차 계정 역할을 제공해 혼동된 대리자(confused deputy)를 방지하고 장기 키를 공유하지 않는다."
  },
  {
    "q": "여러 AZ의 수천 개 EC2가 공유 파일 시스템에 동시 접근해야 한다. POSIX 호환, 자동 확장이 필요하다. 가장 적합한 것은?",
    "options": [
      "Amazon EFS",
      "instance store",
      "S3",
      "EBS Multi-Attach"
    ],
    "answer": 0,
    "explain": "다중 AZ·다수 인스턴스의 POSIX 공유 파일 시스템은 EFS다. EBS Multi-Attach는 소수 인스턴스·단일 AZ 제약이 있고, S3는 파일 시스템이 아니다."
  },
  {
    "q": "애플리케이션이 급증하는 쓰기 트래픽에서 DynamoDB 스로틀링을 겪는다. 특정 파티션 키에 쓰기가 집중된다. 근본 해결은?",
    "options": [
      "테이블 삭제 후 재생성",
      "WCU만 무한 증설",
      "파티션 키 설계를 고르게(높은 카디널리티·분산) 개선",
      "Scan 사용"
    ],
    "answer": 2,
    "explain": "핫 파티션은 카디널리티가 높고 고르게 분산되는 파티션 키 설계로 해결한다. WCU 증설만으로는 핫 파티션 한계를 못 넘는다."
  },
  {
    "q": "애플리케이션 로그를 장기 보관하되 비용을 줄이려 한다. CloudWatch Logs에 무기한 두지 않고 오래된 로그는 저렴한 저장소로 옮기려면?",
    "options": [
      "EBS에 저장",
      "CloudWatch Logs에 영구 보관",
      "CloudWatch Logs 보존 기간 설정 + S3(및 Glacier)로 내보내기",
      "로그를 끄기"
    ],
    "answer": 2,
    "explain": "CloudWatch Logs 보존 기간을 설정하고 오래된 로그는 S3(수명주기로 Glacier)로 내보내 비용을 절감한다. 무기한 보관은 비용이 계속 는다."
  }
];

export default practiceExam;
