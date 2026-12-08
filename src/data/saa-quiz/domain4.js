// SAA-C03 Domain 4 — 비용 최적화 아키텍처 설계 (신규 시나리오 20문항)
const domain4 = [
  {
    q: '접근 패턴을 예측할 수 없는 대량 객체가 S3에 쌓인다. 운영 부담 없이 접근 빈도에 따라 자동으로 스토리지 비용을 최적화하려 한다. 가장 적합한 것은?',
    options: [
      'S3 Intelligent-Tiering',
      'S3 Standard 고정',
      '수명 주기로 30일 뒤 Glacier Deep Archive',
      'S3 One Zone-IA 고정',
    ],
    answer: 0,
    explain: 'Intelligent-Tiering은 접근 패턴을 모니터링해 계층을 자동 이동시켜, 예측 불가한 접근에 운영 없이 비용을 최적화한다. 고정 클래스나 일률적 수명 주기는 접근 패턴이 불명확할 때 최적이 아니다.',
  },
  {
    q: '로그 객체를 90일간 자주 조회하다가 이후에는 거의 안 보지만 규정상 7년 보관해야 한다. 비용을 최소화하려면?',
    options: [
      '수명 주기로 Standard → 일정 기간 후 Glacier Flexible/Deep Archive 전환, 7년 후 만료',
      'Standard에 7년간 보관',
      '즉시 삭제',
      'EBS 볼륨에 보관',
    ],
    answer: 0,
    explain: '수명 주기 정책으로 접근이 줄면 Glacier(Deep Archive)로 전환하고 보존 기간 후 만료시키는 것이 장기 보관 비용을 최소화한다. Standard 장기 보관·EBS 보관은 비싸고, 즉시 삭제는 규정 위반이다.',
  },
  {
    q: '1년 이상 꾸준히 돌아갈 기본 상시 컴퓨트가 있는데, EC2·Fargate·Lambda에 걸쳐 유연하게 적용되는 최대 할인을 원하되 특정 인스턴스 유형에 묶이고 싶지 않다. 가장 적합한 것은?',
    options: [
      'Compute Savings Plans',
      '표준 예약 인스턴스(특정 유형 고정)',
      '전부 온디맨드',
      'Spot 인스턴스',
    ],
    answer: 0,
    explain: 'Compute Savings Plans는 시간당 사용 약정으로 EC2·Fargate·Lambda에 걸쳐 리전·유형·OS 변경에도 유연하게 할인을 적용한다. 표준 RI는 유연성이 낮고, 온디맨드는 할인 없음, Spot은 상시 안정 워크로드에 부적합하다.',
  },
  {
    q: '내결함성 있는 대규모 배치 렌더링을 가장 저렴하게 처리하려 한다(중단 시 재시작 가능). 가장 비용 효율적인 것은?',
    options: ['Spot 인스턴스(또는 Spot 기반 ASG)', '온디맨드', '예약 인스턴스 3년 선결제', 'Dedicated Host'],
    answer: 0,
    explain: 'Spot은 중단 가능하지만 최대 90% 저렴해 재시작 가능한 배치/렌더링에 가장 비용 효율적이다. 온디맨드·예약·전용 호스트는 중단 내성이 필요 없는 상시/규제 워크로드에 적합하다.',
  },
  {
    q: '사용량이 간헐적이고 때때로 0까지 떨어지는 개발/테스트용 관계형 DB의 비용을 줄이려 한다. 유휴 시 자동으로 용량을 축소하거나 일시 중지하려 한다. 가장 적합한 것은?',
    options: [
      'Aurora Serverless v2(자동 용량 조정)',
      '대형 프로비저닝된 RDS 상시 가동',
      'DynamoDB 프로비저닝 모드 고정',
      'EC2에 DB 설치 후 상시 가동',
    ],
    answer: 0,
    explain: 'Aurora Serverless는 부하에 따라 용량을 자동 조정(유휴 시 축소/일시정지)해 간헐적 워크로드 비용을 줄인다. 상시 프로비저닝 RDS·고정 DynamoDB·자체 EC2 DB는 유휴 비용이 크다.',
  },
  {
    q: '트래픽이 예측 불가능하고 급변하는 DynamoDB 테이블에서, 용량 계획 없이 사용한 만큼만 과금되게 하려 한다. 가장 적합한 것은?',
    options: [
      'DynamoDB 온디맨드 용량 모드',
      '프로비저닝 모드 + 큰 고정 용량',
      '프로비저닝 모드 + 수동 조정만',
      'RDS로 교체',
    ],
    answer: 0,
    explain: '온디맨드 모드는 요청당 과금으로 예측 불가·스파이크 워크로드에 용량 계획 없이 적합하다. 큰 고정 용량은 과잉 비용, 수동 조정은 스파이크 대응이 어렵고, RDS 교체는 요건과 무관하다.',
  },
  {
    q: '프라이빗 서브넷의 EC2가 S3·DynamoDB에 접근하느라 NAT 게이트웨이의 데이터 처리·시간 요금이 많이 나온다. 이 비용을 없애려면?',
    options: [
      'S3·DynamoDB용 게이트웨이 VPC 엔드포인트 사용',
      'NAT 게이트웨이를 더 큰 것으로 교체',
      '모든 서브넷을 퍼블릭으로 전환',
      'CloudFront를 앞에 둠',
    ],
    answer: 0,
    explain: '게이트웨이 VPC 엔드포인트(S3/DynamoDB)는 추가 요금 없이 NAT를 거치지 않고 접근해 NAT 데이터 처리 비용을 제거한다. NAT 교체·전면 퍼블릭화는 비용/보안 문제가 있고, CloudFront는 이 트래픽과 무관하다.',
  },
  {
    q: '오리진(EC2/S3)에서 사용자로 나가는 대량 아웃바운드 데이터 전송 요금을 줄이면서 성능도 높이려 한다. 반복 콘텐츠가 많다. 가장 적합한 것은?',
    options: [
      'CloudFront로 엣지 캐싱(오리진 egress·부하 감소)',
      '오리진 인스턴스 크기만 키움',
      'Public IP를 더 할당',
      '리전을 더 추가',
    ],
    answer: 0,
    explain: 'CloudFront 캐싱은 오리진에서 반복 전송을 줄여 데이터 전송 비용과 오리진 부하를 낮추고 지연도 개선한다(CloudFront→인터넷 요금이 오리진 직접보다 유리). 인스턴스 확대·IP 추가·리전 추가는 전송비 절감과 직접 상관이 없다.',
  },
  {
    q: 'EC2·EBS 등 리소스가 과대 프로비저닝됐는지 데이터 기반으로 분석해 적정 크기(right-sizing)를 추천받고 싶다. 가장 적합한 것은?',
    options: ['AWS Compute Optimizer', 'AWS Shield', 'AWS Config', 'Amazon Inspector'],
    answer: 0,
    explain: 'Compute Optimizer는 사용 지표를 분석해 EC2·ASG·EBS·Lambda의 적정 크기를 추천한다. Shield(DDoS)·Config(구성 준수)·Inspector(취약점)는 비용 적정화 목적이 아니다.',
  },
  {
    q: '월 클라우드 지출이 임계값을 넘으면 알림을 받고, 예산 대비 실제/예측 비용을 추적하려 한다. 가장 적합한 것은?',
    options: ['AWS Budgets', 'CloudWatch 로그', 'AWS Config', 'Trusted Advisor만'],
    answer: 0,
    explain: 'AWS Budgets는 비용/사용량 예산을 설정하고 임계값 초과 시 알림(및 예측 경보)을 제공한다. CloudWatch 로그·Config는 비용 예산 추적용이 아니고, Trusted Advisor는 점검 권고 위주다.',
  },
  {
    q: '지난 분기 비용을 서비스·태그·계정별로 쪼개 분석하고 추세를 시각화해 절감 포인트를 찾으려 한다. 가장 적합한 것은?',
    options: ['AWS Cost Explorer', 'CloudTrail', 'VPC Flow Logs', 'Systems Manager'],
    answer: 0,
    explain: 'Cost Explorer는 비용·사용량을 서비스/태그/계정 등 차원으로 분석·시각화하고 예측을 제공한다. CloudTrail(감사)·Flow Logs(네트워크)·SSM(운영)은 비용 분석 도구가 아니다.',
  },
  {
    q: '여러 AWS 계정을 운영 중이다. 볼륨 할인을 합산하고 예약·Savings Plans 혜택을 조직 전체에서 공유하며 청구서를 하나로 받으려 한다. 가장 적합한 것은?',
    options: [
      'AWS Organizations의 통합 결제(consolidated billing)',
      '계정마다 개별 결제 유지',
      '계정마다 예약 인스턴스 따로 구매만',
      'Cost Explorer를 계정마다 따로',
    ],
    answer: 0,
    explain: '통합 결제는 사용량을 합산해 볼륨 할인과 RI/Savings Plans 혜택을 조직 전반에 공유하고 단일 청구서를 제공한다. 개별 결제는 할인 공유가 안 된다.',
  },
  {
    q: '자주 접근하지 않지만 접근 시 즉시(밀리초) 조회가 필요한 백업 객체를 S3에서 가장 저렴하게 보관하려 한다. 단일 AZ 손실은 감수할 수 없다. 가장 적합한 것은?',
    options: [
      'S3 Standard-IA',
      'S3 One Zone-IA',
      'S3 Glacier Deep Archive',
      'S3 Standard',
    ],
    answer: 0,
    explain: 'Standard-IA는 접근 빈도가 낮지만 즉시 조회가 필요하고 다중 AZ 내구성이 필요한 데이터에 적합하며 Standard보다 저렴하다. One Zone-IA는 단일 AZ(내구성 손실 감수 불가 조건에 부적합), Glacier Deep Archive는 조회에 수 시간이 걸린다.',
  },
  {
    q: 'EFS에 저장된 파일 중 30일 이상 접근되지 않는 것이 많아 비용이 크다. 운영 변경을 최소화하며 비용을 줄이려 한다. 가장 적합한 것은?',
    options: [
      'EFS 수명 주기 관리로 Infrequent Access(IA) 클래스로 자동 이동',
      '전부 S3로 수동 이동',
      'EBS로 교체',
      '파일을 전부 삭제',
    ],
    answer: 0,
    explain: 'EFS 수명 주기 관리는 일정 기간 미접근 파일을 EFS IA로 자동 이동해 저장 비용을 크게 낮춘다. 수동 S3 이동·EBS 교체는 운영 변경이 크고, 삭제는 데이터 손실이다.',
  },
  {
    q: '야간/주말에는 전혀 쓰지 않는 개발 EC2 집단의 비용을 자동으로 줄이려 한다. 가장 간단한 방법은?',
    options: [
      'Instance Scheduler나 예약 조정으로 업무 외 시간에 중지',
      '온디맨드로 24시간 가동',
      '예약 인스턴스 3년 구매',
      '더 큰 인스턴스로 교체',
    ],
    answer: 0,
    explain: '개발/테스트 자원을 업무 외 시간에 자동 중지(Instance Scheduler/스케줄)하면 사용하지 않는 시간의 비용을 없앤다. 24시간 가동·3년 예약·대형화는 간헐적 개발 워크로드에 오히려 비용을 늘린다.',
  },
  {
    q: '사용량이 꾸준하지만 24시간 상시는 아닌 워크로드에서, 과금 세분성(초/분)과 운영 단순성을 모두 고려해 적절한 컴퓨트 선택 기준으로 가장 옳은 것은?',
    options: [
      '상시·예측 가능하면 Savings Plans/RI, 이벤트성/간헐은 Lambda·Fargate, 중단 내성 배치는 Spot',
      '모든 워크로드를 항상 Spot으로',
      '모든 워크로드를 항상 온디맨드로',
      '모든 워크로드를 3년 선결제 RI로',
    ],
    answer: 0,
    explain: '워크로드 성격별로 구매 옵션을 섞는 것이 비용 최적의 원칙이다. 상시는 약정(Savings Plans/RI), 간헐/이벤트성은 서버리스, 내결함 배치는 Spot. 하나의 옵션만 전면 적용하는 것은 특정 상황에서 비효율적이다.',
  },
  {
    q: 'AWS 계정 보안·비용·성능·내결함성·서비스 한도에 대한 모범 사례 점검과 비용 절감 권고를 한 곳에서 받으려 한다. 가장 적합한 것은?',
    options: ['AWS Trusted Advisor', 'AWS Config', 'CloudWatch 대시보드', 'AWS Inspector'],
    answer: 0,
    explain: 'Trusted Advisor는 비용 최적화·보안·내결함성·성능·서비스 한도 5개 범주의 모범 사례를 점검하고 권고한다. Config(구성 준수)·CloudWatch(모니터링)·Inspector(취약점)는 범위가 다르다.',
  },
  {
    q: '세밀한 비용 데이터를 시간별·리소스별로 S3로 받아 Athena/QuickSight로 심층 분석하려 한다. 가장 적합한 것은?',
    options: [
      '비용 및 사용 보고서(CUR)',
      'Cost Explorer 화면만',
      'CloudTrail 이벤트',
      'Budgets 알림',
    ],
    answer: 0,
    explain: 'CUR은 가장 세분화된 비용·사용 데이터를 S3로 전달해 Athena/QuickSight로 심층 분석할 수 있다. Cost Explorer는 시각화 중심(원시 데이터 심층 분석엔 제한), CloudTrail·Budgets는 목적이 다르다.',
  },
  {
    q: '데이터 전송 비용을 줄이려 한다. 일반적으로 요금이 "무료"에 가깝거나 유리한 경로로 옳은 것은?',
    options: [
      '같은 리전·같은 AZ 내 전송과 S3로의 인바운드(수신) 전송은 일반적으로 저렴/무료에 가깝다',
      '인터넷으로 나가는 아웃바운드가 가장 저렴하다',
      'AZ를 넘나드는 전송이 항상 무료다',
      '리전 간 전송이 항상 무료다',
    ],
    answer: 0,
    explain: 'AWS 데이터 전송은 보통 인바운드(수신)가 무료이고 같은 AZ 내 전송이 가장 저렴하며, 아웃바운드(인터넷)·리전 간·AZ 간 전송에 요금이 붙는다. 따라서 아키텍처를 같은 AZ/리전에 모으고 egress를 줄이는 것이 비용 최적이다.',
  },
  {
    q: '컨테이너 워크로드에서 EC2 관리 부담과 유휴 용량 비용을 줄이면서, 사용한 vCPU·메모리만큼만 과금되길 원한다. 가장 적합한 것은?',
    options: [
      'AWS Fargate(사용한 리소스만 과금)',
      'EC2 대형 인스턴스 상시 가동',
      '온디맨드 EC2 과대 프로비저닝',
      'Dedicated Host',
    ],
    answer: 0,
    explain: 'Fargate는 서버리스 컨테이너로 요청한 vCPU·메모리만큼만 과금돼 유휴 EC2 용량 비용과 관리 부담을 줄인다. 상시 대형 EC2·과대 프로비저닝·전용 호스트는 유휴 비용이 크다.',
  },
];
export default domain4;
