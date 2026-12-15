import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-collector under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCollectorRun = defineObject({
  apiName: "CollectorRun",
  displayName: "Collector Run",
  pluralDisplayName: "Collector Runs",
  description: "A single execution of the OSINT collection pipeline, identified by a DID-based run identifier.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    finishedAt: ts(),
    status: str(),
    targetCount: int(),
    isLive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDnsObservation = defineObject({
  apiName: "DnsObservation",
  displayName: "DNS Observation",
  pluralDisplayName: "DNS Observations",
  description: "A single DNS resolution or observation record captured during a collector run.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    domainName: str(),
    resolvedIp: str(),
    recordType: str(),
    observedAt: ts(),
    ttlSeconds: int(),
    runId: str(),
    targetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlockchainActor = defineObject({
  apiName: "BlockchainActor",
  displayName: "Blockchain Actor",
  pluralDisplayName: "Blockchain Actors",
  description: "An entity or address observed on a blockchain network, tracked for attribution and risk analysis.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    chainAddress: str(),
    chainType: str(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    activityCount: int(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskSignal = defineObject({
  apiName: "RiskSignal",
  displayName: "Risk Signal",
  pluralDisplayName: "Risk Signals",
  description: "A risk indicator or threat signal derived from OSINT collection, associated with a target or actor.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    severity: str(),
    signalType: str(),
    detectedAt: ts(),
    confidenceScore: dbl(),
    isConfirmed: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionTarget = defineObject({
  apiName: "CollectionTarget",
  displayName: "Collection Target",
  pluralDisplayName: "Collection Targets",
  description: "A domain, IP address, or record type configured as a collection target in config/targets.json.",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "targetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    targetId: str(),
    targetValue: str(),
    targetKind: str(),
    isActive: bool(),
    addedAt: ts(),
    priority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtPdsRecord = defineObject({
  apiName: "AtPdsRecord",
  displayName: "AT PDS Record",
  pluralDisplayName: "AT PDS Records",
  description: "An AT Protocol PDS record written by the collector, identified by collection NSID and DID.",
  primaryKeyPropertyApiName: "recordUri",
  titlePropertyApiName: "recordUri",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordUri: str(),
    collectionNsid: str(),
    authorDid: str(),
    revision: int(),
    isPublic: bool(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunProducedObservation = defineLink({
  apiName: "runProducedObservation",
  one: {
    object: objCollectorRun,
    metadata: {
      apiName: "dnsObservations",
      displayName: "dnsObservations",
      pluralDisplayName: "dnsObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDnsObservation,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunProducedActor = defineLink({
  apiName: "runProducedActor",
  one: {
    object: objCollectorRun,
    metadata: {
      apiName: "blockchainActors",
      displayName: "blockchainActors",
      pluralDisplayName: "blockchainActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlockchainActor,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkActorLinkedToSignal = defineLink({
  apiName: "actorLinkedToSignal",
  one: {
    object: objBlockchainActor,
    metadata: {
      apiName: "riskSignals",
      displayName: "riskSignals",
      pluralDisplayName: "riskSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskSignal,
    metadata: {
      apiName: "linkedActor",
      displayName: "linkedActor",
      pluralDisplayName: "linkedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkTargetObservedInRun = defineLink({
  apiName: "targetObservedInRun",
  one: {
    object: objCollectionTarget,
    metadata: {
      apiName: "dnsObservations",
      displayName: "dnsObservations",
      pluralDisplayName: "dnsObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDnsObservation,
    metadata: {
      apiName: "observingTarget",
      displayName: "observingTarget",
      pluralDisplayName: "observingTarget",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "targetId",
});

export const linkObservationStoredAsRecord = defineLink({
  apiName: "observationStoredAsRecord",
  one: {
    object: objDnsObservation,
    metadata: {
      apiName: "pdsRecords",
      displayName: "pdsRecords",
      pluralDisplayName: "pdsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAtPdsRecord,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const actionStartCollectorRun = defineCreateObjectAction({
  objectType: objCollectorRun,
  apiName: "start-collector-run",
  displayName: "Start Collector Run",
  description: "Initiates a new OSINT collection run against configured targets.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    finishedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDnsObservation = defineCreateObjectAction({
  objectType: objDnsObservation,
  apiName: "record-dns-observation",
  displayName: "Record DNS Observation",
  description: "Records a single DNS resolution result from a collector run.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    domainName: reqStr(),
    resolvedIp: reqStr(),
    recordType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordBlockchainActor = defineCreateObjectAction({
  objectType: objBlockchainActor,
  apiName: "record-blockchain-actor",
  displayName: "Record Blockchain Actor",
  description: "Registers or updates a blockchain actor observed during collection.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    chainAddress: reqStr(),
    chainType: reqStr(),
    firstSeenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitRiskSignal = defineCreateObjectAction({
  objectType: objRiskSignal,
  apiName: "emit-risk-signal",
  displayName: "Emit Risk Signal",
  description: "Creates a new risk signal linked to an observed actor or target.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    severity: reqStr(),
    signalType: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCollectionTarget = defineCreateObjectAction({
  objectType: objCollectionTarget,
  apiName: "activate-collection-target",
  displayName: "Activate Collection Target",
  description: "Enables a collection target for inclusion in future runs.",
  status: "active",
  parameterConfiguration: {
    targetId: reqStr(),
    targetValue: reqStr(),
    targetKind: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAtPdsRecord = defineCreateObjectAction({
  objectType: objAtPdsRecord,
  apiName: "publish-at-pds-record",
  displayName: "Publish AT PDS Record",
  description: "Writes a collector observation as an AT Protocol PDS record.",
  status: "active",
  parameterConfiguration: {
    recordUri: reqStr(),
    collectionNsid: reqStr(),
    authorDid: reqStr(),
    revision: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
