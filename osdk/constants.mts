export const REPO_FULL_NAME = "cloud-itonami/app-itonami-collector" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-collector-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicollectorosint" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCollector" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami OSINT Collector Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public OSINT and network-information collection, recording DNS observations, blockchain actors, risk signals, and AT PDS records through Palantir OSDK actions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCollectorOsintToRepositoryAnchor",
    "fromObject": "CollectionTarget",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCollectorOsintToCanonicalParent",
    "fromObject": "CollectionTarget",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-collector-osint-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionTarget": "targetId",
  "CollectorRun": "runId",
  "DnsObservation": "observationId",
  "BlockchainActor": "actorId",
  "RiskSignal": "signalId",
  "AtPdsRecord": "recordId"
} as const;
export const ACTION_BINDINGS = {
  "start-collector-run": {
    "objectType": "CollectorRun",
    "primaryKey": "runId"
  },
  "activate-collection-target": {
    "objectType": "CollectionTarget",
    "primaryKey": "targetId"
  },
  "record-dns-observation": {
    "objectType": "DnsObservation",
    "primaryKey": "observationId"
  },
  "emit-risk-signal": {
    "objectType": "RiskSignal",
    "primaryKey": "signalId"
  },
  "publish-at-pds-record": {
    "objectType": "AtPdsRecord",
    "primaryKey": "recordId"
  },
  "record-blockchain-actor": {
    "objectType": "BlockchainActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
