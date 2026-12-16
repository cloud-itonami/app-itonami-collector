<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-collector — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-collector-v1`
- **Display Name**: Itonami OSINT Collector Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCollectorOsintToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCollectorOsintToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CollectionTarget` (PK: `targetId`) — A domain, IP address, or record type designated for OSINT collection by the collector application.
- `CollectorRun` (PK: `runId`) — A single execution session of the collector application, tracking lifecycle from start to finish.
- `DnsObservation` (PK: `observationId`) — A single DNS resolution or observation record captured during a collector run.
- `BlockchainActor` (PK: `actorId`) — An entity or address observed on a blockchain network, tracked for OSINT purposes.
- `RiskSignal` (PK: `signalId`) — A risk indicator emitted when a collection target or observed entity matches a threat pattern.
- `AtPdsRecord` (PK: `recordId`) — An AT Protocol Personal Data Store record published by the collector, representing a collection artifact.
