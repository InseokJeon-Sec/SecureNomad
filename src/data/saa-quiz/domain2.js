// SAA-C03 Domain 2 — 복원력(탄력적·고가용) 아키텍처 설계 (신규 시나리오 20문항)
const domain2 = [
  {
    q: '주문 접수 웹 계층과 처리 워커 계층의 속도 차이로, 프로모션 때 트래픽이 몰리면 요청이 유실된다. 워커가 자기 속도로 하나씩 당겨 처리하도록 완충하려 한다. 가장 적합한 것은?',
    options: [
      'Amazon SQS 큐로 요청을 버퍼링',
      'SNS 주제로 브로드캐스트',
      'ALB 하나 추가',
      'Kinesis Data Firehose로 적재',
    ],
    answer: 0,
    explain: 'SQS는 생산자-소비자 속도 차를 흡수하는 완충 큐로, 워커가 폴링해 자기 속도로 처리하고 급증 시 유실을 막는다. SNS는 팬아웃 알림, ALB는 부하 분산, Firehose는 S3/Redshift 등으로의 적재용이다.',
  },
  {
    q: '"결제 완료" 이벤트 하나로 이메일 발송·재고 차감·분석 적재를 동시에 트리거하되, 각 작업이 독립적으로 버퍼링·재시도되어야 한다. 가장 적합한 패턴은?',
    options: [
      'SNS 주제에 여러 SQS 큐를 구독(fan-out)시켜 각 워커가 소비',
      '하나의 SQS 큐를 세 워커가 공유',
      'Step Functions 하나로 순차 처리',
      'ALB 경로 기반 라우팅',
    ],
    answer: 0,
    explain: 'SNS→여러 SQS(fan-out)는 하나의 이벤트를 여러 소비자에게 전달하면서 각 큐가 독립 버퍼·재시도·DLQ를 갖게 한다. 단일 큐 공유는 작업별 독립성이 없고, Step Functions는 순차/오케스트레이션용, ALB는 HTTP 분산용이다.',
  },
  {
    q: '금융 거래 메시지는 반드시 보낸 순서대로 처리되고 중복 처리되면 안 된다. 어떤 큐를 쓰나?',
    options: [
      'SQS 표준 큐',
      'SQS FIFO 큐',
      'SNS 표준 주제',
      'Kinesis Data Streams(단일 샤드 아님)',
    ],
    answer: 1,
    explain: 'SQS FIFO 큐는 메시지 순서 보장과 정확히 한 번 처리(중복 제거)를 제공한다. 표준 큐는 최선형 순서·at-least-once라 중복/순서 역전이 가능하다. SNS 표준도 순서를 보장하지 않는다.',
  },
  {
    q: '결제 → 배송 지시 → 알림으로 이어지는 다단계 워크플로에 재시도, 조건 분기, 사람 승인 대기가 필요하다. 가장 적합한 것은?',
    options: [
      'AWS Step Functions 상태 머신',
      'SQS 큐 체인만',
      'EC2 크론으로 순차 호출',
      'Lambda 하나에 모든 로직 작성',
    ],
    answer: 0,
    explain: 'Step Functions는 재시도·분기·대기(사람 승인: 콜백 토큰)·오류 처리를 선언적으로 오케스트레이션한다. 큐 체인·단일 Lambda·크론은 복잡한 상태 전이와 가시성을 관리하기 어렵다.',
  },
  {
    q: 'RDS 데이터베이스가 단일 장애점이다. 계획된 유지보수나 AZ 장애 시 자동 장애조치로 가용성을 높이려 한다(읽기 확장이 목적은 아님). 가장 적합한 것은?',
    options: [
      'RDS 다중 AZ(Multi-AZ) 배포',
      '읽기 전용 복제본(Read Replica) 5개',
      '수동으로 스냅샷 후 복원',
      'EC2에 자체 DB 설치',
    ],
    answer: 0,
    explain: 'Multi-AZ는 대기 인스턴스로 동기 복제하다가 장애 시 자동 장애조치하여 가용성을 높인다. Read Replica는 읽기 확장(비동기)이 주목적이고, 수동 스냅샷·자체 DB는 자동 장애조치가 없다.',
  },
  {
    q: 'HTTP 경로(/api, /img)에 따라 서로 다른 대상 그룹(컨테이너 서비스)으로 트래픽을 보내야 한다. 가장 적합한 것은?',
    options: [
      'Application Load Balancer(경로 기반 라우팅)',
      'Network Load Balancer',
      'Gateway Load Balancer',
      'Classic Load Balancer',
    ],
    answer: 0,
    explain: 'ALB는 L7에서 경로·호스트 헤더 기반 라우팅을 제공해 마이크로서비스 분기에 적합하다. NLB는 L4(초고성능·고정 IP), GWLB는 보안 어플라이언스 체이닝, CLB는 레거시다.',
  },
  {
    q: '게임 서버가 수백만 동시 접속을 L4에서 처리하며 초저지연과 고정 IP(화이트리스트용)가 필요하다. 가장 적합한 로드 밸런서는?',
    options: ['Application Load Balancer', 'Network Load Balancer', 'Classic Load Balancer', 'Gateway Load Balancer'],
    answer: 1,
    explain: 'NLB는 L4에서 초고성능·초저지연과 AZ당 고정 IP(탄력적 IP 연결 가능)를 제공해 게임·실시간 트래픽에 적합하다. ALB는 L7, CLB는 레거시, GWLB는 어플라이언스 삽입용이다.',
  },
  {
    q: 'Auto Scaling 그룹이 CPU 급증에 느리게 반응해 사용자 지연이 커진다. 예측 가능한 주간 피크(매주 월요일 오전)에 선제적으로 용량을 확보하려 한다. 가장 적합한 것은?',
    options: [
      '예약 조정(scheduled scaling)으로 월요일 오전에 미리 확장',
      '종료 보호를 켬',
      '인스턴스 크기만 키움(수직)',
      '대상 추적만 유지하고 임계값을 낮춤',
    ],
    answer: 0,
    explain: '예측 가능한 시간대 피크는 예약 조정으로 미리 용량을 올리는 것이 효과적이다. 수직 확장은 복원력·탄력성이 낮고, 임계값 조정만으로는 반응이 여전히 사후적이다. (예측 조정도 대안)',
  },
  {
    q: '재해 복구 요건이 RPO 수 초, RTO 수 분으로 매우 엄격하고, 상시 축소된 복제 환경을 다른 리전에 가동해 두었다가 장애 시 즉시 확장하려 한다. 어떤 DR 전략인가?',
    options: ['백업·복원(Backup and Restore)', '파일럿 라이트(Pilot Light)', '웜 스탠바이(Warm Standby)', '멀티 사이트 액티브-액티브'],
    answer: 2,
    explain: '웜 스탠바이는 축소된 전체 스택을 상시 가동해 두었다가 장애 시 스케일업하여 짧은 RTO를 달성한다. 파일럿 라이트는 핵심(DB 등)만 상시 가동해 더 느리고, 백업·복원은 가장 느리며, 멀티 사이트는 거의 0에 가깝지만 비용이 가장 크다.',
  },
  {
    q: '두 리전에 동일한 스택을 상시 가동하고 트래픽을 양쪽에서 처리하다가 한쪽 리전 장애 시 거의 즉시(RTO≈0) 전환하려 한다. DNS 측면에서 무엇을 쓰나?',
    options: [
      'Route 53 장애조치/지연 라우팅 + 상태 검사',
      'CloudFront 캐시 무효화',
      '단일 리전 ALB',
      'NAT 게이트웨이 이중화',
    ],
    answer: 0,
    explain: '멀티 사이트 액티브-액티브는 Route 53의 지연/가중치 라우팅과 상태 검사로 트래픽을 분산하고 장애 리전을 자동 제외한다. CloudFront 무효화·단일 ALB·NAT 이중화는 리전 간 DR 전환과 무관하다.',
  },
  {
    q: '여러 서비스(RDS, EBS, EFS, DynamoDB)의 백업을 중앙에서 정책 기반으로 스케줄링·보존·교차 리전 복사하려 한다. 가장 적합한 것은?',
    options: [
      'AWS Backup',
      '서비스별로 각각 스냅샷 크론 작성',
      'S3 버전 관리',
      'Storage Gateway',
    ],
    answer: 0,
    explain: 'AWS Backup은 여러 서비스의 백업을 중앙 정책(스케줄·보존·교차 리전/계정 복사)으로 관리한다. 서비스별 개별 크론은 운영 부담이 크고, S3 버전 관리·Storage Gateway는 목적이 다르다.',
  },
  {
    q: 'S3 객체가 실수로 덮어써지거나 삭제돼도 이전 상태로 복구할 수 있어야 하고, 삭제 시에도 영구 삭제를 지연시키고 싶다. 가장 적합한 것은?',
    options: [
      'S3 버전 관리(versioning) + MFA 삭제',
      'S3 수명 주기로 즉시 삭제',
      '단일 AZ 스토리지로 전환',
      'S3 Transfer Acceleration',
    ],
    answer: 0,
    explain: '버전 관리는 덮어쓰기·삭제 시 이전 버전을 보존하고, MFA 삭제로 영구 삭제를 추가 보호한다. 수명 주기 즉시 삭제·단일 AZ·Transfer Acceleration은 복구성과 무관하거나 반대된다.',
  },
  {
    q: 'DynamoDB 테이블을 임의 시점(최근 35일 내 어느 초)으로 되돌릴 수 있어야 한다. 가장 적합한 기능은?',
    options: [
      '지속적 백업의 특정 시점 복구(PITR)',
      '온디맨드 백업만',
      'DAX 캐시',
      '글로벌 테이블',
    ],
    answer: 0,
    explain: 'DynamoDB PITR은 최근 35일 내 임의 초 단위 시점으로 복구한다. 온디맨드 백업은 스냅샷 시점만, DAX는 읽기 캐시, 글로벌 테이블은 다중 리전 복제로 목적이 다르다.',
  },
  {
    q: '수천 대의 EC2가 공유해야 하는 리눅스 파일 시스템이 필요하고, 여러 AZ에서 동시 마운트되며 용량이 자동으로 늘어야 한다. 가장 적합한 것은?',
    options: ['Amazon EFS', 'EBS 볼륨 하나를 공유', '인스턴스 스토어', 'FSx for Windows File Server'],
    answer: 0,
    explain: 'EFS는 다중 AZ에서 수천 클라이언트가 동시 마운트하는 완전관리형 NFS로 용량이 자동 확장된다. EBS는 기본적으로 단일 인스턴스/단일 AZ, 인스턴스 스토어는 휘발성, FSx for Windows는 SMB(윈도우)용이다.',
  },
  {
    q: 'S3에 저장한 중요 데이터를 규정 때문에 지리적으로 떨어진 다른 리전에도 자동 복제해 두려 한다. 가장 적합한 것은?',
    options: [
      'S3 교차 리전 복제(CRR)',
      'S3 버전 관리만',
      '같은 리전 복제(SRR)',
      '수동으로 주기적 복사 스크립트',
    ],
    answer: 0,
    explain: 'CRR은 버킷 간 다른 리전으로 객체를 자동 비동기 복제해 지리적 복원력·규정 요건을 만족한다. SRR은 같은 리전, 버전 관리만으로는 리전 간 복제가 안 되며, 수동 스크립트는 신뢰성·운영성이 떨어진다.',
  },
  {
    q: 'Auto Scaling 그룹 뒤의 웹 애플리케이션에서, 비정상 인스턴스를 자동으로 교체해 항상 정상 대상만 트래픽을 받게 하려 한다. 가장 적합한 조합은?',
    options: [
      'ELB 상태 검사 + ASG 상태 검사 유형을 ELB로 설정',
      'CloudWatch 경보만',
      '인스턴스 종료 보호',
      '수동 모니터링',
    ],
    answer: 0,
    explain: 'ELB 상태 검사로 비정상 대상을 트래픽에서 제외하고, ASG의 상태 검사 유형을 ELB로 두면 비정상 인스턴스를 종료·재생성한다. 경보 단독·종료 보호·수동 방식은 자동 자가 치유가 되지 않는다.',
  },
  {
    q: '관계형 워크로드가 읽기 폭증과 리전 장애 모두에 대비해야 한다. MySQL 호환으로 다중 AZ 자동 복제, 최대 15개 읽기 복제본, 빠른 장애조치, 선택적 다중 리전까지 원한다. 가장 적합한 것은?',
    options: ['Amazon Aurora', '단일 AZ RDS MySQL', 'DynamoDB', 'EC2에 MySQL 직접 설치'],
    answer: 0,
    explain: 'Aurora는 스토리지를 다중 AZ에 6중 복제하고, 최대 15개 읽기 복제본과 빠른 장애조치, Global Database(다중 리전)를 제공한다. 단일 AZ RDS·자체 설치는 복원력이 낮고, DynamoDB는 NoSQL이다.',
  },
  {
    q: '마이크로서비스들이 이벤트로 느슨하게 통신해야 한다. 이벤트 소스가 많고, 이벤트 내용(패턴)에 따라 서로 다른 대상(Lambda·SQS·Step Functions)으로 라우팅하며 SaaS 이벤트도 받고 싶다. 가장 적합한 것은?',
    options: [
      'Amazon EventBridge(이벤트 버스 + 규칙)',
      'SQS 하나',
      'Kinesis Data Streams',
      'CloudWatch 지표',
    ],
    answer: 0,
    explain: 'EventBridge는 이벤트 버스와 패턴 기반 규칙으로 다양한 소스(AWS·SaaS·커스텀)의 이벤트를 여러 대상에 라우팅한다. SQS는 단일 큐 버퍼, Kinesis는 스트림 처리, CloudWatch 지표는 모니터링용이다.',
  },
  {
    q: '세션 상태를 각 EC2 메모리에 저장했더니, 인스턴스 교체·확장 시 사용자가 로그아웃된다. 상태를 외부화해 수평 확장에서도 세션이 유지되게 하려 한다. 가장 적합한 것은?',
    options: [
      'ElastiCache(예: Redis)에 세션 저장',
      '각 인스턴스 로컬 디스크에 저장',
      'ALB 고정 세션(sticky)만 영구 의존',
      '인스턴스 스토어 사용',
    ],
    answer: 0,
    explain: '세션을 ElastiCache(Redis)나 DynamoDB 같은 공유 저장소에 외부화하면 무상태(stateless) 인스턴스로 자유롭게 확장·교체해도 세션이 유지된다. 로컬 디스크·인스턴스 스토어는 교체 시 소실되고, sticky 세션만으로는 인스턴스 장애에 취약하다.',
  },
  {
    q: '단일 AZ에 배치한 NAT 게이트웨이가 그 AZ 장애 때 프라이빗 서브넷의 아웃바운드를 전부 끊는다. 복원력을 높이려면?',
    options: [
      'AZ마다 NAT 게이트웨이를 두고 각 서브넷 라우팅을 해당 AZ로',
      'NAT 인스턴스 한 대로 교체',
      '모든 서브넷을 퍼블릭으로 전환',
      '인터넷 게이트웨이를 추가로 하나 더',
    ],
    answer: 0,
    explain: 'NAT 게이트웨이는 AZ 단위 리소스이므로 각 AZ에 하나씩 두고 해당 AZ 서브넷의 라우팅을 자기 AZ NAT로 보내면 단일 AZ 장애의 영향을 격리한다. NAT 인스턴스 단일화·전면 퍼블릭화·IGW 추가는 해법이 아니다.',
  },
];
export default domain2;
