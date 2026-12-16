import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCollectionTarget = defineObject({
  apiName: "CollectionTarget",
  displayName: "Collection Target",
  pluralDisplayName: "Collection Targets",
  description: "A domain, IP address, or record type designated for OSINT collection by the collector application.",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "targetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    targetId: str(),
    targetType: str(),
    targetValue: str(),
    isActive: bool(),
    lastActivatedAt: ts(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectorRun = defineObject({
  apiName: "CollectorRun",
  displayName: "Collector Run",
  pluralDisplayName: "Collector Runs",
  description: "A single execution session of the collector application, tracking lifecycle from start to finish.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    finishedAt: ts(),
    status: str(),
    targetsProcessed: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    observedDomain: str(),
    resolvedIps: str(),
    observedAt: ts(),
    responseCode: int(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlockchainActor = defineObject({
  apiName: "BlockchainActor",
  displayName: "Blockchain Actor",
  pluralDisplayName: "Blockchain Actors",
  description: "An entity or address observed on a blockchain network, tracked for OSINT purposes.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    chainAddress: str(),
    chainType: str(),
    firstSeenAt: ts(),
    activityCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskSignal = defineObject({
  apiName: "RiskSignal",
  displayName: "Risk Signal",
  pluralDisplayName: "Risk Signals",
  description: "A risk indicator emitted when a collection target or observed entity matches a threat pattern.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    severity: str(),
    sourceType: str(),
    emittedAt: ts(),
    isAcknowledged: bool(),
    observationId: str(),
    actorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtPdsRecord = defineObject({
  apiName: "AtPdsRecord",
  displayName: "AT PDS Record",
  pluralDisplayName: "AT PDS Records",
  description: "An AT Protocol Personal Data Store record published by the collector, representing a collection artifact.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    collectionNsid: str(),
    publishedAt: ts(),
    recordSizeBytes: int(),
    isPublished: bool(),
    signalId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunTargets = defineLink({
  apiName: "runTargets",
  one: {
    object: objCollectorRun,
    metadata: {
      apiName: "targetsProcessedViaRunTargets",
      displayName: "targetsProcessedViaRunTargets",
      pluralDisplayName: "targetsProcessedViaRunTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionTarget,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunDnsObservations = defineLink({
  apiName: "runDnsObservations",
  one: {
    object: objCollectorRun,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDnsObservation,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkDnsObservationRiskSignals = defineLink({
  apiName: "dnsObservationRiskSignals",
  one: {
    object: objDnsObservation,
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
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkBlockchainActorRiskSignals = defineLink({
  apiName: "blockchainActorRiskSignals",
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
      apiName: "sourceActor",
      displayName: "sourceActor",
      pluralDisplayName: "sourceActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkRiskSignalAtPdsRecords = defineLink({
  apiName: "riskSignalAtPdsRecords",
  one: {
    object: objRiskSignal,
    metadata: {
      apiName: "publishedRecords",
      displayName: "publishedRecords",
      pluralDisplayName: "publishedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAtPdsRecord,
    metadata: {
      apiName: "triggeringSignal",
      displayName: "triggeringSignal",
      pluralDisplayName: "triggeringSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCollectorOsintToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCollectorOsintGovernedRecords",
      displayName: "itonamiCollectorOsintGovernedRecords",
      pluralDisplayName: "itonamiCollectorOsintGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionTarget,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiCollectorOsintToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCollectorOsintDomainItems",
      displayName: "itonamiCollectorOsintDomainItems",
      pluralDisplayName: "itonamiCollectorOsintDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionTarget,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartCollectorRun = defineCreateObjectAction({
  objectType: objCollectorRun,
  apiName: "start-collector-run",
  displayName: "Start Collector Run",
  description: "Initiates a new collector run session, setting status to started and recording the start timestamp.",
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

export const actionActivateCollectionTarget = defineCreateObjectAction({
  objectType: objCollectionTarget,
  apiName: "activate-collection-target",
  displayName: "Activate Collection Target",
  description: "Marks a collection target as active for inclusion in subsequent collector runs.",
  status: "active",
  parameterConfiguration: {
    targetId: reqStr(),
    targetType: reqStr(),
    targetValue: reqStr(),
    isActive: reqBool(),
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
  description: "Creates a new DNS observation record from the data captured during a collector run.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedDomain: reqStr(),
    resolvedIps: reqStr(),
    observedAt: reqTs(),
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
  description: "Emits a new risk signal when a collection target or observed entity matches a threat pattern.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    severity: reqStr(),
    sourceType: reqStr(),
    emittedAt: reqTs(),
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
  description: "Publishes a collection artifact as an AT Protocol PDS record under the collector namespace.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    collectionNsid: reqStr(),
    publishedAt: reqTs(),
    recordSizeBytes: reqInt(),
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
  description: "Registers a new blockchain actor observed during OSINT collection activities.",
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
