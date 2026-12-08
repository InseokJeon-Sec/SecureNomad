// SAA-C03 Domain 3 — 고성능(성능 효율) 아키텍처 설계 (신규 시나리오 20문항)
const domain3 = [
  {
    q: '밀리초 단위 지연에 민감한 트랜잭션 DB가 안정적으로 높은 IOPS(약 60,000)를 요구한다. 가장 적합한 EBS 볼륨 유형은?',
    options: ['Provisioned IOPS SSD(io2/io2 Block Express)', 'Throughput Optimized HDD(st1)', 'Cold HDD(sc1)', '범용 SSD gp2 기본'],
    answer: 0,
    explain: 'io2/io2 Block Express는 일관된 고IOPS·저지연이 필요한 중요 트랜잭션 DB에 적합하다. st1/sc1은 처리량 위주 HDD, gp2는 버스트 기반이라 꾸준한 초고IOPS 보장이 약하다(요건에 따라 gp3도 고려).',
  },
  {
    q: 'HPC 워크로드의 노드 간 네트워크 지연을 최소화하고 높은 패킷 처리율을 얻으려 한다. EC2 배치 측면에서 무엇을 쓰나?',
    options: [
      '클러스터 배치 그룹(cluster placement group)',
      '파티션 배치 그룹',
      '분산(spread) 배치 그룹',
      '여러 리전에 분산',
    ],
    answer: 0,
    explain: '클러스터 배치 그룹은 같은 AZ 내 인스턴스를 밀집 배치해 저지연·고대역폭(특히 EFA와 함께)을 제공한다. 파티션은 대규모 분산 시스템, 분산은 하드웨어 격리(HA)용이고, 다중 리전 분산은 지연을 오히려 키운다.',
  },
  {
    q: '읽기 비율이 매우 높은 상품 조회 DB의 부하를 줄이려고, 자주 조회되는 결과를 마이크로초 지연으로 캐싱하려 한다(관계형 RDS 앞단). 가장 적합한 것은?',
    options: [
      'ElastiCache(Redis/Memcached)로 조회 결과 캐싱',
      'RDS 인스턴스 크기만 키움',
      'S3에 결과를 저장',
      'EBS를 io2로 교체',
    ],
    answer: 0,
    explain: 'ElastiCache는 인메모리 캐시로 반복 조회를 마이크로초 지연으로 처리해 DB 부하를 크게 줄인다. 인스턴스 수직 확장·EBS 교체는 캐싱만큼 효율적이지 않고, S3는 저지연 캐시 용도가 아니다.',
  },
  {
    q: 'DynamoDB 테이블에서 읽기 지연을 마이크로초로 낮추고 동일 키의 반복 읽기를 가속하려 한다. 애플리케이션 변경을 최소화하는 가장 적합한 것은?',
    options: [
      'DynamoDB Accelerator(DAX)',
      'ElastiCache를 별도로 구성',
      '글로벌 테이블 추가',
      '읽기 용량 단위만 크게 증설',
    ],
    answer: 0,
    explain: 'DAX는 DynamoDB 전용 인메모리 캐시로, 거의 코드 변경 없이 읽기를 마이크로초로 가속한다. ElastiCache는 별도 캐시 로직이 필요하고, 글로벌 테이블은 다중 리전 복제, RCU 증설은 비용 대비 지연 개선이 제한적이다.',
  },
  {
    q: '수백 개 Lambda가 RDS에 동시에 붙어 커넥션이 고갈된다. 커넥션 풀링으로 DB 연결을 효율화하려 한다. 가장 적합한 것은?',
    options: ['RDS Proxy', 'Read Replica 추가', 'DAX', 'ElastiCache'],
    answer: 0,
    explain: 'RDS Proxy는 연결을 풀링·재사용해 서버리스/대량 동시성 환경의 커넥션 고갈과 장애조치 지연을 완화한다. Read Replica는 읽기 확장, DAX는 DynamoDB용, ElastiCache는 캐싱으로 커넥션 풀링 목적이 아니다.',
  },
  {
    q: '트래픽이 예측 불가능하게 급변하는 이벤트 구동 백엔드를 서버 관리 없이, 사용한 만큼만 과금되며 자동으로 수평 확장되게 하려 한다. 가장 적합한 컴퓨트는?',
    options: ['AWS Lambda', '고정 크기 EC2 집단', '단일 대형 EC2', 'EC2 예약 인스턴스 100대'],
    answer: 0,
    explain: 'Lambda는 서버리스로 요청 수에 따라 자동 확장되고 실행 시간만큼 과금돼 불규칙 트래픽에 적합하다. 고정 EC2·단일 대형·예약 100대는 과소/과잉 프로비저닝과 운영 부담이 크다.',
  },
  {
    q: '컨테이너 기반 마이크로서비스를 EC2 인스턴스 관리 없이 서버리스로 실행하려 한다. 가장 적합한 것은?',
    options: [
      'ECS(또는 EKS) on AWS Fargate',
      'EC2에 Docker 직접 설치',
      'Lambda로 모든 컨테이너를 상시 구동',
      'Elastic Beanstalk 단일 인스턴스',
    ],
    answer: 0,
    explain: 'Fargate는 서버(EC2)를 관리하지 않고 컨테이너를 실행하는 서버리스 컴퓨트로 ECS·EKS와 함께 쓴다. EC2 자체 설치는 관리 부담, Lambda는 장시간 상시 컨테이너 구동에 부적합하다.',
  },
  {
    q: '스테이트리스 배치 작업이 중단되어도 재시작하면 되고, 비용을 최대한 낮추고 싶다. 가장 적합한 구매 옵션은?',
    options: [
      'Spot 인스턴스',
      '온디맨드',
      '표준 예약 인스턴스 3년',
      'Dedicated Host',
    ],
    answer: 0,
    explain: 'Spot은 중단 가능하지만 최대 90%까지 저렴해, 내결함성 있고 재시작 가능한 배치/분석에 적합하다. 온디맨드·예약·전용 호스트는 중단 내성이 필요 없는 상시/규제 워크로드에 맞다.',
  },
  {
    q: '전 세계 사용자에게 정적·동적 콘텐츠를 낮은 지연으로 제공하고, S3 버킷은 공개하지 않으려 한다. 가장 적합한 것은?',
    options: [
      'CloudFront + OAC(원본 S3는 비공개)',
      'S3 정적 호스팅을 퍼블릭으로',
      'Global Accelerator',
      '단일 리전 EC2',
    ],
    answer: 0,
    explain: 'CloudFront는 엣지 캐싱으로 글로벌 저지연을 제공하고, OAC로 S3를 공개하지 않고 CloudFront만 접근하게 한다. S3 퍼블릭은 보안 위험, Global Accelerator는 캐시가 아닌 경로 가속, 단일 리전 EC2는 글로벌 지연을 못 줄인다.',
  },
  {
    q: '게임 서버가 TCP와 UDP를 쓰고, 전 세계 플레이어에게 낮은 지연과 변하지 않는 고정 IP가 필요하다. 가장 적합한 것은?',
    options: ['AWS Global Accelerator', 'CloudFront', 'Route 53 지연 라우팅만', 'API Gateway'],
    answer: 0,
    explain: 'Global Accelerator는 AWS 백본으로 비HTTP(TCP/UDP) 트래픽을 전 구간 가속하고 고정 Anycast IP를 제공한다. CloudFront는 HTTP 콘텐츠 캐시, Route 53은 DNS 라우팅만으로 경로 가속·고정 IP를 못 주며, API Gateway는 API용이다.',
  },
  {
    q: '글로벌 사용자를 가장 낮은 네트워크 지연을 가진 리전의 엔드포인트로 보내 성능을 높이려 한다. 어떤 Route 53 라우팅 정책인가?',
    options: ['지연 기반(latency-based) 라우팅', '지리적 라우팅', '가중치 라우팅', '단순 라우팅'],
    answer: 0,
    explain: '지연 기반 라우팅은 사용자에게 가장 낮은 지연을 제공하는 리전으로 보낸다. 지리적 라우팅은 위치(규정/현지화) 기준, 가중치는 비율 분산(점진 배포), 단순은 단일 대상이다.',
  },
  {
    q: '실시간 클릭스트림을 초당 수십만 건 수집하고, 여러 소비자가 동시에 읽어 분석·저장한다. 순서가 있는 스트림으로 수집하려 한다. 가장 적합한 것은?',
    options: [
      'Amazon Kinesis Data Streams',
      'SQS 표준 큐',
      'S3에 직접 PUT',
      'DynamoDB에 직접 쓰기',
    ],
    answer: 0,
    explain: 'Kinesis Data Streams는 샤드 단위 순서 보장과 다중 소비자(fan-out) 실시간 처리를 제공해 대규모 스트리밍 수집에 적합하다. SQS는 스트림 재생/다중 독립 소비가 제한적이고, S3·DynamoDB 직접 쓰기는 초고속 스트림 수집·재생에 맞지 않는다.',
  },
  {
    q: '스트리밍 데이터를 변환 없이 또는 간단 변환 후 S3·Redshift로 "완전관리형"으로 적재하고 싶다. 코드와 운영을 최소화하려 한다. 가장 적합한 것은?',
    options: ['Kinesis Data Firehose', 'Kinesis Data Streams만', 'EMR 클러스터', 'EC2에 수집기 직접 구현'],
    answer: 0,
    explain: 'Firehose는 버퍼링·변환·적재를 완전관리형으로 제공해 S3/Redshift/OpenSearch로 코드 거의 없이 전달한다. Data Streams는 소비 애플리케이션을 직접 구현해야 하고, EMR·자체 구현은 운영 부담이 크다.',
  },
  {
    q: 'S3에 쌓인 CSV/Parquet 데이터를 서버 프로비저닝 없이 표준 SQL로 즉석 조회하려 한다. 가장 적합한 것은?',
    options: ['Amazon Athena', 'Amazon EMR', 'Redshift 클러스터 상시 운영', 'RDS로 적재 후 조회'],
    answer: 0,
    explain: 'Athena는 S3 데이터를 서버리스로 SQL 조회(스캔량 과금)하여 즉석 분석에 적합하다. EMR·Redshift 상시 운영은 인프라 관리/비용이 크고, RDS 적재는 불필요한 ETL을 요구한다.',
  },
  {
    q: '온프레미스 NAS의 수십 TB를 AWS로 "지속적으로" 동기화·마이그레이션하되 네트워크로 효율·안전하게 옮기려 한다(물리 장치 아님). 가장 적합한 것은?',
    options: ['AWS DataSync', 'Snowball Edge', 'S3 Transfer Acceleration만', 'Storage Gateway 파일 게이트웨이만'],
    answer: 0,
    explain: 'DataSync는 온프레미스↔AWS 간 대용량 데이터를 가속·검증하며 스케줄 기반으로 지속 전송한다. Snowball은 물리 장치 이송(대용량·저대역폭), Transfer Acceleration은 단건 업로드 가속, Storage Gateway는 하이브리드 상시 접근 용도다.',
  },
  {
    q: '네트워크로 옮기기엔 수백 TB로 너무 크고 대역폭이 부족한 데이터를 한 번에 AWS로 이전하려 한다. 가장 적합한 것은?',
    options: ['AWS Snowball Edge(물리 장치)', 'DataSync', 'VPN을 통한 복사', 'S3 멀티파트 업로드'],
    answer: 0,
    explain: '대용량이고 대역폭이 제한적이면 물리 장치(Snowball Edge/Snowmobile)로 오프라인 이송이 가장 현실적이다. DataSync·VPN·멀티파트 업로드는 네트워크 대역폭에 의존해 수백 TB 일괄 이전에 비효율적이다.',
  },
  {
    q: '수천 개 작은 파일을 매우 높은 처리량으로 읽는 머신러닝 학습 워크로드가 Windows가 아닌 리눅스에서 공유 파일 시스템과 수십 GB/s 처리량을 요구한다. 가장 적합한 것은?',
    options: ['Amazon FSx for Lustre', 'Amazon EFS 범용 모드', 'EBS gp3 단일 볼륨', 'S3 Standard만'],
    answer: 0,
    explain: 'FSx for Lustre는 HPC/ML용 고성능 병렬 파일 시스템으로 수백 GB/s급 처리량을 제공하며 S3와 연동된다. EFS는 범용 NFS, EBS 단일 볼륨은 공유·초고처리량에 부적합, S3는 파일 시스템 시맨틱이 아니다.',
  },
  {
    q: '읽기 복제본을 여러 개 둔 RDS에서, 애플리케이션이 쓰기는 기본(primary)으로 읽기는 복제본으로 자동 분산되게 하려고 한다. 이를 위해 애플리케이션이 사용할 엔드포인트 전략으로 옳은 것은?',
    options: [
      '쓰기는 기본 엔드포인트, 읽기는 읽기 복제본(또는 리더) 엔드포인트로 분리',
      '모든 쿼리를 기본 인스턴스로',
      '복제본에 쓰기까지 전송',
      '엔드포인트를 IP로 하드코딩',
    ],
    answer: 0,
    explain: '쓰기는 기본(writer), 읽기는 읽기 복제본으로 분리해 읽기 부하를 확장한다(Aurora는 리더 엔드포인트가 복제본에 자동 분산). 모든 쿼리를 기본으로 보내면 확장 이점이 없고, 복제본은 읽기 전용이며, IP 하드코딩은 장애조치에 취약하다.',
  },
  {
    q: '정적 웹 콘텐츠를 가장 단순하고 확장성 있게 호스팅하려 한다. 서버 관리 없이 높은 내구성과 사실상 무제한 확장을 원한다. 가장 적합한 것은?',
    options: [
      'S3 정적 웹사이트 호스팅(+ CloudFront)',
      'EC2 Auto Scaling 웹 서버',
      '단일 EC2에 Nginx',
      'EBS에 콘텐츠 저장 후 공유',
    ],
    answer: 0,
    explain: '정적 콘텐츠는 S3 호스팅이 서버리스·고내구성·고확장이며, CloudFront를 앞에 두면 글로벌 저지연까지 얻는다. EC2 기반은 불필요한 서버 운영을 유발한다.',
  },
  {
    q: '대규모 빅데이터 처리를 위해 Apache Spark/Hadoop 기반 분산 처리가 필요하고, 클러스터를 탄력적으로 확장·축소하려 한다. 가장 적합한 것은?',
    options: ['Amazon EMR', 'Athena', 'Lambda 다수', 'RDS'],
    answer: 0,
    explain: 'EMR은 Spark/Hadoop 등 분산 프레임워크를 관리형으로 운영하며 클러스터를 탄력적으로 조정한다. Athena는 서버리스 SQL 조회, Lambda는 단시간 함수, RDS는 관계형 DB로 대규모 분산 처리 프레임워크가 아니다.',
  },
];
export default domain3;
