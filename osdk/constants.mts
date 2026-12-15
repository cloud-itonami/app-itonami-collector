export const REPO_FULL_NAME = "cloud-itonami/app-itonami-collector" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-collector-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiosintcollector" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCollector" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami OSINT Collector Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami public OSINT collector that ingests DNS observations, blockchain actors, and risk signals into AT PDS records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-osint-collector-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectorRun": "runId",
  "DnsObservation": "observationId",
  "BlockchainActor": "actorId",
  "RiskSignal": "signalId",
  "CollectionTarget": "targetId",
  "AtPdsRecord": "recordUri"
} as const;
export const ACTION_BINDINGS = {
  "start-collector-run": {
    "objectType": "CollectorRun",
    "primaryKey": "runId"
  },
  "record-dns-observation": {
    "objectType": "DnsObservation",
    "primaryKey": "observationId"
  },
  "record-blockchain-actor": {
    "objectType": "BlockchainActor",
    "primaryKey": "actorId"
  },
  "emit-risk-signal": {
    "objectType": "RiskSignal",
    "primaryKey": "signalId"
  },
  "activate-collection-target": {
    "objectType": "CollectionTarget",
    "primaryKey": "targetId"
  },
  "publish-at-pds-record": {
    "objectType": "AtPdsRecord",
    "primaryKey": "recordUri"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
