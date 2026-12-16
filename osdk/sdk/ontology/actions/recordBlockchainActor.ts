import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordBlockchainActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityCount: {
      displayName: 'ActivityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainAddress: {
      displayName: 'ChainAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chainType: {
      displayName: 'ChainType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firstSeenAt: {
      displayName: 'FirstSeenAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new blockchain actor observed during OSINT collection activities.
   */
  export interface Params {
    readonly activityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainAddress: ActionParam.PrimitiveType<'string'>;

    readonly chainType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new blockchain actor observed during OSINT collection activities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordBlockchainActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordBlockchainActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new blockchain actor observed during OSINT collection activities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activityCount]
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chainAddress
 * @param {ActionParam.PrimitiveType<"string">} chainType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} firstSeenAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordBlockchainActor extends ActionDefinition<recordBlockchainActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordBlockchainActor';
    description: 'Registers a new blockchain actor observed during OSINT collection activities.';
    displayName: 'Record Blockchain Actor';
    modifiedEntities: {
      BlockchainActor: {
        created: true;
        modified: false;
      };
    };
    parameters: recordBlockchainActor.ParamsDefinition;
    rid: 'ri.action.record-blockchain-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-blockchain-actor';

    signatures: recordBlockchainActor.Signatures;
  };
  apiName: 'recordBlockchainActor';
  type: 'action';
  unsanitizedApiName: 'record-blockchain-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordBlockchainActor: recordBlockchainActor = {
  apiName: 'recordBlockchainActor',
  type: 'action',
  unsanitizedApiName: 'record-blockchain-actor',
  osdkMetadata: $osdkMetadata,
};
