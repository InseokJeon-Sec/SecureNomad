---
title: 2. Resilient Architectures
sidebar_label: 2. Resilient Architectures
sidebar_position: 3
description: SAA-C03 Resilient Architectures study items
---

import YouTube from '@site/src/components/YouTube';

# Domain 2 — Resilient Architectures (26%)

The high availability section is also available as a video. — AWS Certification Essentials #9

<YouTube id="3u8IGNrMRok" title="High Availability — Multi-AZ, ELB, Auto Scaling, DB HA | AWS Certification Essentials (SAA-C03) #9" />

The decoupling section is also available as a video. — AWS Certification Essentials #10

<YouTube id="9fi0I-yQbGU" title="Decoupling — SQS, SNS, EventBridge & fan-out | AWS Certification Essentials (SAA-C03) #10" />

The backup & recovery section is also available as a video. — AWS Certification Essentials #11

<YouTube id="0R6U6IMLGvw" title="Backup & Recovery — PITR, snapshots, AWS Backup, S3 versioning & cross-region replication | AWS Certification Essentials (SAA-C03) #11" />

The disaster recovery (DR) section is also available as a video. — AWS Certification Essentials #12

<YouTube id="xF8bOi5PF0M" title="Disaster Recovery (DR) — RTO/RPO, 4 strategies & Route 53 failover | AWS Certification Essentials (SAA-C03) #12" />

The storage resilience section is also available as a video. — AWS Certification Essentials #13

<YouTube id="OMf3WIs6FUQ" title="Storage Resilience — durability vs availability, S3 classes, block/file/object | AWS Certification Essentials (SAA-C03) #13" />

The resilience problem-solving session is also available as a video. — AWS Certification Essentials #14

<YouTube id="LCnjUym0rJ0" title="Resilience in 10 questions — Domain 2 scenario practice | AWS Certification Essentials (SAA-C03) #14" />

> Study checklist. Detailed notes to follow.

- Decoupling: SQS, SNS, EventBridge, Step Functions, API Gateway, event-driven/fan-out
- Compute coupling: ECS/EKS/Fargate/Lambda; load balancing ALB/NLB/GWLB; Auto Scaling
- HA/fault tolerance: Multi-AZ vs Multi-Region, failover
- DB resilience: RDS Multi-AZ, read replicas, Aurora, DynamoDB global tables
- Route 53 routing policies & health checks; S3 durability/versioning/replication, EFS
- Backup & DR strategies (Backup&Restore / Pilot Light / Warm Standby / Multi-Site), RTO/RPO
